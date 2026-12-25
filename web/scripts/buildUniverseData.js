// Generate read-only browser data from the authoritative Alchul tree.
// No runtime network, no duplicated editable canon or private origin transcripts.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.dirname(web);
const CORE = ['CANON.md','TIMELINE.md','SPECIES.md','ALCHUL.md','CIVILIZATION.md','DEEP_EARTH.md','LAST_SURFACE_AGE.md','VISUAL_CANON.md'];
function list(dir) {
  return fs.readdirSync(path.join(root,dir),{withFileTypes:true})
    .flatMap(e => e.isDirectory() ? list(path.posix.join(dir,e.name)) :
      e.isFile() && e.name.endsWith('.md') ? [path.posix.join(dir,e.name)] : []);
}
const paths = [...CORE,...['RESEARCH','LORE','WRITING'].flatMap(list)].sort();
const files = paths.map(p=>{
  const content=fs.readFileSync(path.join(root,p),'utf8');
  const category=p.startsWith('RESEARCH/')?'Real Research':p.startsWith('LORE/')?'Working Lore':p.startsWith('WRITING/')?'Chronicles & Prose':'Core Canon';
  return {id:p.replaceAll('/','_').replace(/\.md$/,''),path:p,filename:path.basename(p),title:content.split(/\r?\n/).find(l=>l.startsWith('# '))?.slice(2).trim()||path.basename(p),category,content,sha256:crypto.createHash('sha256').update(content).digest('hex')};
});
if(new Set(files.map(f=>f.id)).size!==files.length)throw Error('Duplicate codex ID');
const expected=['WRITING/CHRONICLES_00_THE_FIRST_SILENCE.md', ...Array.from({length:7},(_,i)=>String(i+1).padStart(2,'0'))];
if(!paths.includes(expected[0])||expected.slice(1).some(n=>!paths.some(p=>p.startsWith('WRITING/CHRONICLE_'+n+'_'))))throw Error('Incomplete chronicles');
const body='// Generated; edit the canonical Markdown in repository root instead.\n'+
'export interface UniverseFile {id:string;path:string;filename:string;title:string;category:"Core Canon"|"Real Research"|"Working Lore"|"Chronicles & Prose"|"Project Archives"|"Authoritative Protocols";content:string;sha256:string}\n'+
'export const UNIVERSE_FILES: UniverseFile[] = '+JSON.stringify(files,null,2)+';\n';
fs.mkdirSync(path.join(web,'src/data'),{recursive:true});
fs.writeFileSync(path.join(web,'src/data/universeData.ts'),body);
fs.mkdirSync(path.join(web,'public/media'),{recursive:true});
fs.copyFileSync(path.join(root,'MEDIA/FIRST_BELOW_CROSS_SECTION.svg'),path.join(web,'public/media/first_below_cross_section.svg'));
console.log('Generated canonical index:', files.length,'documents');
