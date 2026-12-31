// Regressoes herdadas reaplicadas: estado inicial e KPIs conferiveis.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const ler=(p)=>readFileSync(new URL(`../${p}`,import.meta.url),"utf8");
test("estado inicial estatico: frescor e fonte sem salto",()=>{
  const html=ler("index.html");
  assert.match(html,/id="frescor-aviso" role="status">Recorte coletado/);
  assert.match(html,/id="hero-fonte">Fontes: RioSP/);
  assert.match(html,/cerca de 6,2 milhões/);
  assert.match(ler("src/app.mjs"),/k\.replaceChildren\(\)/);
});
test("ranking anuncia detalhe sem esconder conteudo",()=>{
  assert.match(ler("src/app.mjs"),/Abrir detalhe/);
});
