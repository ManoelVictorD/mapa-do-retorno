// pipeline.mjs: CSV local sistema;data cruzado com pico e recorte.
import { SISTEMAS, LIMITES } from "./data.mjs";
import { compararDia, normalizarTexto } from "./analytics.mjs";
export const MAX_BYTES_CSV=LIMITES.maxBytesCsv;
export const MAX_LINHAS_CSV=LIMITES.maxLinhasCsv;
export function parseCodigo(texto){
  if(typeof texto!=="string")return null;
  const alvo=normalizarTexto(texto);
  if(!alvo||alvo.length>LIMITES.maxNome)return null;
  const achado=SISTEMAS.find(s=>s.id===alvo)||SISTEMAS.find(s=>normalizarTexto(s.rotulo)===alvo);
  return achado?achado.id:null;
}
export function parseData(texto){
  if(typeof texto!=="string")return null;
  const limpo=texto.trim();
  const iso=/^(\d{4})-(\d{2})-(\d{2})$/.exec(limpo);
  const br=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(limpo);
  const partes=iso?[iso[1],iso[2],iso[3]]:br?[br[3],br[2],br[1]]:null;
  if(!partes)return null;
  const dataISO=partes.join("-");
  const ms=Date.parse(`${dataISO}T12:00:00Z`);
  if(!Number.isFinite(ms)||new Date(ms).toISOString().slice(0,10)!==dataISO)return null;
  return dataISO;
}
export function parseCsvConsultas(conteudo){
  if(typeof conteudo!=="string")return{itens:[],rejeitadas:[],erro:"conteúdo inválido: envie CSV em texto, sistema;data por linha"};
  if(new TextEncoder().encode(conteudo).length>MAX_BYTES_CSV)return{itens:[],rejeitadas:[],erro:"arquivo acima do teto de 1 MB: divida o CSV em partes menores"};
  const linhas=conteudo.split(/\r?\n/).filter(l=>l.trim()!=="");
  if(linhas.length>MAX_LINHAS_CSV)return{itens:[],rejeitadas:[],erro:`acima do teto de ${MAX_LINHAS_CSV} linhas: divida o CSV`};
  const itens=[],rejeitadas=[],vistos=new Set();
  linhas.forEach((linha,indice)=>{
    const numero=indice+1;
    const partes=linha.split(";").map(p=>p.trim());
    if(indice===0&&/^sistema$/i.test(normalizarTexto(partes[0])))return;
    if(partes.length!==2){rejeitadas.push({numero,motivo:"esperado sistema;data"});return;}
    const codigo=parseCodigo(partes[0]);
    if(codigo===null){rejeitadas.push({numero,motivo:"sistema fora do recorte (use dutra-rio-santos, fernao-dias ou anhanguera-bandeirantes)"});return;}
    const dataISO=parseData(partes[1]);
    if(dataISO===null){rejeitadas.push({numero,motivo:"data inválida (use AAAA-MM-DD ou DD/MM/AAAA)"});return;}
    const chave=`${codigo}|${dataISO}`;
    if(vistos.has(chave)){rejeitadas.push({numero,motivo:"consulta repetida no mesmo sistema e data"});return;}
    vistos.add(chave);itens.push({codigo,dataISO});
  });
  itens.sort((a,b)=>a.dataISO.localeCompare(b.dataISO)||a.codigo.localeCompare(b.codigo));
  return{itens,rejeitadas,erro:null};
}
export function cruzarComRecorte(itens){
  return itens.map(item=>{
    const sistema=SISTEMAS.find(s=>s.id===item.codigo);
    const dia=compararDia(item.dataISO);
    return{...item,orgao:sistema.rotulo,sistema:sistema.rotulo,noPeriodo:Boolean(dia.pico),diaDoAviso:false,pico:Boolean(dia.pico),leitura:`${sistema.rotulo} em ${item.dataISO}: ${dia.leitura}. ${dia.detalhe}`};
  });
}
export function analisarCsvConsultas(texto){
  const{itens,rejeitadas,erro}=parseCsvConsultas(texto);
  if(erro)return{linhas:[],rejeitadas,erro,comPeriodo:0};
  const linhas=cruzarComRecorte(itens);
  return{linhas,rejeitadas,erro:null,comPeriodo:linhas.filter(l=>l.pico).length};
}
