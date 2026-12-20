import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n'),ui=JSON.parse(src[1].slice(9)),server=src.slice(2).join('\n');
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const check="const check=(v,m='Invalid')=>{if(!v)throw Error(m)};";
const domain=part(server,'function productManagementRows','async function productBatchAction');
const {productManagementRows,productStockVersion,planProductBatch,applyProductBatch}=new Function(check+domain+';return {productManagementRows,productStockVersion,planProductBatch,applyProductBatch}')();
const sample=()=>[{name:'Biscuit',cat:'Alimentation',barcode:'001',cost:100,price:500,low:3,stock:{0:100,1:5}},{name:'Café',cat:'Alimentation',barcode:'002',cost:10,price:100,low:2,stock:{0:0}},{name:'Lait',cat:'Alimentation',cost:50,stock:{0:2}}];
const entry=(p,i)=>({i,expectedName:p.name,expectedArchived:!!p.archived,expectedStock:productStockVersion(p.stock)});
test('bulk trash keeps all branch stock and indexes; restore returns products; mixed invalid selection rejected atomically',()=>{
 const products=sample(),original=structuredClone(products);
 const args={mode:'trash',items:[entry(products[0],0),entry(products[1],1)]};
 const planned=planProductBatch(products,args);assert.equal(planned[0].qty,105);assert.deepEqual(planned[0].stockBefore,{0:100,1:5});
 applyProductBatch(products,planned,'trash',123);
 assert.equal(products[0].archived,true);assert.deepEqual(products[0].stock,original[0].stock);assert.equal(products[1].archived,true);assert.equal(products[2].archived,undefined);
 const restore={mode:'restore',items:[entry(products[0],0),entry(products[1],1)]};applyProductBatch(products,planProductBatch(products,restore),'restore',456);
 assert.equal(products[0].archived,false);assert.equal(products[0].archivedAt,undefined);assert.deepEqual(products[0].stock,original[0].stock);
 const before=structuredClone(products);
 assert.throws(()=>planProductBatch(products,{mode:'trash',items:[entry(products[0],0),{i:99,expectedName:'Missing',expectedArchived:false}]}));
 assert.deepEqual(products,before);
 assert.throws(()=>planProductBatch(products,{mode:'trash',items:[entry(products[0],0),entry(products[0],0)]}));
});
test('permanent deletion requires exact phrase, reason, acknowledged remaining stock and unchanged stock snapshot; leaves tombstone',()=>{
 const products=sample();
 const base={mode:'purge',items:[entry(products[0],0),entry(products[1],1)],confirmation:'SUPPRIMER 2',reason:'Produit de test',acknowledge:true,ackStock:true};
 for(const bad of [{confirmation:'SUPPRIMER 1'},{acknowledge:false},{reason:''},{ackStock:false}])assert.throws(()=>planProductBatch(products,{...base,...bad}));
 const changed=structuredClone(products);changed[0].stock[0]=101;assert.throws(()=>planProductBatch(changed,base),/stock de cet article a changé/);
 const lines=planProductBatch(products,base);assert.equal(lines[0].removedCostCents,'10500');
 applyProductBatch(products,lines,'purge',1000);
 assert.deepEqual(products[0],{deleted:true,archived:true,deletedAt:1000,name:'',cat:'',stock:{},price:0,cost:0,low:0});
 assert.equal(products.length,3);assert.equal(products[2].name,'Lait');assert.deepEqual(productManagementRows({products}).map(p=>p.i),[2]);
 assert.throws(()=>planProductBatch(products,{mode:'restore',items:[entry(products[0],0)]}));assert.equal(lines[0].name,'Biscuit');
 assert.match(server,/check\(p&&!p.deleted&&p.name===b.expectedName/);
 assert.match(server,/check\(p&&!p.archived&&/);
});
test('owner cannot target another company; staff denied even with sale permission; platform access authorized only for admin',async()=>{
 const fn=part(server,'async function productBatchAction','async function purgeCompany');
 let dbCalls=0,verified=0;
 const sql={begin:async()=>{dbCalls++;return {ok:true}}};
 const isPlatform=(actor,staff)=>actor===1&&!staff;
 const run=new Function('sql','isPlatform','confirmDeletionPassword',check+'const str=x=>x;'+fn+';return productBatchAction')(sql,isPlatform,async()=>{verified++});
 await assert.rejects(run(2,2,40,{mode:'trash',ref:'a'}),/réservée/);
 await assert.rejects(run(3,2,null,{mode:'trash',ref:'a'}),/réservée/);
 assert.equal(dbCalls,0);
 await run(2,2,null,{mode:'trash',ref:'a'});assert.equal(dbCalls,1);assert.equal(verified,0);
 await run(3,1,null,{mode:'purge',password:'test',ref:'b'});assert.equal(dbCalls,2);assert.equal(verified,1);
 assert.match(server,/if\(a==='productBatch'\)return productBatchAction\(id,id,s.staff,b\)/);
 assert.match(server,/if\(a==='platformProductBatch'\)return productBatchAction\(target,id,staff,b\)/);
 const credential=part(server,'async function confirmDeletionPassword','function productManagementRows');
 assert.match(credential,/throttle\('permanent-delete:'\+actor/);assert.match(credential,/Bun.password.verify\(password,account.pass\)/);
});
test('space purge scoped to target only; all dependent records are deleted in FK order under protected admin route',async()=>{
 const fn=part(server,'async function purgeCompany','async function platformAction'),purge=new Function(fn+';return purgeCompany')();
 const statements=[];const q=async(parts,...args)=>statements.push({sql:parts.join('?'),args});
 await purge(q,77,'company@example.test');
 assert.ok(statements.length>=20);
 for(const call of statements){assert.equal(call.args.length,1);assert.equal(call.args[0],call.sql.includes('bm_signup')?'company@example.test':77);assert.match(call.sql,/^delete from \w+ where (shop|id|email)=\?$/)}
 const idx=table=>statements.findIndex(x=>x.sql.startsWith('delete from '+table+' '));
 assert.ok(idx('bm_checkout')<idx('bm_documents'));assert.ok(idx('bm_document_payments')<idx('bm_documents'));assert.ok(idx('bm_documents')<idx('bm_partners'));assert.ok(idx('bm_staff_assignments')<idx('bm_staff'));assert.ok(idx('bm_contract')<idx('bm_staff'));assert.equal(idx('shops'),statements.length-1);assert.equal(idx('bm_audit'),-1);
 const platform=part(server,'async function platformAction','async function auditedApi');
 assert.match(platform,/check\(isPlatform\(id,staff\)/);assert.match(platform,/check\(!isPlatform\(target,null\)/);assert.match(platform,/b.confirmation==='SUPPRIMER ESPACE '\+target&&b.acknowledge===true/);
 assert.match(platform,/await confirmDeletionPassword\(id,b.password\)/);assert.match(platform,/check\(v.archived_at/);assert.match(platform,/return sql.begin\(async q=>\{/);
});
test('catalog UI exposes multi-select, trash, contextual actions only to responsible owner on management screens',()=>{
 const helpers=part(ui,'let catalogOwnerScope','function basket()');
 // Functions reference UI dependencies only when invoked, so the markup can be tested against a fixture.
 const esc=ui.match(/^const esc=.*$/m)[0],btn=ui.match(/^const btn=.*$/m)[0];
 const d={name:'Entreprise',products:sample(),currency:'CDF',staff:false};
 d.products.push({name:'Ancien',archived:true,stock:{0:4}});d.products.push({name:'',archived:true,deleted:true,stock:{}});
 const make=new Function('d','page',esc+'\n'+btn+'\nconst svg=()=>"";const money=n=>n+" CDF";const stock=p=>p.stock[0]||0;const productSearchBox=()=>"";const productSearchEmpty=()=>"";const scanControls=()=>"";let out="";const modal=s=>out=s;'+helpers+';return {catalog,productContextMenu,result:()=>out}');
 const owner=make(d,2),catalog=owner.catalog();assert.match(catalog,/Corbeille \(1\)/);assert.match(catalog,/data-catalog-check="0"/);assert.match(catalog,/data-product-context="0"/);assert.match(catalog,/data-act="productContext:0"/);assert.doesNotMatch(catalog,/Ancien/);owner.productContextMenu(0);assert.match(owner.result(),/Modifier \/ code-barres/);assert.match(owner.result(),/Mettre dans la corbeille/);assert.match(owner.result(),/Supprimer définitivement/);
 const staff=make({...d,staff:true},3);assert.doesNotMatch(staff.catalog(),/data-product-context|data-catalog-check|productContext:/);staff.productContextMenu(0);assert.equal(staff.result(),'');
 const pos=make(d,1);assert.doesNotMatch(pos.catalog(),/data-product-context|data-catalog-check/);
});
test('long press and desktop contextual click have actual handlers; movement cancels timer, staff cannot open context',()=>{
 const handlers=part(ui,'let productPress=null','document.onclick=e=>{');
 const events={},opened=[];let timer=null,permit=true;
 const document={addEventListener:(name,fn)=>{events[name]=fn}};
 const el={dataset:{productContext:'7'}},target={closest:()=>el};
 const make=new Function('document','productManagerAllowed','busy','dialog','productContextMenu','run','setTimeout','clearTimeout',handlers);
 make(document,()=>permit,false,{open:false},i=>opened.push(i),fn=>fn(),fn=>(timer=fn,1),()=>{timer=null});
 events.pointerdown({target,button:0,pointerId:1,clientX:10,clientY:10});assert.equal(typeof timer,'function');timer();assert.deepEqual(opened,[7]);
 events.pointerdown({target,button:0,pointerId:2,clientX:10,clientY:10});events.pointermove({pointerId:2,clientX:40,clientY:10});assert.equal(timer,null);
 let prevented=false;events.contextmenu({target,preventDefault(){prevented=true}});assert.equal(prevented,true);assert.deepEqual(opened,[7,7]);
 permit=false;events.pointerdown({target,button:0,pointerId:3,clientX:1,clientY:1});assert.equal(timer,null);
 assert.match(ui,/suppressProductClick\?\.i===Number\(product.dataset.productContext\)/);
});
