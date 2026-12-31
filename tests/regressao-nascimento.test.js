// Regressoes de nascimento do lote 26/12/2026.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { compararDia, ranking } from "../src/analytics.mjs";
import { AVISO, SISTEMAS, MARCOS } from "../src/data.mjs";
const ler=(p)=>readFileSync(new URL(`../${p}`,import.meta.url),"utf8");
test("tres sistemas, pico 27 e 28, marco final 28/12",()=>{
  assert.equal(SISTEMAS.length,3);
  assert.equal(ranking()[0].volume,2500000);
  assert.equal(MARCOS.at(-1).dataISO,"2026-12-28");
  assert.equal(compararDia("2026-12-27").pico,true);
});
test("sem dado nunca vira livre nem zero",()=>{
  for(const d of SISTEMAS){assert.notEqual(d.volume,0);assert.equal(d.sentido,null);}
  assert.match(AVISO,/nunca livre/);
  assert.match(ler("index.html"),/sem dado/);
});
test("dashboard hard: abas, mapa, serie, tabela e metodo",()=>{
  const html=ler("index.html");
  for(const trecho of ["Visão geral","Rodovias","Dias e horários","Tabela e método","Mapa esquemático","Comparador de dia","Qualidade, frescor e metodologia"])assert.ok(html.includes(trecho),trecho);
});
test("zero rede e identidade propria",()=>{
  const html=ler("index.html");assert.match(html,/connect-src 'none'/);
  const css=ler("styles.css");
  for(const token of ["#1c2420","#f2ead8","#e3a008","#1f6f4a"])assert.ok(css.includes(token),token);
  assert.ok(!css.includes("#0a1628")&&!css.includes("#00d4b8")&&!css.includes("#ffb020"));
  assert.ok(!/url\(https?:/.test(css));
});
test("regioes rolaveis e sem form",()=>{
  const html=ler("index.html");
  const regioes=html.match(/<div class="tabela-rolavel"[^>]*>/g)??[];
  assert.equal(regioes.length,2);
  for(const r of regioes){assert.match(r,/tabindex="0"/);assert.match(r,/role="region"/);}
  assert.ok(!/<form[\s>]/.test(html));
});
