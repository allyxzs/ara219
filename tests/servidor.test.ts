
import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { DEMO } from "../src/coletivo.ts";

test("servidor health/demo/POST/página", async () => {
  const srv = criarServidor();
  await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", resolve));
  const endereco = srv.address();
  const porta = typeof endereco === "object" && endereco ? endereco.port : 0;
  try {
    const health = await (await fetch(`http://127.0.0.1:${porta}/api/health`)).json() as any;
    assert.equal(health.ok, true);
    assert.equal(health.porta, 2190);
    const demo = await (await fetch(`http://127.0.0.1:${porta}/api/demo`)).json() as any;
    assert.equal(demo.progresso_medio, 51);
    const post = await fetch(`http://127.0.0.1:${porta}/api/mural`, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(DEMO),
    });
    assert.equal(post.status, 200);
    const pagina = await (await fetch(`http://127.0.0.1:${porta}/`)).text();
    assert.ok(pagina.includes("mural") && pagina.includes("filtros"));
  } finally {
    srv.close();
  }
});
