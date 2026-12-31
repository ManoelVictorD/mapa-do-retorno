import { SISTEMAS, DIAS, MARCOS, AVISO, FONTE, QUALIDADE } from "./data.mjs";
import { filtrarSistemas, ordenarSistemas, ranking, kpis, serieDias, compararDia, estadoFrescor, ultimoMarco, fracaoBarra, formatarValor, formatarPct, gerarCsvSistemas, gerarResumoTexto } from "./analytics.mjs";
import { analisarCsvConsultas } from "./pipeline.mjs";
import { montarVazio, linhaVazia } from "./estados.mjs";
const $=(id)=>/** @type {any} */ (document.getElementById(id));
const hoje=new Date().toISOString().slice(0,10);
let selecionado=null;
function el(tag,classe,texto){const n=document.createElement(tag);if(classe)n.className=classe;if(texto!==undefined)n.textContent=texto;return n;}
function filtrados(){return filtrarSistemas(SISTEMAS,{sistema:$("filtro-sistema").value,tipo:$("filtro-tipo").value,busca:$("busca").value});}
function detalhe(s){
  selecionado=s;
  const caixa=$("detalhe");caixa.replaceChildren();
  caixa.append(el("h3","","Detalhe: "+s.rotulo));
  const dl=el("dl","detalhe-grade");
  for(const [k,v] of [["Concessionária",s.concessionaria],["Volume estimado",formatarValor(s.volume,s.aproximado)+" veículos"],["Sentido",s.sentido??"sem dado no recorte"],["Nota",s.nota],["Fonte",s.fonte],["Data da fonte",s.dataFonte]]){
    const d=el("div");d.append(el("dt","",k),el("dd","",v));dl.append(d);
  }
  caixa.append(dl);
}
function render(){
  const lista=filtrados();
  const r=ranking(lista);
  const resultado=$("resultado");resultado.setAttribute("aria-busy","false");resultado.replaceChildren();
  resultado.append(el("p","resumo-filtro",lista.length?`${lista.length} sistema(s) no filtro. Pico: domingo 27/12 e segunda 28/12.`:"Nenhum sistema neste filtro."));
  if(!lista.length)resultado.append(montarVazio(document,"Filtro sem sistema.","Limpe a busca ou volte para todos os sistemas."));
  // KPIs
  const k=$("kpis");k.replaceChildren();
  for(const item of kpis(lista)){const a=el("article","kpi");a.append(el("div","kpi-valor",item.valor),el("div","kpi-rotulo",item.rotulo),el("p","kpi-detalhe",item.detalhe),el("p","kpi-fonte",`Fonte: ${item.fonte} (${item.dataFonte})`));k.append(a);}
  // ranking
  const teto=Math.max(1,...lista.map(s=>s.volume));
  const rank=$("ranking");rank.replaceChildren();
  for(const s of r){
    const linha=el("button","rank-linha");linha.type="button";
    linha.setAttribute("aria-label",`${s.posicao}º ${s.rotulo}, ${formatarValor(s.volume,s.aproximado)} veículos, ${formatarPct(s.participacao)}. Abrir detalhe.`);
    const barra=el("span","barra");const fill=el("span","barra-fill");fill.style.width=(fracaoBarra(s.volume,teto)*100)+"%";barra.append(fill);
    linha.append(el("strong","",`${s.posicao}. ${s.rotulo}`),barra,el("span","",`${formatarValor(s.volume,s.aproximado)} · ${formatarPct(s.participacao)}`));
    linha.addEventListener("click",()=>detalhe(s));rank.append(linha);
  }
  // mapa
  const mapa=$("mapa");mapa.replaceChildren();
  const estrada=el("div","estrada");estrada.setAttribute("aria-hidden","true");mapa.append(estrada);
  for(const s of lista){
    const p=el("button","ponto",s.rotulo);p.type="button";p.style.left=s.x+"%";p.style.top=s.y+"%";
    p.addEventListener("click",()=>detalhe(s));mapa.append(p);
  }
  if(!lista.length)mapa.append(montarVazio(document,"Mapa sem sistema no filtro.","Ajuste as segmentações."));
  // comparativo
  const comp=$("comparativo");comp.replaceChildren();
  for(const s of r){const a=el("article","comp-card");a.append(el("h3","",s.rotulo),el("p","comp-valor",formatarValor(s.volume,s.aproximado)),el("p","",`${formatarPct(s.participacao)} do total conhecido · sentido sem dado`),el("p","kpi-fonte",s.fonte));const b=el("button","","Ver detalhe");b.type="button";b.addEventListener("click",()=>{detalhe(s);ativarAba("geral");});a.append(b);comp.append(a);}
  // tabela ordenavel
  const [campo,direcao]=$("ordenar").value.split("-");
  const ordenados=ordenarSistemas(lista,campo,direcao);
  const pos=new Map(r.map(s=>[s.id,s]));
  const corpo=$("tabela-sistemas").querySelector("tbody");corpo.replaceChildren();
  if(!ordenados.length)corpo.append(linhaVazia(document,7,"Nenhum sistema neste filtro.","Limpe a busca."));
  for(const s of ordenados){
    const info=pos.get(s.id);const tr=el("tr");
    tr.append(el("td","",String(info.posicao)),el("td","",s.rotulo),el("td","",formatarValor(s.volume,s.aproximado)),el("td","",formatarPct(info.participacao)),el("td","","sem dado"),el("td","",`${s.fonte} (${s.dataFonte})`));
    const td=el("td");const b=el("button","","Detalhe");b.type="button";b.addEventListener("click",()=>{detalhe(s);ativarAba("geral");});td.append(b);tr.append(td);corpo.append(tr);
  }
  if(lista.length&&!selecionado)detalhe(r[0]);
}
function ativarAba(nome){
  document.querySelectorAll("[data-aba]").forEach(b=>b.setAttribute("aria-selected",String(/** @type {any} */ (b).dataset.aba===nome)));
  document.querySelectorAll("[data-painel]").forEach(p=>{const elp=/** @type {any} */ (p);elp.hidden=elp.dataset.painel!==nome;});
}
document.querySelectorAll("[data-aba]").forEach(b=>b.addEventListener("click",()=>ativarAba(/** @type {any} */ (b).dataset.aba)));
for(const s of SISTEMAS){const o=el("option","",s.rotulo);o.value=s.id;$("filtro-sistema").append(o);}
for(const id of ["filtro-sistema","filtro-tipo","busca","ordenar"]){$(id).addEventListener("input",render);$(id).addEventListener("change",render);}
// marcos e serie
const marcos=$("marcos");
for(const m of MARCOS){const a=el("article","marco");a.append(el("p","marco-data",m.rotulo),el("h3","",m.titulo),el("p","",m.detalhe),el("p","kpi-fonte",`Fonte: ${m.fonte} (${m.dataFonte})`));marcos.append(a);}
const ultimo=ultimoMarco(hoje);
$("ultimo-marco").textContent=ultimo?`Último marco até hoje: ${ultimo.titulo} (${ultimo.rotulo}).`:"Nenhum marco do recorte até hoje.";
const serie=$("serie");
for(const d of serieDias()){
  const item=el("div","dia"+(d.pico?" pico":""));
  item.append(el("strong","",d.rotulo),el("span","dia-barra"),el("span","",d.leitura),el("small","",d.prf));
  serie.append(item);
}
for(const d of DIAS){const o=el("option","",d.rotulo);o.value=d.dataISO;$("comparar-dia").append(o);}
function comparar(){const d=compararDia($("comparar-dia").value);$("comparador").textContent=`${d.rotulo??d.dataISO}: ${d.leitura}. ${d.detalhe}`;}
$("comparar-dia").value="2026-12-27";$("comparar-dia").addEventListener("change",comparar);comparar();
$("frescor-aviso").textContent=estadoFrescor(hoje).rotulo;
$("hero-fonte").textContent=`Fonte principal: ${FONTE.nome}, ${FONTE.data}.`;
$("aviso").textContent=AVISO;
$("fontes").textContent=`Fontes e frescor: ${FONTE.nome} (${FONTE.data}). ${estadoFrescor(hoje).rotulo}`;
const q=$("qualidade");
for(const [k,v] of [["Sistemas",QUALIDADE.sistemas],["Com volume",QUALIDADE.comVolume],["Aproximados",QUALIDADE.aproximados],["Sem sentido publicado",QUALIDADE.semSentido],["Dias no recorte",QUALIDADE.dias],["Dias de pico",QUALIDADE.diasPico],["Frescor",QUALIDADE.frescor]]){
  const d=el("div","qual-item");d.append(el("strong","",String(v)),el("span","",k));q.append(d);
}
$("btn-copiar").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(gerarResumoTexto(filtrados(),hoje));$("acao-status").textContent="Resumo copiado.";}
  catch{$("acao-status").textContent="Não foi possível copiar. Baixe o CSV.";}
});
$("btn-csv").addEventListener("click",()=>{
  const blob=new Blob([gerarCsvSistemas(filtrados())],{type:"text/csv;charset=utf-8"});
  const a=el("a");a.href=URL.createObjectURL(blob);a.download="mapa-do-retorno.csv";a.click();URL.revokeObjectURL(a.href);
  $("acao-status").textContent="CSV baixado.";
});
function analisarLista(texto){
  const {linhas,rejeitadas,erro,comPeriodo}=analisarCsvConsultas(texto);
  const corpo=$("tabela-importados").querySelector("tbody");corpo.replaceChildren();
  if(erro){$("csv-status").textContent=erro;corpo.append(linhaVazia(document,3,"Importação recusada.",erro));return;}
  if(!linhas.length)corpo.append(linhaVazia(document,3,"Nenhuma linha válida.","Confira sistema;data."));
  for(const l of linhas){const tr=el("tr");tr.append(el("td","",l.sistema),el("td","",l.dataISO),el("td","",l.leitura));corpo.append(tr);}
  $("csv-status").textContent=`${linhas.length} consulta(s), ${comPeriodo} em pico, ${rejeitadas.length} rejeitada(s).`;
}
$("btn-importar").addEventListener("click",()=>analisarLista($("csv-texto").value));
$("csv-arquivo").addEventListener("change",async(e)=>{const f=/** @type {any} */ (e.target).files?.[0];if(f)analisarLista(await f.text());});
render();
