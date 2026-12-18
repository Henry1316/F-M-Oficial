import React from 'react';
import {exportarJSON} from '../utils/storage.js';

export class ErrorBoundary extends React.Component{
 constructor(p){super(p);this.state={erro:null,txt:""}}
 static getDerivedStateFromError(erro){return{erro}}
 exportar(){this.setState({txt:exportarJSON()})}
 render(){if(!this.state.erro)return this.props.children;const b="px-3 py-2 rounded-lg text-sm text-white ";
  return <main role="alert" className="max-w-lg mx-auto p-6 text-gray-100 space-y-3"><h1 className="text-xl font-bold">Algo deu errado</h1>
   <p className="text-sm">Seus dados continuam salvos neste navegador. Exporte uma cópia antes de recarregar.</p><pre className="text-xs text-red-300 whitespace-pre-wrap">{String(this.state.erro.message||this.state.erro)}</pre>
   <div className="flex flex-wrap gap-2"><button className={b+"bg-violet-600"} onClick={()=>this.exportar()}>Exportar JSON</button><button className={b+"bg-[#26263f]"} onClick={()=>location.reload()}>Recarregar</button></div>
   {this.state.txt&&<textarea readOnly aria-label="JSON exportado" rows="8" className="w-full bg-[#1d1d33] rounded p-2 text-xs" value={this.state.txt}/>}</main>}}
