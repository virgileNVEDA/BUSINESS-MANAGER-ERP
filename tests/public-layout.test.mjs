import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
const [a,b]=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n')
const html=JSON.parse(a.slice(11)),js=JSON.parse(b.slice(9))
function fixture(){
 const root={},dialog={showModal(){this.open=true}}
 const doc={querySelector:s=>s==='#root'?root:s==='dialog'?dialog:null,querySelectorAll:()=>[]}
 const client=new Function('document','crypto','fetch','FormData','scrollTo',js.split('document.onclick=')[0]+';return {landing,click}')(doc,{randomUUID:()=>''},()=>{throw Error('Network call in demo')},class {},()=>{})
 client.landing();return {root,client}
}
test('public footer is the last element, with useful links kept inside it',()=>{
 const {root}=fixture(),s=root.innerHTML
 expect((s.match(/role="contentinfo"/g)||[]).length).toBe(1)
 expect(s).toMatch(/<div role="contentinfo" class="helpbar public-end"[\s\S]*<nav class="seoLinks"[\s\S]*<\/nav><\/div><\/div><\/div>$/)
 expect(s).not.toContain('utilityPanel')
 expect(s).toContain('href="/concepteur/virgile-nveda-mangbau"')
 expect(s).toContain('data-act="install"')
})
test('public cards do not inherit dashboard viewport height',()=>{
 expect(html).toContain('#root>article,#root>main>article{')
 expect(html).not.toContain('#root article{color:#0e2547;min-height:74vh')
 expect(html).toContain('#root .front .overview article{min-height:0;height:auto;')
})
test('signup utilities precede footer',async()=>{
 const {root,client}=fixture();await client.click('join')
 expect(root.innerHTML).toContain('utilityPanel')
 expect(root.innerHTML.indexOf('utilityPanel')).toBeLessThan(root.innerHTML.indexOf('role="contentinfo"'))
})
