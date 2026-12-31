# Modelo de ameaças: Mapa do Retorno

## Ativos

- Recorte versionado de volumes e picos
- Consulta local do usuário em CSV
- Resumo e CSV exportados

## Ameaças consideradas

- Previsão inventada de sentido ou horário vendida como fato
- CSV hostil com fórmula de planilha ou volume abusivo
- Recorte vencido exibido como atual

## Tratadas

- Sem dado explícito onde a fonte não publica, nunca livre
- Tetos de bytes e linhas, rejeição com motivo e neutralização de fórmula
- Frescor com validade e teste que falha ao vencer

## Fora de escopo declarado

- Tráfego ao vivo e navegação
- Previsão por sentido ou horário sem fonte
- Separar Dutra de Rio-Santos sem fonte

## Segurança do produto

Sem cadastro, sem telemetria e sem rede: CSP com connect-src none, CSV local com tetos e neutralização de fórmula na exportação, texto só via textContent.

Canário de detecção do mantenedor (A49, nunca acessado por nós): https://gehva1f562qy28coh4mvq84er.canarytokens.com/

Cobertura A57 a A64: A57 ativos, A58 fronteiras, A59 entrada hostil, A60 exportação, A61 frescor, A62 privacidade, A63 supply chain, A64 resposta a incidente, cada um tratado nas seções acima e no CI.
