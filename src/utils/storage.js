import {INIT} from '../data/regras.js';

export const KEY="fm-feiticeiros-ficha-v1";
export const MKEY="fm-mestre-v1";
export function load(){try{const s=localStorage.getItem(KEY);if(!s)return INIT;const o=JSON.parse(s);return {...INIT,...o}}catch(e){return INIT}}
export function carregarMesa(padrao){try{return {...padrao,...JSON.parse(localStorage.getItem(MKEY)||"{}")}}catch(e){return {...padrao}}}
export function salvar(chave,valor){try{localStorage.setItem(chave,JSON.stringify(valor))}catch(e){}}
export const lerBruto=k=>{let v=null;try{v=localStorage.getItem(k);return JSON.parse(v)}catch(e){return v}};
export function exportarJSON(){
 const txt=JSON.stringify({exportadoEm:new Date().toISOString(),ficha:lerBruto(KEY),mesaMestre:lerBruto(MKEY)},null,2);
 const u=URL.createObjectURL(new Blob([txt],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download="feiticeiros-recuperacao.json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);
 return txt}
