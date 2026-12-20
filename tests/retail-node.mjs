import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const raw=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n');
const ui=JSON.parse(raw[1].slice(9)),server=raw.slice(2).join('\n');
const between=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const esc=ui.match(/^const esc=.*$/m)[0],btn=ui.match(/^const btn=.*$/m)[0];
const productHelpers=between(server,'function productCode(','const hash=');
const check="const check=(ok,msg='Invalid')=>{if(!ok)throw Error(msg)};const str=v=>v.trim();const num=n=>n;";
const {productCode,uniqueProductCode,canArchiveProduct,product}=new Function(check+productHelpers+';return {productCode,uniqueProductCode,canArchiveProduct,product}')();
test('leading-zero barcodes preserved; duplicate code and stock-bearing archive blocked',()=>{
 assert.equal(productCode(' 0123456789012 '),'0123456789012');
 assert.equal(productCode(undefined),'');
 assert.throws(()=>productCode('code with spaces'));
 assert.throws(()=>productCode('<script>'));
 const p=product({name:'Biscuit',cat:'Alimentation',barcode:'00123',cost:20,price:50,low:2,qty:100},0);
 assert.equal(p.barcode,'00123');assert.equal(p.stock[0],100);
 assert.throws(()=>uniqueProductCode([{barcode:'00123',archived:true}],'00123'));
 uniqueProductCode([p],'00123',0);assert.equal(canArchiveProduct(p),false);
 assert.equal(canArchiveProduct({stock:{0:0,1:2}}),false);
 assert.equal(canArchiveProduct({stock:{0:0,1:0}}),true);
 assert.match(server,/check\(!s.staff,'Seul le responsable/);
 assert.match(server,/p\.archived=true/);
 assert.match(server,/p&&!p\.archived&&/);
 assert.doesNotMatch(server,/d\.products\.splice\(/);
});
test('instant search matches name, category, accented variants and exact barcode; excludes irrelevant stock label',()=>{
 const functions=between(ui,'function normalizeProductSearch','function scanControls');
 const {productMatches,filterProducts}=new Function(functions+';return {productMatches,filterProducts}')();
 const products=[{name:'Biscuit',cat:'Alimentation',barcode:'012345'},{name:'Café moulu',cat:'Épicerie',barcode:'0999'},{name:'Biscuit ancien',archived:true}];
 assert.equal(productMatches(products[0],'St'),false);
 assert.equal(productMatches(products[0],'bis ALIM'),true);
 assert.equal(productMatches(products[1],'cafe epicerie'),true);
 assert.equal(productMatches(products[0],'012345'),true);
 const elems=products.map((p,i)=>({dataset:{productIndex:String(i)},hidden:false})),count={},empty={};
 const scope={querySelectorAll:()=>elems,querySelector:s=>s.includes('count')?count:empty};
 const apply=new Function('d','input',functions+';filterProducts(input)');
 apply({products},{value:'st',closest:()=>scope});assert.deepEqual(elems.map(e=>e.hidden),[true,true,true]);assert.equal(empty.hidden,false);
 apply({products},{value:'bis',closest:()=>scope});assert.deepEqual(elems.map(e=>e.hidden),[false,true,true]);assert.equal(empty.hidden,true);
 assert.match(count.textContent,/1 produit/);
});
test('point-of-sale scanner adds one or many products to same cart; unique quantity and bounded stock',()=>{
 const helper=between(ui,'function codeIndex','function catalog')+between(ui,'function addToCart','let scanSession');
 const d={products:[{name:'Biscuit',barcode:'001',stock:{0:4}},{name:'Café',barcode:'002',stock:{0:3}},{name:'Ancien',barcode:'003',archived:true}]};
 const cart={},field={focus(){this.focused=true},value:'001'};
 const {addScannedCode,codeIndex,addToCart}=new Function('d','cart','field',"const stock=p=>p.stock[0];const updateBasket=()=>{};const warn=()=>{};const $=()=>field;"+helper+';return {addScannedCode,codeIndex,addToCart}')(d,cart,field);
 addScannedCode('001');addScannedCode('001');addScannedCode('002');assert.deepEqual(cart,{0:2,1:1});
 assert.equal(codeIndex(d.products,'1'),-1);assert.equal(codeIndex(d.products,'003'),-1);assert.throws(()=>addScannedCode('unknown'));assert.throws(()=>addToCart(0,3));assert.equal(field.value,'');
 assert.equal(field.focused,true);
 assert.match(server,/new Set\(b.lines.map\(l=>l.i\)\).size===b.lines.length/);
});
test('only agents explicitly granted sale + stock may access sale; price disclosure limited; own receipts only',()=>{
 const helper=between(server,'function profileRights','function mailContent');
 const {profileRights,stockRight,staffInventory}=new Function('siteActive',helper+';return {profileRights,stockRight,staffInventory}')(()=>true);
 assert.equal(stockRight({stock:true},'sale'),false);assert.equal(stockRight({sale:true},'sale'),false);assert.equal(stockRight({stock:true,sale:true},'sale'),true);
 assert.equal(profileRights({perm_sale:true}).sale,true);
 assert.equal(stockRight({stock:true,sale:true},'productArchive'),false);
 const d={currency:'CDF',identity:{address:'Adresse',manager:'Responsable',signature:'secret'},products:[{name:'P',cat:'C',price:500,cost:30,barcode:'001',stock:{0:3,1:9}}],sites:['A','B']};
 const ordinary=staffInventory(d,{stock:true},[0]),cashier=staffInventory(d,{stock:true,sale:true},[0]);
 assert.equal(ordinary.products[0].price,undefined);assert.equal(cashier.products[0].price,500);assert.equal(cashier.products[0].cost,undefined);assert.deepEqual(cashier.products[0].stock,{0:3});
 assert.equal(cashier.identity.signature,undefined);
 assert.match(server,/e\?\.a==='sale'&&\(!staff\|\|e.operator_id===staff\)/);
 assert.match(server,/stockRight\(m.permissions,'sale'\).*permittedSites/);
});
test('lists render full header and scrollable table; receipts contain both labeled copies and all line amounts',()=>{
 const helper=between(ui,'function tableList','function patientLink')+between(ui,'function receiptCopies','function siteReceiptAddress')+between(ui,'function receipt(e)','async function refresh');
 const d={sites:['Magasin'],name:'ERP Test',currency:'CDF',logo:'',identity:{}};
 const f=new Function('d',esc+'\n'+btn+'\nconst docHead=t=>"<h2>"+t+"</h2>";const date=()=>"20/12/2026";const money=n=>n/100+" CDF";const types={sale:"Vente"};const identityHeader=()=>"";const identityFooter=()=>"";const siteReceiptAddress=()=>"";let output="";const modal=s=>output=s;'+helper+';return {tableList,receipt,result:()=>output}')(d);
 const list=f.tableList('Stock',['Produit','Catégorie','Prix','Disponible','Seuil'],[['Produit long','Alimentation','500 CDF',100,3]]);
 assert.ok(list.indexOf('<h2>Stock</h2>')<list.indexOf('doc-table-scroll'));assert.match(list,/scope="col">Disponible/);assert.match(list,/Produit long/);
 f.receipt({a:'sale',seq:42,site:0,date:Date.now(),note:'Espèces',total:130000,lines:[{name:'Biscuit',qty:2,price:50000},{name:'Café',qty:1,price:30000}],cash_register:'001',operator_name:'Agent test'});
 const out=f.result();assert.equal((out.match(/Biscuit/g)||[]).length,2);assert.equal((out.match(/Café/g)||[]).length,2);assert.equal((out.match(/1000 CDF/g)||[]).length,2);assert.match(out,/EXEMPLAIRE CLIENT/);assert.match(out,/EXEMPLAIRE ENTREPRISE/);assert.match(out,/thermal80/);assert.match(out,/thermal58/);assert.match(out,/receipt-short/);
 assert.match(ui,/min-height:134mm/);assert.match(ui,/receipt-long\.print-a4/);
});
test('closed period confirmation persists, notifies owner once and retries unconfirmed mail',async()=>{
 const funcs=between(server,'async function reportStatus','async function recordAction');
 const states=new Map(),sent=[];
 let fail=false;
 const sql=async(parts,...args)=>{
  const q=parts.join('?');
  if(q.includes('from bm_closures'))return [{end_day:'2026-11-30'}];
  const [id,site,kind,start]=q.startsWith('update')&&q.includes('sent_at=case')?args.slice(2):args;
  const key=[id,site,kind,start].join(':');
  if(q.includes('select confirmed_at'))return states.has(key)?[{confirmed_at:'now',mail_status:states.get(key)}]:[];
  if(q.includes('insert into bm_report_confirmations')){if(!states.has(key))states.set(key,'pending');return []}
  if(q.includes("set mail_status='sending'")){if(['pending','failed'].includes(states.get(key))){states.set(key,'sending');return [{shop:id}]}return []}
  if(q.includes('sent_at=case')){states.set(key,args[0]);return []}
  throw Error(q);
 };
 sql.begin=fn=>fn(sql);
 const send=async(email,subject,body)=>{sent.push({email,subject,body});if(fail)throw Error('mock transient failure')};
 const {confirmClosedReport}=new Function('sql','sendMailMessage',check+"const mailReady=true,publicOrigin='https://erpvirgile.com',kinDay=()=> '2026-12-20',periodStart=()=> '2026-12-01';"+funcs+';return {confirmClosedReport}')(sql,send);
 const shop={sites:['Magasin A','Magasin B']},email='owner@example.test';
 const first=await confirmClosedReport(1,0,'month','2026-11-01',shop,email);assert.equal(first.mail_status,'sent');
 await confirmClosedReport(1,0,'month','2026-11-01',shop,email);assert.equal(sent.length,1);assert.equal(sent[0].email,email);assert.match(sent[0].subject,/mensuel/);
 fail=true;const failed=await confirmClosedReport(1,1,'month','2026-11-01',shop,email);assert.equal(failed.mail_status,'failed');
 fail=false;const retry=await confirmClosedReport(1,1,'month','2026-11-01',shop,email);assert.equal(retry.mail_status,'sent');assert.equal(sent.length,3);
 await assert.rejects(confirmClosedReport(1,0,'month','2026-12-01',shop,email));assert.equal(sent.length,3);
 for(const k of ['journalier','hebdomadaire','mensuel','annuel'])assert.match(funcs,new RegExp(k));
});
