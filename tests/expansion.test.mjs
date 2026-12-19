import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const file=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n')
const ui=JSON.parse(file[1].slice(9)),src=file.slice(2).join('\n')
const hash=x=>createHash('sha256').update(x).digest('hex')
const check=(ok,msg)=>{if(!ok)throw new Error(msg,{cause:400})}
const fixture=()=>{
 const challenges=new Map(),emails=new Map()
 const sql=async(q,...v)=>{
  const x=q.join('?').trim()
  if(x.startsWith('create table')||x.includes('expires<=now()')||x.startsWith('select id from shops'))return []
  if(x.startsWith('insert into bm_challenges')){challenges.set(v[0],v[1]);return []}
  if(x.startsWith('delete from bm_challenges')){const a=challenges.get(v[0]);challenges.delete(v[0]);return a?[{answer:a}]:[]}
  if(x.startsWith('insert into bm_signup')){emails.set(v[0],{digest:v[1],nonce:v[2],attempts:0,verified:null});return []}
  if(x.startsWith('update bm_signup set attempts')){const r=emails.get(v[0]);if(r&&r.attempts<5&&!r.verified){r.attempts++;return [r]}return []}
  if(x.startsWith('update bm_signup set verified')){const r=emails.get(v[1]);if(r&&r.nonce===v[2]&&!r.verified){r.verified=v[0];return [{email:v[1]}]}return []}
  throw Error('Unexpected SQL: '+x)
 }
 const code=src.slice(src.indexOf('const localMode='),src.indexOf('async function contact('))
 const source=new Function('Bun','sql','hash','check','reply','throttle','googleCaptcha','address','mailReady',code+';return {challenge,human,signupStart,signupVerify}')({env:{ERP_LOCAL_MODE:'1',ERP_LOCAL_SIGNUP_CODE:'123456'}},sql,hash,check,x=>x,()=>{},false,x=>x,false)
 const req={headers:{get:()=>null}}
 return {source,req,emails}
}
test('one-use anti-robot challenge is validated and consumed',async()=>{
 const {source,req}=fixture(),c=await source.challenge(req)
 const answer=c.question.split(' + ').reduce((a,b)=>a+Number(b),0)
 const data={challenge:c.id,answer,human:true}
 await source.human(req,data)
 let blocked=false;try{await source.human(req,data)}catch{blocked=true}expect(blocked).toBe(true)
})
test('signup requires a challenge and a correct expiring-code proof',async()=>{
 const {source,req,emails}=fixture(),email='a@example.org',c=await source.challenge(req)
 await source.signupStart(req,{email,challenge:c.id,answer:c.question.split(' + ').reduce((a,b)=>a+Number(b),0),human:true})
 let blocked=false;try{await source.signupVerify(req,{email,code:'000000'})}catch{blocked=true}
 expect(blocked).toBe(true)
 const proof=await source.signupVerify(req,{email,code:'123456'})
 expect(proof.token.length).toBe(72)
 expect(emails.get(email).verified).toBe(hash(proof.token))
 blocked=false;try{await source.signupVerify(req,{email,code:'123456'})}catch{blocked=true}
 expect(blocked).toBe(true)
 expect(src).toContain('delete from bm_signup where email=')
})
test('payment keys are tenant-specific and confirmation never writes ledger directly',()=>{
 const code=src.slice(src.indexOf('const malipoKey='),src.indexOf('const swSource='))
 expect(code).toContain("MALIPO_API_KEY_SHOP_")
 expect(code).toContain('where shop=')
 expect(code).toContain('Idempotency-Key')
 expect(code).toContain("result.id===attempt.session_id")
 expect(code).toContain("status==='completed'&&!sandbox")
 expect(code).not.toContain('insert into ledger')
})
test('public offline shell never caches API responses and local endpoint stays loopback',()=>{
 expect(src).toContain("hostname:localMode?'127.0.0.1':'0.0.0.0'")
 expect(src).toContain("e.request.method!=='GET'")
 expect(src).toContain('!assets.includes(u.pathname+u.search)')
 expect(src).toContain("u.pathname==='/sitemap.xml'")
 expect(ui).toContain('generalScope')
 expect(ui).toContain('requestReport')
 expect(ui).toContain('signupStart')
 expect(ui).toContain('supportInbox')
})

test('production design and videos survive reconciliation with consolidated filters',()=>{
 const html=JSON.parse(file[0].slice(11))
 expect(html).toContain('id="boot"')
 expect(ui).toContain('function identityMark()')
 expect(ui).toContain('function watchClip(i)')
 expect(ui).toContain('function animateFigures()')
 expect(ui).toContain('if(inGeneral(x.site))map.set')
 expect(ui).toContain('weekView()')
 expect(ui).toContain('stockMeter(true)')
 expect(src).toContain('/videos/guide-mobile.mp4')
 expect(src).toContain('bm_video_20261219')
 expect(src).toContain("media-src 'self' blob:")
 expect(src).toContain('https://erpvirgile.com')
})
