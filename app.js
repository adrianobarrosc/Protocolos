import { ICONS } from './icons.js';

const PERIODOS = [
  { id: 'manha', nome: 'Manhã', faixa: '05h30 às 07h', itens: [
    { id: 'acordar', hora: '05:30', titulo: 'Acordar no horário', sub: 'Mesmo horário todo dia, inclusive no fim de semana',
      como: 'Concentrar o pico de cortisol na primeira hora após acordar faz ele cair à tarde e à noite, o que melhora o sono. Emende água, luz e movimento logo em seguida.' },
    { id: 'agua', hora: '05:30', titulo: 'Beber água', sub: '500 ml a 1 litro ao acordar',
      como: 'Eletrólitos são opcionais. Ao longo do dia, a meta é chegar a uns 2,3 litros.' },
    { id: 'luz-manha', hora: '05:40', titulo: 'Luz do sol nos olhos', sub: '10 a 15 minutos ao ar livre',
      como: 'Ideal nos primeiros 30 minutos após acordar. Não olhe direto para o sol. Dia nublado também vale: fique mais tempo lá fora.' },
    { id: 'exercicio', hora: '06:00', titulo: 'Exercício', sub: 'Nas 3 primeiras horas do dia',
      como: 'Na semana: musculação 3 vezes (2 a 3 séries efetivas, foco em exercícios compostos) e cardio 3 vezes (um longo e leve de ~1 h, um moderado de 30 min e um intervalado intenso). Descanse depois do dia de pernas. Banho frio é opcional, para ficar mais alerta.' },
  ]},
  { id: 'expediente', nome: 'Expediente', faixa: '09h às 17h', itens: [
    { id: 'foco', hora: '09:00', titulo: 'Bloco de foco profundo', sub: '90 minutos, celular longe', soUteis: true,
      como: 'Primeiro bloco do expediente para o trabalho mais exigente. Sem notificações e com o celular fora do alcance.' },
    { id: 'suspiro', hora: '10:30', titulo: 'Suspiro fisiológico', sub: '1 a 3 vezes, e sempre que bater o estresse',
      como: 'Duas inspirações pelo nariz (a segunda completa a primeira) e uma expiração longa e completa pela boca.' },
    { id: 'refeicao', hora: '12:00', titulo: 'Almoço caprichado', sub: 'Proteína, verduras e fermentados',
      como: 'Proteína de qualidade (carne magra, peixe, ovos), muitos vegetais e frutas, fermentados com pouco açúcar. Deixe os amidos para mais tarde, sem ser perto de dormir. Azeite e pouca manteiga. Evite muito amido junto com muita gordura.' },
    { id: 'caminhada', hora: '12:45', titulo: 'Caminhada depois de comer', sub: '5 a 10 minutos',
      como: 'Ajuda a controlar a glicose. Subir escada e andar enquanto fala ao telefone também contam.' },
  ]},
  { id: 'tarde', nome: 'Fim de tarde', faixa: 'a partir das 17h', itens: [
    { id: 'luz-tarde', hora: '17:00', titulo: 'Luz do fim da tarde', sub: 'Na volta do trabalho, ao ar livre',
      como: 'Ver luz natural no fim da tarde protege contra o efeito da luz artificial da noite. Faça parte do trajeto a pé, se der.' },
  ]},
  { id: 'noite', nome: 'Noite', faixa: '20h às 21h30', itens: [
    { id: 'pausa', hora: '20:00', titulo: 'Momento só seu', sub: 'Silêncio, desenho ou música por 20 min',
      como: 'Saia por um tempo dos papéis de pai, profissional e amigo. Não é tela nem tarefa: é só estar.' },
    { id: 'gratidao', hora: '21:15', titulo: 'Gratidão', sub: 'Anote uma coisa boa do dia', nota: true,
      como: 'Escreva aqui uma coisa pela qual você é grato hoje. Fica guardada junto com o dia.' },
    { id: 'dormir', hora: '21:30', titulo: 'Quarto escuro e cama', sub: 'Dormir de lado, cabeça levemente elevada',
      como: 'Quarto o mais escuro possível (use máscara se precisar). Se acordar de madrugada, respire com expirações longas.' },
  ]},
];

