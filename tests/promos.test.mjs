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

test('partner cards exclude private fields and only accept brand profile links',async()=>{
 const check=v=>{if(!v)throw Error('invalid')}
 const logo='data:image/jpeg;base64,/9j/2Q=='
 const sql=async q=>{
  expect(q[0]).toContain("data::jsonb->'listed'='true'")
  return [{name:'Shop',logo,activity:'Boutique',intro:'Papier',email:'private',identity:{stamp:'private'}},{name:'Hidden',logo:''}]
 }
 const {directory,saveListing,staffContacts}=new Function('sql','check',source.slice(source.indexOf('function saveListing'),source.indexOf('function str(v)'))+';return {directory,saveListing,staffContacts}')(sql,check)
 expect(await directory()).toEqual([{name:'Shop',logo,activity:'Boutique',intro:'Papier'}])
 const data={identity:{stamp:'private',phone:'123',official_email:'shop@example.org'}}
 saveListing(data,{listed:true,intro:' Papier ','social_wa.me':'https://wa.me/243123'})
 expect(data.listed).toBe(true)
 expect(JSON.stringify(staffContacts(data))).not.toContain('private')
 let denied=false
 try{saveListing(data,{listed:true,intro:'','social_wa.me':'https://wa.me.example.org/123'})}catch{denied=true}
 expect(denied).toBe(true)
 saveListing(data,{listed:false,intro:''})
 expect(data.listed).toBe(false)
 expect(data.socials).toEqual({})
})
test('tenant footer, partner details and desktop navigation',()=>{
 const ui=new Function('document','crypto',js.split('document.onclick=')[0]+';return {businessFooter,partnerCard,desktopMenu,fields:shop=>{d=shop;return listingFields()}}')({querySelector:()=>null},{randomUUID:()=>''})
 const foot=ui.businessFooter({name:'Shop',email:'private',identity:{phone:'+243 123',official_email:'shop@example.org'},socials:{'wa.me':'https://wa.me/243123'}})
 for(const item of ['tel:+243123','mailto:shop@example.org','https://wa.me/243123'])expect(foot).toContain(item)
 expect(foot).not.toContain('private')
 expect(ui.businessFooter({name:'Other'})).not.toContain('243123')
 expect(ui.partnerCard({name:'A',intro:'<test>'})).toContain('&lt;test&gt;')
 expect(ui.fields({})).toContain('name="listed" checked')
 expect(ui.fields({logo:'existing'})).not.toContain('name="listed" checked')
 expect(ui.desktopMenu).toContain('sector:8')
})
test('partner strip moves with one shop, loops with many, pauses and opens the chosen shop',async()=>{
 for(const many of [false,true]){
  let opened=false
  const group={offsetWidth:many?510:140,cloneNode:()=>({setAttribute(){},children:[]})}
  const track={classList:{toggle:(k,v)=>track[k]=v},firstElementChild:group,style:{},children:[group],append:x=>track.children.push(x)}
  const strip={firstElementChild:track,clientWidth:320,classList:{toggle:(k,v)=>strip[k]=v}}
  const pause={},box={isConnected:true,querySelector:s=>s==='.logos'?strip:pause}
  const dialog={showModal:()=>{opened=true}}
  const doc={querySelector:s=>s==='#directory'?box:s==='dialog'?dialog:{}}
  const mount=new Function('document','crypto','fetch','matchMedia',js.split('document.onclick=')[0]+';return mountDirectory')(doc,{randomUUID:()=>''},async()=>({ok:true,json:async()=>many?[{name:'Shop'},{name:'B',intro:'Impression'}]:[{name:'A',intro:'Impression'}]}),()=>({matches:false}))
  await mount()
  expect(track.drift).toBe(!many)
  expect(track.children.length).toBe(many?2:1)
  expect(parseFloat(track.style.animationDuration)>0).toBe(true)
  expect(strip.stopped).toBe(false)
  pause.onclick()
  expect(strip.stopped).toBe(true)
  strip.onclick({target:{closest:()=>({dataset:{partner:many?'1':'0'}})}})
  expect(opened).toBe(true)
  expect(dialog.innerHTML).toContain('Impression')
 }
})
test('branches and agents collapse independently and PVC has photo, QR and two exact pages',()=>{
 const agent={id:1,full_name:'A & B',photo:'data:image/jpeg;base64,/9j/2Q==',role_name:'Gestionnaire',site_scope:0}
 const sample={name:'Société',sites:['Site 1','Site 2'],siteDetails:[{manager:'Responsable 1'}],team:[agent],shopId:1}
 const ui=new Function('document','crypto','sample',js.split('document.onclick=')[0]+';d=sample;return {teamPanel,branchPanel,staffCard,pvcFile,badgeQR}')({querySelector:()=>null,createElement:()=>({getContext:()=>({measureText:()=>({width:10})})})},{randomUUID:()=>''},sample)
 for(const [html,n] of [[ui.teamPanel(),1],[ui.branchPanel(),2]]){
  expect(html.split('<details class="fold"').length).toBe(n+1)
  expect(html).toContain('</summary>')
  expect(html).toContain('class="ops"')
  expect(html).not.toContain(' open>')
 }
 const card=ui.staffCard(agent)
 expect(card).toContain('A &amp; B')
 expect(card).toContain(agent.photo)
 expect(card).toContain('AG-0001-00001')
 expect(card.split('class="pvc"').length).toBe(3)
 expect(card).toContain(ui.badgeQR('AG-0001-00001'))
 expect(ui.staffCard({...agent,photo:''})).toContain('PHOTO AGENT')
 const pdf=new TextDecoder().decode(ui.pvcFile(['a','b']))
 expect(pdf).toContain('/Count 2')
 expect(pdf.split('/MediaBox [0 0 242.64567 153.01417]').length).toBe(3)
})
