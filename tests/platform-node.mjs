import assert from 'node:assert/strict';import {test} from 'node:test';
const expect=a=>({toBe:b=>assert.equal(a,b),toContain:b=>assert.ok(a.includes(b)),not:{toContain:b=>assert.ok(!a.includes(b))}})
import {readFileSync} from 'node:fs'
const s=readFileSync(new URL('../server.mjs',import.meta.url),'utf8')
const b=s.slice(s.indexOf('const platformDefaults='),s.indexOf('function adminInteger'))
const a=new Function('Bun','kinDay','sql',b+';return {platformDefaults,planAmount,billState,isPlatform}')({env:{BM_ADMIN_SHOP_ID:'1'}},()=> '2026-12-20',null)
test('platform access belongs only to configured owner',()=>{
 expect(a.isPlatform(1,null)).toBe(true)
 expect(a.isPlatform(1,2)).toBe(false)
 expect(a.isPlatform(2,null)).toBe(false)
})
test('billing tiers and five day warning/grace',()=>{
 const c={...a.platformDefaults,single:1000,medium:2000,large:4000}
 expect(a.planAmount(c,1)).toBe(1000)
 expect(a.planAmount(c,5)).toBe(2000)
 expect(a.planAmount(c,6)).toBe(4000)
 function state(due){return a.billState({due,amount:1000,active:true},c,'2026-12-20')}
 expect(state('2026-12-26').status).toBe('actif')
 expect(state('2026-12-25').status).toBe('échéance proche')
 expect(state('2026-12-20').status).toBe('à payer aujourd’hui')
 expect(state('2026-12-15').blocked).toBe(false)
 expect(state('2026-12-14').blocked).toBe(true)
 expect(a.billState({active:false,due:'2026-12-14',amount:1000},c,'2026-12-20').blocked).toBe(false)
 expect(a.billState(null,c,'2026-12-20').blocked).toBe(false)
})
test('privileged route and subscription gate are checked server side; no password in platform response',()=>{
 expect(s).toContain("check(isPlatform(id,staff),'Administration générale requise.')")
 expect(s).toContain("if(a.startsWith('platform'))return platformAction(a,b,id,s.staff)")
 expect(s).toContain("if(!isPlatform(id,s.staff)){const bill=await billingFor(id)")
 expect(s).toContain("unique(shop,reference),unique(shop,due)")
 expect(s).toContain("select id,email,data,archived_at from shops where id=")
 expect(s).not.toContain("select id,email,pass,data from shops where id=")
})
