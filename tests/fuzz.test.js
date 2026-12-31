import assert from "node:assert/strict";
import test from "node:test";
import { filtrarSistemas, fracaoBarra, gerarCsvSistemas, normalizarTexto, estadoFrescor } from "../src/analytics.mjs";
import { SISTEMAS } from "../src/data.mjs";
import { parseCodigo, parseCsvConsultas, parseData } from "../src/pipeline.mjs";
let semente=20261226;
const aleatorio=()=>{semente=(semente*1103515245+12345)%2147483648;return semente/2147483648;};
const escolher=(l)=>l[Math.floor(aleatorio()*l.length)];
test("fuzz 3000 filtros sempre subconjunto",()=>{
  for(let i=0;i<3000;i++){
    const r=filtrarSistemas(SISTEMAS,{sistema:escolher(["todos","fernao-dias","x"]),tipo:escolher(["todos","exato","aproximado"]),busca:escolher(["","fernao","xyz","a"])});
    assert.ok(r.length<=3);for(const s of r)assert.ok(SISTEMAS.includes(s));
  }
});
test("fuzz barra, texto, csv e frescor",()=>{
  for(let i=0;i<2000;i++){const f=fracaoBarra(aleatorio()*1000,1+aleatorio()*1000);assert.ok(f>=0&&f<=1);}
  for(let i=0;i<1000;i++)assert.equal(typeof normalizarTexto(escolher(["Fernão",42,null,""])),"string");
  for(let i=0;i<1000;i++){
    const linhas=Array.from({length:Math.floor(aleatorio()*5)},()=>`${escolher(["fernao-dias","XXX",""])};${escolher(["2026-12-27","x",""])}`).join("\n");
    for(const item of parseCsvConsultas(linhas).itens){assert.equal(parseCodigo(item.codigo),item.codigo);assert.equal(parseData(item.dataISO),item.dataISO);}
  }
  assert.ok(!/^[=+@]/m.test(gerarCsvSistemas(SISTEMAS).split("\n").slice(1).join("\n")));
  assert.equal(typeof estadoFrescor("2026-12-31").vencido,"boolean");
});
