# Design: Mapa do Retorno

## Identidade

Sinalização rodoviária: asfalto #1c2420, papel #f2ead8, sinal amarelo #e3a008, verde de placa #1f6f4a, Trebuchet MS nos títulos e Verdana no corpo. Abas fixas, capa de asfalto com faixa de sinal, mapa esquemático com estrada e faixa tracejada, cartões com borda lateral de placa. Sem paleta da consultoria e sem travessão.

## Referências de direção

Arsenal aplicado: c3js/c3 sustenta gráfico legível com dado e rótulo juntos, decisão de ranking com barra, valor e percentual na mesma linha, evidência em src/app.mjs e tests/analytics.test.js. d3/d3 sustenta escala e distribuição calculadas do dado, decisão de participação percentual derivada do total conhecido, evidência em src/analytics.mjs. zcreativelabs/react-simple-maps, fila A108, sustenta mapa como leitura espacial simples, decisão de mapa esquemático clicável declarado como esquema, evidência em index.html e src/app.mjs.

## Estados da interface

Carregando com skeleton, filtro vazio com próxima ação, erro de CSV com motivo, detalhe ao clicar, pico marcado em texto e cor, sem dado escrito.

## Práticas de UX (ESP)

Jornada da tarefa principal: entrada guiada até o resultado com fonte. Blueprint de serviço: interface local, núcleo puro, saída exportável. Percurso cognitivo: perguntas fechadas, sem campo de dado sensível. Divulgação progressiva: ajuda contextual e detalhe no resultado. Validação por tree testing registrada como hipótese.
