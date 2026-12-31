// export-data.mjs: gera data/ a partir de src/.
import { writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { gerarCsvSistemas, gerarResumoTexto, validarSistemas } from "../src/analytics.mjs";
import { FRESCOR, SISTEMAS, DIAS, MARCOS, QUALIDADE } from "../src/data.mjs";
const problemas = validarSistemas(SISTEMAS);
if (problemas.length) { console.error("Dados inválidos:\n" + problemas.join("\n")); process.exit(1); }
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(raiz, "data"), { recursive: true });
for (const velho of ["incidentes.csv", "incidentes-pessoas.csv"]) rmSync(join(raiz, "data", velho), { force: true });
writeFileSync(join(raiz, "data", "contexto-oficial.json"), JSON.stringify({ frescor: FRESCOR, sistemas: SISTEMAS, dias: DIAS, marcos: MARCOS, qualidade: QUALIDADE }, null, 2) + "\n", "utf8");
writeFileSync(join(raiz, "data", "sistemas.csv"), gerarCsvSistemas(SISTEMAS), "utf8");
writeFileSync(join(raiz, "data", "resumo-recorte.txt"), gerarResumoTexto(SISTEMAS) + "\n", "utf8");
writeFileSync(join(raiz, "data", "modelo-consultas.csv"), "sistema;data\nfernao-dias;2026-12-27\ndutra-rio-santos;28/12/2026\n", "utf8");
console.log("data/contexto-oficial.json, data/sistemas.csv, data/resumo-recorte.txt e data/modelo-consultas.csv gerados.");
