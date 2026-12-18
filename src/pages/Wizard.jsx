import React from 'react';
import {ATTRS,ORI_RULE,VIDA,PEN,INIT,TEC,ESP_PERS,ORIGENS,CLAS,ESPS,ACC,ESPI} from '../data/regras.js';
import {CP,num,mod,sg} from '../utils/calc.js';
import {Decoracao,Heroi,Emblema,Tinta,lerImagem,GaleriaRetrato} from '../components/Visual.jsx';

export default function renderWizard(ctx,...args){
 const {wz,setWz,setF,setTab,Aviso,setMestre,setConta,user,CARD,PRI,BTN,set}=ctx;
 const Wizard=()=>{
  const ATT=ATTRS.map(a=>a[0]),w=wz,setW=(pt)=>setWz({...wz,...pt});
  const base={};ATT.forEach(a=>{base[a]=w.metodo==="pontos"?w.pts[a]:(w.asg[a]!=null?w.pool[w.asg[a]]:null)});
  const gasto=ATT.reduce((t,a)=>t+(CP[w.pts[a]]||0),0);
  const baseOk=w.metodo==="pontos"?gasto<=17:(w.pool.length===6&&ATT.every(a=>base[a]!=null));
  const regra=ORI_RULE[w.origem==="Herdado"?w.cla:w.origem];
  const bonus={};ATT.forEach(a=>bonus[a]=0);let bonOk=false,resta=0;
  if(regra){if(regra.fixed)Object.entries(regra.fixed).forEach(([a,v])=>bonus[a]+=v);
   if(regra.t==="21"){const A=w.b21.a,Bq=w.b21.b;if(A)bonus[A]+=2;if(Bq)bonus[Bq]+=1;bonOk=!!A&&!!Bq&&A!==Bq&&(!regra.p||(regra.p.includes(A)&&regra.p.includes(Bq)))}
   else{let u=0;ATT.forEach(a=>{const v=w.bf[a]||0;bonus[a]+=v;u+=v});resta=regra.pts-u;bonOk=resta===0}}
  const fin={};ATT.forEach(a=>fin[a]=(base[a]??10)+bonus[a]);
  const espOk=(e)=>w.origem==="Restringido"?e==="Restringido":e!=="Restringido"&&!(w.origem==="Sem Técnica"&&e==="Especialista em Técnica");
  const valido=[baseOk,!!w.origem&&bonOk,!!w.esp&&espOk(w.esp),true][w.passo];
  const rolar4d6=()=>{const pool=[];for(let i=0;i<6;i++){const d=[0,0,0,0].map(()=>1+Math.floor(Math.random()*6)).sort((a,b)=>a-b);pool.push(d[1]+d[2]+d[3])}setW({pool,asg:{}})};
  const criar=()=>{const n=Math.max(1,Math.min(20,num(w.nivel)||1)),c=mod(fin.CON),[v1,,fx]=VIDA[w.esp],m=mod(fin[w.chave]),pv=v1+c+(n-1)*(fx+c),pe=w.esp==="Restringido"?0:PEN[w.esp]*n+(["Especialista em Técnica","Controlador","Suporte"].includes(w.esp)?m:0),es=w.esp==="Restringido"?4*n:0;
   const pp=w.esp==="Especialista em Combate"?Math.max(0,n+mod(fin.SAB)):0;setF({...INIT,nome:w.nome,nivel:n,origem:w.origem,cla:w.origem==="Herdado"?w.cla:"",esp:w.esp,chave:w.chave,tecnica:w.origem==="Herdado"?(TEC[w.cla]||""):"",attrs:fin,pv:[pv,pv],pe:[pe,pe],est:[es,es],pp:[pp,pp],per:[0,0],retrato:w.retrato||"",pronto:true});setTab("ficha")};
  const PASSOS=["Atributos","Origem","Especialização","Identidade"];
  const Sel=(val,fn,opts)=><select value={val||""} onChange={e=>fn(e.target.value)}><option value="">—</option>{opts.map(a=><option key={a}>{a}</option>)}</select>;
  return <><Decoracao key={"wz"+(w.esp||"")} par={[ESP_PERS[w.esp]||"yuji",w.esp==="Especialista em Técnica"?"sukuna":"gojo"]}/>{Aviso()}<div className="palco max-w-2xl mx-auto p-4 space-y-4">
   <button onClick={()=>setMestre(true)} className="w-full min-h-[44px] rounded-xl border border-violet-500 bg-[#1b1b30] text-violet-300 font-semibold hover:bg-[#26263f]">Mestres, cliquem aqui</button>
   <button onClick={()=>setConta(true)} className="w-full min-h-[44px] rounded-xl border border-emerald-500 bg-[#1b1b30] text-emerald-300 font-semibold hover:bg-[#26263f]">{user?"☁ Conta: "+user.email:"Entrar ou criar conta (salvar na nuvem)"}</button>
   <Heroi><div className="py-4 sm:py-6 pr-24 sm:pr-40"><p className="jp text-xs tracking-[.3em] text-violet-300">呪術師 · FICHA DE PERSONAGEM</p><h1 className="jp text-3xl sm:text-4xl font-extrabold"><span className="text-violet-400">F&amp;M:</span> Feiticeiros</h1><p className="text-gray-300 text-sm mt-1">Crie seu personagem em 4 passos</p></div></Heroi>
   <div className="flex gap-1">{PASSOS.map((n,i)=><div key={n} className={"flex-1 text-center text-xs py-1 rounded "+(i===w.passo?"bg-violet-600 text-white":i<w.passo?"bg-[#26263f] text-violet-300":"bg-[#161626] text-gray-500")}>{i+1}. {n}</div>)}</div>
   {w.passo===0&&<section className={CARD+" space-y-3"}>
    <h2 className="font-bold">Distribua seus atributos</h2>
    <div className="flex flex-wrap gap-1">{[["fixos","Valores fixos"],["pontos","Compra por pontos"],["rolagem","Rolagem 4d6"]].map(([k,n])=><button key={k} onClick={()=>setW({metodo:k,asg:{},pool:k==="fixos"?[15,14,13,12,10,8]:[]})} className={"px-3 py-1 rounded-lg text-sm "+(w.metodo===k?"bg-violet-600":"bg-[#1b1b30] text-gray-300")}>{n}</button>)}</div>
    <p className="text-xs text-gray-400">{w.metodo==="fixos"?"Distribua os valores 15, 14, 13, 12, 10 e 8 entre os seis atributos.":w.metodo==="pontos"?"Todos começam em 10 e você tem 17 pontos. Máximo 15 por atributo; reduzir para 8 ou 9 devolve pontos (9 = +1, 8 = +2). Custos: 11 = 2, 12 = 3, 13 = 4, 14 = 5, 15 = 7.":"Role 4d6 por atributo, descartando o menor dado. Depois distribua os seis resultados."}</p>
    {w.metodo==="rolagem"&&<button className={PRI} onClick={rolar4d6}>{w.pool.length?"Rolar de novo":"Rolar atributos"}</button>}
    {w.metodo==="pontos"&&<div className="text-sm">Pontos restantes: <b className={17-gasto<0?"text-red-400":"text-emerald-400"}>{17-gasto}</b></div>}
    {w.metodo!=="pontos"&&w.pool.length>0&&<div className="flex gap-1 flex-wrap text-sm">Valores: {w.pool.map((v,i)=><span key={i} className={"px-2 rounded "+(Object.values(w.asg).includes(i)?"bg-[#1b1b30] text-gray-500 line-through":"bg-violet-700")}>{v}</span>)}</div>}
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">{ATTRS.map(([k,n])=><div key={k} className="bg-[#161626] rounded-lg p-2 text-center">
     <div className="text-xs text-gray-400">{n}</div>
     {w.metodo==="pontos"?<div className="flex items-center justify-center gap-1 my-1"><button className="w-7 h-7 rounded bg-[#26263f]" onClick={()=>setW({pts:{...w.pts,[k]:Math.max(8,w.pts[k]-1)}})}>−</button><b className="w-8 text-lg">{w.pts[k]}</b><button className="w-7 h-7 rounded bg-[#26263f]" onClick={()=>setW({pts:{...w.pts,[k]:Math.min(15,w.pts[k]+1)}})}>+</button></div>
     :<select className="my-1" value={w.asg[k]??""} onChange={e=>{const a={...w.asg};if(e.target.value==="")delete a[k];else a[k]=+e.target.value;setW({asg:a})}}><option value="">—</option>{w.pool.map((v,i)=>(!Object.entries(w.asg).some(([kk,ii])=>ii===i&&kk!==k))&&<option key={i} value={i}>{v}</option>)}</select>}
     <div className="text-xs text-violet-300">{base[k]!=null?"Mod. "+sg(mod(base[k])):" "}</div></div>)}</div>
   </section>}
   {w.passo===1&&<section className={CARD+" space-y-3"}>
    <h2 className="font-bold">Escolha sua origem</h2>
    <div className="grid sm:grid-cols-2 gap-2">{Object.keys(ORIGENS).map(k=><button key={k} onClick={()=>setW({origem:k,cla:"",b21:{},bf:{},esp:k==="Restringido"?"Restringido":(w.esp==="Restringido"?"":w.esp)})} className={"text-left rounded-lg p-3 border "+(w.origem===k?"border-violet-500 bg-[#1b1b30]":"border-[#26263f] bg-[#161626]")}><b>{k}</b><div className="text-xs text-gray-400 mt-1">Atributos: {ORIGENS[k][0]}</div></button>)}</div>
    {w.origem&&<p className="text-sm text-gray-300">{ORIGENS[w.origem][1]}</p>}
    {w.origem==="Herdado"&&<div className="flex flex-wrap gap-2">{Object.keys(CLAS).map(c=><button key={c} onClick={()=>setW({cla:c,b21:{},bf:{}})} className={"px-3 py-1 rounded-lg text-sm flex items-center gap-1 "+(w.cla===c?"bg-violet-600":"bg-[#1b1b30] text-gray-300")}><Emblema k={c} s={18}/>{c}</button>)}{CLAS[w.cla]&&<p className="w-full text-sm text-gray-300">{CLAS[w.cla][1]}</p>}</div>}
    {regra&&regra.t==="21"&&<div className="flex flex-wrap items-center gap-2 text-sm">+2 em {Sel(w.b21.a,v=>setW({b21:{...w.b21,a:v}}),regra.p||ATT)} +1 em {Sel(w.b21.b,v=>setW({b21:{...w.b21,b:v}}),regra.p||ATT)}{w.b21.a&&w.b21.a===w.b21.b&&<span className="text-red-400 text-xs">Escolha atributos diferentes.</span>}</div>}
    {regra&&regra.t==="free"&&<div className="space-y-1"><div className="text-sm">{regra.fixed&&"Bônus fixo: +1 em FOR, DES e CON. "}Pontos para distribuir: <b className={resta<0?"text-red-400":"text-emerald-400"}>{resta}</b> (máx. {regra.max} por atributo{regra.ok?"; apenas FOR, DES e CON":""})</div>
     <div className="flex flex-wrap gap-2">{ATT.filter(a=>!regra.ok||regra.ok.includes(a)).map(a=><span key={a} className="flex items-center gap-1 bg-[#161626] rounded px-2 py-1">{a}<button className="w-6 h-6 rounded bg-[#26263f]" onClick={()=>setW({bf:{...w.bf,[a]:Math.max(0,(w.bf[a]||0)-1)}})}>−</button><b>{w.bf[a]||0}</b><button disabled={resta<=0||(w.bf[a]||0)>=regra.max} className="w-6 h-6 rounded bg-[#26263f] disabled:opacity-40" onClick={()=>setW({bf:{...w.bf,[a]:(w.bf[a]||0)+1}})}>+</button></span>)}</div></div>}
   </section>}
   {w.passo===2&&<section className={CARD+" space-y-2"}>
    <h2 className="font-bold">Escolha sua especialização</h2>
    <div className="grid sm:grid-cols-2 gap-2">{Object.keys(ESPS).map(e=>{const ok=espOk(e);return <button key={e} disabled={!ok} onClick={()=>setW({esp:e})} style={{"--acc":ACC[e][0],"--accl":ACC[e][2]}} className={"relative overflow-hidden text-left rounded-lg p-3 pr-16 border disabled:opacity-40 "+(w.esp===e?"border-violet-500 bg-[#1b1b30]":"border-[#26263f] bg-[#161626]")}><Tinta k={ESP_PERS[e]} className={"absolute -right-2 top-1 bottom-0 w-20 base "+(w.esp===e?"opacity-60":"opacity-25")}/><div className="relative flex items-center gap-2"><span style={{color:ACC[e][0]}}><Emblema k={e} s={30}/></span><b>{e}</b></div><div className="relative text-xs text-violet-300 mt-1">PV inicial {VIDA[e][0]} · {e==="Restringido"?"Estamina 4/nível":PEN[e]+" PE/nível"}</div><div className="relative text-xs text-gray-400 mt-1">{ESPI[e]}{!ok?" (indisponível para a sua origem)":""}</div></button>})}</div>
    <label className="text-sm text-gray-300 block">Atributo-chave (CD das habilidades e Feitiços) <select className="ml-2" value={w.chave} onChange={e=>setW({chave:e.target.value})}>{ATTRS.map(([k,n])=><option key={k} value={k}>{n}</option>)}</select></label>
   </section>}
   {w.passo===3&&<section className={CARD+" space-y-3"}>
    <h2 className="font-bold">Identidade e resumo</h2>
    <div className="flex flex-wrap gap-2"><label className="flex-1 min-w-[10rem] text-xs text-gray-400">Nome do personagem<input className="w-full text-base" value={w.nome} onChange={e=>setW({nome:e.target.value})}/></label><label className="text-xs text-gray-400">Nível inicial<input type="number" min="1" max="20" className="w-20 block text-base" value={w.nivel} onChange={e=>setW({nivel:e.target.value})}/></label></div>
    <div className="flex items-center gap-3"><span style={{width:64,height:64,color:"var(--acc)",borderColor:"var(--acc)"}} className="rounded-full border-2 flex items-center justify-center overflow-hidden shrink-0">{w.retrato?<img src={w.retrato} alt="" className="w-full h-full object-cover object-top bg-white"/>:<Emblema k={w.esp} s={38}/>}</span><div className="min-w-0 space-y-2"><label className="inline-block cursor-pointer px-3 py-1 rounded-lg bg-[#26263f] text-sm">Enviar retrato (opcional)<input type="file" accept="image/*" className="hidden" onChange={e=>lerImagem(e.target.files[0],d=>setW({retrato:d}))}/></label><GaleriaRetrato atual={w.retrato} onPick={v=>setW({retrato:v})}/></div></div>
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">{ATTRS.map(([k])=><div key={k} className="bg-[#161626] rounded-lg p-2"><div className="text-xs text-gray-400">{k}</div><div className="text-xl font-bold">{fin[k]}</div><div className="text-xs text-violet-300">{sg(mod(fin[k]))}</div></div>)}</div>
    <p className="text-sm text-gray-300">{w.origem}{w.cla?" ("+w.cla+")":""} · {w.esp} · atributo-chave {w.chave}. PV, PE e Estamina serão calculados automaticamente e podem ser editados depois.</p>
   </section>}
   <div className="flex justify-between gap-2">
    <button className={BTN} disabled={w.passo===0} onClick={()=>setW({passo:w.passo-1})}>Voltar</button>
    {w.passo<3?<button className={PRI} disabled={!valido} onClick={()=>setW({passo:w.passo+1})}>Avançar</button>:<button className={PRI} onClick={criar}>Criar personagem</button>}
   </div>
   <p className="text-center"><button className="text-xs text-gray-500 underline" onClick={()=>set("pronto",true)}>Já tenho ficha pronta: pular criação</button></p>
  </div></>};
 return Wizard(...args);
}
