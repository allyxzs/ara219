# ARA 219 — Coletivos Criativos

![Demonstração do ARA 219](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 219">

**Colaboração artística e projetos compartilhados — o mural colorido do coletivo, com papéis e prazos à vista.**

O ARA 219 organiza o mural de um coletivo criativo local: cada projeto tem papel, responsável, colaboradores, progresso e prazo; o agente calcula o status pelo ritmo necessário, aponta o próximo marco, quem está em mais frentes e o que precisa de mutirão. TypeScript com o type stripping do Node 22+, zero dependências.

## O que ele faz

- **Mural de projetos** em gradiente colorido sobre preto, com cartões por projeto e barra de progresso.
- **Papéis em chips** — filtre o mural por pintura, editorial, audiovisual, produção…
- **Status pelo ritmo** — concluído, no ritmo, atenção ou risco conforme o que falta por dia de prazo.
- **Carga por pessoa** — quem está em mais frentes aparece para o coletivo cuidar dela.
- **Segredos mascarados** nas notas, em qualquer saída.


## Formato de entrada

Arquivo JSON com `coletivo` e `projetos` (`titulo`, `papel`, `responsavel`, `progresso`, `prazo_dias`, `colaboradores`, `nota`). Veja `exemplo/coletivo-exemplo.json`.

## Demonstração (saída real conferida)

```console
$ ./bin/ara219 demo
ARA 219 — Coletivos Criativos · Ateliê Margem
Progresso médio do mural: 51% em 4 projetos · próximo marco: Festival de Bolso em 3 dias
Papéis em jogo: pintura (1), editorial (1), audiovisual (1), produção (1)
Mural de projetos (prazo mais perto primeiro):
  [produção] Festival de Bolso — 20% · risco · prazo 3 dias · Theo com Theo, Igor · palco ainda sem confirmação token=••••
  [editorial] Zine Coletivo nº 3 — 45% · atenção · prazo 4 dias · Igor com Igor, Sofia · faltam duas páginas de colagem
  [pintura] Mural da Praça — 80% · no ritmo · prazo 6 dias · Sofia com Sofia, Igor, Malu · andaime reservado para sábado
  [audiovisual] Curta da Feira — 60% · no ritmo · prazo 12 dias · Malu com Malu, Theo, Sofia · trilha em gravação no quintal
Atenção coletiva: Festival de Bolso precisa de mutirão para não estourar o prazo.
Carga: Sofia em 3, Igor em 3, Malu em 2, Theo em 2 — cuidar de Igor, que está em mais frentes.
```

![Interface do ARA 219](assets/print.png)

![Gráfico da demo](assets/grafico.svg)

## Como rodar

```console
./bin/ara219 demo
./bin/ara219 mural exemplo/coletivo-exemplo.json
./bin/ara219 grafico > assets/grafico.svg
./bin/ara219 serve   # http://127.0.0.1:2190
```

A página e a API ficam só em `http://127.0.0.1:2190` — nada é exposto
para a rede. Sem dependências externas: só a biblioteca padrão da linguagem.

## API JSON (local)

- `GET /api/health` → `{"ok":true,"agente":"ara219","porta":2190}`
- `GET /api/demo` → resumo da demo em JSON
- `POST /api/mural` → corpo no formato de entrada; devolve média, papéis, carga, marco, riscos e projetos com status

## Testes

```console
make check
```

`make check` roda a suíte, regenera o gráfico em `/tmp` e confere byte a
byte com `assets/grafico.svg`, além de executar a demo e o comando principal
no arquivo de exemplo.

## Privacidade

Tudo roda na sua máquina: sem nuvem, sem telemetria, sem CDN. Comunicação
externa só aconteceria com endereço ou credencial que você mesmo indicar —
por padrão, tudo é simulação local determinística offline. Segredos ou
tokens que aparecerem nas notas de entrada são mascarados em qualquer saída
(CLI, API e página), nunca ecoados por inteiro. Os dados da demo e do
exemplo são fictícios, com data de referência fixa.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja `LICENSE`.
