// Package the single-file ERP for Railway Functions. Only checked-in source is compiled.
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
// The production brand is stored separately in ERP_BRAND_JPEG to keep the run argument small.
const backend=lines.slice(2).join('\n').replace(/const encoded="[A-Za-z0-9+/=]+"/,"const encoded=Bun.env.ERP_BRAND_JPEG");
const original=JSON.stringify([...assets,backend]);
const archive=brotliCompressSync(original,{params:{[constants.BROTLI_PARAM_QUALITY]:11,[constants.BROTLI_PARAM_MODE]:constants.BROTLI_MODE_TEXT}});
if(brotliDecompressSync(archive).toString('utf8')!==original)throw Error('Package verification failed');
const deployable="import {brotliDecompressSync} from 'node:zlib';\nconst [html,js,source]=JSON.parse(brotliDecompressSync(Buffer.from("+JSON.stringify(archive.toString('base64'))+",'base64')).toString('utf8'));\nconst start=Object.getPrototypeOf(async function(){}).constructor('html','js',source);\nawait start(html,js);\n";
if(Buffer.byteLength(deployable)>97500)throw Error('Railway bundle too large: '+Buffer.byteLength(deployable));
writeFileSync(output,deployable);
console.log('Packaged Railway function:',Buffer.byteLength(deployable),'bytes');
