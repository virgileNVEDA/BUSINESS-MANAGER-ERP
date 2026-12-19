import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
const js=JSON.parse(readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n')[1].slice(9))
function sample(){
 const root={},dialog={showModal(){this.open=true}}
 const doc={querySelector:s=>s==='#root'?root:s==='dialog'?dialog:null,querySelectorAll:()=>[]}
 const client=new Function('document','crypto','fetch','FormData','scrollTo',js.split('document.onclick=')[0]+';return {landing,click,save}')(doc,{randomUUID:()=>''},()=>{throw Error('Network call in demo')},class {constructor(f){return Object.entries(f.values)}},()=>{})
 client.landing()
 return {root,dialog,client}
}
test('account registration only in collapsed menu and all internal links have a target',async()=>{
 const {root,client}=sample(),s=root.innerHTML
 const nav=s.match(/<details class="explore">[\s\S]*?<\/details>/)[0]
 expect(nav).toContain('data-act="join"')
 expect(s.replace(nav,'')).not.toContain('data-act="join"')
 for(const link of s.matchAll(/href="#([^"]+)"/g))expect(s).toContain('id="'+link[1]+'"')
 for(const id of ['apropos','contact','questions','fonctions','secteurs','directory'])expect(s).toContain('id="'+id+'"')
 await client.click('join')
 expect(root.innerHTML).toContain('data-action="signupStart"')
})
test('each sector opens a preview and a standalone sample transfer without registration',async()=>{
 const {root,client,dialog}=sample()
 for(let i=0;i<9;i++){
  await client.click('sector',i)
  expect(dialog.innerHTML).toContain('data-act="demo:'+i+'"')
  await client.click('demo',i)
  expect(dialog.innerHTML).toContain('data-action="simulate"')
  await client.save({dataset:{action:'simulate'},values:{sample:String(i),units:'5'}})
  expect(dialog.innerHTML).toContain('<b>19</b>')
  expect(dialog.innerHTML).toContain('<b>11</b>')
  expect(root.innerHTML).toContain('id="accueil"')
 }
})
