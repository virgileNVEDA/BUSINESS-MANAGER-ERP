import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('../server.mjs',import.meta.url),'utf8')
const js=JSON.parse(source.split('\n')[1].slice(9))
test('home, assistance, sign in and admin visibility',()=>{
 const root={}
 const client=new Function('document','crypto',js.split('document.onclick=')[0]+';return {landing,auth,team:admin=>{d={admin,team:[]};return teamPanel()}}')({querySelector:q=>q==='#root'?root:null,querySelectorAll:()=>[]},{randomUUID:()=>'demo'})
 client.landing()
 expect(root.innerHTML).toContain('id="promos"')
 expect(root.innerHTML).toContain('tel:+243821573199')
 const checkNetworks=()=>{
  expect(root.innerHTML).toContain('</nav></div><div role="contentinfo"')
  expect(source).toContain('.networks{position:sticky;bottom:0;display:flex;flex-flow:row nowrap;justify-content:center;')
  const footer=root.innerHTML.split('role="contentinfo"')[1].split('</div>')[0]
  expect(footer).not.toContain('https://')
  expect(root.innerHTML.split('class="networks"').length).toBe(2)
  expect(root.innerHTML.split('class="network ').length).toBe(7)
  expect(root.innerHTML.split('class="networks"')[1].split('</nav>')[0].split('<svg').length).toBe(7)
  expect(root.innerHTML).not.toContain('social-float')
 }
 checkNetworks()
 client.auth(true)
 checkNetworks()
 expect(root.innerHTML).toContain('Connexion à mon espace')
 expect(root.innerHTML).toContain('mailto:nvedamangbauvirgile@gmail.com')
 expect(client.team(false)).not.toContain('promoAdmin')
 expect(client.team(true)).toContain('promoAdmin')
})
test('public directory excludes deleted defaults and serves new images first',async()=>{
 const fn=new Function('sql','Bun',source.slice(source.indexOf('const seedTitles'),source.indexOf('await sql`create table if not exists shops'))+';return publicSlides')
 const list=fn(q=>q[0].includes('hidden')?[{id:-2}]:[{id:7,title:'Test'}],{env:{ERP_POSTER_0_0:'a',ERP_POSTER_1_0:'b',ERP_POSTER_2_0:'c',ERP_POSTER_3_0:'d'}})
 expect((await list()).map(x=>x.id)).toEqual([7,-1,-3,-4])
})
test('admin permission and image validation precede writes',async()=>{
 const code=source.slice(source.indexOf("if(a==='promoAdd'||"),source.lastIndexOf("if(a==='overview')"))
 const action=new Function('admin','a','b','check','str','sql','reply','return (async()=>{'+code+'})()')
 const check=x=>{if(!x)throw Error('denied')}
 const writes=[]
 const sql=(q,...v)=>{writes.push(q[0]);return [{n:0}]}
 sql.begin=fn=>fn(sql)
 async function run(admin,a,b){return action(admin,a,b,check,String,sql,x=>x)}
 for(const [admin,a,b] of [[false,'promoAdd',{}],[false,'promoDelete',{id:1}],[true,'promoAdd',{title:'X',image:'bad'}]]){
  let denied=false;try{await run(admin,a,b)}catch(e){denied=e.message==='denied'}expect(denied).toBe(true)
 }
 expect(writes.length).toBe(0)
 await run(true,'promoAdd',{title:'Exemple',image:'data:image/jpeg;base64,/9j/2Q=='})
 await run(true,'promoDelete',{id:-1})
 await run(true,'promoDelete',{id:2})
 expect(writes.join(' ')).toContain('insert into bm_promos')
 expect(writes.join(' ')).toContain('insert into bm_hidden_promos')
 expect(writes.join(' ')).toContain('delete from bm_promos')
})
