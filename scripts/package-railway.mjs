// Package the existing single-file ERP for Railway Functions without changing behavior.
// Usage: node scripts/package-railway.mjs /tmp/erp-function.mjs
import {readFileSync,writeFileSync} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
const output=process.argv[2];
if (!output) throw new Error('Supply the output file path.');
const lines=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n');
const assets=['html','js'].map((name,index)=>{
  const prefix='const '+name+'=';
  if (!lines[index].startsWith(prefix)) throw new Error('Unexpected source format for '+name);
  const original=JSON.parse(lines[index].slice(prefix.length));
  const compressed=gzipSync(original,{level:9});
  if (gunzipSync(compressed).toString('utf8')!==original) throw new Error('Asset verification failed: '+name);
  return 'const '+name+'=decodeAsset('+JSON.stringify(compressed.toString('base64'))+')';
});
const preamble="import {gunzipSync} from 'node:zlib';\nconst decodeAsset=s=>gunzipSync(Buffer.from(s,'base64')).toString('utf8');\n";
const bundled=lines.slice(2).join('\n');
// Production stores the logo separately to keep run.sh below Linux's argument size limit.
// Set ERP_BRAND_JPEG from public/erp-virgile-logo.jpg.b64 before deploying.
// ERP_POSTER_{0..3}_{0..5}: contiguous 24000-character base64 chunks of each WebP.
const backend=bundled.replace(/const encoded="[A-Za-z0-9+/=]+"/,"const encoded=Bun.env.ERP_BRAND_JPEG");
// Compress the checked-in server too. Only the literal build artifact is compiled,
// never request data, database rows, environment values or downloaded source.
const archive=gzipSync(backend,{level:9});
if(gunzipSync(archive).toString('utf8')!==backend)throw Error('Backend verification failed');
const deployable=preamble+assets.join('\n')+'\n'+
  "const start=Object.getPrototypeOf(async function(){}).constructor('html','js',decodeAsset("+
  JSON.stringify(archive.toString('base64'))+"));\nawait start(html,js);\n";
if(Buffer.byteLength(deployable)>97500)throw Error("Railway bundle too large");
writeFileSync(output,deployable);
console.log('Packaged Railway function:',Buffer.byteLength(deployable),'bytes');
