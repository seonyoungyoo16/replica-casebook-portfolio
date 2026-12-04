import {test} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import crypto from 'node:crypto';import {BASE,sanitize,assertPublishable,safeAsset} from '../scripts/publication.mjs';
test('public paths keep service URLs while machine paths become filenames',()=>{
 const input={reference:'https://store.ohou.se/',file:['C:','workspace','capture.png'].join(String.fromCharCode(92)),src:'/book-preview/casebook/a.png'};
 const output=sanitize(input);assert.equal(output.reference,input.reference);assert.equal(output.file,'capture.png');assert.equal(output.src,BASE+'casebook/a.png');assert.equal(input.src,'/book-preview/casebook/a.png');
});
test('credential-like material and path traversal block publication',()=>{
 assert.throws(()=>assertPublishable('github_pat_'+'x'.repeat(30)));assert.throws(()=>assertPublishable(['C:','Users','private'].join(String.fromCharCode(92))));assert.doesNotThrow(()=>assertPublishable('https://www.youtube.com/@1percentBookClub'));
 for(const p of ['https://example.test/a.png',BASE+'../private',BASE+'a?token=value'])assert.throws(()=>safeAsset(p));
});
test('publication is the exact curated allowlist with no original illustration or workspace archives',()=>{
 const report=JSON.parse(fs.readFileSync(new URL('../publication-manifest.json',import.meta.url))),book=JSON.parse(fs.readFileSync(new URL('../docs/casebook/manifest.json',import.meta.url)));
 assert.equal(report.screenCount,85);assert.equal(report.pages,273);assert.equal(report.files.length,report.fileCount);assert.ok(report.totalBytes<1e9);
 for(const file of report.files){assert.doesNotMatch(file.path,/(?:archive|work\/|previous-|reading-room-hq|reading-room-original|fplus|\.git\/|\.env)/);const bytes=fs.readFileSync(new URL('../docs/'+file.path,import.meta.url));assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),file.sha256);if(/\.(?:json|js|css|html)$/.test(file.path))assertPublishable(bytes.toString(),file.path);}
 assertPublishable(JSON.stringify(book));assert.equal(new Set(book.issues.flatMap(i=>i.screens.map(s=>s.id))).size,85);
});
