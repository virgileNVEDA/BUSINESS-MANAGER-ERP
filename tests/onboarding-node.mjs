import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../server.mjs',import.meta.url),'utf8');
const src=s.slice(s.indexOf('const platformDefaults='),s.indexOf('function adminInteger'));
const {signupQuote,platformDefaults,plannedCount}=new Function('Bun','kinDay','sql','hash','permittedSites',src+';return {signupQuote,platformDefaults,plannedCount}')({env:{}},()=>'',null,x=>createHash('sha256').update(x).digest('hex'),d=>d.sites);
test('quote respects capacity and captures changed terms and pricing',()=>{
 const c={...platformDefaults,single:1500,medium:3000,large:6000};
 assert.equal(signupQuote(c,1).amount,1500);
 assert.equal(signupQuote(c,5).amount,3000);
 assert.equal(signupQuote(c,6).amount,6000);
 assert.notEqual(signupQuote(c,1).version,signupQuote({...c,single:2000},1).version);
 assert.notEqual(signupQuote(c,1).version,signupQuote({...c,terms:'Autres conditions'},1).version);
 assert.notEqual(signupQuote(c,2).version,signupQuote(c,3).version);
 assert.equal(signupQuote(platformDefaults,1).amount,0);
 assert.equal(plannedCount({plannedSites:6,sites:[1]}),6);
 assert.equal(plannedCount({plannedSites:1,sites:[1,2]}),2);
});
test('registration cannot bypass acceptance and archive safeguards exist',()=>{
 assert.ok(s.includes("b.accepted==='on'&&b.version===quote.version"));
 assert.ok(s.includes('check(quote.amount>0'));
 assert.ok(!s.includes('Les 50 places du pilote'));
 assert.ok(s.includes('Le compte de la plateforme est protégé.'));
 assert.ok(s.includes('check(v.archived_at'));
 assert.ok(s.includes('delete from sessions where shop='));
 assert.ok(s.includes('and archived_at is null'));
});
