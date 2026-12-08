// Comportamento da página. Sem dependências.
const dados = JSON.parse(document.getElementById('dados').textContent);
const { ui, horario } = dados;
const reduzMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Selo "Abierto ahora": horário de Santiago, terça a domingo. Não conhece feriados. */
function agoraEmSantiago() {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: horario.fuso,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const pega = (tipo) => partes.find((p) => p.type === tipo).value;
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(pega('weekday'));
  return { dia, minutos: Number(pega('hour')) * 60 + Number(pega('minute')) };
}
const emMinutos = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
function atualizaStatus() {
  const selo = document.querySelector('[data-status]');
  if (!selo) return;
  const { dia, minutos } = agoraEmSantiago();
  const abre = emMinutos(horario.abre);
  const fecha = emMinutos(horario.fecha);
  const abertoHoje = horario.dias.includes(dia);
  let aberto = abertoHoje && minutos >= abre && minutos < fecha;
  let texto;
  if (aberto) {
    texto = [ui.abierto, `${ui.hasta} ${horario.fecha}`];
  } else {
    let proximo = dia;
    let quando = ui.hoy;
    if (!abertoHoje || minutos >= fecha) {
      for (let i = 1; i <= 7; i++) {
        proximo = (dia + i) % 7;
        if (horario.dias.includes(proximo)) break;
      }
      quando = proximo === (dia + 1) % 7 ? ui.manana : ui.diasSemana[proximo];
    }
    texto = [ui.cerrado, `${ui.abre} ${quando} ${horario.abre}`];
  }
  // Feriado do Chile: o Maps avisa que o horário pode mudar, então o selo não afirma aberto nem fechado
  const dataHoje = new Intl.DateTimeFormat('en-CA', { timeZone: horario.fuso }).format(new Date());
  if ((horario.feriados || []).includes(dataHoje)) {
    texto = [ui.feriado, ui.feriadoDetalhe];
    aberto = null;
  }
  // aria-live: só reescreve quando muda, para o leitor de tela não repetir a cada minuto
  const chave = texto.join('|');
  if (selo.dataset.chave === chave) return;
  selo.dataset.chave = chave;
  selo.dataset.aberto = String(aberto);
  // A segunda parte some em telas estreitas (CSS); o leitor de tela recebe tudo
  const alvo = selo.querySelector('[data-status-texto]');
  alvo.innerHTML = '';
  const principal = document.createElement('span');
  principal.textContent = texto[0];
  const detalhe = document.createElement('span');
  detalhe.className = 'selo-status__detalhe';
  detalhe.textContent = ` · ${texto[1]}`;
  alvo.append(principal, detalhe);
}
atualizaStatus();
setInterval(atualizaStatus, 60_000);

/* Menu em tela cheia: foco preso, Esc fecha, fundo inerte */
const menu = document.querySelector('[data-menu]');
const botaoMenu = document.querySelector('[data-abre-menu]');
const fundo = ['main', 'footer', '.topo', '.barra-movel', '.pular'].map((s) => document.querySelector(s));
let ultimoFoco = null;

function abreMenu() {
  ultimoFoco = document.activeElement;
  menu.hidden = false;
  requestAnimationFrame(() => {
    menu.classList.add('aberto', 'pronto');
    menu.querySelector('a, button').focus();
  });
  botaoMenu.setAttribute('aria-expanded', 'true');
  fundo.forEach((el) => el && (el.inert = true));
  document.body.style.overflow = 'hidden';
}
function fechaMenu({ devolveFoco = true } = {}) {
  menu.classList.remove('aberto', 'pronto');
  botaoMenu.setAttribute('aria-expanded', 'false');
  fundo.forEach((el) => el && (el.inert = false));
  document.body.style.overflow = '';
  const esconde = () => (menu.hidden = true);
  if (reduzMovimento) esconde();
  else setTimeout(esconde, 600);
  if (devolveFoco && ultimoFoco) ultimoFoco.focus();
}
botaoMenu.addEventListener('click', abreMenu);
menu.addEventListener('click', (e) => {
  const alvo = e.target.closest('[data-fecha-menu]');
  if (alvo) fechaMenu({ devolveFoco: !alvo.matches('a') });
});
menu.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') return fechaMenu();
  if (e.key !== 'Tab') return;
  const focaveis = [...menu.querySelectorAll('a[href], button')];
  const [primeiro, ultimo] = [focaveis[0], focaveis.at(-1)];
  if (e.shiftKey && document.activeElement === primeiro) {
    e.preventDefault();
    ultimo.focus();
  } else if (!e.shiftKey && document.activeElement === ultimo) {
    e.preventDefault();
    primeiro.focus();
  }
});

/* Cabeçalho: ganha fundo ao rolar, some ao descer e volta ao subir */
const topo = document.querySelector('[data-topo]');
let ultimoY = scrollY;
addEventListener(
  'scroll',
  () => {
    const y = scrollY;
    topo.classList.toggle('topo--fundo', y > 24);
    topo.classList.toggle('topo--oculto', y > 400 && y > ultimoY && !menu.classList.contains('aberto'));
    ultimoY = y;
  },
  { passive: true },
);

