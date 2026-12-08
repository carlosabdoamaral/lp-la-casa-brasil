// Fragmentos HTML das seções 2 a 7, gerados a partir do JSON de cada idioma.
// Texto sempre escapado com esc(); só estrutura fixa entra como HTML.

export const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Larguras geradas por scripts/imagens.mjs
const LARGURAS = {
  strogonoff: [480, 800, 1200, 1800],
  parrilla: [480, 800, 1088],
  'parmegiana-salon': [480, 800, 1184],
};
// Dimensões reais do maior arquivo de cada foto (width/height do <img>)
const TAMANHO = { strogonoff: [1800, 2400], parrilla: [1088, 1344], 'parmegiana-salon': [1184, 1568] };

export function foto({ base, img, alt, sizes, pos = '50% 50%', classe = '' }) {
  const ws = LARGURAS[img];
  const lista = (ext) => ws.map((w) => `${base}img/${img}-${w}.${ext} ${w}w`).join(', ');
  const [pw, ph] = TAMANHO[img];
  const meio = ws[Math.min(1, ws.length - 1)];
  return `<picture class="${classe}">
            <source type="image/avif" srcset="${lista('avif')}" sizes="${sizes}">
            <img src="${base}img/${img}-${meio}.webp" srcset="${lista('webp')}" sizes="${sizes}" width="${pw}" height="${ph}" alt="${esc(alt)}" loading="lazy" decoding="async" style="object-position:${pos}">
          </picture>`;
}

const icone = {
  pin: '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>',
  fone: '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z"/></svg>',
  ig: '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8c0-1.6-.5-3-1.6-4.1C18.3 2.8 16.9 2.4 15.3 2.3 13.6 2.2 10.4 2.2 8.7 2.3 7.1 2.4 5.7 2.8 4.6 3.9 3.5 5 3.1 6.4 3 8c-.1 1.7-.1 6.9 0 8.6.1 1.6.5 3 1.6 4.1 1.1 1.1 2.5 1.5 4.1 1.6 1.7.1 6.9.1 8.6 0 1.6-.1 3-.5 4.1-1.6 1.1-1.1 1.5-2.5 1.6-4.1.1-1.7.1-6.9 0-8.6Zm-2.1 10.6a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.2.4s-4.1.1-5.2-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.2s-.1-4.1.4-5.2A3 3 0 0 1 6.8 6.5c1.2-.5 4-.4 5.2-.4s4.1-.1 5.2.4a3 3 0 0 1 1.7 1.7c.5 1.2.4 4 .4 5.2s.1 4.1-.4 5.2Z"/></svg>',
  roda: '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M12 4.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM19 13v-2c-1.5 0-3-.7-4-1.8l-1.3-1.4a2 2 0 0 0-1.5-.8H12a2 2 0 0 0-2 2v5.8a2 2 0 0 0 2 2h5v5h2v-5.5a2 2 0 0 0-2-2h-3v-3.5c1.3 1.3 3.1 2.2 5 2.2ZM10 20a3 3 0 0 1-3-3c0-1.3.8-2.4 2-2.8v-2.1A5 5 0 1 0 15.9 18h-2.1A3 3 0 0 1 10 20Z"/></svg>',
};

const rotulo = (texto) => `<p class="rotulo secao__rotulo" data-revela>${esc(texto)}</p>`;

export function secaoMesa(t, ctx) {
  const m = t.mesa;
  const pratos = m.pratos
    .map(
      (p, i) => `
        <li class="prato prato--${i + 1}" data-revela style="--atraso:${i * 90}ms">
          <figure>
            <div class="prato__foto">${foto({ base: ctx.base, img: p.img, alt: p.alt, pos: p.pos, sizes: '(min-width: 1024px) 30vw, 78vw' })}</div>
            <figcaption>
              <span class="prato__num" aria-hidden="true">0${i + 1}</span>
              <h3 class="prato__nome">${esc(p.nome)}</h3>
              <p class="prato__desc">${esc(p.desc)}</p>
            </figcaption>
          </figure>
        </li>`,
    )
    .join('');
  const temas = m.temas
    .map((x) => `<li><span class="tema__nome">${esc(x.nome)}</span><span class="tema__n">${x.n} <span class="sr">${esc(m.mencoes)}</span></span></li>`)
    .join('');
  return `
      <section class="secao mesa" id="mesa" aria-labelledby="mesa-titulo">
        <div class="secao__topo">
          ${rotulo(m.rotulo)}
          <h2 class="secao__titulo" id="mesa-titulo" data-revela>${esc(m.titulo)}</h2>
          <p class="secao__intro" data-revela>${esc(m.intro)}</p>
        </div>
        <ol class="mesa__pratos" tabindex="0" aria-label="${esc(m.titulo)}">${pratos}
        </ol>
        <div class="mesa__temas" data-revela>
          <p>${esc(m.mencionados)}</p>
          <ul class="temas">${temas}</ul>
        </div>
      </section>`;
}

