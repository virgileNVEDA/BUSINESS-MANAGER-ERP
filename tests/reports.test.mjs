import {test,expect} from 'bun:test'
import {readFileSync} from 'node:fs'
const file=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n')
const ui=JSON.parse(file[1].slice(9))
const src=file.slice(2).join('\n')
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor
const functions=new AsyncFunction('sql','const reply=x=>x;'+src.slice(src.indexOf("const siteActive="),src.indexOf("function saveListing"))+src.slice(src.indexOf("function str("),src.indexOf("async function staffScope"))+src.slice(src.indexOf('function stockRight'),src.indexOf('function staffInventory'))+src.slice(src.indexOf('const periodTypes='),src.indexOf('async function api(req)'))+';return {closingRanges,kinDay,boundary,summarize,closePeriods,recordAction}')
test('Kinshasa cutoffs include leap days, Monday starts, new years and delayed runs',async()=>{
 const {closingRanges,kinDay,boundary}=await functions()
 expect(kinDay(Date.parse('2026-12-31T23:00:00Z'))).toBe('2027-01-01')
 expect(kinDay(boundary('2027-01-01')-1)).toBe('2026-12-31')
 expect(closingRanges('year','2027-01-01')).toEqual([['2026-01-01','2027-01-01']])
 expect(closingRanges('month','2024-03-01')).toEqual([['2024-02-01','2024-03-01']])
 expect(closingRanges('week','2026-12-21')).toEqual([['2026-12-14','2026-12-21']])
 expect(closingRanges('day','2026-12-21','2026-12-19')).toEqual([['2026-12-19','2026-12-20'],['2026-12-20','2026-12-21']])
 expect(closingRanges('week','2026-12-23','2026-12-21')).toEqual([])
})
test('four archives are idempotent and count transfers at both sites without adding revenue',async()=>{
 const past=[]
 const sql=async(q,...v)=>{
  const s=q.join('?')
  if(s.includes('max(ends)'))return past
  if(s.includes('for share'))return [{sites:['A','B'],currency:'CDF'}]
  if(s.includes('with entries'))return [{origin:0,kind:'sale',operations:777,units:890,amount:'9007199254740999',gross:'42'},{origin:0,kind:'transfer',target:1,units:6}]
  if(s.includes('insert into bm_closures'))past.push({kind:v[1],last_end:v[3],summary:JSON.parse(v[4])})
 }
 sql.begin=f=>f(sql)
 const {closePeriods}=await functions(sql)
 await closePeriods(1,'2026-12-21')
 await closePeriods(1,'2026-12-21')
 expect(past.length).toBe(4)
 const v=past[0].summary.values
 expect(v[0].sales).toBe('9007199254740999')
 expect(v[0].tickets).toBe(777)
 expect(v[1].sales).toBe('0')
 expect(v[0].sent).toBe(6)
 expect(v[1].arrived).toBe(6)
})
test('patient register requires the correct tenant, enabled site and independent permissions',async()=>{
 const member={site_scope:0,enabled:true,permissions:{stock:true}},data={patientRegister:true,sites:['A','B']}
 let inserts=0
 const sql=async(q,...args)=>{
  const s=q.join('?')
  if(s.includes('from shops'))return [{data:JSON.stringify(data)}]
  if(s.includes('from bm_staff'))return [member]
  if(s.includes('insert into bm_patients'))inserts++
  if(s.includes('from bm_patients')){expect(args).toEqual([5,0]);return []}
 }
 sql.begin=f=>f(sql)
 const {recordAction}=await functions(sql)
 const run=async(a,site)=>{try{await recordAction(a,{site,ref:'one',patientName:'Test'},5,7);return true}catch(e){if(e.cause!==400)throw e;return false}}
 expect(await run('patientList',0)).toBe(false)
 member.permissions.patients=true
 expect(await run('patientList',0)).toBe(true)
 expect(await run('patientList',1)).toBe(false)
 expect(await run('patientAdd',0)).toBe(false)
 member.permissions.patientAdd=true
 expect(await run('patientAdd',0)).toBe(true)
 data.patientRegister=false
 expect(await run('patientAdd',0)).toBe(false)
 expect(inserts).toBe(1)
 expect(await run('reportList',0)).toBe(false)
})
test('documents include tenant identity and two signed transfer sections',()=>{
 const shop={name:'Alpha & B',logo:'logo-test',identity:{rccm:'123'},sites:['Centre','Sud'],currency:'CDF'}
 const u=new Function('document','crypto','shop',ui.split('document.onclick=')[0]+';d=shop;return {tableList,transferPaper,periodSheet}')({querySelector:()=>null},{randomUUID:()=>''},shop)
 const slip=u.transferPaper({site:0,to:1,seq:9,date:0,lines:[{name:'Article',qty:4}]})
 expect(slip.split('Remis par').length).toBe(3)
 expect(slip).toContain('Centre → Sud')
 for(const doc of [slip,u.tableList('Patients',['Nom'],[['<test>']],'Confidentiel'),u.periodSheet({summary:{names:shop.sites,values:{},currency:'CDF'},start_day:'2026-12-01',end_day:'2026-12-31'},'month')]){
  for(const value of ['Alpha &amp; B','logo-test','RCCM : 123'])expect(doc).toContain(value)
  expect(doc).not.toContain('<test>')
 }
})
