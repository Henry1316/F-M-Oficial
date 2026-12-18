import {initializeApp,getApps,getApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';

// As chaves vêm apenas do .env (VITE_FIREBASE_*). Nada fica fixo no código.
const e=import.meta.env;
const cfg={
 apiKey:e.VITE_FIREBASE_API_KEY,
 authDomain:e.VITE_FIREBASE_AUTH_DOMAIN,
 projectId:e.VITE_FIREBASE_PROJECT_ID,
 storageBucket:e.VITE_FIREBASE_STORAGE_BUCKET,
 messagingSenderId:e.VITE_FIREBASE_MESSAGING_SENDER_ID,
 appId:e.VITE_FIREBASE_APP_ID,
 measurementId:e.VITE_FIREBASE_MEASUREMENT_ID
};
const faltando=["apiKey","authDomain","projectId","appId"].filter(k=>!cfg[k]);

let app=null,auth=null,db=null,googleProvider=null;
if(faltando.length){
 console.warn("[Firebase] Variáveis VITE_FIREBASE_* ausentes ("+faltando.join(", ")+"). Modo convidado: a ficha fica só neste navegador.");
}else{
 try{
  app=getApps().length?getApp():initializeApp(cfg);
  auth=getAuth(app);
  db=getFirestore(app);
  googleProvider=new GoogleAuthProvider();
  googleProvider.setCustomParameters({prompt:"select_account"});
 }catch(err){
  console.warn("[Firebase] Falha ao iniciar; seguindo em modo convidado.",err);
  app=auth=db=googleProvider=null;
 }
}

export {app,auth,db,googleProvider};
// true quando o Firebase está configurado e iniciou sem erro.
export const fbAtivo=!!(auth&&db);

export const fbMsg=err=>{const c=(err&&err.code)||"",M={
 "auth/invalid-email":"E-mail inválido.",
 "auth/missing-password":"Digite a senha.",
 "auth/user-not-found":"E-mail ou senha incorretos.",
 "auth/wrong-password":"E-mail ou senha incorretos.",
 "auth/invalid-credential":"E-mail ou senha incorretos.",
 "auth/email-already-in-use":"Este e-mail já tem conta. Use Entrar.",
 "auth/weak-password":"Senha fraca: use pelo menos 6 caracteres.",
 "auth/too-many-requests":"Muitas tentativas. Aguarde um pouco.",
 "auth/network-request-failed":"Sem conexão com a internet.",
 "auth/operation-not-allowed":"Este método de login ainda não foi ativado no Firebase (Authentication > Método de login).",
 "auth/unauthorized-domain":"Este endereço não está autorizado no Firebase (Authentication > Configurações > Domínios autorizados).",
 "auth/popup-blocked":"O navegador bloqueou a janela de login. Libere pop-ups para este site e tente de novo.",
 "auth/popup-closed-by-user":"Login cancelado.",
 "auth/cancelled-popup-request":"Login cancelado.",
 "auth/account-exists-with-different-credential":"Já existe uma conta com este e-mail usando outro método de login.",
 "permission-denied":"Sem permissão: confira se as regras do Firestore foram publicadas.",
 "unavailable":"Serviço indisponível. Tente de novo.",
 "not-found":"Não encontrado."};
 return M[c]||"Não foi possível concluir ("+(c||"erro")+")."};
