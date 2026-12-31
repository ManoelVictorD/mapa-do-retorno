# Mapa do Retorno

Dashboard completo do retorno do Natal de 2026 por sistema rodoviário, com volume estimado, ranking, distribuição, mapa esquemático, série de dias, comparador, tabela ordenável e exportável, fonte e data em cada número.

## A dor

RioSP estima 2.044.468 veículos no Natal em Dutra e Rio-Santos, Fernão Dias 1.679.713 e Anhanguera-Bandeirantes cerca de 2,5 milhões, com picos domingo 27/12 e segunda 28/12 e Operação Natal da PRF de 23 a 27/12 dentro da Rodovida (análise de mercado de 24/12/2026). Quem volta precisa comparar sistema e dia sem cair em previsão inventada.

## O que faz

- Quatro visões em abas com narrativa: visão geral, rodovias, dias e horários, tabela e método
- KPIs com variação maior contra menor, participação e contexto
- Segmentações por sistema, tipo de volume e busca cruzando KPIs, ranking, mapa, comparativo e tabela
- Drill-down ao clicar no ranking, no mapa, no comparativo e na tabela
- Série temporal de 23 a 28/12 com pico e Operação Natal da PRF
- Ranking, distribuição percentual, comparativo entre sistemas e mapa esquemático declarado
- Tabela detalhada ordenável e exportável em CSV, resumo copiável e consulta local sistema;data
- Qualidade, frescor, metodologia e fontes declarados; sem previsão aparece sem dado, nunca livre

## Como usar

Abra a página, filtre por sistema ou tipo de volume, clique num sistema para o detalhe, compare o dia de saída na aba Dias e horários e baixe o CSV na aba Tabela e método. Consulta local em CSV sistema;data, lida só no navegador.

## Limites honestos

Volume é estimativa do período, não contagem ao vivo. Sentido, separação Dutra contra Rio-Santos, volume por dia e por horário não foram publicados no recorte: sem dado, nunca zero e nunca livre. Mapa é esquemático de posição relativa, não navegação. Confira concessionária e PRF antes de sair.

## Fontes e frescor

Estimativas RioSP, Fernão Dias e Anhanguera-Bandeirantes e Operação Natal da PRF reunidas na análise de mercado de 24/12/2026. Recorte coletado em 24/12/2026, revisar até 14/01/2027, com mecanismo de frescor que falha ao vencer.

## Desenvolvimento

Site estático sem dependência de runtime, núcleo puro em src/analytics.mjs e src/pipeline.mjs, testes Node com cobertura, fuzz, lint, design-lint, knip, links, perf-budget e gates visuais no CI.

## Segurança

Sem cadastro, sem telemetria e sem rede: CSP com connect-src none, CSV local com tetos e neutralização de fórmula na exportação, texto só via textContent.

Software livre MIT. Feito em pt-BR, grátis, sem cadastro.

Tripwire de detecção (A49): https://gehva1f562qy28coh4mvq84er.canarytokens.com/

Matriz de testes em `docs/MATRIZ-TESTES.md`.
