import { SISTEMAS, DIAS, MARCOS, FRESCOR, AVISO } from "./data.mjs";
export function normalizarTexto(t){return String(t??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim();}
export function sistemaPorId(id){return SISTEMAS.find(s=>s.id===id)??null;}
export function filtrarSistemas(lista,{sistema="todos",tipo="todos",busca=""}={}){
  const b=normalizarTexto(busca);
  return lista.filter(s=>(sistema==="todos"||s.id===sistema)&&(tipo==="todos"||(tipo==="aproximado"?s.aproximado:!s.aproximado))&&(!b||normalizarTexto(s.rotulo+" "+s.concessionaria).includes(b)));
}
export function ordenarSistemas(lista,campo="volume",direcao="desc"){
  const sinal=direcao==="asc"?1:-1;
  return [...lista].sort((a,b)=> campo==="rotulo"? sinal*a.rotulo.localeCompare(b.rotulo) : sinal*(a.volume-b.volume));
}
export function totalConhecido(lista=SISTEMAS){return lista.reduce((t,s)=>t+s.volume,0);}
export function participacao(sistema,lista=SISTEMAS){const t=totalConhecido(lista);return t?100*sistema.volume/t:0;}
export function ranking(lista=SISTEMAS){return ordenarSistemas(lista).map((s,i)=>({...s,posicao:i+1,participacao:participacao(s,lista)}));}
export function distribuicao(lista=SISTEMAS){return ranking(lista);}
export function kpis(lista=SISTEMAS){
  const r=ranking(lista); const total=totalConhecido(lista);
  const maior=r[0]??null, menor=r[r.length-1]??null;
  return [
    {id:"total",rotulo:"Veículos estimados nos três sistemas",valor:formatarNumero(total),detalhe:"Soma com um valor aproximado de cerca de 2,5 milhões. Leia como ordem de grandeza.",fonte:"Concessionárias reunidas em 24/12/2026",dataFonte:"24/12/2026"},
    {id:"maior",rotulo:"Maior sistema do recorte",valor:maior?maior.rotulo:"sem dado",detalhe:maior?`${formatarValor(maior.volume,maior.aproximado)} veículos, ${formatarPct(maior.participacao)} do total conhecido.`:"Nenhum sistema no filtro.",fonte:maior?maior.fonte:"sem dado",dataFonte:maior?maior.dataFonte:""},
    {id:"razao",rotulo:"Maior contra menor",valor:maior&&menor&&menor.volume?`${(maior.volume/menor.volume).toFixed(2).replace(".",",")}x`:"sem dado",detalhe:"Variação entre o maior e o menor volume estimado do filtro.",fonte:"Cálculo sobre o recorte de 24/12/2026",dataFonte:"24/12/2026"},
    {id:"pico",rotulo:"Janelas de pico do retorno",valor:"27 e 28/12",detalhe:"Domingo e segunda são pico. Outro dia sem previsão por horário é sem dado, nunca livre.",fonte:"Estimativas reunidas em 24/12/2026",dataFonte:"24/12/2026"},
  ];
}
export function serieDias(){return DIAS.map(d=>({...d,leitura:d.pico?"pico de retorno":"sem dado de volume por dia",prf:d.operacaoPRF?"Operação Natal da PRF":"fora da Operação Natal no recorte"}));}
export function compararDia(dataISO){
  const d=DIAS.find(x=>x.dataISO===dataISO)??null;
  if(!d)return{dataISO,rotulo:dataISO,pico:false,operacaoPRF:false,volumeDia:null,leitura:"sem dado",detalhe:"Dia fora do recorte de 23 a 28/12/2026. Sem previsão aqui não significa estrada livre."};
  return{...d,leitura:d.pico?"pico de retorno":"sem dado de volume por dia",detalhe:d.pico?"Janela de pico no recorte. Saia com margem e confira a concessionária.":"A fonte não publica volume deste dia no recorte. Sem dado, nunca livre."};
}
export function diasAte(dataISO,hojeISO){return Math.round((Date.parse(dataISO)-Date.parse(hojeISO))/86400000);}
export function estadoFrescor(hojeISO){
  const dias=diasAte(FRESCOR.revisarAte,hojeISO);
  return{dias,vencido:dias<0,rotulo:dias<0?`Recorte vencido em ${FRESCOR.revisarAte}. Revisar a fonte antes de usar.`:`Recorte coletado em ${FRESCOR.coletadoEm}, revisar até ${FRESCOR.revisarAte} (${dias} dias).`};
}
export function ultimoMarco(hojeISO){const passados=MARCOS.filter(m=>m.dataISO<=hojeISO);return passados[passados.length-1]??null;}
export function fracaoBarra(valor,teto){return teto>0?Math.min(1,Math.max(0,valor/teto)):0;}
export function formatarNumero(v){return new Intl.NumberFormat("pt-BR").format(v);}
export function formatarValor(v,aproximado=false){return (aproximado?"cerca de ":"")+formatarNumero(v);}
export function formatarPct(v,casas=1){return v.toFixed(casas).replace(".",",")+"%";}
export function validarSistemas(lista=SISTEMAS){
  const erros=[];
  for(const s of lista){if(!s.id||!s.rotulo)erros.push(`sistema sem nome: ${s.id??"sem id"}`);if(!(s.volume>0))erros.push(`volume invalido: ${s.id}`);if(!s.fonte||!s.dataFonte)erros.push(`sem fonte: ${s.id}`);if(s.sentido!==null&&typeof s.sentido!=="string")erros.push(`sentido invalido: ${s.id}`);}
  return erros;
}
export function gerarCsvSistemas(lista){
  const esc=v=>{let s=String(v??"");if(/^[=+\-@]/.test(s))s="'"+s;return `"${s.replace(/"/g,'""')}"`;};
  const linhas=[["sistema","concessionaria","volume_estimado","aproximado","sentido","participacao_pct","fonte","data_fonte"].join(";")];
  for(const s of ranking(lista))linhas.push([esc(s.rotulo),esc(s.concessionaria),s.volume,s.aproximado?"sim":"nao",esc(s.sentido??"sem dado"),s.participacao.toFixed(2),esc(s.fonte),esc(s.dataFonte)].join(";"));
  return linhas.join("\n")+"\n";
}
export function gerarResumoTexto(lista,hojeISO="2026-12-31"){
  const linhas=[`Mapa do Retorno, recorte de 24/12/2026, frescor: ${estadoFrescor(hojeISO).rotulo}`];
  for(const s of ranking(lista))linhas.push(`${s.posicao}. ${s.rotulo}: ${formatarValor(s.volume,s.aproximado)} veículos estimados (${formatarPct(s.participacao)} do total conhecido). Fonte: ${s.fonte}.`);
  linhas.push("Pico de retorno: domingo 27/12 e segunda 28/12. Sem previsão por horário é sem dado, nunca livre.");
  linhas.push(AVISO);
  return linhas.join("\n");
}
export { MARCOS };
