import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('../server.mjs',import.meta.url),'utf8')
const code=source.split('\n').slice(2).join('\n')
const ui=JSON.parse(source.split('\n')[1].slice(9))
const part=(a,b)=>code.slice(code.indexOf(a),code.indexOf(b,code.indexOf(a)))
const helpers=part('const siteActive=','function saveListing')+part('function str(','async function staffScope')+part('const supplyActions=','function staffInventory')
const make=new Function('sql','reply',helpers+';return {stockRequestAction,branchStockPolicy,supplyRight,moveRequestedStock,ensureNoSupplyTransit}')
function fixture(){
 let data={sites:['Principal','Nord','Sud'],siteDetails:[{},{},{}],products:[{name:'Papier',stock:{0:20,1:2,2:0}},{name:'Stylo',stock:{0:5,1:0}}]}
 const requests=[],ledger=[]
 const member={enabled:true,assigned:true,scope_sites:[1],permissions:{stock:true,supply:true},full_name:'Agent Nord'}
 const sql=async(parts,...values)=>{
  const q=parts.join('?').trim()
  if(q.startsWith('select data from shops'))return [{data:JSON.stringify(data)}]
  if(q.startsWith('select enabled,assigned'))return [member]
  if(q.startsWith('select id,site,status'))return requests.filter(r=>r.shop===values[0]&&(values[1]===0||r.site===values[2]))
  if(q.startsWith('insert into bm_stock_requests')){const [shop,site,ref,lines,note,requested_by]=values;if(requests.some(r=>r.shop===shop&&r.ref===ref))return [];const r={id:requests.length+1,shop,site,ref,lines:JSON.parse(lines),note,requested_by,status:'pending'};requests.push(r);return [{id:r.id}]}
  if(q.startsWith('select id,site,lines,note'))return requests.filter(r=>r.shop===values[0]&&r.ref===values[1])
  if(q.startsWith('select * from bm_stock_requests'))return requests.filter(r=>r.shop===values[0]&&r.id===values[1])
  if(q.startsWith('select lines from bm_stock_requests'))return requests.filter(r=>r.shop===values[0]&&r.status==='dispatched')
  if(q.startsWith('update bm_stock_requests')){const status=q.match(/status='(\w+)'/)[1],r=requests.find(r=>r.shop===values.at(-2)&&r.id===values.at(-1));r.status=status;if(status==='rejected')r.reason=values[0];return []}
  if(q.startsWith('insert into ledger')){ledger.push(JSON.parse(values[2]));return []}
  if(q.startsWith('update shops set data')){data=JSON.parse(values[0]);return []}
  throw Error('Unexpected SQL '+q)
 }
 sql.begin=fn=>fn(sql)
 return {api:make(sql,x=>x),member,requests,ledger,data:()=>data,sql}
}
test('secondary cannot create products or directly increase stock or transfer out; primary remains allowed',()=>{
 const {api}=fixture()
 for(const a of ['product','in','transfer']){assert.throws(()=>api.branchStockPolicy(a,1));assert.doesNotThrow(()=>api.branchStockPolicy(a,0))}
 assert.doesNotThrow(()=>api.branchStockPolicy('sale',1))
 assert.match(code,/a==='count'&&site!==0\)check\(n<=old/)
 assert.match(code,/branchStockPolicy\(a,site\)/)
 assert.match(ui,/site===0\?btn\('\+ Ajouter un produit'/)
 assert.match(ui,/site!==0&&\(a!=='count'\|\|Number\(b.qty\)>stock\(p\)\)/)
})
test('permissions and branch scope protect creation, review and receipt; dispatch and receipt are idempotent',async()=>{
 const f=fixture(),{stockRequestAction:act}=f.api
 const b={site:1,ref:'request-one',lines:[{i:0,name:'Papier',qty:7},{i:1,name:'Stylo',qty:2}],note:'Réassort'}
 await assert.rejects(act('stockRequestCreate',{...b,site:2},1,8))
 await assert.rejects(act('stockRequestCreate',{...b,site:0},1,null))
 f.member.permissions={stock:true,supply:false,transfer:true}
 await assert.rejects(act('stockRequestCreate',b,1,8))
 f.member.permissions={stock:true,supply:true}
 const r=await act('stockRequestCreate',b,1,8)
 assert.equal((await act('stockRequestCreate',b,1,8)).id,r.id)
 assert.equal(f.requests.length,1)
 assert.deepEqual(f.data().products[0].stock,{0:20,1:2,2:0})
 assert.equal((await act('stockRequestList',{site:2},1,null)).requests.length,0)
 await assert.rejects(act('stockRequestDispatch',{site:1,id:r.id},1,8))
 await assert.rejects(act('stockRequestDispatch',{site:0,id:r.id},2,null))
 await assert.rejects(act('stockRequestReceive',{site:1,id:r.id},1,8))
 await act('stockRequestDispatch',{site:0,id:r.id},1,null)
 await act('stockRequestDispatch',{site:0,id:r.id},1,null)
 assert.deepEqual(f.data().products[0].stock,{0:13,1:2,2:0})
 assert.deepEqual(f.data().products[1].stock,{0:3,1:0})
 await assert.rejects(f.api.ensureNoSupplyTransit(f.sql,1,[0]))
 await assert.rejects(act('stockRequestReceive',{site:2,id:r.id},1,null))
 await act('stockRequestReceive',{site:1,id:r.id},1,8)
 await act('stockRequestReceive',{site:1,id:r.id},1,8)
 assert.deepEqual(f.data().products[0].stock,{0:13,1:9,2:0})
 assert.deepEqual(f.data().products[1].stock,{0:3,1:2})
 assert.deepEqual(f.ledger.map(e=>e.a),['supplyDispatch','supplyReceipt'])
 await f.api.ensureNoSupplyTransit(f.sql,1,[0])
})
test('insufficient stock causes no partial mutation; refusal excludes later receipt',async()=>{
 const f=fixture(),{stockRequestAction:act}=f.api
 const {id}=await act('stockRequestCreate',{site:1,ref:'request-two',lines:[{i:0,name:'Papier',qty:3},{i:1,name:'Stylo',qty:40}]},1,8)
 await assert.rejects(act('stockRequestDispatch',{site:0,id},1,null))
 assert.equal(f.data().products[0].stock[0],20)
 assert.equal(f.requests[0].status,'pending')
 await act('stockRequestReject',{site:0,id,reason:'Stock insuffisant'},1,null)
 assert.equal(f.requests[0].status,'rejected')
 await assert.rejects(act('stockRequestReceive',{site:1,id},1,8))
 assert.equal(f.ledger.length,0)
})
