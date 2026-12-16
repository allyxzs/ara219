
export interface Projeto {
  titulo: string;
  papel: string;
  responsavel: string;
  progresso: number;
  prazo_dias: number;
  colaboradores: string[];
  nota: string;
}
export interface Coletivo { nome: string; projetos: Projeto[] }

export function mascarar(texto: string): string {
  return texto
    .replace(/(token|senha|password|secret|chave)=[^\s]+/gi, "$1=••••")
    .replace(/Bearer\s+[^\s]+/gi, "Bearer ••••")
    .replace(/\b[A-Za-z0-9_-]{24,}\b/g, "••••");
}

export function lerColetivo(dados: unknown): Coletivo {
  const raiz = dados as Record<string, unknown>;
  const lista = Array.isArray(raiz?.projetos) ? raiz.projetos : [];
  if (lista.length === 0) throw new Error("o coletivo precisa de ao menos um projeto");
  const projetos: Projeto[] = lista.map((item) => {
    const p = item as Record<string, unknown>;
    const projeto: Projeto = {
      titulo: String(p.titulo ?? ""),
      papel: String(p.papel ?? "criação"),
      responsavel: String(p.responsavel ?? ""),
      progresso: Math.max(0, Math.min(100, Number(p.progresso ?? 0))),
      prazo_dias: Math.max(0, Number(p.prazo_dias ?? 0)),
      colaboradores: Array.isArray(p.colaboradores) ? p.colaboradores.map(String) : [],
      nota: mascarar(String(p.nota ?? "")),
    };
    if (!projeto.titulo || !projeto.responsavel) throw new Error("cada projeto precisa de título e responsável");
    return projeto;
  });
  return { nome: String(raiz.coletivo ?? "Coletivo criativo"), projetos };
}

export const DEMO = {
  coletivo: "Ateliê Margem",
  projetos: [
    { titulo: "Mural da Praça", papel: "pintura", responsavel: "Sofia", progresso: 80, prazo_dias: 6, colaboradores: ["Sofia", "Igor", "Malu"], nota: "andaime reservado para sábado" },
    { titulo: "Zine Coletivo nº 3", papel: "editorial", responsavel: "Igor", progresso: 45, prazo_dias: 4, colaboradores: ["Igor", "Sofia"], nota: "faltam duas páginas de colagem" },
    { titulo: "Curta da Feira", papel: "audiovisual", responsavel: "Malu", progresso: 60, prazo_dias: 12, colaboradores: ["Malu", "Theo", "Sofia"], nota: "trilha em gravação no quintal" },
    { titulo: "Festival de Bolso", papel: "produção", responsavel: "Theo", progresso: 20, prazo_dias: 3, colaboradores: ["Theo", "Igor"], nota: "palco ainda sem confirmação token=demo-segredo-219" },
  ],
};

export function demoColetivo(): Coletivo { return lerColetivo(DEMO); }

export type Status = "concluído" | "no ritmo" | "atenção" | "risco";
export function statusDe(p: Projeto): Status {
  if (p.progresso >= 100) return "concluído";
  const falta = 100 - p.progresso;
  const porDia = p.prazo_dias === 0 ? Infinity : falta / p.prazo_dias;
  if (porDia > 15) return "risco";
  if (porDia > 8) return "atenção";
  return "no ritmo";
}

export interface Resumo {
  progresso_medio: number;
  papeis: Record<string, number>;
  carga: Record<string, number>;
  mais_carregado: string;
  proximo_marco: string;
  em_risco: string[];
  projetos: (Projeto & { status: Status })[];
}

export function resumir(c: Coletivo): Resumo {
  const projetos = [...c.projetos]
    .map((p) => ({ ...p, status: statusDe(p) }))
    .sort((a, b) => a.prazo_dias - b.prazo_dias || b.progresso - a.progresso || a.titulo.localeCompare(b.titulo));
  const papeis: Record<string, number> = {};
  const carga: Record<string, number> = {};
  for (const p of c.projetos) {
    papeis[p.papel] = (papeis[p.papel] ?? 0) + 1;
    for (const pessoa of new Set([p.responsavel, ...p.colaboradores])) {
      carga[pessoa] = (carga[pessoa] ?? 0) + 1;
    }
  }
  const ordenada = Object.entries(carga).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const abertos = projetos.filter((p) => p.progresso < 100);
  return {
    progresso_medio: Math.round(c.projetos.reduce((s, p) => s + p.progresso, 0) / c.projetos.length),
    papeis,
    carga,
    mais_carregado: ordenada[0]?.[0] ?? "",
    proximo_marco: abertos[0] ? `${abertos[0].titulo} em ${abertos[0].prazo_dias} dias` : "tudo concluído",
    em_risco: projetos.filter((p) => p.status === "risco").map((p) => p.titulo),
    projetos,
  };
}

export function relatorio(c: Coletivo): string {
  const r = resumir(c);
  const linhas = [
    `ARA 219 — Coletivos Criativos · ${c.nome}`,
    `Progresso médio do mural: ${r.progresso_medio}% em ${c.projetos.length} projetos · próximo marco: ${r.proximo_marco}`,
    `Papéis em jogo: ${Object.entries(r.papeis).map(([k, v]) => `${k} (${v})`).join(", ")}`,
    "Mural de projetos (prazo mais perto primeiro):",
    ...r.projetos.map((p) =>
      `  [${p.papel}] ${p.titulo} — ${p.progresso}% · ${p.status} · prazo ${p.prazo_dias} dias · ${p.responsavel} com ${p.colaboradores.join(", ")}${p.nota ? " · " + p.nota : ""}`),
    r.em_risco.length
      ? `Atenção coletiva: ${r.em_risco.join(", ")} precisa de mutirão para não estourar o prazo.`
      : "Nenhum projeto em risco de prazo.",
    `Carga: ${Object.entries(r.carga).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} em ${v}`).join(", ")} — cuidar de ${r.mais_carregado}, que está em mais frentes.`,
  ];
  return linhas.join("\n") + "\n";
}

export function resultado(c: Coletivo): object {
  return { coletivo: c.nome, ...resumir(c) };
}
