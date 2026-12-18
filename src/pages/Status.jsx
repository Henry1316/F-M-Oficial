import React from 'react';

export default function renderStatus(ctx,...args){
 const {Avatar,f,nivel,temEnergiaReversa,set,preparoMax,almaPen,almaCusto,estadoAlma,defesa,setLv}=ctx;
 const Status=()=><div className="stat flex items-center gap-x-4 gap-y-1 flex-wrap text-sm bg-[#12121f] border border-[#26263f] rounded-xl px-3 py-2">
  {Avatar(40)}<div className="min-w-0 stat-nome"><b className="block truncate max-w-[12rem]">{f.nome||"Sem nome"}</b><span className="text-gray-400 text-xs">Nv {nivel} · {f.origem||"—"} · {f.niveis?Object.entries(f.niveis).map(([k,v])=>k+" "+v).join(" / "):f.esp}</span></div>
  {[["PV","pv","#ef4444"],f.esp==="Restringido"?["EST","est","#f59e0b"]:["PE","pe","#8b5cf6"],...(f.esp==="Especialista em Combate"?[["PP","pp","#f97316"]]:[]),...((temEnergiaReversa||(f.aptN||{})["Energia Reversa"]>0||((f.per||[0,0])[1]>0))?[["PER","per","#34d399"]]:[])].map(([l,k,c])=><span key={k} className="flex items-center gap-1"><b style={{color:c}}>{l}</b>
   <button className="w-7 h-7 rounded bg-[#26263f]" onClick={()=>set(k,[Math.max(0,f[k][0]-1),f[k][1]])}>−</button><b className="w-14 text-center">{f[k][0]}/{k==="pp"?preparoMax:f[k][1]}</b><button className="w-7 h-7 rounded bg-[#26263f]" onClick={()=>set(k,[Math.min(k==="pp"?preparoMax:f[k][1],f[k][0]+1),k==="pp"?[f[k][0],preparoMax][1]:f[k][1]])}>+</button></span>)}
  {almaPen>0&&<span className="text-xs text-red-300" title={"Custo de habilidades +"+almaCusto}>Alma {estadoAlma} (-{almaPen}, custo +{almaCusto})</span>}<span className="text-xs text-gray-400 ml-auto flex items-center gap-2">Defesa <b className="text-white">{defesa}</b><button className="px-2 py-1 rounded-lg bg-violet-600 text-white text-xs font-semibold" onClick={()=>setLv({pts:{},sel:[],prev:false})}>▲ Subir de nível</button></span>
 </div>;
 return Status(...args);
}
