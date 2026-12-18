import {novoId} from './id.js';

export const tc=s=>s.toLowerCase().replace(/(^|[\s(\-])([a-zà-ý])/g,(m,a,b)=>a+b.toUpperCase()).replace(/ (De|Da|Do|Dos|Das|E|Em|A|O|Com|Para|Por|Ao|No|Na) /g,x=>x.toLowerCase());
export const CP={8:-2,9:-1,10:0,11:2,12:3,13:4,14:5,15:7};
export const parseShiki=(sp)=>{const d=sp.d||"",L=d.split("\n"),g=(re)=>{const m=d.match(re);return m?m[1]:""};
 const pv=num(g(/Pontos de Vida:\s*(\d+)/)),ca=g(/Classe de Armadura:\s*(\d+)/),mov=g(/Movimento:\s*(.*?)(?:\n|$)/),attrs=L.find(l=>/^Força \d/.test(l))||"";
 let sec="",acoes=[],cars=[],pers="";
 L.forEach(l=>{if(/^(Ações|Reações)/.test(l)){sec="a";return}if(/^Características/.test(l)){sec="c";return}if(/^Perícias/.test(l)){sec="p";return}
  if(sec==="a"&&l.startsWith("•"))acoes.push(l.slice(1).trim());else if(sec==="c"&&l.startsWith("•"))cars.push(l.slice(1).trim());else if(sec==="p")pers+=(pers?" ":"")+l.replace(/^•\s*/,"")});
 const ac=acoes.map(a=>{const m=a.match(/^([^\[.]+?)\s*(?:\[([^\]]+)\])?\.\s*(.*)$/),n=m?m[1].trim():a.slice(0,30),tp=(m&&m[2])||"",tx=m?m[3]:a;
  const at=tx.match(/([+-]\d+)\s+para\s+acertar/i),cu=/recuper|cura/i.test(tx)?tx.match(/(\d+d\d+(?:\s?[+-]\s?\d+)?)\s+pontos de vida/i):null,dm=cu?null:tx.match(/(\d+d\d+(?:\s?[+-]\s?\d+)?)\s+de dano/i);
  return{n,tp,tx,atq:at?num(at[1]):null,dano:dm?dm[1].replace(/\s/g,""):"",cura:cu?cu[1].replace(/\s/g,""):""}});
 const per=pers.split(",").map(x=>x.trim().match(/^(.+?)\s*([+-]\d+)$/)).filter(Boolean).map(m=>({n:m[1],b:num(m[2])}));
 return{id:novoId(),n:sp.n,grau:sp.grau||"",tec:sp.tec||"",pv:[pv||1,pv||1],ca,mov,attrs,acoes:ac,cars,per}};
export const classeDe=b=>b.classe||({Dano:"Técnica Inata",Auxiliar:"Técnica Inata",Curativo:"Energia Reversa",Marcial:"Técnica Marcial",Exemplo:"Técnica Inata"}[b.c])||"Utilitário";
export const mod=v=>Math.floor((Math.max(1,Math.min(30,v))-10)/2);
export const bt=l=>l>=17?6:l>=13?5:l>=9?4:l>=5?3:2;
export const sg=n=>n>=0?"+"+n:""+n;
export const num=v=>parseInt(v,10)||0;