/* Revelação no scroll e desenho de traços */
const observador = new IntersectionObserver(
  (entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add(e.target.hasAttribute('data-revela') ? 'visivel' : 'pronto');
      observador.unobserve(e.target);
    }
  },
  { rootMargin: '0px 0px -10% 0px' },
);
document.querySelectorAll('[data-revela], [data-desenha]').forEach((el) => observador.observe(el));

/* Barra fixa do celular: aparece quando os botões do hero saem da tela */
const barra = document.querySelector('.barra-movel');
const ctasHero = document.querySelector('.hero__ctas');
if (barra && ctasHero) {
  // Visível sempre que os botões do hero não estão na tela (abaixo da dobra ou já passados)
  new IntersectionObserver(([e]) => barra.classList.toggle('visivel', !e.isIntersecting)).observe(ctasHero);
}

/* Entrada do hero: espera as fontes para não pular a linha do título */
const hero = document.querySelector('.hero');
Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 500))]).then(() =>
  requestAnimationFrame(() => hero.classList.add('pronto')),
);

/* Parallax leve (até ~8%), só translateY, desligado com movimento reduzido */
if (!reduzMovimento) {
  const camadas = [...document.querySelectorAll('[data-parallax]')].map((el) => ({
    el,
    fator: Number(el.dataset.parallax),
    base: getComputedStyle(el).transform === 'none' ? '' : getComputedStyle(el).transform,
  }));
  const selo = document.querySelector('.selo-giro > svg');
  let pedido = 0;
  const aplica = () => {
    pedido = 0;
    const y = scrollY;
    if (y > innerHeight * 1.5) return;
    for (const c of camadas) c.el.style.transform = `translate3d(0, ${(y * c.fator).toFixed(1)}px, 0) ${c.base}`;
    // O selo gira com a rolagem: para quando a pessoa para (sem movimento contínuo)
    if (selo) selo.style.rotate = `${(y * 0.25).toFixed(1)}deg`;
  };
  addEventListener('scroll', () => (pedido ||= requestAnimationFrame(aplica)), { passive: true });
}

/* Menú ejecutivo: depois da data de validade mostra a versão sem preço */
document.querySelectorAll('[data-validade]').forEach((el) => {
  const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: horario.fuso }).format(new Date());
  if (hoje > el.dataset.validade) {
    el.querySelector('.almuerzo__com-preco')?.remove();
    el.querySelector('.almuerzo__sem-preco').hidden = false;
  }
});

/* Citações das avaliações: troca manual, sem rotação automática */
document.querySelectorAll('[data-citas]').forEach((bloco) => {
  const citas = [...bloco.querySelectorAll('.cita')];
  const pos = bloco.querySelector('[data-cita-pos]');
  let atual = 0;
  bloco.querySelectorAll('[data-cita]').forEach((b) =>
    b.addEventListener('click', () => {
      citas[atual].hidden = true;
      atual = (atual + Number(b.dataset.cita) + citas.length) % citas.length;
      citas[atual].hidden = false;
      pos.textContent = `${atual + 1} / ${citas.length}`;
      const sr = bloco.querySelector('[data-cita-sr]');
      sr.textContent = `${atual + 1} ${sr.dataset.de} ${citas.length}`;
    }),
  );
});

/* Mapa: o iframe do Google só carrega quando a pessoa pede */
document.querySelectorAll('[data-mapa]').forEach((mapa) => {
  mapa.querySelector('[data-carrega-mapa]').addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = mapa.dataset.src;
    iframe.title = mapa.dataset.titulo;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    mapa.replaceChildren(iframe);
    iframe.focus(); // o botão sumiu: o foco não pode cair no body
    mapa.classList.add('mapa--carregado');
  });
});

/* Contadores: a nota e o total de avaliações contam até o valor real ao aparecer.
   O HTML já traz o número certo; sem JS ou com movimento reduzido nada muda. */
if (!reduzMovimento) {
  const formata = (n, decimais) =>
    new Intl.NumberFormat(document.documentElement.lang, {
      minimumFractionDigits: decimais,
      maximumFractionDigits: decimais,
    }).format(n);
  const conta = (el) => {
    const alvo = Number(el.dataset.conta);
    const decimais = Number(el.dataset.decimais || 0);
    const duracao = 1400;
    const inicio = performance.now();
    const passo = (agora) => {
      const t = Math.min((agora - inicio) / duracao, 1);
      const suave = 1 - Math.pow(1 - t, 3);
      el.textContent = formata(alvo * suave, decimais);
      if (t < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  const obsConta = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        conta(e.target);
        obsConta.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -15% 0px' },
  );
  document.querySelectorAll('[data-conta]').forEach((el) => obsConta.observe(el));
}
