// Package the single-file ERP for Railway Functions. Only checked-in source is compiled.
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {brotliCompressSync,brotliDecompressSync,constants} from 'node:zlib';
const output=process.argv[2];
if(!output)throw Error('Supply the output file path.');
const lines=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n');
const assets=['html','js'].map((name,index)=>{
 const prefix='const '+name+'=';
 if(!lines[index].startsWith(prefix))throw Error('Unexpected source format for '+name);
 return JSON.parse(lines[index].slice(prefix.length));
});
const pack=data=>brotliCompressSync(data,{params:{[constants.BROTLI_PARAM_QUALITY]:11,[constants.BROTLI_PARAM_MODE]:constants.BROTLI_MODE_TEXT}});
const locale=assets[1].match(/const extraLabels=(\{[^\n]*\});/);
if(!locale)throw Error('Missing translation catalog');
JSON.parse(locale[1]);
const localeBlob=pack(locale[1]).toString('base64');
const localeVars=Object.fromEntries((localeBlob.match(/.{1,6000}/g)||[]).map((part,i)=>['ERP_UI_TRANSLATIONS_'+i,part]));
const htmlBlob=pack(assets[0]).toString('base64');
const htmlVars=Object.fromEntries(htmlBlob.match(/.{1,6000}/g).map((part,i)=>['ERP_PUBLIC_HTML_V2_'+i,part]));
const htmlHash=createHash('sha256').update(assets[0]).digest('hex');
writeFileSync(output+'.locale.json',JSON.stringify({...localeVars,...htmlVars}));
assets[0]='';
// Store the public, non-secret catalog in variables to stay within Railway's single-function size limit.
assets[1]=assets[1].replace(locale[0],'const extraLabels=__ERP_PUBLIC_LOCALE__;');
// The production brand is stored separately in ERP_BRAND_JPEG to keep the run argument small.
const backend=lines.slice(2).join('\n').replace(/const encoded="[A-Za-z0-9+/=]+"/,"const encoded=Bun.env.ERP_BRAND_JPEG");
const original=JSON.stringify([...assets,backend]);
const archive=pack(original);
if(brotliDecompressSync(archive).toString('utf8')!==original)throw Error('Package verification failed');
// Versioned independent chunk: safe to configure before updating the function.
const encodedArchive=archive.toString('base64');
const chunks=encodedArchive.slice(0,96000).match(/.{1,6000}/g);
const chunkVars=Object.fromEntries(chunks.map(part=>['ERP_CODE_CHUNK_'+createHash('sha256').update(part).digest('hex').slice(0,16),part]));
writeFileSync(output+'.code.json',JSON.stringify(chunkVars));
const deployable="import {brotliDecompressSync} from 'node:zlib';\nimport {createHash} from 'node:crypto';\nconst [,client,source]=JSON.parse(brotliDecompressSync(Buffer.from("+JSON.stringify(Object.keys(chunkVars))+".map(k=>Bun.env[k]||'').join('')+"+JSON.stringify(encodedArchive.slice(96000))+",'base64')).toString('utf8'));\nconst html=brotliDecompressSync(Buffer.from("+JSON.stringify(Object.keys(htmlVars))+".map(k=>Bun.env[k]||'').join(''),'base64')).toString('utf8');\nif(createHash('sha256').update(html).digest('hex')!=="+JSON.stringify(htmlHash)+")throw Error('Public HTML integrity check failed');\nconst locale="+JSON.stringify(Object.keys(localeVars))+".map(k=>Bun.env[k]||'').join('');\nlet catalog='{}';\ntry{catalog=brotliDecompressSync(Buffer.from(locale,'base64')).toString('utf8');JSON.parse(catalog)}catch{catalog='{}';console.error('ERP public translation catalog unavailable')}\nconst js=client.replace('__ERP_PUBLIC_LOCALE__',()=>catalog);\nconst start=Object.getPrototypeOf(async function(){}).constructor('html','js',source);\nawait start(html,js);\n";
if(Buffer.byteLength(deployable)>97500)throw Error('Railway bundle too large: '+Buffer.byteLength(deployable));
writeFileSync(output,deployable);
console.log('Packaged Railway function:',Buffer.byteLength(deployable),'bytes; public translations:',localeBlob.length,'bytes');

