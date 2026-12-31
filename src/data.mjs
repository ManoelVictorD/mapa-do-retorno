// data.mjs: recorte versionado do retorno do Natal de 2026.
// Fonte unica: painel, testes e exportador leem daqui.
// O que a fonte nao publica entra como null e aparece como
// "sem dado", nunca como zero e nunca como "livre".
export const FONTE = Object.freeze({
  nome: "Estimativas das concessionarias RioSP, Fernão Dias e Anhanguera-Bandeirantes e Operação Natal da PRF, reunidas na análise de mercado de 24/12/2026",
  data: "24/12/2026",
  tipo: "secundaria-com-fonte-nomeada",
});
export const FRESCOR = Object.freeze({ coletadoEm: "2026-12-24", validadeDias: 21, revisarAte: "2027-01-14" });
export const SISTEMAS = Object.freeze([
  Object.freeze({ id: "dutra-rio-santos", rotulo: "Dutra e Rio-Santos", concessionaria: "RioSP", volume: 2044468, aproximado: false, sentido: null, fonte: "RioSP, estimativa para o Natal de 2026 reunida em 24/12/2026", dataFonte: "24/12/2026", nota: "Volume estimado somando Dutra e Rio-Santos. A fonte do recorte não separa por rodovia nem por sentido: separação sem dado, nunca inventada.", x: 72, y: 30 }),
  Object.freeze({ id: "fernao-dias", rotulo: "Fernão Dias", concessionaria: "Arteris Fernão Dias", volume: 1679713, aproximado: false, sentido: null, fonte: "Estimativa da Fernão Dias para o Natal de 2026 reunida em 24/12/2026", dataFonte: "24/12/2026", nota: "Volume estimado do período. Sentido e volume por dia não publicados no recorte.", x: 38, y: 22 }),
  Object.freeze({ id: "anhanguera-bandeirantes", rotulo: "Anhanguera-Bandeirantes", concessionaria: "CCR AutoBAn", volume: 2500000, aproximado: true, sentido: null, fonte: "Estimativa de cerca de 2,5 milhões de veículos reunida em 24/12/2026", dataFonte: "24/12/2026", nota: "Valor aproximado na fonte, marcado como cerca de. Não entra em soma exata sem o aviso.", x: 30, y: 58 }),
]);
export const DIAS = Object.freeze([
  Object.freeze({ dataISO: "2026-12-23", rotulo: "23/12", pico: false, operacaoPRF: true, volumeDia: null }),
  Object.freeze({ dataISO: "2026-12-24", rotulo: "24/12", pico: false, operacaoPRF: true, volumeDia: null }),
  Object.freeze({ dataISO: "2026-12-25", rotulo: "25/12", pico: false, operacaoPRF: true, volumeDia: null }),
  Object.freeze({ dataISO: "2026-12-26", rotulo: "26/12", pico: false, operacaoPRF: true, volumeDia: null }),
  Object.freeze({ dataISO: "2026-12-27", rotulo: "27/12 domingo", pico: true, operacaoPRF: true, volumeDia: null }),
  Object.freeze({ dataISO: "2026-12-28", rotulo: "28/12 segunda", pico: true, operacaoPRF: false, volumeDia: null }),
]);
export const MARCOS = Object.freeze([
  Object.freeze({ dataISO: "2026-12-23", rotulo: "23/12", titulo: "Começa a Operação Natal da PRF", detalhe: "Operação Natal da PRF de 23 a 27/12, dentro da Rodovida.", fonte: "PRF, Operação Natal reunida em 24/12/2026", dataFonte: "24/12/2026" }),
  Object.freeze({ dataISO: "2026-12-27", rotulo: "27/12", titulo: "Pico de retorno no domingo", detalhe: "Domingo 27/12 é janela de pico do retorno no recorte.", fonte: "Estimativas das concessionárias reunidas em 24/12/2026", dataFonte: "24/12/2026" }),
  Object.freeze({ dataISO: "2026-12-28", rotulo: "28/12", titulo: "Pico continua na segunda", detalhe: "Segunda 28/12 também é janela de pico. Fora do pico não significa livre: sem previsão por horário, o painel escreve sem dado.", fonte: "Estimativas das concessionárias reunidas em 24/12/2026", dataFonte: "24/12/2026" }),
]);
export const AVISO = "Recorte de 24/12/2026 com três sistemas e estimativas do período do Natal. Volume por sentido, por rodovia separada na Dutra e Rio-Santos e por dia não foi publicado no recorte: aparece como sem dado, nunca zero e nunca livre. Valor com cerca de é aproximado. Confira a concessionária e a PRF antes de sair.";
export const LIMITES = Object.freeze({ maxBytesCsv: 1000000, maxLinhasCsv: 2000, maxNome: 80 });
export const QUALIDADE = Object.freeze({ sistemas: 3, comVolume: 3, aproximados: 1, semSentido: 3, dias: 6, diasPico: 2, frescor: "válido até 14/01/2027" });
