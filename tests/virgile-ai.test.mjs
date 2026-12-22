// Dependency-free regression tests for the single-file ERP.
// Run: node --test tests/virgile-ai.test.mjs
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const lines=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n');
const client=JSON.parse(lines[1].slice('const js='.length));
const backend=lines.slice(2).join('\n');
const src=backend.slice(backend.indexOf('function aiLanguage('),backend.indexOf('async function api(req)'));
const req={headers:{get:()=>null}}, encode=bytes=>Buffer.from(bytes).toString('base64');
const image={mime:'image/jpeg',data:encode([255,216,255,224,0,1,2,3])};
function fixture(env={},fetch=async()=>{throw Error('offline')}){
 let calls=[];
 const sandbox={Buffer,Bun:{env},fetch,AbortSignal,console:{warn(){}},check:(ok,msg)=>{if(!ok)throw Error(msg)},throttle:(...args)=>calls.push(args),reply:body=>body,publicGuide:()=> 'guide'};
 vm.createContext(sandbox);vm.runInContext(src,sandbox);
 return {...sandbox,calls};
}
test('media requires fresh consent, valid bytes, MIME and max size',()=>{
 const {publicAIMedia:m}=fixture();
 assert.equal(m({}),null);
 assert.throws(()=>m({attachment:image}),/Confirmez/);
 assert.throws(()=>m({mediaConsent:true,attachment:{...image,mime:'text/html'}}),/Format/);
 assert.throws(()=>m({mediaConsent:true,attachment:{...image,data:encode('not jpg')}}),/contenu/);
 assert.throws(()=>m({mediaConsent:true,attachment:{...image,data:'A'.repeat(220004)}}),/volumineuse/);
 assert.throws(()=>m({mediaConsent:true,attachment:{...image,data:'AAAAA==='}}),/invalide/);
 assert.deepEqual(JSON.parse(JSON.stringify(m({mediaConsent:true,attachment:image}))),{inline_data:{mime_type:'image/jpeg',data:image.data}});
});
test('allowlisted PDF and audio signatures are accepted but not disguised content',()=>{
 const {publicAIMedia:m}=fixture();
 for(const [mime,data] of [['application/pdf','%PDF-1.4'],['audio/wav','RIFF0000WAVE'],['audio/ogg','OggS0000'],['audio/flac','fLaC0000'],['audio/mpeg','ID300000']]){
  assert.equal(m({mediaConsent:true,attachment:{mime,data:encode(data)}}).inline_data.mime_type,mime)
 }
 assert.throws(()=>m({mediaConsent:true,attachment:{mime:'application/pdf',data:encode('NOT-PDF!')}}),/contenu/);
});
test('offline media reports absence of analysis; text retains existing guide',async()=>{
 const {publicAI,calls}=fixture();
 assert.equal((await publicAI(req,{question:'Bonjour'})).mode,'guide');
 const r=await publicAI(req,{question:'Analyse',attachment:image,mediaConsent:true});
 assert.equal(r.mode,'media-unavailable');
 assert.match(r.answer,/Aucun résultat/);
 assert.ok(calls.some(([k,n])=>k.includes('media:global')&&n===24));
});
test('Gemini gets the question and inline media only, with text fallback unchanged',async()=>{
 let body;
 const {publicAI}=fixture({AI_ENABLED:'true',AI_PROVIDER:'gemini',GEMINI_API_KEY:'test'},async(url,o)=>{body=JSON.parse(o.body);return{ok:true,json:async()=>({candidates:[{content:{parts:[{text:'Analyse test'}]}}]})}});
 assert.equal((await publicAI(req,{question:'Analyse',attachment:image,mediaConsent:true})).mode,'gemini');
 assert.deepEqual(body.contents[0].parts,[{text:'Analyse'},{inline_data:{mime_type:image.mime,data:image.data}}]);
 assert.equal((await publicAI(req,{question:'Bonjour'})).mode,'gemini');
 assert.deepEqual(body.contents[0].parts,[{text:'Bonjour'}]);
});
test('private ERP assistant rejects media before reading the account',async()=>{
 const a=backend.slice(backend.indexOf('async function assistant(b,id,staff)'),backend.indexOf('await sql`create table if not exists bm_checkout'));
 const context=vm.createContext({check:(ok,msg)=>{if(!ok)throw Error(msg)}});
 vm.runInContext(a,context);
 await assert.rejects(context.assistant({attachment:image},1,1),/Mon espace/);
});
test('client and security controls compile and preserve the upload ceiling',()=>{
 assert.doesNotThrow(()=>new vm.Script(client));
 assert.match(backend,/microphone=\(self\)/);
 assert.match(backend,/maxRequestBodySize:262144/);
 assert.match(client,/tools.hidden=mode==='local'/);
 assert.match(client,/stopMic\(\);stopSpeech\(\);clearAttachment\(\)/);
});

