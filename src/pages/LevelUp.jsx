import React from 'react';
import {DB} from '../data/index.js';
import {ATTRS,VIDA,PEN} from '../data/regras.js';
import {mod,bt,tc} from '../utils/calc.js';
import {UI} from '../components/UI.jsx';
import {ExecChip} from '../components/Visual.jsx';

export default function renderLevelUp(ctx,...args){
 const {lv,f,nivel,setF,setLv,BTN,B,PRI}=ctx;
 const LevelUp=()=>{
  const E=lv.esp||f.esp,nE=f.niveis?(f.niveis[E]||0):(E===f.esp?nivel:0),N=nivel+1,Ne=nE+1,T=DB.NIV[E]||{r:{},n:[]},row=T.r[Ne]||"",ptsTot=f.niveis?(N%4===0?2:0):(/2 Pontos de Atributo/i.test(row)?2:0),usados=Object.values(lv.pts).reduce((a,b)=>a+b,0);
  const at2={...f.attrs};ATTRS.forEach(([k])=>at2[k]=f.attrs[k]+(lv.pts[k]||0));
  const lim=k=>E==="Restringido"&&["FOR","DES","CON"].includes(k)?30:20;
  const fx=VIDA[E][2],dPV=Math.max(1,fx+mod(at2.CON)),dPE=PEN[E],dEs=E==="Restringido"?4:0,cota=2+Math.floor(N/2)+(N>=10?1:0)+(N>=20?1:0),cotaAnt=2+Math.floor(nivel/2)+(nivel>=10?1:0)+(nivel>=20?1:0);
  const novas=(DB.HAB[E]||[]).filter(h=>(lv.prev?h.l<=Ne:h.l===Ne)&&!f.habs.some(x=>x.n===h.n&&x.e===E&&(x.k||"hab")==="hab"));
  const confirmar=()=>{if(ptsTot&&usados!==ptsTot){UI.toast("Distribua os "+ptsTot+" pontos de atributo.","erro");return}
   const adds=novas.filter(h=>lv.sel.includes(h.n)).map(h=>({k:"hab",e:E,l:h.l,n:h.n,d:h.d,custo:h.custo,execucao:h.execucao,alcance:h.alcance,gatilho:h.gatilho,pre:h.pre,b:h.b}));
   setF(p=>({...p,niveis:{...(p.niveis||{[p.esp]:nivel}),[E]:nE+1},nivel:N,attrs:at2,pv:[p.pv[0]+dPV,p.pv[1]+dPV],pe:[p.pe[0]+dPE,p.pe[1]+dPE],est:[p.est[0]+dEs,p.est[1]+dEs],habs:[...p.habs,...adds]}));setLv(null)};
  return <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-3" onClick={()=>setLv(null)}><div className="bg-[#14142a] border border-violet-500 rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-4 space-y-3 text-sm" onClick={e=>e.stopPropagation()}>
   {nivel>=20?<><h2 className="text-lg font-bold">Nível máximo</h2><p className="text-gray-300">Seu personagem já está no nível 20.</p><button className={BTN} onClick={()=>setLv(null)}>Fechar</button></>:<>
   <h2 className="text-lg font-bold">Subir para o nível {N}</h2>
<section className="bg-[#161626] rounded-lg p-3 space-y-1"><b>Especialização deste nível (Multiclasse)</b><select className="w-full bg-[#1d1d33] rounded p-1" value={E} onChange={e=>setLv({...lv,esp:e.target.value,sel:[]})}>{Object.keys(VIDA).filter(x=>f.esp==="Restringido"?x==="Restringido":x!=="Restringido").map(x=><option key={x}>{x}</option>)}</select>
<p className="text-xs text-gray-400">Exige os requisitos de Multiclasse da outra especialização. Ao entrar em uma nova, você recebe só a habilidade base, PV de nível subsequente e PE igual ao valor da especialização, sem novos treinamentos. Restringidos não fazem Multiclasse. Nível efetivo para efeitos de habilidade em {E}: {nE+Math.floor((nivel-nE)/2)} (não vale para pré-requisitos). Níveis: {Object.entries(f.niveis||{[f.esp]:nivel}).map(([k,v])=>k+" "+v).join(" · ")}</p></section>
   <section className="bg-[#161626] rounded-lg p-3 space-y-1"><b className="text-violet-300">Ganhos do nível {Ne} de {E}</b><p>{row||"—"}</p></section>
   <section className="space-y-1"><b>Automático</b>
    <p className="text-gray-300">PV máximo +{dPV} ({f.pv[1]} → {f.pv[1]+dPV}) · {E==="Restringido"?"Estamina +"+dEs+" ("+f.est[1]+" → "+(f.est[1]+dEs)+")":"PE máximo +"+dPE+" ("+f.pe[1]+" → "+(f.pe[1]+dPE)+")"} · Dados de vida {N}</p>
    {bt(N)!==B&&<p className="text-emerald-300">Bônus de treinamento sobe: +{B} → +{bt(N)}</p>}
    {cota>cotaAnt&&<p className="text-gray-300">Você recebe um novo Feitiço (cota base {cota}). Adicione na aba Feitiços.</p>}
    {N===10&&<p className="text-gray-300">Você se torna mestre em uma perícia à sua escolha (aba Perícias, toque no grau).</p>}
    <p className="text-gray-300">Aptidão amaldiçoada: o livro concede uma a cada nível (veja em Habilidades → Poderes de Classe → Aptidões).</p></section>
   {ptsTot>0&&<section className="space-y-1"><b>Pontos de atributo: <span className={usados===ptsTot?"text-emerald-400":"text-amber-300"}>{ptsTot-usados} restante(s)</span></b>
    <div className="grid grid-cols-3 gap-2">{ATTRS.map(([k])=><div key={k} className="bg-[#161626] rounded-lg p-2 text-center"><div className="text-xs text-gray-400">{k}</div><div className="font-bold">{f.attrs[k]}{(lv.pts[k]||0)>0&&<span className="text-emerald-400"> → {at2[k]}</span>}</div>
     <div className="flex justify-center gap-1 mt-1"><button className="w-7 h-7 rounded bg-[#26263f]" onClick={()=>setLv({...lv,pts:{...lv.pts,[k]:Math.max(0,(lv.pts[k]||0)-1)}})}>−</button><button className="w-7 h-7 rounded bg-[#26263f] disabled:opacity-40" disabled={usados>=ptsTot||at2[k]>=lim(k)} onClick={()=>setLv({...lv,pts:{...lv.pts,[k]:(lv.pts[k]||0)+1}})}>+</button></div></div>)}</div></section>}
   <section className="space-y-1"><div className="flex items-center justify-between"><b>Habilidades de {E}</b><label className="text-xs text-gray-400 flex items-center gap-1"><input type="checkbox" style={{minWidth:"auto"}} checked={lv.prev} onChange={e=>setLv({...lv,prev:e.target.checked})}/>incluir níveis anteriores</label></div>
    <p className="text-xs text-gray-400">Marque a habilidade que você escolheu neste nível (cumpra os pré-requisitos). O livro também permite trocar a habilidade por um Talento.</p>
    {novas.length===0&&<p className="text-gray-500 text-xs">Nenhuma habilidade nova listada para este nível.</p>}
    <div className="space-y-1 max-h-56 overflow-y-auto">{novas.map(h=><label key={h.n} className="flex items-start gap-2 bg-[#161626] rounded-lg p-2 cursor-pointer"><input type="checkbox" style={{minWidth:"auto"}} className="mt-1" checked={lv.sel.includes(h.n)} onChange={e=>setLv({...lv,sel:e.target.checked?[...lv.sel,h.n]:lv.sel.filter(x=>x!==h.n)})}/><span><b>{tc(h.n)}</b> <ExecChip v={h.execucao}/> <span className="text-[11px] text-gray-500">nível {h.l}{h.pre?" · pré-req.: "+h.pre:""}</span><span className="block text-xs text-gray-400">{h.d.slice(0,140)}{h.d.length>140?"…":""}</span></span></label>)}</div></section>
   {(T.n||[]).length>0&&<details className="text-xs text-gray-400"><summary className="cursor-pointer">Regras gerais da tabela de nível</summary>{T.n.map((n,i)=><p key={i} className="mt-1">• {n}</p>)}</details>}
   <div className="flex justify-end gap-2"><button className={BTN} onClick={()=>setLv(null)}>Cancelar</button><button className={PRI} onClick={confirmar}>Confirmar nível {N}</button></div></>}
  </div></div>};
 return LevelUp(...args);
}
