
export const PAGINA = `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 219 — Coletivos Criativos</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;color:#f5f3ff;min-height:100vh;background:#0a0a12}
body::before{content:"";position:fixed;inset:0;background:
radial-gradient(700px 420px at 8% -5%,rgba(244,114,182,.35),transparent),
radial-gradient(700px 460px at 55% -10%,rgba(167,139,250,.35),transparent),
radial-gradient(700px 420px at 98% 0,rgba(56,189,248,.32),transparent),
radial-gradient(600px 400px at 50% 115%,rgba(163,230,53,.18),transparent);pointer-events:none}
header,main{position:relative}
header{display:flex;gap:16px;align-items:center;padding:22px 32px;flex-wrap:wrap}
.logo{width:52px;height:52px;border-radius:16px;background:linear-gradient(135deg,#f472b6,#a78bfa,#38bdf8);display:grid;place-items:center;font-weight:900;color:#0a0a12}
h1{margin:0;font-size:27px;background:linear-gradient(90deg,#f9a8d4,#c4b5fd,#7dd3fc);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:#c4b5fd}
nav{margin-left:auto;display:flex;gap:8px}.pill{padding:8px 16px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);color:#e9d5ff}
.pill.on{background:linear-gradient(90deg,#f472b6,#a78bfa);color:#0a0a12;font-weight:800;border:0}
main{padding:6px 32px 32px}
.stats{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:18px}
.card{background:rgba(30,30,46,.62);backdrop-filter:blur(14px);border:1px solid rgba(196,181,253,.28);border-radius:26px;padding:22px}
.stats .card{flex:1;min-width:190px}.big{font-size:46px;font-weight:900}.det{color:#c4b5fd;line-height:1.5}
.filtros{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}
.chip{cursor:pointer;padding:8px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06);color:#f5f3ff;font-size:14px}
.chip.on{background:#f5f3ff;color:#0a0a12;font-weight:800}
.mural{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
.proj{border-top:6px solid var(--c)}.proj h3{margin:8px 0 4px;font-size:21px}
.papel{display:inline-block;padding:3px 12px;border-radius:999px;background:var(--c);color:#0a0a12;font-weight:800;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.bar{height:12px;border-radius:99px;background:rgba(255,255,255,.12);margin:14px 0 8px}
.bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--c),#f5f3ff)}
.status{font-weight:800}.risco{color:#fb7185}.atencao{color:#fbbf24}.ritmo{color:#a3e635}
</style></head><body>
<header><div class="logo">219</div><div><h1>Coletivos Criativos</h1><div class="sub" id="nome">colaboração artística e projetos compartilhados</div></div>
<nav><span class="pill on">Mural</span><span class="pill">Papéis</span><span class="pill">Mutirão</span></nav></header>
<main>
<div class="stats">
<div class="card"><div class="big" id="media">—</div><div class="det">progresso médio do mural</div></div>
<div class="card"><div class="big" id="marco" style="font-size:26px;padding-top:12px">—</div><div class="det">próximo marco do coletivo</div></div>
<div class="card"><div class="big" id="carga">—</div><div class="det">está em mais frentes — cuidar dessa pessoa</div></div>
</div>
<div class="filtros" id="filtros"></div>
<div class="mural" id="mural"></div>
</main>
<script>
const cores=['#f472b6','#a78bfa','#38bdf8','#a3e635','#fbbf24'];
let dados=null,filtro='todos';
function desenha(){
 const lista=dados.projetos.filter(p=>filtro==='todos'||p.papel===filtro);
 document.getElementById('mural').innerHTML=lista.map(p=>{
  const i=dados.projetos.indexOf(p);
  const cls=p.status==='risco'?'risco':p.status==='atenção'?'atencao':'ritmo';
  return '<article class="card proj" style="--c:'+cores[i%5]+'"><span class="papel">'+p.papel+'</span>'+
  '<h3>'+p.titulo+'</h3><div class="det">'+p.responsavel+' com '+p.colaboradores.join(', ')+'</div>'+
  '<div class="bar"><i style="width:'+p.progresso+'%"></i></div>'+
  '<div><b>'+p.progresso+'%</b> · prazo em '+p.prazo_dias+' dias · <span class="status '+cls+'">'+p.status+'</span></div>'+
  '<p class="det">'+p.nota+'</p></article>'}).join('');
 document.getElementById('filtros').innerHTML=['todos',...Object.keys(dados.papeis)].map(papel=>
  '<button class="chip'+(filtro===papel?' on':'')+'" data-papel="'+papel+'">'+papel+'</button>').join('');
 document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{filtro=b.dataset.papel;desenha()});
}
fetch('/api/demo').then(r=>r.json()).then(d=>{dados=d;
 document.getElementById('nome').textContent=d.coletivo+' · colaboração artística e projetos compartilhados';
 document.getElementById('media').textContent=d.progresso_medio+'%';
 document.getElementById('marco').textContent=d.proximo_marco;
 document.getElementById('carga').textContent=d.mais_carregado;
 desenha()});
</script></body></html>`;
