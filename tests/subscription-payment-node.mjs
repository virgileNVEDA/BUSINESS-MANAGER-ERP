import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
const lines=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n');
const ui=JSON.parse(lines[1].slice(9)),s=lines.slice(2).join('\n');
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const check=(v,msg)=>{if(!v)throw Error(msg)};
const quoteSource=part('function addBillingMonths','function billState');
const inputSource=part('function mobilePaymentPhone','async function claimRows')+part('function adminText','async function audit');
const {mobilePaymentPhone,paymentClaimInput}=new Function('check','kinDay',inputSource+';return {mobilePaymentPhone,paymentClaimInput}')(check,()=> '2026-12-20');
const fixture={provider:'M-Pesa',sender:'+243821234567',reference:'ab-1234',sent:true,paid_day:'2026-12-20'};
test('mobile claim validates reference, DRC number, date and explicit sent confirmation',()=>{
 assert.equal(mobilePaymentPhone('+243 821 573 199'),'+243821573199');
 assert.deepEqual(paymentClaimInput(fixture),{provider:'M-Pesa',sender:'+243821234567',reference:'AB-1234',paid_day:'2026-12-20'});
 for(const b of [{sent:false},{provider:'Fake'},{sender:'123'},{reference:'<script>'},{paid_day:'2026-12-21'}])assert.throws(()=>paymentClaimInput({...fixture,...b}));
});
test('declaration checks responsible, current amount and reference; never renews',async()=>{
 const fn=part('async function subscriptionPayment(','async function reviewSubscriptionClaim');
 const calls=[];const q=async(t,...v)=>{const k=t.join('?');calls.push(k);if(k.includes('select archived_at'))return [{archived_at:null}];if(k.includes('select due::text'))return [{due:'2026-12-20',amount:3000}];if(k.includes('insert into bm_subscription_claims'))return [{id:1}];return []};
 const run=new Function('check','sql','isPlatform','platformConfig','mobilePaymentPhone','paymentClaimInput','reply','kinDay',quoteSource+fn+';return subscriptionPayment')(check,{begin:cb=>cb(q)},(n,staff)=>n===1&&!staff,async()=>({paymentPhone:'+243821573199'}),mobilePaymentPhone,paymentClaimInput,x=>x,()=> '2026-12-20');
 const payload={...fixture,due:'2026-12-20',amount:3000,recipient:'+243821573199'};
 await assert.rejects(run('subscriptionPaymentDeclare',payload,2,3),/réservé/);
 await assert.rejects(run('subscriptionPaymentDeclare',{...payload,amount:500},2,null),/Montant/);
 assert.deepEqual(await run('subscriptionPaymentDeclare',payload,2,null),{ok:true});
 assert.ok(calls.some(x=>x.includes('insert into bm_subscription_claims')));assert.ok(!calls.some(x=>x.includes('update bm_subscriptions')));
});
test('approval requires verified receipt, correct due/amount and unique payment before extending',async()=>{
 const fn=part('async function reviewSubscriptionClaim','function adminText');
 let status='pending',amount=3000,duplicate=false;const calls=[];
 const q=async(t,...v)=>{const k=t.join('?');calls.push(k);if(k.includes('select data,archived_at'))return [{data:'{}',archived_at:null}];if(k.includes('select id, due'))return [{id:3,due:'2026-12-20',amount:3000,reference:'AB-1234',status}];if(k.includes('select due::text'))return [{due:'2026-12-20',amount}];if(k.includes('select 1 from bm_subscription_payments'))return duplicate?[{}]:[];if(k.includes('insert into bm_subscription_payments'))return [{id:4}];return []};
 const run=new Function('check','adminText','planAmount','plannedCount','kinDay','reply',quoteSource+fn+';return reviewSubscriptionClaim')(check,(v)=>String(v||'').trim(),()=>3000,()=>1,()=> '2026-12-20',x=>x);
 const b={claim:'3',decision:'approve',verified:true};
 await assert.rejects(run(q,2,{...b,verified:false},{}),/Confirmez/);
 amount=2000;await assert.rejects(run(q,2,b,{}),/montant modifié/);amount=3000;
 duplicate=true;await assert.rejects(run(q,2,b,{}),/déjà enregistrée/);duplicate=false;
 assert.deepEqual(await run(q,2,b,{}),{ok:true});
 assert.ok(calls.some(x=>x.includes('update bm_subscriptions')&&x.includes('active=true')));
 status='approved';await assert.rejects(run(q,2,b,{}),/déjà traitée/);
 status='pending';calls.length=0;await run(q,2,{claim:'3',decision:'reject',reason:'Non reçu'},{});assert.ok(!calls.some(x=>x.includes('update bm_subscriptions')));
});
test('manual payment available to blocked owner, exact recipient, admin review and no automatic payment',()=>{
 assert.match(s,/paymentPhone:'\+243821573199'/);assert.match(s,/if\(\['subscriptionPaymentRead','subscriptionPaymentDeclare'\].+subscriptionPayment\(a,b,id,s.staff\)/);
 assert.ok(s.indexOf("if(['subscriptionPaymentRead','subscriptionPaymentDeclare']")<s.indexOf("if(!isPlatform(id,s.staff)){const bill="));
 assert.match(s,/check\(isPlatform\(id,staff\)/);assert.match(ui,/Aucun PIN ni mot de passe/);assert.match(ui,/Payer mon abonnement/);assert.match(s,/unique index.*bm_subscription_claim_ref/);
});
test('prepaid duration respects calendar month ends, no lost days, and configured duration limits',()=>{
 const {subscriptionQuote,subscriptionPeriod,addBillingMonths}=new Function('check',quoteSource+';return {subscriptionQuote,subscriptionPeriod,addBillingMonths}')(check);
 const sub={due:'2027-01-31',period_start:'2026-12-31',amount:3000};
 const q=subscriptionQuote(sub,12,'2027-01-15',60);
 assert.deepEqual(q,{months:12,monthly:3000,total:36000,start:'2027-01-31',end:'2028-01-31',period_start:'2026-12-31',period_estimated:false});
 assert.equal(addBillingMonths('2027-01-31',1),'2027-02-28');
 assert.equal(addBillingMonths('2028-01-31',1),'2028-02-29');
 assert.equal(subscriptionQuote(sub,24,'2027-02-04').end,'2029-02-04');
 assert.throws(()=>subscriptionQuote(sub,13,'2027-01-15',12));
 assert.throws(()=>subscriptionQuote(sub,0,'2027-01-15'));
 assert.throws(()=>subscriptionQuote({...sub,amount:100000000},60,'2027-01-15'));
 assert.deepEqual(subscriptionPeriod(sub,{},'2027-01-15'),{start:'2026-12-31',estimated:false,span:31,elapsed:15,progress:48,remaining:16,today:'2027-01-15'});
 assert.equal(subscriptionPeriod({...sub,period_start:null},{},'2027-01-15').estimated,true);
 assert.equal(subscriptionPeriod(sub,{},'2027-02-04').progress,100);
});
test('owner dashboard and administrative manual payment support selectable/custom durations',()=>{
 assert.match(ui,/function subscriptionProgress/);assert.match(ui,/data-duration-custom/);assert.match(ui,/data-duration-end/);
 assert.match(s,/quote.total===Number\(claim.amount\)/);assert.match(s,/due=\$\{quote.end\}/);
 assert.match(s,/coverage_start,coverage_end,reference/);assert.match(ui,/setDurationPayload\(f,b\)/);
});
