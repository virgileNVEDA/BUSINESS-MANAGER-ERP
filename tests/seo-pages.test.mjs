import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
const file=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n')
const html=JSON.parse(file[0].slice(11)),js=JSON.parse(file[1].slice(9))
const backend=file.slice(2).join('\n'),block=backend.slice(backend.indexOf('const seoPages='),backend.indexOf('await designerInit()'))
const api=new Function('html','js','publicOrigin','publicSlides',block+';return {seoPages,seoSitemap,seoPage,seoHome,seoLanguageScript,seoSlides,designerDefault,designerLinks,designerPage}')(html,js,'https://erpvirgile.com',async()=>[{id:-2,title:'Pharmacie'},{id:7,title:'Photo <test>'}])
test('sitemap uses real independent pages and image references, no private paths',async()=>{
 const slides=await api.seoSlides(),map=api.seoSitemap(slides)
 expect(Object.keys(api.seoPages).length).toBe(8)
 expect(map).toContain('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"')
 for(const key of Object.keys(api.seoPages))expect(map).toContain('<loc>https://erpvirgile.com'+key+'</loc>')
 expect(map).toContain('<image:loc>https://erpvirgile.com/brand-logo.jpg</image:loc>')
 expect(map).toContain('<image:loc>https://erpvirgile.com/slides/-2</image:loc>')
 expect(map).not.toContain('/api')
 expect(map).not.toContain('/health')
})
test('public pages have independent metadata and contain real pictures and navigation',async()=>{
 const slides=await api.seoSlides()
 for(const path of Object.keys(api.seoPages).filter(x=>x!=='/')){
  const p=api.seoPage(path,slides)
  expect(p).toContain('<link rel="canonical" href="https://erpvirgile.com'+path+'">')
  expect(p).toContain('<h1>')
  expect(p).toContain('href="/galerie"')
  expect(p).toContain('<script defer src="/pages.js?v=1"></script>')
 }
 const gallery=api.seoPage('/galerie',slides)
 expect(gallery).toContain('src="/brand-logo.jpg"')
 expect(gallery).toContain('src="/slides/-2"')
 expect(gallery).toContain('Photo &lt;test&gt;')
 expect(gallery).not.toContain('Photo <test>')
 expect(api.seoPage('/a-propos',slides)).toContain('Virgile NVEDA MANGBAU')
 expect(api.seoHome()).toContain('"@type":"Organization"')
 expect(api.seoHome()).toContain('href="https://erpvirgile.com/"')
 expect(js).toContain("['/galerie','Galerie']")
 expect(js).toContain('learnMore+socialDock+');expect(js).not.toContain('root.innerHTML+=seoLinks()+utilityBar()')
})
test('static presentation language module is valid and does not initialize private ERP session',()=>{
 const source=api.seoLanguageScript()
 expect(()=>new Function(source)).not.toThrow()
 expect(source).toContain('chooseLanguage')
 expect(source).not.toContain('startSession()')
 expect(source).not.toContain("api('read'")
})
test('designer portfolio adds stable indexable profile, CV and project URLs',()=>{
 const data={profile:api.designerDefault,photos:[{id:1,caption:'Portrait <test>'}],updated:'2026-12-19T20:00:00Z'}
 const map=api.seoSitemap([],data)
 for(const path of api.designerLinks(data)){expect(map).toContain('<loc>https://erpvirgile.com'+path+'</loc>');const page=api.designerPage(path,data);expect(page).toContain('index,follow');expect(page).toContain('Virgile NVEDA MANGBAU');expect(page).not.toContain('Portrait <test>')}
 expect(map).toContain('/photos/concepteur/virgile-nveda-1.jpg')
 expect(api.seoHome()).toContain('href="/concepteur/virgile-nveda-mangbau"')
})

test('official square logo is the favicon and sitemap image for every public page',async()=>{
 const data={profile:api.designerDefault,photos:[],updated:'2026-12-19T20:00:00Z'},slides=await api.seoSlides(),map=api.seoSitemap(slides,data)
 const favicon='<link rel="icon" type="image/jpeg" sizes="220x220" href="/brand-logo.jpg">'
 const paths=[...Object.keys(api.seoPages),...api.designerLinks(data)]
 for(const path of paths){
  const page=path==='/'?api.seoHome():Object.hasOwn(api.seoPages,path)?api.seoPage(path,slides):api.designerPage(path,data)
  expect(page.slice(page.indexOf('<head>'),page.indexOf('</head>'))).toContain(favicon)
  expect(page.match(/rel="icon"/g)).toHaveLength(1)
  const entry=map.split('<url>').find(x=>x.startsWith('<loc>https://erpvirgile.com'+path+'</loc>'))
  expect(entry).toContain('<image:loc>https://erpvirgile.com/brand-logo.jpg</image:loc>')
 }
})
