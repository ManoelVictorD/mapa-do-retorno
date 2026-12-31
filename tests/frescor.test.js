import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { SISTEMAS, DIAS, FRESCOR, MARCOS } from "../src/data.mjs";
const ler=(p)=>readFileSync(new URL(`../${p}`,import.meta.url),"utf8");
test("frescor dentro da validade",()=>{
  const idade=Math.round((Date.now()-Date.parse(`${FRESCOR.coletadoEm}T12:00:00Z`))/86400000);
  assert.ok(idade>=-1&&idade<=FRESCOR.validadeDias,`recorte com ${idade} dias`);
});
test("data gerado bate com src e carrega fonte",()=>{
  const c=JSON.parse(ler("data/contexto-oficial.json"));
  assert.equal(c.sistemas.length,SISTEMAS.length);
  assert.equal(c.dias.length,DIAS.length);
  assert.equal(c.marcos.length,MARCOS.length);
  for(const item of [...c.sistemas,...c.marcos])assert.ok(item.fonte&&item.dataFonte);
  assert.match(ler("data/sistemas.csv"),/^sistema;concessionaria;/);
});
