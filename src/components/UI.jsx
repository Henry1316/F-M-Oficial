import React,{useState,useEffect} from 'react';
import {novoId} from '../utils/id.js';

export const UI={host:null,fila:[],
 confirm(msg,o={}){return new Promise(res=>this.host?this.host.confirm({msg,res,...o}):res(false))},
 toast(msg,tipo="ok"){this.host?this.host.toast(msg,tipo):this.fila.push([msg,tipo])}};
export function Dialogo({p,fim}){const r=React.useRef(null);
 useEffect(()=>{const d=r.current,antes=document.activeElement;d.showModal();d.querySelector("[data-foco]").focus();return()=>{d.close();antes&&antes.focus&&antes.focus()}},[]);
 const b="px-3 py-2 rounded-lg text-sm ";
 return <dialog ref={r} aria-labelledby="dlg-msg" onCancel={e=>{e.preventDefault();if(!p.obrig)fim(false)}} className="rounded-xl border border-violet-500 bg-[#161626] text-gray-100 p-4 max-w-md w-[92vw]">
  <p id="dlg-msg" className="whitespace-pre-line text-sm">{p.msg}</p>
  <div className="flex flex-wrap justify-end gap-2 mt-4"><button data-foco className={b+"bg-[#26263f] hover:bg-[#33335a]"} onClick={()=>fim(false)}>{p.nao||"Cancelar"}</button><button className={b+"bg-violet-600 hover:bg-violet-500 text-white"} onClick={()=>fim(true)}>{p.sim||"Confirmar"}</button></div></dialog>}
export function Avisos(){const [ds,setDs]=useState([]),[ts,setTs]=useState([]);
 useEffect(()=>{UI.host={confirm:p=>setDs(l=>[...l,{...p,id:novoId()}]),toast:(msg,tipo)=>{const id=novoId();setTs(l=>[...l,{id,msg,tipo}]);setTimeout(()=>setTs(l=>l.filter(x=>x.id!==id)),tipo==="erro"?8000:3500)}};
  UI.fila.splice(0).forEach(a=>UI.toast(...a));return()=>{UI.host=null}},[]);
 const p=ds[0];
 return <>{p&&<Dialogo key={p.id} p={p} fim={v=>{setDs(l=>l.slice(1));p.res(v)}}/>}
  <div aria-live="polite" role="status" className="fixed z-50 bottom-4 left-4 right-4 flex flex-col items-center gap-2 pointer-events-none">{ts.map(t=><div key={t.id} className={"rounded-lg px-4 py-2 text-sm shadow-lg text-white "+(t.tipo==="erro"?"bg-red-800":"bg-violet-700")}>{t.msg}</div>)}</div></>}
