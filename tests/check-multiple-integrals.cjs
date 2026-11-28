const assert=require('node:assert/strict'),M=require('../js/multiple-integrals-model.js');
let checked=0;
for(const kind of ['double','triple'])for(const id of Object.keys(M.examples[kind]))for(const density of ['one','weighted'])for(const L of [.5,2,4]){
 const r=M.region(kind,id,L),actual=M.integrate(r,density,500),expected=M.exact(r,density);
 assert(Math.abs(actual-expected)/Math.max(1,Math.abs(expected))<.00015,`${kind}/${id}/${density}/${L}: ${actual} != ${expected}`);
 if(kind==='double'){
  const reversed=M.region(kind,id,L,'II'),second=M.integrate(reversed,density,500);
  assert(Math.abs(second-expected)/Math.max(1,Math.abs(expected))<.00015,`Tipo II ${id}: ${second} != ${expected}`);
 }
 for(const a of [0,.2,.5,.8,1])for(const b of [0,.5,1]){const p=M.sample(r,a,b);assert(p.high>=p.low-1e-8);assert(Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.z>=-1e-8);}
 checked++;
}
assert.throws(()=>M.region('double','triangle',0));assert.throws(()=>M.region('triple','invalid',2));assert.throws(()=>M.region('double','disk',Infinity));
console.log(`${checked} combinações de regiões, escalas e integrandos verificadas; ordens I/II dão a mesma integral.`);
