// Gerador estático: um modelo HTML + um JSON por idioma -> dist/ (es em /, pt em /pt/).
// Sem dependências. Uso: npm run build
import { readFile, writeFile, mkdir, cp, rm, readdir } from 'node:fs/promises';
import { secoes, esc } from './secoes.mjs';

const IDIOMAS = [
  { codigo: 'es', pasta: '', base: './' },
  { codigo: 'pt', pasta: 'pt/', base: '../' },
];
// Nome de cada idioma na própria língua (rótulo dos links ES / PT)
const NOME_IDIOMA = { es: 'Español', pt: 'Português' };
// Demonstração: fora do Google até o dono aprovar. Trocar para false na publicação definitiva.
const NOINDEX = true;

const lerJson = async (p) => JSON.parse(await readFile(p, 'utf8'));
const fatos = await lerJson('content/fatos.json');
const modelo = await readFile('src/template.html', 'utf8');
const svgs = {};
for (const arq of await readdir('src/svg')) {
  svgs[arq.replace('.svg', '')] = (await readFile(`src/svg/${arq}`, 'utf8')).trim();
}

const pegar = (obj, caminho) => caminho.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

function jsonLd(t, url) {
  const h = fatos.horario;
  const nomesDia = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: fatos.nome,
    url,
    image: fatos.siteUrl + 'og-image.jpg',
    telephone: fatos.telefone.replace(/\s/g, ''),
    servesCuisine: 'Brazilian',
    inLanguage: t.lang,
    address: {
      '@type': 'PostalAddress',
      streetAddress: fatos.endereco,
      addressLocality: fatos.comuna,
      addressRegion: fatos.regiao,
      postalCode: fatos.cep,
      addressCountry: fatos.pais,
    },
    geo: { '@type': 'GeoCoordinates', latitude: fatos.lat, longitude: fatos.lng },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.dias.map((d) => nomesDia[d]),
        opens: h.abre,
        closes: h.fecha,
      },
    ],
    sameAs: [fatos.instagram],
  });
}

function fragmentos(t, idioma) {
  const url = fatos.siteUrl + idioma.pasta;
  const destaca = (linha) =>
    linha.includes(t.hero.destaque)
      ? esc(linha).replace(esc(t.hero.destaque), `<em>${esc(t.hero.destaque)}</em>`)
      : esc(linha);
  return {
    url,
    robots: NOINDEX ? '<meta name="robots" content="noindex, nofollow">' : '',
    hreflang: IDIOMAS.map(
      (i) => `<link rel="alternate" hreflang="${i.codigo}" href="${fatos.siteUrl}${i.pasta}">`,
    )
      .concat(`<link rel="alternate" hreflang="x-default" href="${fatos.siteUrl}">`)
      .join('\n    '),
    jsonld: jsonLd(t, url).replace(/</g, '\\u003c'),
    nav: t.ui.nav
      .map((n, i) => `<li style="--i:${i}"><a href="${n.href}" data-fecha-menu>${esc(n.label)}</a></li>`)
      .join(''),
    idiomas: IDIOMAS.map(
      (i) =>
        `<a href="${idioma.base}${i.pasta}" hreflang="${i.codigo}" lang="${i.codigo}"${
          i.codigo === idioma.codigo ? ' aria-current="page"' : ''
        } aria-label="${NOME_IDIOMA[i.codigo]}">${i.codigo.toUpperCase()}</a>`,
    ).join('<span aria-hidden="true">/</span>'),
    h1: t.hero.titulo
      .map((l, i) => `<span class="linha" style="--i:${i}"><span>${destaca(l)}</span></span>`)
      .join(' '),
    secoes: secoes(t, { base: idioma.base, f: fatos, svg: svgs }),
    rodapeNav: t.ui.nav.map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join(''),
    dados: JSON.stringify({ ui: t.ui, horario: fatos.horario }).replace(/</g, '\\u003c'),
  };
}

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });
// Um único CSS (menos uma ida e volta antes do primeiro desenho)
await mkdir('dist/css', { recursive: true });
const css = await Promise.all(['tokens', 'base', 'secoes'].map((n) => readFile(`src/css/${n}.css`, 'utf8')));
await writeFile('dist/css/site.css', css.join('\n'));
await cp('src/js', 'dist/js', { recursive: true });

for (const idioma of IDIOMAS) {
  const t = await lerJson(`content/${idioma.codigo}.json`);
  const ctx = { t, f: fatos, x: fragmentos(t, idioma), svg: svgs, base: idioma.base };
  const html = modelo.replace(/\{\{\{?\s*([\w.]+)\s*\}?\}\}/g, (marca, caminho) => {
    const valor = caminho === 'base' ? idioma.base : pegar(ctx, caminho);
    if (valor === undefined) throw new Error(`Marcador sem valor: ${caminho} (${idioma.codigo})`);
    // {{{x}}} insere HTML pronto; {{x}} escapa texto
    return marca.startsWith('{{{') ? valor : esc(valor);
  });
  await mkdir(`dist/${idioma.pasta}`, { recursive: true });
  // Links que abrem nova aba avisam o leitor de tela
  const final = html.replace(
    /(<a\b[^>]*target="_blank"[^>]*>)([\s\S]*?)<\/a>/g,
    (_, abre, miolo) => `${abre}${miolo}<span class="sr"> ${esc(t.ui.novaAba)}</span></a>`,
  );
  await writeFile(`dist/${idioma.pasta}index.html`, final);
  console.log(`ok dist/${idioma.pasta}index.html`);
}

const hoje = new Date().toISOString().slice(0, 10);
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${IDIOMAS.map(
    (i) => `  <url><loc>${fatos.siteUrl}${i.pasta}</loc><lastmod>${hoje}</lastmod></url>`,
  ).join('\n')}\n</urlset>\n`,
);
await writeFile(
  'dist/robots.txt',
  // Rastreio liberado mesmo na demonstração: o Google precisa ler o meta noindex para obedecê-lo.
  NOINDEX ? 'User-agent: *\nAllow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${fatos.siteUrl}sitemap.xml\n`,
);
console.log('ok sitemap e robots');
