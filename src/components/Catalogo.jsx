import React,{useState} from 'react';
import {MSIS,MGEN,MPRE,MTIPO,MCAT} from '../data/mestre.js';
import {DB} from '../data/index.js';

export function Catalogo({onPick}){
 const [t,setT]=useState("tec"),[q,setQ]=useState(""),[cu,setCu]=useState({n:"",d:""});
 const ABAS=[["tec","Básicas"],["sis","Do sistema"],["gen","Genéricos"],["car","Características"],["esp","Especiais"],["apt","Aptidões"],["dot","Dotes"],["trn","Treinamentos"]];
 const base=t==="sis"?MSIS:t==="gen"?MGEN:t==="tec"?Object.values(MPRE).map(p=>({n:p.n,d:MTIPO[p.tipo]+(p.tr?" ("+p.tr+")":"")+" · dano "+p.dano+(p.max?" · 20 PE, recarga 4, ignora RD":""),kind:"tec",data:{...p}})).concat([{n:"Técnica em branco",d:"Teste de acerto genérico: renomeie e ajuste.",kind:"tec",data:{n:"Nova técnica",tipo:"acerto",dano:""}}]):MCAT[t].map(([n,d,g])=>({n,d:(g?g+" · ":"")+d,kind:"hab",k:t}));
 const l=base.filter(i=>(i.n+i.d).toLowerCase().includes(q.toLowerCase())).slice(0,150);
 return <div className="rounded-lg border border-[#2d2d4a] bg-[#0f0f1c] p-2 space-y-2">
  <div className="flex flex-wrap gap-1">{ABAS.map(([k,n])=><button key={k} onClick={()=>setT(k)} className={"px-2 py-1 rounded text-xs "+(t===k?"bg-violet-600 text-white":"bg-[#1b1b30] text-gray-300")}>{n}</button>)}<input className="ml-auto text-xs" placeholder="Buscar..." value={q} onChange={e=>setQ(e.target.value)}/>{t==="sis"&&<select className="text-xs" value="" onChange={e=>setQ(e.target.value)}><option value="">Filtrar por técnica…</option>{DB.TEC.map(x=><option key={x.n} value={x.n}>{x.n}</option>)}</select>}</div>
  <div className="max-h-64 overflow-y-auto space-y-1">{l.map(i=><div key={i.n+"|"+i.d} className="flex items-start gap-2 text-xs bg-[#161626] rounded p-1.5"><div className="flex-1"><b>{i.n}</b><div className="text-gray-400">{i.d}</div></div>{onPick&&<button className="px-2 py-1 rounded bg-violet-600 text-white shrink-0" onClick={()=>onPick(i.kind==="tec"?{kind:"tec",data:{...i.data}}:{kind:"hab",k:i.k,n:i.n,d:i.d})}>Adicionar</button>}</div>)}</div>
  {onPick&&!["tec","sis","gen"].includes(t)&&<div className="flex flex-wrap gap-1 text-xs"><input className="w-40" placeholder="Habilidade própria" value={cu.n} onChange={e=>setCu({...cu,n:e.target.value})}/><input className="flex-1 min-w-[8rem]" placeholder="Descrição" value={cu.d} onChange={e=>setCu({...cu,d:e.target.value})}/><button className="px-2 py-1 rounded bg-[#26263f]" disabled={!cu.n.trim()} onClick={()=>{onPick({kind:"hab",k:t,n:cu.n.trim(),d:cu.d});setCu({n:"",d:""})}}>Criar</button></div>}
 </div>}
