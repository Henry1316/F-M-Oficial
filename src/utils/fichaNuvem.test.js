import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizarFicha,empacotar,hashTexto,criarDebounce} from './fichaNuvem.js';

test('normalizarFicha: CAR vira PRE quando PRE não existe (fallback do Grimório)',()=>{
 const o=normalizarFicha({nome:"A",attrs:{FOR:10,CAR:14}});
 assert.equal(o.attrs.PRE,14);assert.equal("CAR" in o.attrs,false);
});
test('normalizarFicha: PRE existente prevalece e ficha sem attrs não quebra',()=>{
 assert.equal(normalizarFicha({attrs:{PRE:12,CAR:3}}).attrs.PRE,12);
 assert.deepEqual(normalizarFicha({nome:"x"}),{nome:"x"});
 assert.deepEqual(normalizarFicha(null),{});
});
test('empacotar: tira o retrato só quando passa do limite',()=>{
 assert.ok(empacotar({a:1,retrato:"x"}).includes("retrato"));
 const g={a:1,retrato:"x".repeat(950000)};
 const t=empacotar(g);assert.equal(t.includes("retrato"),false);assert.ok(t.length<=950000);
});
test('empacotar: lança code=grande se ainda passar de 950000',()=>{
 assert.throws(()=>empacotar({notas:"y".repeat(1000000)}),e=>e.code==="grande");
});
test('hashTexto: estável e diferente para textos diferentes',()=>{
 assert.equal(hashTexto("abc"),hashTexto("abc"));assert.notEqual(hashTexto("abc"),hashTexto("abd"));
});
test('criarDebounce: junta várias chamadas em uma só e permite forçar/cancelar',async()=>{
 const cham=[];const d=criarDebounce(v=>{cham.push(v)},30);
 d.agendar(1);d.agendar(2);d.agendar(3);
 await new Promise(r=>setTimeout(r,80));
 assert.deepEqual(cham,[3]);
 d.agendar(4);await d.forcar();assert.deepEqual(cham,[3,4]);
 d.agendar(5);d.cancelar();await new Promise(r=>setTimeout(r,80));assert.deepEqual(cham,[3,4]);
 assert.equal(d.pendente(),false);
});
