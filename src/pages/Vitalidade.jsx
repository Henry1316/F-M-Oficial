import React from 'react';
import {num} from '../utils/calc.js';
import {UI} from '../components/UI.jsx';
import {novoVotoReq,votoReqAtual,avaliarVotoIA,VotoErro} from '../services/votoIA.js';

export default function renderVitalidade(ctx,...args){
 const {f,uv,d20r,mostrar,set,setF,CARD,PRI,BTN,campo,almaPen,estadoAlma,almaAt,almaMax,rolar,partesBase,B,setU,setVotoResultado,setVotoErro,votoMostrarChave,votoApiKey,setVotoApiKey,setVotoMostrarChave,votoModelo,setVotoModelo,votoLoading,votoErro,votoResultado,nivel,setVotoLoading,uiRef,ui}=ctx;
 const Vitalidade=(grp)=>{const G=k=>grp===k;
const AL={"analista":["+2 de dano","+1 acerto e +3 dano","+2 acerto e +4 dano"],"assassino":["Ataque furtivo 1d6 (cumulativo)","+ flanco contra inimigo adjacente","Furtivo 2d6"],"auxiliar":["+2 em 2 perícias","+2 em 3 perícias","+2 em 4 perícias"],"combatente":["1x/rodada 1d8 após ataque corpo a corpo","2d10","3d12"],"disparador":["1x/rodada 1d8 após ataque à distância","2d10","3d12"],"elementalista":["1 PE/EST: +1d10 elemental (9 m)","3 PE/EST: +3d10","4 PE/EST: +5d12"],"médico":["Ação bônus, 1 PE: cura 2d6+4","3 PE: 3d10+8 ou remove condição forte","5 PE: 5d10+12"],"protetor":["+2 Defesa","+3 Defesa, +1 TR","+3 Defesa, +2 TR"]};
const TRL=["Agilidade","Barreiras","Compreensão","Controle de Energia","Domínios","Energia Reversa","Luta","Manejo de Arma","Perícia","Potencial Físico","Resistência"];
const TB={"Agilidade":["Deslocamento +1,5 m","+2 em Acrobacia","+2 em Iniciativa (Des 14)","+2 em Reflexos (Des 16)","COMPLETO: crítico em Reflexos −2 de margem e deslocamento +4,5 m"],
"Barreiras":["Paredes +10 PV (req.: Técnica de Barreira)","Aptidão de Barreiras +1","Paredes +10 PV (req.: Barreiras 2)","+2 paredes máximas (req.: Barreiras 3)","COMPLETO: paredes com RD igual ao nível de Barreiras"],
"Compreensão":["PE máximo +2","+1 em Feitiçaria e Ocultismo","PE máximo +3 (req.: Aura 2)","+2 em Feitiçaria e Ocultismo (req.: Aura 3)","COMPLETO: +1 em um nível de aptidão à escolha"],
"Controle de Energia":["PE máximo +2","Início de combate: 4 PE temporários","PE máximo +3 (req.: Controle e Leitura 2)","Controle e Leitura +1 (req.: Controle e Leitura 3)","COMPLETO: início de cada rodada de combate, PE temporário = ½ bônus de treinamento"],
"Domínios":["+1 em confrontos de expansão (req.: Expansão Incompleta)","Área da expansão +3 m","+1 em confrontos de expansão (req.: Expansão Completa)","Efeito adicional na expansão (req.: Domínio 5)","COMPLETO: aptidão Modificação Completa (inverter resistência; mudar tamanho, ±20 PV por 1,5 m)"],
"Energia Reversa":["PE reverso por aptidão +1 (req.: Energia Reversa)","Aptidão de Energia Reversa +1","Regeneração Aprimorada −2 PE (req.: Energia Reversa 4)","Fluxo Constante regenera membros (req.: Energia Reversa 5)","COMPLETO: Regeneração Aprimorada cura a exaustão de técnica pós-expansão (−1 turno por 2 PE reverso)"],
"Luta":["Dano desarmado +1 nível","+2 Defesa e em Agarrar, Derrubar e Empurrar","Dano desarmado +1 nível (For ou Des 14)","Dano desarmado +2 níveis (For ou Des 16)","COMPLETO: crítico de pugilato; 1x/rodada Acrobacia ou Atletismo com vantagem"],
"Manejo de Arma":["Treinado na arma escolhida (ou +2 de dano)","+1 no ataque com a arma","Acesso ao efeito crítico da arma","+1 no ataque e +2 no dano","COMPLETO: Encantamento adicional na arma (pode repetir com outra arma)"],
"Perícia":["Treinado na perícia (ou +1)","2x/descanso: teste com vantagem","Mestre na perícia (ou +2)","1x/cena: sucesso garantido (não oposto)","COMPLETO: resultado <5 no d20 pode ser rolado de novo (pode repetir com outra perícia)"],
"Potencial Físico":["Estamina máxima +2 (só Restringido)","+2 pontos em atributos físicos (req.: nível 4)","Estamina máxima +4","Uma Dádiva do Céu adicional","COMPLETO: início de cada rodada de combate, estamina temporária = ½ bônus de treinamento"],
"Resistência":["PV máximo +4","+2 dados de vida por descanso","+2 em Fortitude (Con 14)","PV máximo +6 (Con 16)","COMPLETO: crítico em Fortitude −2 de margem; 1x/cena ignora a 1ª falha de morte; PV máximo +10"]};
const m=f.morte||{s:0,f:0},pvt=f.pvt||0,pet=f.pet||0,gv=id=>num(uv(id,"0")),I="w-16 text-center";
const testar=()=>{const r=d20r(),ds=r===1?[0,2]:r<=9?[0,1]:r<=19?[1,0]:[2,0],s2=m.s+ds[0],f2=m.f+ds[1];
mostrar({nome:"Teste de morte",dado:r,partes:[],total:r,linhas:[ds[0]?"+"+ds[0]+" sucesso(s)":"+"+ds[1]+" falha(s)",s2>=3?"Estabilizado! Volta com 1 PV.":f2>=3?"Três falhas: o personagem morre.":"Sucessos "+s2+"/3 · Falhas "+f2+"/3"]});
if(s2>=3){set("morte",{s:0,f:m.f});set("pv",[1,f.pv[1]])}else set("morte",{s:s2,f:f2})};
const danoAlma=(fator)=>{const v=Math.floor(gv("dalma")*fator);if(v<=0)return;setF(p=>{const mx=p.pv[1],at=Math.min(mx,p.alma??mx),nm=Math.max(1,mx-v);return {...p,alma:Math.max(0,at-v),pv:[Math.min(p.pv[0],nm),nm],perdaAlma:(p.perdaAlma||0)+v}})};
const temp=(k,id,mx)=>set(k,Math.max(f[k]||0,Math.min(gv(id),mx)));
const cdMed=15+Math.floor(gv("neg")/5);
return <div className="space-y-2">
{G("vida")&&<><details className={CARD} open={f.pv[0]<=0}><summary className="cursor-pointer font-semibold text-sm">Portas da Morte {f.pv[0]<=0&&<span className="text-red-300">(PV 0)</span>}</summary>
<div className="flex flex-wrap items-center gap-2 mt-2 text-sm"><span>Sucessos <b className="text-emerald-400">{m.s}/3</b></span><span>Falhas <b className="text-red-400">{m.f}/3</b></span>
<button className={PRI} onClick={testar}>Rolar teste de morte</button><button className={BTN} onClick={()=>set("morte",{s:m.s,f:Math.min(3,m.f+1)})}>Sofreu dano (+1 falha)</button><button className={BTN} onClick={()=>set("morte",{s:0,f:0})}>Zerar</button></div>
<p className="text-xs text-gray-400 mt-1">d20: 1 = 2 falhas · 2–9 = 1 falha · 10–19 = 1 sucesso · 20 = 2 sucessos. 3 sucessos estabilizam, 3 falhas matam. Falhas só somem com descanso longo ou habilidades. Dano que passe do PV máximo em negativo mata sem teste. Dano em um golpe ≥ metade do PV máximo (mín. 50) causa Ferimento Complexo.</p>
<div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-gray-300">Estabilizar com Medicina (ação comum, até 1,5 m) — PV negativos: <input id="neg" type="number" min="0" {...campo("neg","0")} className={I}/> CD <b>{cdMed}</b></div></details></>}
{G("vida")&&<><details className={CARD}><summary className="cursor-pointer font-semibold text-sm">Alma e Dano na Alma — <span className={almaPen?"text-red-300":"text-emerald-300"}>{estadoAlma}</span> ({almaAt}/{almaMax})</summary>
<div className="flex flex-wrap items-center gap-2 mt-2 text-sm">Dano: <input id="dalma" type="number" min="0" {...campo("dalma","0")} className={I}/>
<button className={BTN} onClick={()=>rolar("TR Integridade",partesBase("CON",f.graus["TR:Integridade"]||0,num(f.outros["TR:Integridade"])))}>Rolar TR Integridade</button>
<button className={BTN} onClick={()=>danoAlma(1)}>Falhou (total)</button><button className={BTN} onClick={()=>danoAlma(.5)}>Sucesso (½)</button><button className={BTN} onClick={()=>danoAlma(0)}>Crítico (0)</button></div>
<p className="text-xs text-gray-400 mt-1">Dano na Alma ignora defesas, resistências e PV temporários e reduz o PV máximo junto com o atual; um descanso longo recupera metade da vida máxima perdida ({f.perdaAlma||0} perdidos). Estados: Estável ≥75% · Danificado −3 e +2 no custo · Instável −6, +3 e Exposto · Crítico −8, desvantagem, +5, Exposto e Fragilizado · 0 = morte. As penalidades já entram nas rolagens do site.</p></details></>}
{G("vida")&&<><details className={CARD}><summary className="cursor-pointer font-semibold text-sm">PV e PE temporários ({pvt} / {pet})</summary>
<div className="flex flex-wrap items-center gap-2 mt-2 text-sm">PV temp. <input id="tpv" type="number" min="0" {...campo("tpv","0")} className={I}/><button className={BTN} onClick={()=>temp("pvt","tpv",Math.floor(f.pv[1]/2))}>Aplicar</button>
PE temp. <input id="tpe" type="number" min="0" {...campo("tpe","0")} className={I}/><button className={BTN} onClick={()=>temp("pet","tpe",Math.floor(f.pe[1]/2))}>Aplicar</button>
<button className={BTN} onClick={()=>{set("pvt",0);set("pet",0)}}>Zerar</button></div>
<p className="text-xs text-gray-400 mt-1">Temporários não acumulam (vale o maior) e o teto é metade do máximo. Dano gasta primeiro o PV temporário; desconte manualmente.</p></details></>}
{G("vida")&&<><details className={CARD}><summary className="cursor-pointer font-semibold text-sm">Exaustão — nível {f.exaust||0}{(f.exaust||0)>0&&<span className="text-amber-300"> (−{f.exaust} nas rolagens, deslocamento −{(f.exaust*1.5).toFixed(1)} m)</span>}</summary>
<div className="flex items-center gap-2 mt-2 text-sm"><button className={BTN} onClick={()=>set("exaust",Math.max(0,(f.exaust||0)-1))}>−</button><b>{f.exaust||0}/6</b><button className={BTN} onClick={()=>set("exaust",Math.min(6,(f.exaust||0)+1))}>+</button></div>
<ul className="text-xs text-gray-300 mt-1 space-y-0.5">{["−1 em todas as rolagens, Defesa e CD (+ −1 por nível)","Desprevenido","Perde 20 PV máx. ou ¼ do máximo (o maior) e fica Exposto; se zerar, desmaia por 1 descanso longo por nível","Condenado e Desorientado; se morrer, já conta com 2 falhas","Perde 50 PV máx. ou metade do máximo (o maior) e fica Enjoado","Morte"].map((t,k)=>(f.exaust||0)>k&&<li key={k}>Nível {k+1}: {t}</li>)}</ul>
<p className="text-xs text-gray-400 mt-1">Ganha 1 nível ao ficar 8 h sem descanso longo, 1 dia sem comer, em habilidades que causem exaustão ou ao passar de {B} cenas de combate no dia. Descanso longo recupera 1 nível (feito automaticamente). A perda de PV máximo é manual.</p></details></>}
{G("prog")&&<><details className={CARD}><summary className="cursor-pointer font-semibold text-sm">Aliados ({(f.aliados||[]).length}/{[0,1,1,2,3][f.grauF||0]})</summary>
<div className="flex flex-wrap items-center gap-2 mt-2 text-sm">Grau: <select className="bg-[#1d1d33] rounded p-1" value={f.grauF||0} onChange={e=>set("grauF",+e.target.value)}>{["Quarto","Terceiro","Segundo","Primeiro","Especial"].map((g,k)=><option key={g} value={k}>{g}</option>)}</select>
<input id="alTipo" {...campo("alTipo")} placeholder="Tipo (ex.: Médico)" className="bg-[#1d1d33] rounded p-1 w-36"/><select id="alNv" {...campo("alNv","Iniciante")} className="bg-[#1d1d33] rounded p-1"><option>Iniciante</option><option>Veterano</option><option>Mestre</option></select>
<button className={BTN} onClick={()=>{const t=uv("alTipo").trim();if(!t)return;set("aliados",[...(f.aliados||[]),{t,n:uv("alNv","Iniciante")}])}}>Adicionar</button></div>
{(f.aliados||[]).map((a,k)=><div key={k} className="flex justify-between text-xs mt-1 bg-[#161626] rounded p-1"><span>{a.t} — {a.n}{AL[(a.t||"").toLowerCase()]&&<em className="block text-gray-400">{AL[(a.t||"").toLowerCase()][["Iniciante","Veterano","Mestre"].indexOf(a.n)]}</em>}</span><button onClick={()=>set("aliados",f.aliados.filter((_,x)=>x!==k))}>✕</button></div>)}
{(f.aliados||[]).length>[0,1,1,2,3][f.grauF||0]&&<p className="text-xs text-amber-300 mt-1">Acima do limite do grau (só habilidades específicas ignoram o limite).</p>}
<p className="text-xs text-gray-400 mt-1">Aliados não têm turno nem agem, ajudam um personagem por vez (trocar custa ação bônus, até 4,5 m) e não podem ser atacados por padrão. Tipos: Analista, Assassino, Disparador, Elementalista, Médico, Protetor e outros.</p></details></>}
{G("prog")&&<><details className={CARD}><summary className="cursor-pointer font-semibold text-sm">Votos de Restrição ({(f.votos||[]).length}/{B})</summary>
<div className="mt-2 space-y-2 text-sm">
<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
<label className="text-xs text-gray-300">Tipo e duração
<select id="vTipo" value={uv("vTipo","Próprio Temporário")} className="block w-full mt-1 bg-[#1d1d33] rounded p-2 text-sm" onChange={e=>{setU("vTipo",e.target.value);setVotoResultado(null);setVotoErro("");}}>
<option>Próprio Temporário</option><option>Próprio Permanente</option><option>Emergencial</option><option>Contratual</option><option>Congênita</option>
</select></label>
</div>
<label className="block text-xs text-gray-300">Descrição do voto
<textarea id="voto" value={uv("voto")} rows="4" placeholder="Descreva o benefício e o malefício do voto. Explique condições, limitações, duração e situações em que se aplica." className="block w-full mt-1 bg-[#1d1d33] rounded p-2 text-sm resize-y" onChange={e=>{setU("voto",e.target.value);setVotoResultado(null);setVotoErro("");}}></textarea>
</label>
<div className="rounded-lg border border-violet-400/30 bg-violet-950/20 p-3">
<div className="font-semibold text-violet-200">Conectar sua própria API</div>
<p className="text-xs text-gray-300 mt-1">Use sua própria chave do OpenRouter. O consumo da avaliação será associado à conta dessa chave.</p>
<label className="block text-xs text-gray-300 mt-3">Chave de API
<div className="flex gap-2 mt-1">
<input type={votoMostrarChave?"text":"password"} value={votoApiKey} onChange={e=>setVotoApiKey(e.target.value)} autoComplete="off" spellCheck={false} placeholder="Cole sua chave do OpenRouter aqui" className="min-w-0 flex-1 bg-[#1d1d33] rounded p-2 text-sm"/>
<button type="button" className={BTN} onClick={()=>setVotoMostrarChave(x=>!x)}>{votoMostrarChave?"Ocultar":"Mostrar"}</button>
</div></label>
<label className="block text-xs text-gray-300 mt-2">Modelo (identificador do OpenRouter)
<input value={votoModelo} onChange={e=>setVotoModelo(e.target.value)} placeholder="ex.: openai/gpt-4o-mini" className="block w-full mt-1 bg-[#1d1d33] rounded p-2 text-sm"/>
</label>
<div className="flex flex-wrap items-center justify-between gap-2 mt-2">
<p className="text-[11px] text-gray-400">A chave existe apenas enquanto esta página estiver aberta. Atualizar ou fechar a página apaga a chave.</p>
<button type="button" className={BTN} onClick={()=>{setVotoApiKey("");setVotoMostrarChave(false);}}>Limpar chave</button>
</div>
<p className="text-[11px] text-amber-200 mt-2">A chave é enviada diretamente do navegador ao OpenRouter; não é salva na ficha, no armazenamento do site nem enviada ao Netlify. Use somente em um site/código em que você confia.</p>
</div>
<div className="rounded-lg border border-violet-400/30 bg-violet-950/20 p-3">
<div className="flex items-center gap-2 font-semibold text-violet-200"><span>✦</span> Avaliação por IA</div>
<p className="text-xs text-gray-300 mt-1">A IA determinará o peso adequado (quando aplicável), explicará a classificação, verificará as regras e apontará brechas ou ajustes. A decisão final continua sendo do mestre.</p>
{votoLoading&&<p className="text-xs text-violet-200 mt-2 animate-pulse">Analisando o voto...</p>}
{votoErro&&<p className="text-xs text-red-300 mt-2">{votoErro}</p>}
{votoResultado&&<div className="mt-3 space-y-2 text-xs">
<div className="rounded bg-[#161626] p-2"><b className="text-violet-200">Parecer:</b> {votoResultado.veredito}<br/><b className="text-violet-200">Peso sugerido:</b> {votoResultado.peso||"Não se aplica"}{votoResultado.pesoBeneficio&&<> <br/><b>Benefício:</b> {votoResultado.pesoBeneficio}</>}{votoResultado.pesoMaleficio&&<> <br/><b>Malefício:</b> {votoResultado.pesoMaleficio}</>}</div>
<div><b>Justificativa</b><p className="text-gray-300 whitespace-pre-wrap">{votoResultado.justificativa}</p></div>
{(votoResultado.problemas||[]).length>0&&<div><b className="text-amber-200">Pontos de atenção</b><ul className="list-disc pl-5 text-gray-300">{votoResultado.problemas.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
{(votoResultado.sugestoes||[]).length>0&&<div><b className="text-green-200">Sugestões</b><ul className="list-disc pl-5 text-gray-300">{votoResultado.sugestoes.map((x,i)=><li key={i}>{x}</li>)}</ul></div>}
{votoResultado.regrasAplicadas&&<p className="text-gray-400"><b>Regras consideradas:</b> {votoResultado.regrasAplicadas}</p>}
<p className="text-amber-200">Este parecer é uma recomendação da IA, não uma aprovação automática.</p>
<button className={BTN+" w-full"} onClick={()=>{const tp=uv("vTipo","Próprio Temporário"),t=(uv("voto")||"").trim();if(!votoResultado)return;set("votos",[...(f.votos||[]),"["+tp+" · "+(votoResultado.peso||"Sem peso")+" · Aguardando mestre] "+t]);setU("voto","");setVotoResultado(null);setVotoErro("");}}>Adicionar à ficha (aguardando mestre)</button>
</div>}
</div>
<button className={BTN+" w-full"} disabled={votoLoading} onClick={async()=>{
const tipo=uv("vTipo","Próprio Temporário"),descricao=(uv("voto")||"").trim();
if(!votoApiKey.trim()){setVotoErro("Informe sua chave do OpenRouter para continuar.");return}
if(!votoModelo.trim()){setVotoErro("Informe o identificador do modelo.");return}
if(!descricao){setVotoErro("Descreva o benefício e o malefício antes de solicitar a avaliação.");return}
if(tipo==="Congênita"&&nivel>1&&!await UI.confirm("Restrição Congênita é definida na criação do personagem. Deseja avaliar mesmo assim?"))return;
setVotoLoading(true);setVotoErro("");setVotoResultado(null);
const reqId=novoVotoReq(),ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),90000);
try{
const ficha={nivel,bônusTreinamento:B,aptidoes:(f.habs||[]).filter(h=>(h.k||"hab")==="apt").map(h=>h.n),niveisAptidao:f.aptN||{},graus:f.graus||{}};
const avaliacao=await avaliarVotoIA({chave:votoApiKey.trim(),modelo:votoModelo.trim(),tipo,descricao,ficha,sinal:ctrl.signal});
if(!votoReqAtual(reqId))return;
const atual=(uiRef.current.voto||"").trim(),tipoAtual=uiRef.current.vTipo??"Próprio Temporário";
if(atual!==descricao||tipoAtual!==tipo){setVotoErro("O voto foi alterado durante a avaliação. Clique em avaliar novamente.");return}
setVotoResultado(avaliacao);
}catch(e){
if(!votoReqAtual(reqId))return;
setVotoErro(e instanceof VotoErro?e.message:"Erro inesperado ao avaliar o voto. Tente novamente.");
}finally{clearTimeout(timer);if(votoReqAtual(reqId))setVotoLoading(false);}
}}>{votoLoading?"Avaliando...":"✦ Avaliar voto com IA"}</button>
</div>
{(f.votos||[]).map((v,k)=><div key={k} className="flex justify-between gap-2 text-xs mt-1 bg-[#161626] rounded p-2"><span className="whitespace-pre-wrap break-words">{v}</span><button className="shrink-0" onClick={()=>set("votos",f.votos.filter((_,x)=>x!==k))}>✕</button></div>)}
{(f.votos||[]).length>B&&<p className="text-xs text-amber-300 mt-1">Acima do limite: o máximo de votos é igual ao bônus de treinamento.</p>}
<p className="text-xs text-gray-400 mt-1"><b>Próprios:</b> só mudam Aptidões, Feitiços e PE (malefícios podem envolver conhecimentos simples), são feitos como ação bônus e não mexem em atributos, Defesa ou RD. Temporários vão até Pesado; permanentes começam em Médio; Extremo é sempre permanente. O tipo é definido pelo malefício. Quebrar um temporário não concede o benefício e o malefício vale até o próximo interlúdio. Só dá para fazer voto sobre aptidão que você já possui. <b>Emergencial:</b> reação, com o malefício um peso acima do benefício. <b>Contratual:</b> entre duas ou mais pessoas, sem peso; condições aceitas por todos. <b>Congênita:</b> definida na criação, sem peso; PE não pode ser afetado. A IA é consultiva; o mestre decide.</p></details></>}
{G("prog")&&<><details className={CARD}><summary className="cursor-pointer font-semibold text-sm">Interlúdio e Treinamento</summary>
<p className="text-xs text-gray-300 mt-2">Cada interlúdio (~1 semana) dá 2 focos. <b>Adaptação:</b> troque até {Math.floor(nivel/2)} habilidades de especialização por outras da mesma especialização. <b>Criação de Itens:</b> {1+B} testes de perícia de Ofício (Acessórios: 1 por interlúdio do nv 1 ao 9). <b>Treinamento:</b> sem rolagem; a 4ª etapa custa 2 focos, as outras 1.</p>
<div className="space-y-1 mt-2">{TRL.map(l=>{const e=(f.treino||{})[l]||0;return <div key={l} className="bg-[#161626] rounded p-1 text-xs"><div className="flex items-center gap-2"><b className="flex-1">{l} {e}/4{e>=4&&" ✓"}</b><button className={BTN} disabled={e<=0} onClick={()=>set("treino",{...(f.treino||{}),[l]:e-1})}>−</button><button className={BTN} disabled={e>=4} onClick={()=>set("treino",{...(f.treino||{}),[l]:e+1})}>+ etapa</button></div>
<div className="text-gray-400">{TB[l]?<>{e>0&&TB[l][Math.min(e,4)-1]}{e>=4&&" · "+TB[l][4]}{e===0&&"Próxima: "+TB[l][0]}</>:"Requisitos e benefícios: veja o capítulo de Treinamento do livro."}</div></div>})}</div></details></>}
{G("prog")&&/Híbrido/.test(f.origem||"")&&(()=>{const AN={"Alma Maldita":"Dano na sua alma reduzido à metade antes do teste (anulado no nv 15).","Anatomia Incompreensível":"25% (1 em 1d4) de ignorar dano adicional de crítico ou furtivo; 50% no nv 15.","Arma Natural":"Ataque natural 1d8 (Cortante, Perfurante ou Impacto), Fineza e Enérgica; conta como desarmado.","Articulações Extensas":"Alcance corpo a corpo +1,5 m.","Braços Extras":"+2 em Prestidigitação (e Atletismo com 2 mãos livres); par adicional de mãos.","Capacidade de Voo":"Ação livre, 1 PE: Deslocamento de Voo por 1 rodada (2x/dia; 3 no nv 6, 4 no nv 12, 5 no nv 18).","Carapaça Mutante":"RD física = bônus de treinamento; nv 10: resistência a um tipo físico à escolha.","Corpo Especializado":"+1d4 em uma perícia à escolha.","Desenvolvimento Exagerado":"Categoria de tamanho +1 e +1 PV por nível.","Devorador de Energia":"Passar em TR contra Feitiço dá 1 PE temporário cumulativo.","Instinto Sanguinário":"Bônus de treinamento na Iniciativa; em combate, também na Atenção.","Olhos Sombrios":"Visão no Escuro, treinado em Percepção e +2; nv 12 ignora escuridão Leve e Total.","Pernas Extras":"Deslocamento +4,5 m e ignora terreno difícil.","Presença Nefasta":"Hostis que o veem testam Vontade (CD Amaldiçoada): falha = amedrontado 1 rodada; sucesso = abalado.","Sangue Tóxico":"Atacante corpo a corpo perde vida igual ao seu mod. de Constituição."};
const sel=f.anat||[],max=1+Math.floor(nivel/5);
return <details className={CARD}><summary className="cursor-pointer font-semibold text-sm">Anatomia (Físico Amaldiçoado) — {sel.length}/{max}</summary>
<div className="flex flex-wrap gap-2 mt-2 text-sm"><select id="anSel" {...campo("anSel")} className="bg-[#1d1d33] rounded p-1">{Object.keys(AN).filter(k=>!sel.includes(k)).map(k=><option key={k}>{k}</option>)}</select><button className={BTN} disabled={sel.length>=max} onClick={()=>{const livres=Object.keys(AN).filter(k=>!sel.includes(k)),v=livres.includes(ui.anSel)?ui.anSel:livres[0];if(v&&sel.length<max)set("anat",[...sel,v])}}>Adicionar</button></div>
{sel.map(k=><div key={k} className="flex justify-between text-xs mt-1 bg-[#161626] rounded p-1"><span><b>{k}</b><em className="block text-gray-400">{AN[k]}</em></span><button onClick={()=>set("anat",sel.filter(x=>x!==k))}>✕</button></div>)}
<p className="text-xs text-gray-400 mt-1">Você recebe 1 característica na origem e outra a cada 5 níveis.</p></details>})()}
{G("prog")&&/Mutante/.test(f.origem||"")&&(()=>{const nuc=f.nucleos||[0,1,2].map(k=>({n:"Núcleo "+(k+1),pv:f.pv[1],pe:f.pe[1]})),at=f.nucAt||0,pri=f.nucPri||0;
const edit=(k,key,v)=>set("nucleos",nuc.map((n,i)=>i===k?{...n,[key]:key==="n"?v:(k===pri?Math.max(0,+v||0):Math.min(Math.max(0,+v||0),nuc[pri][key]))}:n));
const troca=k=>{if(k===at)return;const a=nuc[at],b=nuc[k];setF(p=>({...p,nucAt:k,nucleos:nuc,pv:[Math.max(0,b.pv-(a.pv-p.pv[0])),b.pv],pe:[Math.max(0,b.pe-(a.pe-p.pe[0])),b.pe]}))};
return <details className={CARD}><summary className="cursor-pointer font-semibold text-sm">Núcleos Múltiplos — ativo: {nuc[at].n}</summary>
<div className="space-y-1 mt-2 text-xs">{nuc.map((n,k)=><div key={k} className="flex flex-wrap items-center gap-1 bg-[#161626] rounded p-1"><label><input type="radio" style={{minWidth:"auto"}} checked={pri===k} onChange={()=>set("nucPri",k)}/> primário</label><input className="bg-[#1d1d33] rounded p-1 w-28" value={n.n} onChange={e=>edit(k,"n",e.target.value)}/>PV máx <input type="number" className="bg-[#1d1d33] rounded p-1 w-16" value={n.pv} onChange={e=>edit(k,"pv",e.target.value)}/>PE máx <input type="number" className="bg-[#1d1d33] rounded p-1 w-16" value={n.pe} onChange={e=>edit(k,"pe",e.target.value)}/><button className={at===k?PRI:BTN} onClick={()=>troca(k)}>{at===k?"Ativo":"Ativar (ação bônus)"}</button></div>)}</div>
<p className="text-xs text-gray-400 mt-1">Nenhum núcleo passa do PV/PE máximo do primário. Ao trocar, o dano sofrido (diferença entre máximo e atual) é mantido. Atributos têm os mesmos valores, só realocados; cada núcleo tem seus feitiços. Tamanho: Pequeno no nv 1, Médio no nv 6, Grande (opcional) no nv 15.</p></details>})()}
</div>};
 return Vitalidade(...args);
}
