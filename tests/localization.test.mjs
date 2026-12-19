import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
const [markup,bundle]=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n')
const html=JSON.parse(markup.slice(11)),js=JSON.parse(bundle.slice(9))
const source=js.slice(js.indexOf('const langNames='),js.indexOf('function utilityBar()'))
function fixture(){
 const node=(text,tag='SPAN')=>{const attrs=new Map();return {nodeValue:text,parentElement:{tagName:tag,closest:()=>false,hasAttribute:k=>attrs.has(k),setAttribute:(k,v)=>attrs.set(k,v),getAttribute:k=>attrs.get(k)}}}
 const nodes=[node('Vos ventes et vos stocks,'),node('magasin par magasin.'),node('GESTION COMMERCIALE   /   RDC'),node('Pharmacie','OPTION'),node('Calculez 2 + 3'),node('3 à livrer'),node('Entreprise Dupont')]
 const doc={documentElement:{},createTreeWalker(){let i=0;return{nextNode:()=>nodes[i++]}},querySelectorAll:()=>[]}
 const api=new Function('document','NodeFilter','localStorage','let language="fr";'+source+';return {chooseLanguage,translate,applyLanguage,labels}')(doc,{SHOW_TEXT:4},{setItem(){}})
 return {nodes,doc,...api}
}
test('all four translated languages cover headline and normalized public wording',()=>{
 const a=fixture()
 for(const [language,expected] of [['en-US','Your sales'],['ln','Biteka'],['sw','Mauzo'],['lua','Bitekesha'],['fr','Vos ventes']]){
  a.chooseLanguage(language)
  expect(a.nodes[0].nodeValue).toContain(expected)
  expect(a.doc.documentElement.lang).toBe(language)
  expect(a.nodes[3].parentElement.getAttribute('value')).toBe('Pharmacie')
  expect(a.nodes[6].nodeValue).toBe('Entreprise Dupont')
 }
 expect(a.nodes[4].nodeValue).toBe('Calculez 2 + 3')
 expect(a.nodes[3].nodeValue).toBe('Pharmacie')
 expect(Object.keys(a.labels).length).toBeGreaterThan(400)
})
test('async text and language changes restore original source instead of translating translated text',()=>{
 const a=fixture();a.chooseLanguage('en-US')
 expect(a.nodes[4].nodeValue).toBe('Calculate 2 + 3')
 a.nodes[4].nodeValue='Chargement de la vérification…'
 a.applyLanguage()
 expect(a.nodes[4].nodeValue).toBe('Loading verification…')
 a.chooseLanguage('sw');expect(a.nodes[4].nodeValue).toBe('Inapakia uthibitisho…')
 a.chooseLanguage('fr');expect(a.nodes[4].nodeValue).toBe('Chargement de la vérification…')
})
test('responsive menus keep reachable anchors and the loader uses a clear contrasting palette',()=>{
 expect(js).toContain('class="menuGrid"')
 expect(js).toContain('class="menuHeading"')
 expect(js).toContain('select[data-language]')
 expect(html).toContain('grid-template-columns:1fr 1fr')
 expect(html).toContain('#boot .stage{min-height:100dvh;border-radius:0;background:radial-gradient')
 expect(html).toContain('#boot .track{height:11px')
 expect(js).toContain('MutationObserver')
})
