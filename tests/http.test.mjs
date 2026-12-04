import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {once} from 'node:events';import crypto from 'node:crypto';import {createServer} from '../scripts/serve.mjs';import {BASE} from '../scripts/publication.mjs';
test('project-prefix HTTP entry serves every unchanged asset and rejects private paths',async()=>{
 const report=JSON.parse(fs.readFileSync(new URL('../publication-manifest.json',import.meta.url))),server=createServer();server.listen(0,'127.0.0.1');await once(server,'listening');const origin='http://127.0.0.1:'+server.address().port;
 try{const html=await(await fetch(origin+BASE)).text();for(const name of ['previous-page','next-page','reading-room-crossed.png'])assert.ok(html.includes(name));const script=html.match(/src="([^"]+assets\/[^" ]+\.js)"/)[1];assert.equal((await fetch(origin+script)).status,200);
  const actual=await(await fetch(origin+BASE+'casebook/manifest.json')).json();for(const issue of actual.issues)for(const p of issue.pages)assert.ok(p.src.startsWith(BASE));
  const queue=[...report.files];await Promise.all(Array.from({length:8},async()=>{while(queue.length){const file=queue.pop();assert.equal((await fetch(origin+BASE+file.path,{method:'HEAD'})).status,200,file.path);}}));
  for(const name of ['reading-room/reading-room-crossed.png','reading-room/fonts/KoPubBatang-Regular.ttf']){const expected=report.files.find(f=>f.path===name),bytes=Buffer.from(await(await fetch(origin+BASE+name)).arrayBuffer());assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),expected.sha256);}
  for(const name of ['../package.json','work/private.json','reading-room/reading-room-hq.png','flipbook/manifest.json','03-fplus/archive/source/home.png'])assert.equal((await fetch(origin+BASE+name)).status,404,name);
 }finally{await new Promise(resolve=>server.close(resolve));}
});
