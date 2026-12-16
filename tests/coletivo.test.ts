
import { test } from "node:test";
import assert from "node:assert/strict";
import { demoColetivo, lerColetivo, mascarar, relatorio, resumir, statusDe } from "../src/coletivo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo: média, risco, marco e carga", () => {
  const r = resumir(demoColetivo());
  assert.equal(r.progresso_medio, 51);
  assert.deepEqual(r.em_risco, ["Festival de Bolso"]);
  assert.equal(r.proximo_marco, "Festival de Bolso em 3 dias");
  assert.equal(r.mais_carregado, "Igor");
  assert.equal(r.carga["Sofia"], 3);
  assert.equal(r.papeis["pintura"], 1);
});
test("status por ritmo necessário", () => {
  const base = { titulo: "X", papel: "p", responsavel: "A", colaboradores: [], nota: "" };
  assert.equal(statusDe({ ...base, progresso: 100, prazo_dias: 0 }), "concluído");
  assert.equal(statusDe({ ...base, progresso: 20, prazo_dias: 3 }), "risco");
  assert.equal(statusDe({ ...base, progresso: 45, prazo_dias: 4 }), "atenção");
  assert.equal(statusDe({ ...base, progresso: 80, prazo_dias: 6 }), "no ritmo");
});
test("determinístico e segredo mascarado", () => {
  assert.equal(relatorio(demoColetivo()), relatorio(demoColetivo()));
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(!relatorio(demoColetivo()).includes("demo-segredo"));
  assert.equal(mascarar("Bearer abc123"), "Bearer ••••");
});
test("entrada inválida", () => {
  assert.throws(() => lerColetivo({}));
  assert.throws(() => lerColetivo({ projetos: [{ titulo: "Sem dono" }] }));
});
