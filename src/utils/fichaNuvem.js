// Funções puras usadas pela sincronização com a nuvem (sem dependência do Firebase, fáceis de testar).

export const LIMITE_RETRATO=900000,LIMITE_DOC=950000;

// Fichas antigas podem ter CAR (Carisma): vira PRE (Presença) se PRE não existir, igual ao fallback do Grimório.
export function normalizarFicha(f){
 if(!f||typeof f!=="object")return {};
 const a=f.attrs;
 if(a&&typeof a==="object"&&a.CAR!==undefined){
  const {CAR,...resto}=a;
  return {...f,attrs:{...resto,PRE:a.PRE!==undefined?a.PRE:CAR}};
 }
 return f;
}

// Texto salvo no Firestore. O retrato (imagem grande) é descartado só se a ficha passar do limite; acima do máximo, erro "grande".
export function empacotar(f){
 let t=JSON.stringify(f);
 if(t.length>LIMITE_RETRATO){const {retrato,...r}=f;t=JSON.stringify(r)}
 if(t.length>LIMITE_DOC)throw {code:"grande"};
 return t;
}

export function hashTexto(s){let h=5381;s=String(s);for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)+"."+s.length}

// Debounce com "forçar" (grava já o último valor pendente) e "cancelar".
export function criarDebounce(fn,ms){
 let t=null,pend=false,ultimo;
 const limpar=()=>{if(t){clearTimeout(t);t=null}};
 return {
  agendar(v){ultimo=v;pend=true;limpar();t=setTimeout(()=>{t=null;if(!pend)return;pend=false;Promise.resolve(fn(ultimo)).catch(()=>{})},ms)},
  async forcar(){limpar();if(!pend)return;pend=false;await fn(ultimo)},
  cancelar(){limpar();pend=false},
  pendente:()=>pend
 };
}
