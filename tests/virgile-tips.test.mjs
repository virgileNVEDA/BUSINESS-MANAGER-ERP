import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const raw=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n')
const client=JSON.parse(raw[1].slice(9)),html=JSON.parse(raw[0].slice(11))
const start=client.indexOf('function createVirgileTipCycle('),end=client.indexOf('const virgileChat=(()=>{',start)
const {createVirgileTipCycle,virgileTipPhrases}=new Function(client.slice(start,end)+';return {createVirgileTipCycle,virgileTipPhrases}')()
function fixture(){
 let now=0,serial=0,allowed=true,shown=null,phase='hidden'
 const timers=new Map(),events=[]
 const cycle=createVirgileTipCycle({enabled:()=>allowed,phrases:()=>['A','B','C','D','E','F'],show:text=>{assert.equal(shown,null);shown=text;phase='enter';events.push(['show',text,now])},fade:()=>{phase='leave';events.push(['fade',shown,now])},hide:()=>{shown=null;phase='hidden';events.push(['hide',now])},schedule:(fn,delay)=>{const id=++serial;timers.set(id,{fn,at:now+delay});return id},cancel:id=>timers.delete(id)})
 function advance(ms){const target=now+ms;for(;;){const next=[...timers.entries()].sort((a,b)=>a[1].at-b[1].at)[0];if(!next||next[1].at>target)break;const [id,t]=next;timers.delete(id);now=t.at;t.fn()}now=target}
 return {cycle,advance,timers,events,shown:()=>shown,phase:()=>phase,allow:v=>{allowed=v;cycle.sync()}}
}
test('six tips show individually, remain readable for ten seconds, fade and pause before the next',()=>{
 const f=fixture();f.cycle.sync();f.cycle.sync();assert.equal(f.timers.size,1)
 f.advance(1799);assert.equal(f.shown(),null);f.advance(1);assert.equal(f.shown(),'A')
 f.advance(10419);assert.equal(f.phase(),'enter');f.advance(1);assert.equal(f.phase(),'leave')
 f.advance(349);assert.equal(f.shown(),'A');f.advance(1);assert.equal(f.shown(),null)
 f.advance(1799);assert.equal(f.shown(),null);f.advance(1);assert.equal(f.shown(),'B')
 f.advance(5*(10420+350+1800))
 assert.deepEqual(f.events.filter(x=>x[0]==='show').map(x=>x[1]),['A','B','C','D','E','F','A'])
 assert.equal(f.timers.size,1)
})
test('open assistant, hidden tab and other disabled contexts immediately stop timers and safely resume',()=>{
 const f=fixture();f.cycle.sync();f.advance(1800);assert.equal(f.shown(),'A')
 f.allow(false);assert.equal(f.shown(),null);assert.equal(f.timers.size,0)
 f.advance(100000);assert.equal(f.shown(),null)
 f.allow(true);f.advance(1800);assert.equal(f.shown(),'B')
 f.advance(10420);assert.equal(f.phase(),'leave');f.allow(false);f.advance(10000);assert.equal(f.shown(),null);assert.equal(f.timers.size,0)
 f.allow(true);f.cycle.restart();f.advance(1800);assert.equal(f.shown(),'A')
})
test('tips respect account permissions and offer six translated messages in all five languages',()=>{
 const owner={staff:false,sites:['Main','Other']}
 const employee={staff:true,profile:{permissions:{stock:false,sale:false}}}
 const secondary={staff:true,profile:{permissions:{stock:true,supply:true}}}
 for(const lang of ['fr','en-US','ln','sw','lua']){
  for(const account of [null,owner,employee,secondary]){const tips=virgileTipPhrases(account,1,lang);assert.equal(tips.length,6);assert.equal(new Set(tips).size,6);assert.ok(tips.every(Boolean))}
 }
 const noStock=virgileTipPhrases(employee,1,'fr').join(' ');assert.doesNotMatch(noStock,/stocks|ventes|rapport|demander des produits/)
 assert.ok(virgileTipPhrases(secondary,1,'fr').some(x=>x.includes('demander des produits')))
 assert.ok(virgileTipPhrases(owner,0,'en-US').some(x=>x.includes('activity report')))
})
test('widget uses a single separate note anchored above launch; no live announcements or auto-opening',()=>{
 assert.match(client,/widget.append\(tip,launch,panel\)/)
 assert.match(client,/panel.hidden=false;tipCycle.stop\(\)/)
 assert.match(client,/tipDismiss.onclick=.*tipCycle.stop\(\)/)
 assert.match(client,/document.addEventListener\('visibilitychange',\(\)=>tipCycle.sync\(\)\)/)
 assert.match(html,/\.vai-tip\{position:absolute;right:0;bottom:calc\(100% \+ 15px\)/)
 assert.match(html,/prefers-reduced-motion:reduce/)
 assert.match(html,/20261222-ai-tips/)
})
