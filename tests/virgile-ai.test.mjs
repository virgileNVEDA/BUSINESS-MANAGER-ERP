// Dependency-free regression tests for the single-file ERP.
// Run: node --test tests/virgile-ai.test.mjs
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const lines=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n');
const client=JSON.parse(lines[1].slice('const js='.length));
const backend=lines.slice(2).join('\n');
const src=backend.slice(backend.indexOf('function publicAIMedia('),backend.indexOf('async function api(req)'));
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
