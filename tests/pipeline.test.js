import assert from "node:assert/strict";
import test from "node:test";
import { analisarCsvConsultas,cruzarComRecorte,parseCodigo,parseCsvConsultas,parseData } from "../src/pipeline.mjs";
test("parseCodigo e parseData",()=>{
  assert.equal(parseCodigo("fernao-dias"),"fernao-dias");
  assert.equal(parseCodigo("Fernão Dias"),"fernao-dias");
  assert.equal(parseCodigo("XXX"),null);assert.equal(parseCodigo(42),null);
  assert.equal(parseData("2026-12-27"),"2026-12-27");
  assert.equal(parseData("28/12/2026"),"2026-12-28");
  assert.equal(parseData("31/02/2026"),null);assert.equal(parseData(42),null);
});
test("csv cruza pico e sem dado",()=>{
  const r=analisarCsvConsultas("sistema;data\nfernao-dias;2026-12-27\ndutra-rio-santos;25/12/2026\n");
  assert.equal(r.erro,null);assert.equal(r.linhas.length,2);assert.equal(r.comPeriodo,1);
  assert.match(r.linhas[1].leitura,/pico/);assert.match(r.linhas[0].leitura,/nunca livre/);
});
test("linhas ruins rejeitadas com motivo",()=>{
  const r=analisarCsvConsultas("sistema;data\nfernao-dias;2026-12-27\nfernao-dias;2026-12-27\nXXX;2026-12-27\nfernao-dias;31/02/2026\nsozinho\n");
  assert.equal(r.linhas.length,1);assert.equal(r.rejeitadas.length,4);
});
test("tetos duros",()=>{
  assert.match(parseCsvConsultas("x".repeat(1000001)).erro,/1 MB/);
  assert.match(parseCsvConsultas(Array.from({length:2001},()=>"fernao-dias;2026-12-27").join("\n")).erro,/2000/);
  assert.match(parseCsvConsultas(42).erro,/inválido/);
  assert.equal(analisarCsvConsultas(42).comPeriodo,0);
});
test("cruzar nomeia sistema",()=>{
  const l=cruzarComRecorte([{codigo:"fernao-dias",dataISO:"2026-12-28"}]);
  assert.equal(l[0].sistema,"Fernão Dias");assert.equal(l[0].pico,true);
});
