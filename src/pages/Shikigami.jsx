import React from 'react';
import {UI} from '../components/UI.jsx';
import {num,tc,sg} from '../utils/calc.js';

export default function renderShikigami(ctx,...args){
 const {f,set,CARD,PRI,setF,BTN,setTab,fm,setFm,DiceBtn,atacar,rd,mostrar,rolar}=ctx;
 const Shiki=()=>{
  const L=f.shiki||[],upS=(id,pt)=>set("shiki",L.map(x=>x.id===id?{...x,...pt}:x));
  const aplicar=(x,delta)=>upS(x.id,{pv:[Math.max(0,Math.min(x.pv[1],x.pv[0]+delta)),x.pv[1]]});
  return <div className="space-y-3">
   <section className={CARD+" flex flex-wrap items-center gap-2"}><b className="text-sm">Rodada {f.rodada}</b>
    <button className={PRI} onClick={()=>setF(p=>({...p,rodada:p.rodada+1,acoes:{}}))}>Novo turno</button>
    <button className={BTN} title="Volta para a rodada 1 e libera todas as ações" onClick={()=>setF(p=>({...p,rodada:1,acoes:{}}))}>Zerar rodadas</button>
    {L.length>0&&<button className={BTN+" ml-auto"} onClick={async()=>{if(await UI.confirm("Dispensar todos os shikigamis do combate?"))set("shiki",[])}}>Dispensar todos</button>}</section>
   {L.length===0&&<div className="text-center py-8 text-gray-400"><p className="font-semibold text-white">Nenhum shikigami em combate</p><p className="text-sm mt-1">Use uma invocação na aba Feitiços (Dez Sombras, Cólera das Estrelas, Cópia...) e ela aparece aqui com PV, ataques e perícias.</p><button className={BTN+" mt-3"} onClick={()=>setTab("feiticos")}>Ir aos Feitiços</button></div>}
   <div className="grid md:grid-cols-2 gap-3 items-start">{L.map(x=>{const mort=x.pv[0]<=0,pct=Math.max(0,x.pv[0]/x.pv[1]*100),v=num(fm["sv"+x.id]);
    return <div key={x.id} className={CARD+" space-y-2 "+(mort?"opacity-60":"")}>
     <div className="flex items-start justify-between gap-2"><div><b className="text-base">{tc(x.n)}</b><div className="flex flex-wrap gap-1 mt-1"><span className="px-2 py-0.5 rounded-full border border-emerald-500 bg-emerald-900/60 text-emerald-200 text-[11px]">Shikigami</span>{x.grau&&<span className="px-2 py-0.5 rounded-full border border-[#3a3a3a] bg-[#222] text-[11px]">{x.grau}</span>}{mort&&<span className="px-2 py-0.5 rounded-full bg-red-800 text-[11px]">Derrotado</span>}</div></div>
      <button className="text-xs text-red-300" onClick={()=>set("shiki",L.filter(y=>y.id!==x.id))}>Dispensar</button></div>
     <div><div className="flex justify-between text-sm"><b>PV</b><b>{x.pv[0]} / {x.pv[1]}</b></div><div className="h-3 rounded-full bg-[#1d1d33] overflow-hidden"><div className="h-full transition-all" style={{width:pct+"%",background:pct>50?"#10b981":pct>25?"#f59e0b":"#ef4444"}}/></div></div>
     <div className="flex items-center gap-2"><input type="number" min="0" className="w-20 text-center" placeholder="valor" value={fm["sv"+x.id]||""} onChange={e=>setFm({...fm,["sv"+x.id]:e.target.value})}/>
      <button className="px-3 py-1 rounded-lg bg-red-700 text-sm" onClick={()=>{if(v>0){aplicar(x,-v);setFm({...fm,["sv"+x.id]:""})}}}>Receber dano</button>
      <button className="px-3 py-1 rounded-lg bg-emerald-700 text-sm" onClick={()=>{if(v>0){aplicar(x,v);setFm({...fm,["sv"+x.id]:""})}}}>Curar</button>
      <button className="w-8 h-8 rounded bg-[#26263f]" onClick={()=>aplicar(x,-1)}>−</button><button className="w-8 h-8 rounded bg-[#26263f]" onClick={()=>aplicar(x,1)}>+</button></div>
     <div className="grid grid-cols-3 gap-1 text-center text-xs"><div className="bg-[#161626] rounded p-1"><div className="text-gray-400">CA</div><b>{x.ca||"—"}</b></div><div className="bg-[#161626] rounded p-1 col-span-2"><div className="text-gray-400">Movimento</div><b>{x.mov||"—"}</b></div></div>
     {x.attrs&&<p className="text-[11px] text-gray-400">{x.attrs}</p>}
     {x.acoes.length>0&&<div className="space-y-1"><b className="text-xs text-gray-400">AÇÕES</b>{x.acoes.map((a,i)=><div key={i} className="bg-[#161626] rounded-lg p-2 space-y-1"><div className="flex items-center justify-between gap-2"><span className="text-sm"><b>{a.n}</b> <span className="text-[11px] text-gray-500">{a.tp}</span></span>
       <span className="flex items-center gap-2 shrink-0">{a.atq!=null&&<><span className="text-xs text-gray-300">{sg(a.atq)}</span><DiceBtn onClick={()=>atacar(tc(x.n)+" · "+a.n,[["Bônus de ataque",a.atq]],a.dano,f.margem)}/></>}
        {a.atq==null&&a.dano&&<><span className="text-xs text-gray-300">{a.dano}</span><DiceBtn onClick={()=>{const r=rd(a.dano,false);mostrar({nome:tc(x.n)+" · "+a.n,semD20:true,total:r.tot,partes:[],linhas:[r.txt]})}}/></>}
        {a.cura&&<><span className="text-xs text-emerald-300">+{a.cura}</span><DiceBtn onClick={()=>{const r=rd(a.cura,false);aplicar(x,r.tot);mostrar({nome:tc(x.n)+" · "+a.n+" (cura)",semD20:true,total:r.tot,partes:[],linhas:[r.txt,"PV recuperados pelo shikigami."]})}}/></>}</span></div>
       <details><summary className="cursor-pointer text-[11px] text-gray-500">Descrição</summary><p className="text-xs text-gray-300 mt-1">{a.tx}</p></details></div>)}</div>}
     {x.per.length>0&&<div><b className="text-xs text-gray-400">PERÍCIAS</b><div className="flex flex-wrap gap-1 mt-1">{x.per.map(q=><button key={q.n} className="px-2 py-1 rounded-lg bg-[#161626] text-xs hover:bg-[#26263f]" onClick={()=>rolar(tc(x.n)+" · "+q.n,[[q.n,q.b]])}>{q.n} {sg(q.b)} 🎲</button>)}</div></div>}
     {x.cars.length>0&&<details><summary className="cursor-pointer text-xs text-gray-400">Características ({x.cars.length})</summary>{x.cars.map((c,i)=><p key={i} className="text-xs text-gray-300 mt-1">• {c}</p>)}</details>}
    </div>})}</div>
  </div>};
 return Shiki(...args);
}
