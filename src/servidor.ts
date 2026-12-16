
import { createServer, type Server } from "node:http";
import { demoColetivo, lerColetivo, resultado } from "./coletivo.ts";
import { PAGINA } from "./pagina.ts";

export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (req.method === "GET" && url === "/api/health") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, agente: "ara219", porta: 2190 }));
    } else if (req.method === "GET" && url === "/api/demo") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(resultado(demoColetivo())));
    } else if (req.method === "POST" && url === "/api/mural") {
      let corpo = "";
      req.on("data", (trecho) => { corpo += trecho; });
      req.on("end", () => {
        try {
          const coletivo = lerColetivo(JSON.parse(corpo));
          res.writeHead(200, { "content-type": "application/json" });
          res.end(JSON.stringify(resultado(coletivo)));
        } catch (e) {
          res.writeHead(400, { "content-type": "application/json" });
          res.end(JSON.stringify({ erro: e instanceof Error ? e.message : "entrada inválida" }));
        }
      });
    } else if (req.method === "GET" && url === "/") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(PAGINA);
    } else {
      res.writeHead(404, { "content-type": "application/json" });
      res.end(JSON.stringify({ erro: "rota não encontrada" }));
    }
  });
}
