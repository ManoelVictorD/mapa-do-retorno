import assert from "node:assert/strict";
import test from "node:test";
import { normalizarTexto,sistemaPorId,filtrarSistemas,ordenarSistemas,totalConhecido,participacao,ranking,distribuicao,kpis,serieDias,compararDia,diasAte,estadoFrescor,ultimoMarco,fracaoBarra,formatarNumero,formatarValor,formatarPct,validarSistemas,gerarCsvSistemas,gerarResumoTexto } from "../src/analytics.mjs";
import { SISTEMAS, DIAS, MARCOS } from "../src/data.mjs";
test("recorte: tres sistemas, numeros da fonte, sem sentido inventado",()=>{
  assert.equal(SISTEMAS.length,3);
  assert.equal(sistemaPorId("dutra-rio-santos").volume,2044468);
  assert.equal(sistemaPorId("fernao-dias").volume,1679713);
  assert.equal(sistemaPorId("anhanguera-bandeirantes").aproximado,true);
  assert.ok(SISTEMAS.every(s=>s.sentido===null&&s.fonte&&s.dataFonte));
  assert.deepEqual(validarSistemas(),[]);
  assert.equal(sistemaPorId("x"),null);
});
test("filtros cruzam sistema, tipo e busca sem acento",()=>{
  assert.equal(filtrarSistemas(SISTEMAS).length,3);
  assert.equal(filtrarSistemas(SISTEMAS,{tipo:"exato"}).length,2);
  assert.equal(filtrarSistemas(SISTEMAS,{tipo:"aproximado"}).length,1);
  assert.equal(filtrarSistemas(SISTEMAS,{busca:"fernao"}).length,1);
  assert.equal(filtrarSistemas(SISTEMAS,{sistema:"dutra-rio-santos"}).length,1);
  assert.equal(filtrarSistemas(SISTEMAS,{busca:"nada"}).length,0);
});
test("ranking, distribuicao, participacao e ordenacao",()=>{
  const r=ranking();assert.equal(r[0].id,"anhanguera-bandeirantes");assert.equal(r[2].id,"fernao-dias");
  assert.ok(Math.abs(r.reduce((t,s)=>t+s.participacao,0)-100)<0.01);
  assert.equal(distribuicao().length,3);
  assert.equal(totalConhecido(),6224181);
  assert.ok(participacao(SISTEMAS[0])>32&&participacao(SISTEMAS[0])<33);
  assert.equal(ordenarSistemas(SISTEMAS,"volume","asc")[0].id,"fernao-dias");
  assert.equal(ordenarSistemas(SISTEMAS,"rotulo","asc")[0].id,"anhanguera-bandeirantes");
  assert.equal(SISTEMAS[0].id,"dutra-rio-santos");
});
test("kpis com variacao e contexto, filtro vazio sem inventar",()=>{
  const k=kpis();assert.equal(k.length,4);assert.match(k[2].valor,/1,49x/);
  const vazio=kpis([]);assert.equal(vazio[1].valor,"sem dado");
});
test("serie de dias, pico e comparador nunca livre",()=>{
  assert.equal(DIAS.length,6);assert.equal(serieDias().filter(d=>d.pico).length,2);
  assert.equal(compararDia("2026-12-27").leitura,"pico de retorno");
  assert.match(compararDia("2026-12-25").detalhe,/nunca livre/);
  assert.equal(compararDia("2027-01-01").leitura,"sem dado");
  assert.ok(DIAS.every(d=>d.volumeDia===null));
});
test("frescor, marco, formato e barra",()=>{
  assert.equal(diasAte("2027-01-14","2026-12-31"),14);
  assert.equal(estadoFrescor("2026-12-31").vencido,false);
  assert.equal(estadoFrescor("2027-02-01").vencido,true);
  assert.equal(ultimoMarco("2026-12-27").dataISO,"2026-12-27");
  assert.equal(ultimoMarco("2026-01-01"),null);
  assert.equal(MARCOS.length,3);
  assert.equal(formatarNumero(2044468),"2.044.468");
  assert.equal(formatarValor(2500000,true),"cerca de 2.500.000");
  assert.equal(formatarPct(40.16),"40,2%");
  assert.equal(fracaoBarra(5,10),0.5);assert.equal(fracaoBarra(20,10),1);assert.equal(fracaoBarra(1,0),0);
  assert.equal(normalizarTexto("Fernão  Dias"),"fernao dias");
});
test("validacao reprova quebrado e csv/resumo exportam",()=>{
  assert.ok(validarSistemas([{id:"x"}]).length>0);
  const csv=gerarCsvSistemas(SISTEMAS);assert.equal(csv.trim().split("\n").length,4);
  assert.match(csv,/sem dado/);assert.match(csv,/Anhanguera/);
  const resumo=gerarResumoTexto(SISTEMAS,"2026-12-31");
  assert.match(resumo,/pico de retorno/i);assert.match(resumo,/nunca livre/);
});
test("ramos restantes do nucleo",()=>{
  assert.equal(ordenarSistemas(SISTEMAS,"rotulo","desc")[0].id,"fernao-dias");
  assert.equal(participacao(SISTEMAS[0],[]),0);
  assert.equal(totalConhecido([]),0);
  assert.deepEqual(validarSistemas([{id:"a",rotulo:"A",volume:1,fonte:"f",dataFonte:"d",sentido:"norte"}]),[]);
  assert.ok(validarSistemas([{id:"a",rotulo:"A",volume:1,fonte:"f",dataFonte:"d",sentido:3}]).length>0);
  assert.equal(fracaoBarra(-1,10),0);
  assert.equal(normalizarTexto(null),"");
});
