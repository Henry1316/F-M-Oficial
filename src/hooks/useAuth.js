import {useState,useEffect,useCallback} from 'react';
import {onAuthStateChanged,signInWithPopup,signOut,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail} from 'firebase/auth';
import {auth,googleProvider,fbAtivo} from '../lib/firebase.js';

// Estado de autenticação + ações. Sem Firebase configurado, user=null e loading=false (modo convidado).
export function useAuth(){
 const [user,setUser]=useState(()=>auth?auth.currentUser:null),[loading,setLoading]=useState(!!auth);
 useEffect(()=>{
  if(!auth){setLoading(false);return}
  return onAuthStateChanged(auth,u=>{setUser(u);setLoading(false)},()=>setLoading(false));
 },[]);
 const entrarGoogle=useCallback(async()=>{if(!auth)throw {code:"unavailable"};await signInWithPopup(auth,googleProvider)},[]);
 const sair=useCallback(async()=>{if(auth)await signOut(auth)},[]);
 const entrarEmail=useCallback(async(em,sn)=>{if(!auth)throw {code:"unavailable"};await signInWithEmailAndPassword(auth,em,sn)},[]);
 const criarConta=useCallback(async(em,sn)=>{if(!auth)throw {code:"unavailable"};await createUserWithEmailAndPassword(auth,em,sn)},[]);
 const esqueciSenha=useCallback(async em=>{if(!auth)throw {code:"unavailable"};await sendPasswordResetEmail(auth,em)},[]);
 return {user,loading,disponivel:fbAtivo,entrarGoogle,sair,entrarEmail,criarConta,esqueciSenha};
}
