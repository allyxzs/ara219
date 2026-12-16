
import { readFileSync } from "node:fs";
import { demoColetivo, lerColetivo, relatorio } from "./coletivo.ts";
import { graficoSvg } from "./grafico.ts";
import { criarServidor } from "./servidor.ts";

const [cmd, arg] = process.argv.slice(2);
try {
  if (cmd === "--version" || cmd === "versao") {
    console.log("ara219 1.0.0");
  } else if (cmd === "demo") {
    process.stdout.write(relatorio(demoColetivo()));
  } else if (cmd === "mural") {
    if (!arg) throw new Error("uso: ara219 mural <coletivo.json>");
    process.stdout.write(relatorio(lerColetivo(JSON.parse(readFileSync(arg, "utf-8")))));
  } else if (cmd === "grafico") {
    process.stdout.write(graficoSvg());
  } else if (cmd === "serve") {
    criarServidor().listen(2190, "127.0.0.1", () =>
      console.log("ARA 219 em http://127.0.0.1:2190 (Ctrl+C para parar)"));
  } else {
    console.log("ARA 219 — Coletivos Criativos\nuso: ara219 <demo|mural <coletivo.json>|grafico|serve|--version>");
  }
} catch (e) {
  console.error("erro:", e instanceof Error ? e.message : e);
  process.exit(1);
}
