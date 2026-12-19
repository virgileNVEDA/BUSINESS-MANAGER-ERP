import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
const code=readFileSync(new URL('../server.mjs',import.meta.url),'utf8')
const backend=code.split('\n').slice(2).join('\n')
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor
const boot=new AsyncFunction('Bun','fetch','html','js',backend+'\nreturn {address,staffInventory,profileRights,stockRight,mailContent,dispatchLink,redeem}')
async function fixture(){
 let serve,data={sites:['A','B','C'],siteDetails:[{},{},{active:false}],products:[{name:'Papier',cat:'Bureau',cost:100,price:220,stock:{0:12,1:2}}]}
 const log=[],links=new Map(),m={id:8,enabled:true,site_scope:0,login:'agent',permissions:{stock:true,transfer:true}}
 let mailed,changed=false
 const sql=async(q,...args)=>{
  const text=q.join('?').trim()
  if(/^(create|alter|DO)/i.test(text))return []
  if(text.startsWith('select shop,staff from sessions'))return [{shop:7,staff:8}]
  if(text.startsWith('select 1 from bm_staff'))return [{}]
  if(text.startsWith('select data from shops'))return [{data:JSON.stringify(data)}]
  if(text.startsWith('select verified'))return [{verified:changed}]
  if(text.startsWith('select')&&text.includes('from bm_staff'))return [m]
  if(text.startsWith('update bm_staff set verified'))changed=true
  if(text.startsWith('update shops set data'))data=JSON.parse(args[0])
  if(text.startsWith('select seq from ledger'))return log.filter(x=>x.ref===args[1])
  if(text.startsWith('insert into ledger')){log.push({...JSON.parse(args[2]),ref:args[1],seq:1});return [{seq:1}]}
  if(text.startsWith('insert into bm_mail_links')){const [digest,shop,member,email,purpose]=args;links.set(digest,{shop,member,email,purpose})}
  if(text.startsWith('select * from bm_mail_links'))return [links.get(args[0])]
  if(text.startsWith('delete from bm_mail_links where digest'))return links.delete(args[0])?[{}]:[]
  return []
 }
 sql.begin=fn=>fn(sql)
 const mocked={env:{BREVO_API_KEY:'stub'},sql,serve:s=>serve=s,CryptoHasher:class {update(x){this.x=x;return this}digest(){return 'test:'+this.x}},password:{hash:async()=> 'stored'}}
 const ui=await boot(mocked,async(url,o)=>{mailed=JSON.parse(o.body);return {ok:true,json:async()=>({messageId:'example'})}},'','')
 const action=async b=>serve.fetch(new Request('https://example.org/api',{method:'POST',headers:{host:'example.org',origin:'https://example.org','content-type':'application/json',cookie:'bm=abc'},body:JSON.stringify(b)}))
 return {ui,m,log,action,data:()=>data,mail:()=>mailed,changed:()=>changed}
}
test('stock rights isolate source stock, forbid unrelated actions and record one transfer',async()=>{
 const f=await fixture(),b={action:'transfer',site:0,to:1,lines:[{i:0,qty:5}],note:'Envoi A vers B',ref:'ticket1'}
 const info=f.ui.staffInventory(f.data(),f.m.permissions,[0])
 expect(info.products[0].stock).toEqual({0:12})
 expect(info.products[0].cost).toBe(undefined)
 expect(info.destinations).toEqual(['A','B',''])
 for(const patch of [{site:1,to:0},{to:2},{to:0},{action:'count'},{action:'in'},{action:'sale'},{action:'expense'},{action:'cashin'},{action:'cashopening'},{action:'cashreconcile'},{action:'settings'},{lines:[{i:0,qty:13}]}]){
  expect((await f.action({...b,...patch})).status).toBe(400)
 }
 expect(f.log.length).toBe(0)
 expect((await f.action(b)).status).toBe(200)
 expect((await f.action(b)).status).toBe(200)
 expect(f.log.length).toBe(1)
 expect(f.log[0].operator_id).toBe(8)
 expect(f.data().products[0].stock).toEqual({0:7,1:7})
 f.m.permissions.transfer=false
 expect((await f.action({...b,ref:'ticket2'})).status).toBe(400)
})
test('mail validation, branded activation template and one-time consumption',async()=>{
 const f=await fixture()
 expect(f.ui.address(' A@EXAMPLE.ORG ')).toBe('a@example.org')
 for(const email of ['bad@','..@a.org','a\nb@domain.org','a@bad..org']){
  let blocked=false
  try{f.ui.address(email)}catch{blocked=true}
  expect(blocked).toBe(true)
 }
 await f.ui.dispatchLink(7,8,'agent@example.org','activate')
 expect(f.mail().subject).toContain('Activer')
 expect(f.mail().htmlContent).toContain('30 minutes')
 const token=f.mail().textContent.match(/activate\/([a-f0-9-]+)/)[1]
 const req={token,purpose:'activate',password:'mot de passe de démonstration'}
 expect((await f.ui.redeem(req)).status).toBe(200)
 expect(f.changed()).toBe(true)
 let blocked=false
 try{await f.ui.redeem(req)}catch{blocked=true}
 expect(blocked).toBe(true)
})