export function secaoAlmuerzo(t, ctx) {
  const a = t.almuerzo;
  const ex = ctx.f.executivo;
  // Também no build: depois da validade o HTML já sai sem preço (o JS cobre o intervalo até o próximo build)
  const hoje = new Intl.DateTimeFormat('en-CA', { timeZone: ctx.f.horario.fuso }).format(new Date());
  const vencido = hoje > ex.validoAte;
  const [ano, mes, dia] = ex.validoAte.split('-');
  const opcoes = a.opcoes
    .map((o, i) => `<li><span class="manuscrito">${esc(a.opcao)} ${i + 1}</span><p>${esc(o)}</p></li>`)
    .join('');
  return `
      <section class="secao almuerzo" id="almuerzo" aria-labelledby="almuerzo-titulo">
        <div class="almuerzo__papel" data-revela>
          <div class="almuerzo__cabeca">
            ${rotulo(a.rotulo)}
            <h2 class="secao__titulo" id="almuerzo-titulo">${esc(a.titulo)}</h2>
            <p class="manuscrito almuerzo__mao">${esc(a.manuscrito)}</p>
          </div>
          <div class="almuerzo__corpo" data-validade="${ex.validoAte}">
            ${vencido ? '' : `<div class="almuerzo__com-preco">
              <div class="carimbo" aria-hidden="true"><span>${esc(ex.preco)}</span></div>
              <p class="sr">${esc(ex.preco)}</p>
              <ol class="almuerzo__opcoes">${opcoes}</ol>
              <ul class="almuerzo__inclui">${a.inclui.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              <p class="almuerzo__dias"><strong>${esc(a.dias)}</strong> · ${esc(a.valido)} ${dia}/${mes}/${ano}</p>
            </div>`}
            <p class="almuerzo__sem-preco"${vencido ? '' : ' hidden'}>${esc(a.semPreco)}</p>
            <a class="botao botao--secundario" href="${ctx.f.instagram}" rel="noopener" target="_blank">${icone.ig}${esc(a.cta)}</a>
          </div>
        </div>
      </section>`;
}

export function secaoFeijoada(t, ctx) {
  const fj = t.feijoada;
  return `
      <section class="secao feijoada" id="feijoada" aria-labelledby="feijoada-titulo">
        <div class="feijoada__folha" aria-hidden="true" data-desenha>${ctx.svg.folha}</div>
        ${rotulo(fj.rotulo)}
        <h2 class="feijoada__titulo" id="feijoada-titulo">${fj.titulo
          .map((l, i) => `<span class="linha" data-revela style="--atraso:${i * 120}ms">${esc(l)}</span>`)
          .join(' ')}</h2>
        <div class="feijoada__grade">
          <p class="feijoada__texto" data-revela>${esc(fj.texto)}</p>
          <div class="feijoada__acomp" data-revela>
            <p class="rotulo">${esc(fj.acompanha)}</p>
            <ul>${fj.itens.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          </div>
          <p class="feijoada__aviso" data-revela>${esc(fj.aviso)}</p>
          <div class="feijoada__mais" data-revela>
            <p>${esc(fj.carta)}</p>
            <p>${esc(fj.datas)}</p>
            <a class="botao botao--claro" href="${ctx.f.instagram}" rel="noopener" target="_blank">${icone.ig}${esc(fj.cta)}</a>
          </div>
        </div>
      </section>`;
}

export function secaoResenas(t, ctx) {
  const r = t.resenas;
  const dist = ctx.f.distribuicao;
  const max = Math.max(...dist);
  const barras = dist
    .map(
      (n, i) => `<li><span class="barra__rotulo">${5 - i} <span class="sr">${esc(r.estrelas)}</span><span aria-hidden="true">★</span></span><span class="barra__trilho"><span class="barra__valor" style="--p:${((n / max) * 100).toFixed(1)}%"></span></span><span class="barra__n">${n}</span></li>`,
    )
    .join('');
  const citas = r.citas
    .map(
      (c, i) => `<blockquote class="cita" id="cita-${i}"${i ? ' hidden' : ''}>
              <p lang="es">${esc(c.texto)}</p>
              <footer><strong>${esc(c.autor)}</strong> · ${esc(c.quando)}</footer>
            </blockquote>`,
    )
    .join('');
  return `
      <section class="secao resenas" id="resenas" aria-labelledby="resenas-titulo">
        <div class="secao__topo">
          ${rotulo(r.rotulo)}
          <h2 class="secao__titulo" id="resenas-titulo" data-revela>${esc(r.titulo)}</h2>
        </div>
        <div class="resenas__grade">
          <div class="nota" data-revela>
            <p class="nota__valor"><span data-conta="${ctx.f.notaNum}" data-decimais="1">${esc(ctx.f.nota)}</span></p>
            <p class="nota__de">${esc(r.de)} · <strong><span data-conta="${ctx.f.avaliacoes}">${ctx.f.avaliacoes}</span> ${esc(r.total)}</strong></p>
            <ol class="barras" data-desenha>${barras}</ol>
            <p class="nota__data">${esc(r.data)}</p>
          </div>
          <div class="citas" data-citas data-revela>
            <span class="citas__aspas" aria-hidden="true">“</span>
            <div class="citas__palco" aria-live="polite">${citas}</div>
            <div class="citas__controles">
              <button type="button" class="seta" data-cita="-1" aria-label="${esc(r.anterior)}"><span aria-hidden="true">←</span></button>
              <span class="citas__pos"><span aria-hidden="true" data-cita-pos>1 / ${r.citas.length}</span><span class="sr" aria-live="polite" data-cita-sr data-de="${esc(t.ui.de)}">1 ${esc(t.ui.de)} ${r.citas.length}</span></span>
              <button type="button" class="seta" data-cita="1" aria-label="${esc(r.proxima)}"><span aria-hidden="true">→</span></button>
            </div>
            <a class="link-seta" href="${ctx.f.mapsUrl}" rel="noopener" target="_blank">${esc(r.cta)} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>`;
}

export function secaoCasa(t, ctx) {
  const c = t.casa;
  return `
      <section class="secao casa-sec" id="casa" aria-labelledby="casa-titulo">
        <div class="casa-sec__foto">
          <div class="casa-sec__telhado" data-desenha>${ctx.svg.telhado}</div>
          <div class="casa casa--revela" data-desenha>${foto({ base: ctx.base, img: 'parmegiana-salon', alt: c.alt, pos: c.pos, sizes: '(min-width: 1024px) 55vw, 100vw' })}</div>
        </div>
        <div class="casa-sec__texto">
          ${rotulo(c.rotulo)}
          <h2 class="secao__titulo" id="casa-titulo" data-revela>${esc(c.titulo)}</h2>
          <p class="secao__intro" data-revela>${esc(c.texto)} «<span lang="es">${esc(c.frase)}</span>»${esc(c.posFrase)}</p>
          <p class="casa-sec__acesso" data-revela>${icone.roda}<span>${esc(c.acessivel)}</span></p>
        </div>
      </section>`;
}

export function secaoLlegar(t, ctx) {
  const l = t.llegar;
  const f = ctx.f;
  const mapa = `https://www.google.com/maps?q=${f.lat},${f.lng}&z=16&output=embed&hl=${t.lang.slice(0, 2)}`;
  return `
      <section class="secao llegar" id="llegar" aria-labelledby="llegar-titulo">
        <div class="llegar__info">
          ${rotulo(l.rotulo)}
          <h2 class="secao__titulo" id="llegar-titulo" data-revela>${esc(l.titulo)}</h2>
          <p class="llegar__bairro" data-revela>${esc(l.bairro)}</p>
          <div class="llegar__blocos" data-revela>
            <div>
              <h3 class="rotulo">${esc(l.horarioTitulo)}</h3>
              <table class="horario"><tbody>${l.dias.map(([d, h]) => `<tr><th scope="row">${esc(d)}</th><td>${esc(h)}</td></tr>`).join('')}</tbody></table>
              <p class="llegar__nota">${esc(l.feriados)}</p>
            </div>
            <div>
              <h3 class="rotulo">${esc(l.contatoTitulo)}</h3>
              <p><a href="${f.telefoneLink}">${icone.fone}${esc(f.telefone)}</a></p>
              <p><a href="${f.instagram}" rel="noopener" target="_blank">${icone.ig}${esc(f.instagramUser)}</a></p>
            </div>
            <div>
              <h3 class="rotulo">${esc(l.deliveryTitulo)}</h3>
              <p>${esc(l.delivery)}</p>
              <p><a class="link-seta" href="${f.mapsUrl}" rel="noopener" target="_blank">${esc(l.pedir)} <span aria-hidden="true">↗</span></a></p>
            </div>
          </div>
          <a class="botao botao--primario" href="${f.rotaUrl}" rel="noopener" target="_blank" data-revela>${icone.pin}${esc(l.abrirMapa)}</a>
        </div>
        <div class="mapa" data-mapa data-src="${esc(mapa)}" data-titulo="${esc(l.mapaTitulo)}" data-revela>
          <div class="mapa__capa">
            <div class="mapa__telhado" data-desenha>${ctx.svg.telhado}</div>
            <p class="mapa__endereco">${esc(f.endereco)}</p>
            <button type="button" class="botao botao--claro" data-carrega-mapa>${icone.pin}${esc(l.carregarMapa)}</button>
            <p class="mapa__aviso">${esc(l.mapaAviso)}</p>
          </div>
        </div>
      </section>`;
}

export function secoes(t, ctx) {
  return [secaoMesa, secaoAlmuerzo, secaoFeijoada, secaoResenas, secaoCasa, secaoLlegar]
    .map((fn) => fn(t, ctx))
    .join('\n');
}
