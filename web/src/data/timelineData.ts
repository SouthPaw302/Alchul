import { UNIVERSE_FILES } from './universeData.ts';
const source = UNIVERSE_FILES.find(file => file.path === 'TIMELINE.md');
if (!source) throw new Error('Canonical timeline unavailable');
export const TIMELINE_INTRO = source.content.split(/^## Phase 0\b/m)[0];
export type TimelinePhase = {phase:number,title:string,content:string};
export const TIMELINE_PHASES: TimelinePhase[] = [...source.content.matchAll(/^## Phase (\d+) — (.+)\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)].map(m=>({phase:Number(m[1]),title:m[2].trim(),content:m[3].trim()}));