const CHAVE = 'protocolos:v1';
const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const SEMANA = ['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const reduzMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- dados ----------
function carregar() {
  try { return JSON.parse(localStorage.getItem(CHAVE)) || { dias: {} }; }
  catch { return { dias: {} }; }
}
let estado = carregar();
function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); }
  catch { avisar('Não deu para salvar neste navegador.'); }
}
const chaveDe = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const deChave = (k) => { const [a, m, d] = k.split('-').map(Number); return new Date(a, m - 1, d); };
const hojeChave = () => chaveDe(new Date());
const diaUtil = (d) => d.getDay() !== 0 && d.getDay() !== 6;
function itensDo(d) {
  return PERIODOS.flatMap((p) => p.itens).filter((i) => !i.soUteis || diaUtil(d));
}
function registro(k) { return estado.dias[k] || { feitos: {}, nota: '' }; }
function progresso(k) {
  const itens = itensDo(deChave(k));
  const r = registro(k);
  const feitos = itens.filter((i) => r.feitos[i.id]).length;
  return { feitos, total: itens.length };
}

// ---------- estado da tela ----------
let diaAtual = hojeChave();

// ---------- sol ----------
function desenharSol() {
  const { feitos, total } = progresso(diaAtual);
  const pct = total ? feitos / total : 0;
  const cx = 120, cy = 120;
  let raios = '';
  for (let i = 0; i < total; i++) {
    const a = (i / total) * Math.PI * 2 - Math.PI / 2;
    const aceso = i < feitos;
    const x1 = cx + Math.cos(a) * 74, y1 = cy + Math.sin(a) * 74;
    const x2 = cx + Math.cos(a) * 104, y2 = cy + Math.sin(a) * 104;
    const pts = `x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"`;
    raios += aceso
      ? `<line class="raio-borda" ${pts}/><line class="raio-luz" ${pts}/>`
      : `<line class="raio-apagado" ${pts}/>`;
  }
  let rosto;
  if (pct === 0) rosto = `<path d="M96 112q8 5 16 0M128 112q8 5 16 0" class="traco"/><path d="M110 138q10 4 20 0" class="traco"/>`;
  else if (pct < 1) rosto = `<circle cx="104" cy="112" r="5" class="olho"/><circle cx="136" cy="112" r="5" class="olho"/><path d="M106 134q14 12 28 0" class="traco"/>`;
  else rosto = `<path d="M96 114q8-9 16 0M128 114q8-9 16 0" class="traco"/><path d="M100 130q20 26 40 0z" class="boca"/>`;
  const sol = document.getElementById('sol');
  sol.innerHTML = `${raios}<circle cx="${cx}" cy="${cy}" r="58" class="disco ${pct === 1 ? 'cheio' : ''}"/>
    <circle cx="92" cy="128" r="7" class="bochecha"/><circle cx="148" cy="128" r="7" class="bochecha"/>${rosto}`;
  const leg = document.getElementById('sol-legenda');
  if (pct === 1) leg.innerHTML = `<strong>${feitos} de ${total}</strong> Dia completo!`;
  else if (feitos === 0) leg.innerHTML = `<strong>0 de ${total}</strong> Cada protocolo acende um raio do sol`;
  else leg.innerHTML = `<strong>${feitos} de ${total}</strong> ${total - feitos === 1 ? 'Falta 1 raio' : `Faltam ${total - feitos} raios`}`;
}

