import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('../server.mjs',import.meta.url),'utf8')
const line=source.split('\n').find(x=>x.includes("u.pathname==='/google80f5c63f728ae157.html'"))
const request=new Function('req','headers','const u=new URL(req.url);'+line+';return new Response(null,{status:404})')
test('Google ownership file has exact unprotected content at root',async()=>{
 for(const origin of ['https://www.erpvirgile.com','https://erpvirgile.com']){
  const path='/google80f5c63f728ae157.html'
  const r=request(new Request(origin+path),{})
  expect(r.status).toBe(200)
  expect(await r.text()).toBe('google-site-verification: google80f5c63f728ae157.html')
  const head=request(new Request(origin+path,{method:'HEAD'}),{})
  expect(head.status).toBe(200)
  expect(await head.text()).toBe('')
  expect(request(new Request(origin+'/wrong.html'),{}).status).toBe(404)
 }
})
