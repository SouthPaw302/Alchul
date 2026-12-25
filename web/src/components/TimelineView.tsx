import React, { useState } from 'react';
import { TIMELINE_PHASES, TIMELINE_INTRO } from '../data/timelineData.ts';
import { MarkdownRenderer } from './MarkdownRenderer.tsx';
import { ChevronLeft, ChevronRight, Hourglass } from 'lucide-react';
export const TimelineView: React.FC<{onOpenCodexDoc?:(path:string)=>void}> = ({onOpenCodexDoc}) => {
  const [selected,setSelected]=useState(0);
  const [era,setEra]=useState('all');
  const visible=TIMELINE_PHASES.filter(p=>era==='all'||(era==='surface'&&p.phase<=8)||(era==='descent'&&p.phase>=9&&p.phase<=11)||(era==='deep'&&p.phase>=12));
  const current=visible.find(p=>p.phase===selected)||visible[0];
  if(!current)return <p>Timeline unavailable.</p>;
  const pos=visible.indexOf(current);
  return <div className="min-h-[calc(100vh-4rem)] flex flex-col lg:flex-row">
    <aside className="lg:w-80 shrink-0 border-r border-stone-800 p-4 space-y-3">
      <h2 className="flex items-center gap-2 text-amber-300 font-serif font-bold"><Hourglass/> Deep-Time Chronometer</h2>
      <p className="text-sm text-stone-400">{TIMELINE_PHASES.length} canonical story phases, from founder ecology to the present. Dates are working ranges, not fixed chronology.</p>
      <div className="flex flex-wrap gap-1">{[['all','All'],['surface','Surface'],['descent','Descent'],['deep','Deep Earth']].map(([id,label])=><button key={id} aria-pressed={era===id} onClick={()=>setEra(id)} className={'px-2 py-1 rounded border border-stone-700 text-sm '+(era===id?'bg-amber-950 text-amber-200':'')}>{label}</button>)}</div>
      <div className="space-y-1 max-h-96 overflow-y-auto">{visible.map(p=><button key={p.phase} aria-pressed={p.phase===current.phase} onClick={()=>setSelected(p.phase)} className={'block w-full text-left rounded border p-3 '+(p.phase===current.phase?'border-amber-500 bg-stone-900':'border-stone-800')}><span className="text-xs font-mono text-amber-400">Phase {p.phase}</span><div>{p.title}</div></button>)}</div>
    </aside>
    <main className="flex-1 p-5 lg:p-10 max-w-5xl">
      <details className="mb-5 border border-stone-800 p-3 rounded"><summary className="cursor-pointer text-amber-300">Authoring scale and source notes</summary><MarkdownRenderer content={TIMELINE_INTRO} onLinkClick={onOpenCodexDoc}/></details>
      <p className="text-amber-400 text-xs uppercase">Phase {current.phase}</p>
      <h1 className="text-3xl text-amber-100 font-serif mb-5">{current.title}</h1>
      <MarkdownRenderer content={current.content} onLinkClick={onOpenCodexDoc}/>
      <div className="flex justify-between mt-5"><button disabled={pos===0} onClick={()=>setSelected(visible[pos-1].phase)} className="disabled:opacity-30 flex items-center gap-2"><ChevronLeft/> Previous</button><button disabled={pos===visible.length-1} onClick={()=>setSelected(visible[pos+1].phase)} className="disabled:opacity-30 flex items-center gap-2">Next <ChevronRight/></button></div>
      <button className="mt-5 text-sky-300 underline" onClick={()=>onOpenCodexDoc?.('TIMELINE.md')}>Read the canonical timeline</button>
    </main>
  </div>;
};