// ---------- lista ----------
function desenharLista() {
  const d = deChave(diaAtual);
  const r = registro(diaAtual);
  const raiz = document.getElementById('periodos');
  raiz.innerHTML = '';
  for (const p of PERIODOS) {
    const itens = p.itens.filter((i) => !i.soUteis || diaUtil(d));
    if (!itens.length) continue;
    const sec = document.createElement('section');
    sec.className = `periodo periodo-${p.id}`;
    sec.innerHTML = `<div class="periodo-cab"><h2>${p.nome}</h2><span>${p.faixa}</span></div><ul></ul>`;
    const ul = sec.querySelector('ul');
    for (const i of itens) {
      const feito = !!r.feitos[i.id];
      const li = document.createElement('li');
      li.className = `item ${feito ? 'feito' : ''}`;
      li.innerHTML = `
        <button class="marcar" aria-pressed="${feito}" data-id="${i.id}">
          <span class="sticker">${ICONS[i.id]}</span>
          <span class="textos">
            <span class="hora">${i.hora.replace(':', 'h')}</span>
            <span class="titulo">${i.titulo}</span>
            <span class="sub">${i.sub}</span>
          </span>
          <span class="caixa" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
        </button>
        <details>
          <summary>Como fazer</summary>
          <p>${i.como}</p>
          ${i.nota ? `<textarea class="nota-gratidao" rows="2" placeholder="Hoje sou grato por…" aria-label="Gratidão do dia">${escapar(r.nota || '')}</textarea>` : ''}
        </details>`;
      if (i.nota && r.nota) li.querySelector('details').open = true;
      ul.appendChild(li);
    }
    raiz.appendChild(sec);
  }
}
function escapar(t) { return t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

document.getElementById('periodos').addEventListener('click', (e) => {
  const b = e.target.closest('.marcar');
  if (!b) return;
  const id = b.dataset.id;
  const r = estado.dias[diaAtual] || (estado.dias[diaAtual] = { feitos: {}, nota: '' });
  const antes = progresso(diaAtual);
  if (r.feitos[id]) delete r.feitos[id]; else r.feitos[id] = Date.now();
  salvar();
  const feito = !!r.feitos[id];
  b.setAttribute('aria-pressed', feito);
  b.closest('.item').classList.toggle('feito', feito);
  if (feito && !reduzMovimento) {
    const s = b.querySelector('.sticker');
    s.classList.remove('pulo'); void s.offsetWidth; s.classList.add('pulo');
  }
  desenharSol();
  desenharHistorico();
  const depois = progresso(diaAtual);
  if (depois.feitos === depois.total && antes.feitos < antes.total) comemorar();
});

document.getElementById('periodos').addEventListener('input', (e) => {
  if (!e.target.classList.contains('nota-gratidao')) return;
  const r = estado.dias[diaAtual] || (estado.dias[diaAtual] = { feitos: {}, nota: '' });
  r.nota = e.target.value;
  salvar();
});

// ---------- cabeçalho ----------
function desenharCabecalho() {
  const d = deChave(diaAtual);
  const ehHoje = diaAtual === hojeChave();
  const ontem = new Date(); ontem.setDate(ontem.getDate() - 1);
  document.getElementById('titulo-dia').textContent = ehHoje ? 'Hoje' : diaAtual === chaveDe(ontem) ? 'Ontem' : SEMANA[d.getDay()][0].toUpperCase() + SEMANA[d.getDay()].slice(1);
  document.getElementById('data-extensa').textContent = `${SEMANA[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`;
  document.getElementById('proximo').disabled = ehHoje;
  document.getElementById('voltar-hoje').hidden = ehHoje;
}
function irPara(k) {
  diaAtual = k;
  render();
  window.scrollTo({ top: 0, behavior: reduzMovimento ? 'auto' : 'smooth' });
}
document.getElementById('anterior').onclick = () => { const d = deChave(diaAtual); d.setDate(d.getDate() - 1); irPara(chaveDe(d)); };
document.getElementById('proximo').onclick = () => { const d = deChave(diaAtual); d.setDate(d.getDate() + 1); if (chaveDe(d) <= hojeChave()) irPara(chaveDe(d)); };
document.getElementById('voltar-hoje').onclick = () => irPara(hojeChave());

// ---------- histórico ----------
function diaDeSol(k) { const { feitos, total } = progresso(k); return total > 0 && feitos / total >= 0.75; }
function sequencia() {
  const d = new Date();
  if (!diaDeSol(chaveDe(d))) d.setDate(d.getDate() - 1); // hoje ainda está em andamento
  let n = 0;
  while (diaDeSol(chaveDe(d)) && n < 3650) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function desenharHistorico() {
  const grade = document.getElementById('grade');
  const hoje = new Date();
  const fim = new Date(hoje); fim.setDate(hoje.getDate() + (6 - hoje.getDay()));
  const ini = new Date(fim); ini.setDate(fim.getDate() - 34);
  grade.innerHTML = '';
  for (let d = new Date(ini); d <= fim; d.setDate(d.getDate() + 1)) {
    const k = chaveDe(d);
    const futuro = k > hojeChave();
    const { feitos, total } = progresso(k);
    const pct = total ? feitos / total : 0;
    const b = document.createElement('button');
    b.className = `bola ${futuro ? 'futuro' : ''} ${k === diaAtual ? 'atual' : ''} ${pct >= 0.75 ? 'sol' : ''}`;
    b.style.setProperty('--p', pct.toFixed(2));
    b.disabled = futuro;
    b.setAttribute('aria-label', `${d.getDate()} de ${MESES[d.getMonth()]}: ${feitos} de ${total}`);
    b.innerHTML = `<span>${d.getDate()}</span>`;
    if (!futuro) b.onclick = () => irPara(k);
    grade.appendChild(b);
  }
  const n = sequencia();
  document.getElementById('sequencia').textContent = n === 0 ? 'Comece sua sequência hoje' : n === 1 ? '1 dia de sol seguido' : `${n} dias de sol seguidos`;
}

// ---------- comemoração ----------
function comemorar() {
  avisar('Dia completo. Todos os raios acesos!');
  if (reduzMovimento) return;
  const c = document.getElementById('confete');
  const cores = ['#FFD84D', '#3DDC97', '#FF6B8B', '#B8A4FF', '#8FD3FF'];
  c.innerHTML = '';
  for (let i = 0; i < 28; i++) {
    const s = document.createElement('i');
    s.style.cssText = `--x:${(Math.random() * 2 - 1) * 46}vw;--y:${-30 - Math.random() * 40}vh;--r:${Math.random() * 720 - 360}deg;background:${cores[i % cores.length]};left:50%;animation-delay:${Math.random() * 120}ms`;
    c.appendChild(s);
  }
  setTimeout(() => (c.innerHTML = ''), 1800);
}
let avisoTimer;
function avisar(msg) {
  const a = document.getElementById('aviso');
  a.textContent = msg; a.classList.add('ver');
  clearTimeout(avisoTimer); avisoTimer = setTimeout(() => a.classList.remove('ver'), 2600);
}

// ---------- backup ----------
document.getElementById('exportar').onclick = () => {
  const blob = new Blob([JSON.stringify(estado, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `protocolos-backup-${hojeChave()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  avisar('Backup salvo.');
};
document.getElementById('importar').onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const dados = JSON.parse(await f.text());
    if (!dados || typeof dados.dias !== 'object') throw new Error();
    estado = { dias: { ...estado.dias, ...dados.dias } };
    salvar(); render(); avisar('Backup restaurado.');
  } catch { avisar('Esse arquivo não é um backup do Protocolos.'); }
  e.target.value = '';
};

// ---------- instalação ----------
let pedidoInstalar;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); pedidoInstalar = e;
  document.getElementById('instalar').hidden = false;
});
document.getElementById('instalar').onclick = async () => {
  if (!pedidoInstalar) return;
  pedidoInstalar.prompt();
  await pedidoInstalar.userChoice;
  pedidoInstalar = null;
  document.getElementById('instalar').hidden = true;
};
const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
const instalado = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
if (ios && !instalado) document.getElementById('dica-ios').hidden = false;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// virou o dia com o app aberto
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') desenharHistorico();
});

function render() { desenharCabecalho(); desenharSol(); desenharLista(); desenharHistorico(); }
render();
