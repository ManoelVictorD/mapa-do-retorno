# Operação do Mapa do Retorno

Painel estático do retorno do Natal de 2026 por sistema rodoviário: sem
servidor, sem conta e sem coleta. Operar é manter os volumes estimados
fiéis às fontes oficiais citadas em cada número e nunca transformar
ausência de previsão em pista livre.

## Subida e republicação

A página sobe pelo workflow de Pages a cada push no `main`. Antes de
publicar, `npm test` e o gate visual precisam estar verdes, porque o
mapa esquemático e a tabela ordenável são a leitura principal em tela
pequena. A coleta de dados não roda no navegador de quem visita: o
recorte versionado em `data/` é a fonte da página.

## Saúde e frescor dos números

O frescor vence em 14/01/2027: passado o retorno, o painel vira registro
histórico e o gate de frescor reprova para ninguém ler estimativa de
dezembro como previsão vigente. O workflow de uptime confere o Pages de
hora em hora. Saúde de conteúdo é outra checagem: cada sistema precisa
mostrar fonte e data ao lado do volume, e sistema sem previsão nova
aparece como sem dado, nunca como zero nem como livre.

## Diagnóstico quando um número é contestado

Confira primeiro `data/sistemas.csv` e `data/resumo-recorte.txt` contra
a fonte citada na linha: divergência de transcrição se corrige no dado,
não na interface. Depois rode `node scripts/export-data.mjs` e os testes
de `src/data.mjs` e `src/analytics.mjs`, que cobram ranking, distribuição
e série de dias. Se a fonte oficial revisou a estimativa, a revisão entra
com data nova e nota no CHANGELOG; estimativa antiga não é apagada em
silêncio.

## Rollback do painel e do dado

Página quebrada volta republicando o commit anterior pelo Pages. Dado
errado volta revertendo o commit do recorte em `data/` e republicando,
com a correção registrada. Nunca se corrige número direto no HTML: a
página lê do recorte, e é o recorte que tem procedência.

## Escalação e fechamento da temporada

Erro de leitura ou de fonte vira issue com sistema, dia e fonte
contestada. Relato de segurança segue o canal privado do `SECURITY.md`.
Encerrada a janela do retorno, o mantenedor arquiva o recorte final,
registra o que as fontes previram e decide se o painel ganha nova
temporada ou fica como registro. O dono do repositório é quem assina
essa decisão.
