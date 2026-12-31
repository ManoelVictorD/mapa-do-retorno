# Pipeline de dados

`src/data.mjs` é a fonte única. `scripts/export-data.mjs` gera `data/contexto-oficial.json`, `data/sistemas.csv`, `data/resumo-recorte.txt` e `data/modelo-consultas.csv`. CSV do usuário sistema;data é lido localmente por `src/pipeline.mjs` com tetos e rejeição com motivo.
