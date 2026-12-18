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
const bundled=preamble+assets.join('\n')+'\n'+lines.slice(2).join('\n');
writeFileSync(output,bundled);
console.log('Packaged Railway function:',Buffer.byteLength(bundled),'bytes');
