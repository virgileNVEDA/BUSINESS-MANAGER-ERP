import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
const src=readFileSync(new URL('../server.mjs',import.meta.url),'utf8');
const backend=src.slice(src.indexOf('function mokoConfig('),src.indexOf('const swSource='));
const hash=x=>createHash('sha256').update(x).digest('hex');
const check=(ok,msg)=>{if(!ok)throw Error(msg||'invalid')};
const requestRef='e8e32ed4-91e5-409f-8461-25d128a462a0';
const pay={ref:'MOKO-'+requestRef,shop:7,purpose:'invoice',document:12,amount:'1250',currency:'USD',method:'mpesa',mode:'live',merchant_hash:hash('MOKO:merchant-A'),customer_hash:hash('243970000000'),provider_id:'TX123',status:'pending'};
const provider={Status:'Success',Reference:pay.ref,Action:'debit',Currency:'USD',Method:'mpesa',Amount:12.5,Customer_result:'243970000000',Transaction_id:'TX123',Trans_Status:'Successful'};
function fixture(env={},extra={}){
 const sandbox={Bun:{env},hash,check,localMode:false,adminText:(v,max)=>{check(typeof v==='string'&&v.length<=max);return v.trim()},num:(v,min)=>{check(Number.isInteger(v)&&v>=min);return v},reply:x=>x,AbortSignal,fetch:async()=>{throw Error('test must not reach network')},...extra};
 vm.createContext(sandbox);vm.runInContext(backend,sandbox);return sandbox;
}
test('disabled by default, no shared merchant credentials; live needs explicit activation',()=>{
 const env={MOKO_PLATFORM_MODE:'live',MOKO_PLATFORM_MERCHANT_ID:'platform',MOKO_PLATFORM_MERCHANT_SECRET:'secret',MOKO_SHOP_7_MODE:'live',MOKO_SHOP_7_MERCHANT_ID:'merchant-A',MOKO_SHOP_7_MERCHANT_SECRET:'shopsecret'};
 const f=fixture(env);
 assert.equal(f.mokoConfig('subscription',7).mode,'disabled');
 env.MOKO_LIVE_ENABLED='true';
 assert.equal(f.mokoConfig('subscription',7).merchant,'platform');
 assert.equal(f.mokoConfig('invoice',7).merchant,'merchant-A');
 assert.equal(f.mokoConfig('invoice',8).mode,'disabled');
 assert.equal(f.mokoConfig('invoice',7,env,true).mode,'disabled');
});
test('exact monetary conversion and full verified transaction match',()=>{
 const f=fixture();
 assert.equal(f.mokoMoneyMinor('12.50'),1250n);
 assert.equal(f.mokoMoneyMinor('12.501'),null);
 assert.equal(f.mokoMoneyMinor('-12'),null);
 assert.equal(f.mokoVerifyStatus(provider,pay),'Successful');
 assert.equal(f.mokoVerifyStatus({...provider,Trans_Status:'Pending'},pay),'Pending');
 assert.equal(f.mokoVerifyStatus({...provider,Trans_Status:'Failed'},pay),'Failed');
 for(const patch of [{Reference:'other'},{Action:'credit'},{Currency:'CDF'},{Amount:12.51},{Method:'airtel'},{Customer_result:'243971111111'},{Transaction_id:'OTHER'},{Status:'Error'},{Trans_Status:'Success'}])
  assert.equal(f.mokoVerifyStatus({...provider,...patch},pay),null);
});
test('initial acceptance is not final payment; exact payload with no PIN',()=>{
 const f=fixture();
 const c=f.mokoCustomer({phone:'+243 970 000 000',firstname:'A',lastname:'B',email:'a@example.test',consent:true},'live');
 const payload=f.mokoDebitPayload(pay,c);
 assert.equal(payload.amount,'12.50');assert.equal(payload.action,'debit');assert.equal(payload.customer_number,'243970000000');
 for(const k of ['PIN','pin','password','merchant_secret'])assert.equal(Object.hasOwn(payload,k),false);
 assert.equal(f.mokoInitialMatch({Status:'Success',Reference:pay.ref,Currency:'USD',Amount:12.5,Customer_Number:c.number,Transaction_id:'TX123'},pay,c),true);
 assert.throws(()=>f.mokoCustomer({phone:c.number},'live'),/Confirmez/);
 assert.equal(f.mokoReference(requestRef),pay.ref);
});
test('simulation verifies without any provider call, ledger or subscription writes',async()=>{
 let touched=[],row={...pay,mode:'simulation',merchant_hash:hash('MOKO_SHOP_7:simulation'),provider_id:'SIM-TX',status:'pending'};
 const q=async(strings,...values)=>{
  const text=strings.join('?');touched.push(text);
  if(text.includes('select *,due::text'))return [row];
  if(text.includes("set status='test_verified'"))return [{...row,status:'test_verified'}];
  throw Error('unexpected SQL: '+text)
 };
 const f=fixture({MOKO_SHOP_7_MODE:'simulation'},{sql:q});
 const res=await f.mokoVerify('invoice',{document:12,paymentRef:pay.ref},7,f.mokoConfig('invoice',7));
 assert.equal(res.attempt.status,'test_verified');
 assert.equal(touched.length,2);
 assert.equal(await f.mokoCreditInvoice(q,row,{}),false);
 assert.equal(await f.mokoCreditSubscription(q,row,{},{}),false);
 assert.equal(touched.length,2);
});
test('simulation creates a pending reference only once; repeated submit never creates debit',async()=>{
 let stored=null,inserted=0,updates=0;
 const q=async(strings,...v)=>{
  const t=strings.join('?');
  if(t.includes('select data,archived_at from shops'))return [{data:'{}',archived_at:null}];
  if(t.includes('pg_advisory_xact_lock'))return [];
  if(t.includes('select *,due::text as due_text from bm_moko_attempts'))return stored?[stored]:[];
  if(t.includes('from bm_documents d join bm_partners'))return [{id:12,currency:'USD',remaining:'5000'}];
  if(t.includes('insert into bm_moko_attempts')){
   inserted++;
   stored={ref:v[0],shop:v[1],purpose:v[2],document:v[3],due:v[4],months:v[5],monthly_amount:v[6],amount:v[7],currency:v[8],method:v[9],mode:v[10],merchant_hash:v[11],customer_hash:v[12],status:'creating'};
   return [stored];
  }
  if(t.includes('update bm_moko_attempts set status=')){updates++;stored={...stored,status:v[0],provider_id:v[1]};return [stored];}
  throw Error('unexpected SQL: '+t);
 };
 q.begin=async f=>f(q);
 const f=fixture({MOKO_SHOP_7_MODE:'simulation'},{sql:q});
 const b={document:12,amount:1250,method:'mpesa',requestRef,consent:true};
 const first=await f.mokoStart('invoice',b,7,f.mokoConfig('invoice',7));
 assert.equal(first.attempt.status,'pending');
 const second=await f.mokoStart('invoice',b,7,f.mokoConfig('invoice',7));
 assert.equal(second.attempt.ref,first.attempt.ref);
 assert.equal(inserted,1);assert.equal(updates,1);
});
test('live gateway refuses inactive configuration and sends credentials only to fixed HTTPS endpoint',async()=>{
 let calls=0;
 const env={MOKO_LIVE_ENABLED:'false'};
 const f=fixture(env,{fetch:async(url,options)=>{calls++;assert.equal(url,'https://api.gofreshpay.com/api/v1/gateway');assert.equal(options.redirect,'error');const x=JSON.parse(options.body);assert.equal(x.merchant_id,'m');assert.equal(x.merchant_secrete,'s');return {ok:true,json:async()=>({Status:'Success'})}}});
 await assert.rejects(f.mokoRequest({mode:'live',merchant:'m',secret:'s'},{action:'verify',reference:pay.ref}),/non activée/);
 env.MOKO_LIVE_ENABLED='true';
 await f.mokoRequest({mode:'live',merchant:'m',secret:'s'},{action:'verify',reference:pay.ref});assert.equal(calls,1);
});
test('staff cannot call payment actions; client bundle compiles and Malipo remains',async()=>{
 const f=fixture();
 await assert.rejects(f.mokoAction('mokoInvoiceStart',{},7,5),/responsable/);
 assert.match(src,/function malipo\(/);
 assert.match(src,/mokoActive\(q,id,'invoice',docId\)/);
 const client=JSON.parse(src.split('\n')[1].slice('const js='.length));
 assert.doesNotThrow(()=>new vm.Script(client));
});
test('verified live invoice posts exactly one mocked accounting settlement; replay does not contact gateway',async()=>{
 let stored={...pay},ledger=0,paid=0,fetches=0;
 const q=async(strings,...v)=>{
  const t=strings.join('?');
  if(t.includes('select *,due::text as due_text from bm_moko_attempts'))return [{...stored}];
  if(t.includes('select data,archived_at from shops'))return [{data:'{"sites":["Kinshasa"]}',archived_at:null}];
  if(t.includes('pg_advisory_xact_lock'))return [];
  if(t.includes('update bm_moko_attempts set provider_id=')&&!t.includes(',status=')){stored.provider_id=v[0];return []}
  if(t.includes('from bm_documents d join bm_partners'))return [{id:12,currency:'USD',site:0,number:'F-12',remaining:'5000',partner_name:'Test Client'}];
  if(t.includes('insert into bm_document_payments')){paid++;return [{id:42}]}
  if(t.includes('insert into ledger')){ledger++;return [{seq:43}]}
  if(t.includes('update bm_moko_attempts set provider_id=')&&t.includes(',status=')){stored={...stored,provider_id:v[0],status:v[1]};return [{...stored}]}
  throw Error('unexpected SQL: '+t)
 };
 q.begin=async f=>f(q);
 const env={MOKO_LIVE_ENABLED:'true',MOKO_SHOP_7_MODE:'live',MOKO_SHOP_7_MERCHANT_ID:'merchant-A',MOKO_SHOP_7_MERCHANT_SECRET:'secret'};
 const f=fixture(env,{sql:q,siteActive:()=>true,fetch:async(url,options)=>{fetches++;assert.equal(JSON.parse(options.body).action,'verify');return {ok:true,json:async()=>provider}}});
 const b={document:12,paymentRef:pay.ref};
 const first=await f.mokoVerify('invoice',b,7,f.mokoConfig('invoice',7));
 assert.equal(first.attempt.status,'credited');assert.equal(ledger,1);assert.equal(paid,1);
 const second=await f.mokoVerify('invoice',b,7,f.mokoConfig('invoice',7));
 assert.equal(second.attempt.status,'credited');assert.equal(ledger,1);assert.equal(paid,1);assert.equal(fetches,1);
});
test('unmatched provider result leaves pending state and never starts accounting',async()=>{
 let calls=0;
 const q=async()=>{calls++;return [pay]};
 q.begin=()=>{throw Error('must not enter accounting transaction')};
 const env={MOKO_LIVE_ENABLED:'true',MOKO_SHOP_7_MODE:'live',MOKO_SHOP_7_MERCHANT_ID:'merchant-A',MOKO_SHOP_7_MERCHANT_SECRET:'secret'};
 const f=fixture(env,{sql:q,fetch:async()=>({ok:true,json:async()=>({...provider,Amount:20})})});
 const result=await f.mokoVerify('invoice',{document:12,paymentRef:pay.ref},7,f.mokoConfig('invoice',7));
 assert.equal(result.attempt.status,'pending');assert.match(result.warning,/pas confirmé/);assert.equal(calls,1);
});
test('confirmed subscription checks the locked monthly price, due date and claims before renewal',async()=>{
 let inserted=0,updates=0,sub={due:'2027-01-01',amount:500,period_start:'2026-12-01'};
 const quote={total:1500,months:3,start:'2027-01-01',end:'2027-04-01',period_start:'2026-12-01',period_estimated:false};
 const q=async(strings,...v)=>{
  const t=strings.join('?');
  if(t.includes('select due::text as due,amount,period_start'))return [sub];
  if(t.includes('select 1 from bm_subscription_claims'))return [];
  if(t.includes('pg_advisory_xact_lock'))return [];
  if(t.includes('select 1 from bm_subscription_payments'))return [];
  if(t.includes('insert into bm_subscription_payments')){inserted++;assert.equal(v[2],1500);assert.equal(v[3],3);return [{id:1}]}
  if(t.includes('update bm_subscriptions')){updates++;assert.equal(v[0],'2027-04-01');return []}
  throw Error('unexpected SQL: '+t)
 };
 const f=fixture({}, {subscriptionQuote:()=>quote,kinDay:()=> '2026-12-20',planAmount:()=>500,plannedCount:()=>1});
 const row={...pay,purpose:'subscription',currency:'USD',amount:'1500',months:3,monthly_amount:'500',due_text:'2027-01-01'};
 assert.equal(await f.mokoCreditSubscription(q,row,{data:'{}'},{maxMonths:60}),true);
 assert.equal(inserted,1);assert.equal(updates,1);
 sub={...sub,amount:600};
 assert.equal(await f.mokoCreditSubscription(q,row,{data:'{}'},{maxMonths:60}),false);
 assert.equal(inserted,1);assert.equal(updates,1);
});
