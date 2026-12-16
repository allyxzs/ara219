
import { demoColetivo, resumir } from "./coletivo.ts";

export function graficoSvg(): string {
  const c = demoColetivo();
  const r = resumir(c);
  const cores = ["#f472b6", "#a78bfa", "#38bdf8", "#a3e635"];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="420" viewBox="0 0 880 420">\n`;
  s += `<rect width="880" height="420" fill="#0a0a12"/>\n`;
  s += `<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#f472b6"/><stop offset=".5" stop-color="#a78bfa"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs>\n`;
  s += `<text x="40" y="48" font-family="sans-serif" font-size="24" font-weight="bold" fill="url(#g)">ARA 219 — progresso dos projetos</text>\n`;
  s += `<text x="40" y="76" font-family="sans-serif" font-size="15" fill="#c4b5fd">${c.nome} · média de ${r.progresso_medio}% · próximo marco: ${r.proximo_marco}</text>\n`;
  r.projetos.forEach((p, i) => {
    const y = 120 + i * 68;
    const larg = Math.round((p.progresso / 100) * 430);
    s += `<text x="40" y="${y + 20}" font-family="sans-serif" font-size="15" fill="#f5f3ff">${p.titulo}</text>\n`;
    s += `<rect x="300" y="${y}" width="430" height="26" rx="13" fill="#1e1e2e"/>\n`;
    s += `<rect x="300" y="${y}" width="${larg}" height="26" rx="13" fill="${cores[i % cores.length]}"/>\n`;
    s += `<text x="746" y="${y + 20}" font-family="sans-serif" font-size="16" fill="#f5f3ff">${p.progresso}%</text>\n`;
  });
  s += `</svg>\n`;
  return s;
}