test('all five supported languages have a localized offline guide and detection',async()=>{
 const {publicAI,aiLanguage,aiTopic}=fixture()
 const cases=[['fr','Quels produits ?','stock','Consultez'],['en-US','How many products?','stock','Open Inventory'],['ln','Biloko nini?','stock','Kende'],['sw','Bidhaa ngapi?','stock','Fungua'],['lua','Bintu munyi?','stock','Tangila']]
 for(const [language,question,topic,expected] of cases){
  assert.equal(aiLanguage(question,'fr'),language)
  assert.equal(aiTopic(question),topic)
  const result=await publicAI(req,{question,language:'fr'})
  assert.equal(result.language,language); assert.ok(result.answer.includes(expected))
 }
 assert.equal(aiLanguage('ERP Virgile','lua'),'lua')
 assert.equal(aiLanguage('ERP Virgile','anything'),'fr')
});
test('Gemini system instruction uses supported preferred locale and never forwards ERP data',async()=>{
 let body
 const {publicAI}=fixture({AI_ENABLED:'true',AI_PROVIDER:'gemini',GEMINI_API_KEY:'test'},async(url,o)=>{body=JSON.parse(o.body);return{ok:true,json:async()=>({candidates:[{content:{parts:[{text:'Moyo!'}]}}]})}})
 const result=await publicAI(req,{question:'ERP Virgile',language:'lua'})
 assert.equal(result.language,'lua')
 assert.match(body.systemInstruction.parts[0].text,/Tshiluba \(Ciluba\)/)
 assert.deepEqual(body.contents[0].parts,[{text:'ERP Virgile'}])
});
test('private localized assistant preserves permissions, numeric data and branch scope in every locale',async()=>{
 const assistant=backend.slice(backend.indexOf('async function assistant(b,id,staff)'),backend.indexOf('await sql`create table if not exists bm_checkout'))
 const helpers=backend.slice(backend.indexOf('function aiLanguage('),backend.indexOf('// Attachments are opt-in'))
 const d={sites:['A','B'],currency:'CDF',products:[{stock:[0,10],low:1}]}
 const context=vm.createContext({check:(ok,msg)=>{if(!ok)throw Error(msg)},throttle(){},reply:o=>o,Bun:{env:{}},siteActive:()=>true,memberScope:()=>[0],permittedSites:()=>[0],aggregate:async()=>({0:{sales:1000,tickets:2},1:{sales:2000,tickets:3}}),boundary:()=>0,kinDay:()=>'',sql:async strings=>strings.join('').includes('select data')?[{data:JSON.stringify(d)}]:[{enabled:true,assigned:true,permissions:{stock:false}}]})
 vm.runInContext(helpers+assistant,context)
 for(const [language,stock,sales,branches] of [['fr','produits','ventes','succursales'],['en-US','products','sales','branches'],['ln','biloko','biteka','bituka'],['sw','bidhaa','mauzo','matawi'],['lua','bintu','bitekesha','bisambabidi']]){
  let a=await context.assistant({question:stock,language,site:0,localOnly:true},1,0)
  assert.equal(a.language,language);assert.match(a.answer,/1.*1/)
  a=await context.assistant({question:sales,language,site:0,localOnly:true},1,0)
  assert.match(a.answer,/2.*10,00 CDF/)
  a=await context.assistant({question:branches,language,site:1,localOnly:true},1,2)
  assert.match(a.answer,/: A\./);assert.doesNotMatch(a.answer,/: B\./)
  a=await context.assistant({question:stock,language,localOnly:true},1,2)
  assert.equal(a.answer,context.aiText(language,'stockDenied'))
  a=await context.assistant({question:sales,language,localOnly:true},1,2)
  assert.equal(a.answer,context.aiText(language,'reportDenied'))
 }
});
