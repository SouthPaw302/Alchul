import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { UNIVERSE_FILES } from '../src/data/universeData.ts';
import { TIMELINE_PHASES, TIMELINE_INTRO } from '../src/data/timelineData.ts';
const root = path.resolve(import.meta.dirname,'../..');
test('every presentation record is identical to canonical source',()=>{
  for (const f of UNIVERSE_FILES) {
    const bytes=fs.readFileSync(path.join(root,f.path));
    assert.equal(f.content,bytes.toString('utf8'),f.path);
    assert.equal(f.sha256,crypto.createHash('sha256').update(bytes).digest('hex'));
  }
});
test('all public lore, research, writing included',()=>{
  for (const folder of ['LORE','RESEARCH','WRITING']) {
    for(const file of fs.readdirSync(path.join(root,folder))) if(file.endsWith('.md'))assert.ok(UNIVERSE_FILES.some(f=>f.path===folder+'/'+file),file);
  }
});
test('no raw conversation archives or duplicate source IDs',()=>{assert.equal(new Set(UNIVERSE_FILES.map(f=>f.id)).size,UNIVERSE_FILES.length);assert.ok(UNIVERSE_FILES.every(f=>!f.path.startsWith('ARCHIVE/')&&!f.path.startsWith('nexus/')));});
test('prologue and all seven chronicles',()=>{
  assert.ok(UNIVERSE_FILES.some(f=>f.id.startsWith('WRITING_CHRONICLES_00')));
  for(let i=1;i<=7;i++)assert.ok(UNIVERSE_FILES.some(f=>f.id.startsWith('WRITING_CHRONICLE_0'+i+'_')));
});
test('timeline comes from canonical sequence, not old estimated dates',()=>{
  assert.deepEqual(TIMELINE_PHASES.map(p=>p.phase),Array.from({length:18},(_,i)=>i));
  assert.ok(TIMELINE_PHASES.every(p=>p.content.length>10));
  assert.match(TIMELINE_INTRO,/not a compressed single-generation/);
  assert.match(TIMELINE_PHASES[2].content,/whether Alchul already knew of them is unresolved/);
});
test('cross-section matches original source',()=>{assert.deepEqual(fs.readFileSync(path.join(root,'MEDIA/FIRST_BELOW_CROSS_SECTION.svg')),fs.readFileSync(path.join(root,'web/public/media/first_below_cross_section.svg')));});
test('no Gemini runtime dependencies',()=>{let p=JSON.parse(fs.readFileSync(path.join(root,'web/package.json')));assert.ok(!('@google/genai' in p.dependencies));assert.ok(!('express' in p.dependencies));});
