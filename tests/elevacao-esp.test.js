import { test } from "node:test";
import assert from "node:assert/strict";
import * as analytics from "../src/analytics.mjs";
test("superficie exportada do nucleo",()=>{
  for(const nome of ["normalizarTexto","sistemaPorId","filtrarSistemas","ordenarSistemas","totalConhecido","participacao","ranking","distribuicao","kpis","serieDias","compararDia","diasAte","estadoFrescor","ultimoMarco","fracaoBarra","formatarNumero","formatarValor","formatarPct","validarSistemas","gerarCsvSistemas","gerarResumoTexto"]){
    assert.equal(typeof analytics[nome],"function",nome);
  }
});
