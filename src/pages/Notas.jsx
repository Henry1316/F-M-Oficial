import React from 'react';
import {INIT} from '../data/regras.js';
import {UI} from '../components/UI.jsx';

export default function renderNotas(ctx,...args){
 const {f,set,CARD,BTN,setBk,PRI,setF,bk}=ctx;
 const Notas=()=><div className="space-y-3">
{[["tracos","Traços de Personalidade"],["ideais","Ideais"],["ligacoes","Ligações"],["complicacoes","Complicações"],["dominio","Domínio Inato"]].map(([k,l])=><label key={k} className="block text-xs text-gray-400">{l}<textarea className="w-full mt-1 bg-[#161626] border border-[#2d2d4a] rounded-md text-sm text-white p-2" rows={2} value={f[k]||""} onChange={e=>set(k,e.target.value)}/></label>)}
  <label className={CARD+" block text-sm"}>Aparência e personalidade<textarea rows="4" className="w-full mt-1 bg-[#161626] border border-[#2d2d4a] rounded-md p-2" value={f.aparencia} onChange={e=>set("aparencia",e.target.value)}/></label>
  <label className={CARD+" block text-sm"}>Anotações da campanha<textarea rows="8" className="w-full mt-1 bg-[#161626] border border-[#2d2d4a] rounded-md p-2" value={f.notas} onChange={e=>set("notas",e.target.value)}/></label>
  <section className={CARD+" space-y-2"}><b className="text-sm">Backup da ficha</b>
   <div className="flex gap-2"><button className={BTN} onClick={()=>setBk(JSON.stringify(f))}>Exportar (gera o texto)</button><button className={PRI} onClick={()=>{try{setF({...INIT,...JSON.parse(bk)});UI.toast("Ficha importada.")}catch(e){UI.toast("Texto inválido.","erro")}}}>Importar (cole o texto)</button></div>
   <textarea rows="4" className="w-full bg-[#161626] border border-[#2d2d4a] rounded-md p-2 text-xs" placeholder="Copie este texto para guardar a ficha ou cole aqui para restaurar." value={bk} onChange={e=>setBk(e.target.value)}/></section>
 </div>;
 return Notas(...args);
}
