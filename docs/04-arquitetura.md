# 04. Arquitetura técnica

## 1. Decisão: Opção B, HTML, CSS e JavaScript padrão, com um gerador estático mínimo

| Critério | Vue (vite-ssg) | HTML/CSS/JS + gerador | Peso |
|---|---|---|---|
| Complexidade da página | Uma página, sem estado compartilhado, sem formulário | Atende sem framework | Alto |
| Idiomas (es e pt, aprovado) | i18n por componentes | Um modelo HTML e um JSON de conteúdo por idioma, gerando `/` e `/pt/` | Alto |
| Performance | ~60 KB de runtime para hidratar conteúdo estático | 0 KB de framework. O JS da página fica abaixo de 8 KB | Alto |
| SEO | Pré-renderiza bem | HTML final pronto, hreflang e JSON-LD por idioma | Igual |
| Manutenção (trocar o executivo a cada 15 dias) | Editar conteúdo em TS | Editar um JSON e dar push | Alto |
| GitHub Pages | Funciona | Funciona, sem regra de SPA | Igual |
| Evolução futura | Melhor se virar sistema | Se precisar de pedido ou reserva, isso fica na plataforma do restaurante, não no site | Médio |

**Conclusão:** o site é uma página estática com conteúdo e animação. Vue só acrescentaria runtime e dependências. A única parte "dinâmica" (selo de aberto agora) cabe em 20 linhas de JS.

O projeto anterior (`lp-trapiche-das-ostras`) usava Vue, Vitest, Playwright e Lighthouse CI. **Nada disso vem para cá.** Este projeto não tem testes automatizados, arquivos `.spec` ou `.test`, nem configuração de framework de testes. A validação é visual e funcional no navegador.

## 2. Pilha

| Camada | Escolha |
|---|---|
| Marcação | HTML semântico, um modelo `src/template.html` com marcadores `{{chave}}` |
| Conteúdo | `content/es.json` e `content/pt.json` (mesmo schema). Fatos comuns (endereço, telefone, horário, nota) ficam em `content/fatos.json`, uma só vez |
| Estilo | CSS puro com custom properties (`src/css/tokens.css`, `base.css`, `secoes.css`), sem pré-processador. O build junta os três em `dist/css/site.css` |
| Comportamento | JS puro em módulo (`src/js/main.js`): menu, selo aberto agora, reveal por IntersectionObserver, contador, parallax leve. Sem bibliotecas |
| Gerador | `scripts/build.mjs` (Node 22, sem dependências): lê o modelo e os JSONs, escreve `dist/index.html` e `dist/pt/index.html`, copia assets e gera `sitemap.xml` e `robots.txt` |
| Imagens | `scripts/imagens.mjs` com `sharp` (única dependência de desenvolvimento), rodado localmente: gera AVIF e WebP em 480, 800, 1200 e 1800 px em `public/img/`, que é versionada. O CI não processa imagens |
| Fontes | Fraunces, Figtree e Caveat em WOFF2, com subconjunto latino, servidas do próprio site com `font-display: swap` |
| Mapa | Link para o Google Maps e imagem estática do mapa. Sem iframe pesado na carga inicial (o iframe entra só se o visitante clicar) |
| Deploy | GitHub Actions: `node scripts/build.mjs` (sem `npm install`) e publicação de `dist/` no GitHub Pages. Ver doc 09 |

## 3. Estrutura do repositório

```
lp-la-casa-brasil/
├─ briefing/            fatos com fonte, suposições, perguntas (não vai ao site)
├─ docs/                documentação 01 a 10
├─ content/             fatos.json, es.json, pt.json
├─ src/
│  ├─ template.html
│  ├─ css/              tokens.css, base.css, secoes.css
│  ├─ js/main.js
│  └─ svg/              logo.svg (telhado + nome), folhas.svg, telhado.svg
├─ public/              fontes, favicon, og-image, robots.txt
├─ assets-origem/       originais baixados (fora do build). Não vão ao repositório público
├─ scripts/             build.mjs, secoes.mjs, imagens.mjs, fontes.py
├─ .github/workflows/pages.yml
└─ README.md
```

`assets-origem/` (originais em tamanho cheio) e `briefing/` entram no `.gitignore`. As versões otimizadas em `public/img/` ficam no repositório e no site, ou seja, públicas. O `noindex` só impede a indexação pelo Google; não torna nada privado.

## 4. SEO e metadados

- `<title>` e `meta description` por idioma; `link rel="alternate" hreflang` para es, pt e x-default.
- JSON-LD `Restaurant` com nome, endereço, geo, telefone, horário (`openingHoursSpecification`), `servesCuisine: "Brazilian"` e `sameAs` (Instagram). Sem `aggregateRating`: o Google não exibe nota de avaliação autodeclarada na página do próprio negócio, e a nota vem do Maps. O 4,8 e o 219 aparecem como texto visível, com data.
- Open Graph e Twitter Card com imagem 1200×630 feita a partir da foto real.
- **Demonstração com `noindex`** até o dono aprovar, como no projeto Brazilian Bio Care. O `noindex` sai na publicação definitiva.

## 5. Acessibilidade (WCAG 2.2 AA)

Contraste verificado no doc 02, foco visível em oliva com 3 px, menu com `aria-expanded` e foco preso, `lang` por página, alvos de toque de 44 px no mínimo, `prefers-reduced-motion` respeitado e textos alternativos em cada idioma.

## 6. Performance (metas)

LCP abaixo de 2,0 s em 4G, CLS abaixo de 0,05, peso da primeira carga abaixo de 400 KB, imagem do hero com `fetchpriority="high"` e `preload`, demais imagens com `loading="lazy"`.

## 7. Riscos

| Risco | Mitigação |
|---|---|
| Uso das fotos sem autorização | Decisão 4 do doc 06. Mesmo com `noindex`, as fotos otimizadas ficam públicas no repositório e na URL |
| WhatsApp não confirmado (S1) | Botão de contato usa `tel:` e o direct do Instagram até a confirmação |
| Preço do executivo muda a cada 15 dias | Preço e opções ficam em `fatos.json` com data de validade. Depois da data, o bloco troca sozinho (JS e build) para a versão sem preço: "Menú ejecutivo cada 15 días" + link do Instagram. A seção nunca fica vazia |
| Plataforma de delivery desconhecida (S5) | O botão "Pedir" aponta para a ficha do Maps, onde o "Pedir online" já funciona |
