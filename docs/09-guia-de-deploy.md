# 09. Guia de deploy

O site é estático e é publicado no GitHub Pages por um workflow do GitHub Actions.

- Repositório: https://github.com/carlosabdoamaral/lp-la-casa-brasil (público, branch `main`)
- Endereço: https://carlosabdoamaral.github.io/lp-la-casa-brasil/ (português em `/pt/`)
- Workflow: `.github/workflows/pages.yml`

## Como o build funciona

```
node scripts/build.mjs
```

- Lê `content/fatos.json`, `content/es.json`, `content/pt.json` e `src/template.html`.
- Gera `dist/index.html` (espanhol) e `dist/pt/index.html` (português).
- Copia `public/` (fontes, imagens otimizadas, favicon, imagem de compartilhamento), `src/css` e `src/js` para `dist/`.
- Gera `dist/sitemap.xml` e `dist/robots.txt`.

O build só precisa do Node 22. Não roda `npm install`: as fontes e as imagens otimizadas já estão versionadas em `public/`. O `sharp` (em `devDependencies`) só é usado localmente por `npm run imagens`, quando uma foto nova entra em `assets-origem/`.

Os caminhos são relativos (`./` no espanhol e `../` no português). O site funciona em `/lp-la-casa-brasil/`, num domínio próprio ou abrindo `dist/` num servidor local, sem configurar base URL.

## Ativar o GitHub Pages (uma vez)

1. No repositório: Settings > Pages > Source: **GitHub Actions**.
   Pela linha de comando:
   ```
   gh api -X POST repos/carlosabdoamaral/lp-la-casa-brasil/pages -f build_type=workflow
   ```
2. Em `.github/workflows/pages.yml`, acrescentar o gatilho de push:
   ```yaml
   on:
     push:
       branches: [main]
     workflow_dispatch:
   ```
3. Fazer push em `main` (ou rodar o workflow à mão em Actions > Publicar no GitHub Pages > Run workflow).

O workflow tem dois jobs: `build` (gera `dist/` e envia como artefato) e `deploy` (publica no ambiente `github-pages`). Permissões mínimas: `contents: read`, `pages: write`, `id-token: write`.

## Conferir depois de publicar

- O endereço abre em espanhol e `/pt/` em português.
- Fotos, logo, fontes e favicon carregam (sem 404 no console).
- Menu, links das seções, "Cómo llegar", "Llamar", Instagram e mapa funcionam.
- Selo de horário mostra o estado certo para o horário de Santiago.
- Celular: barra fixa aparece ao rolar e não há rolagem horizontal.
- A imagem de compartilhamento aparece ao colar o link no WhatsApp.

## Sair da demonstração (publicação definitiva)

Hoje o site está em modo demonstração: `<meta name="robots" content="noindex, nofollow">` para não aparecer no Google antes do dono aprovar.

1. Em `scripts/build.mjs`, trocar `NOINDEX` para `false`. O build tira o `noindex` e coloca a linha `Sitemap:` no `robots.txt`.
2. Se o dono tiver domínio próprio:
   - Settings > Pages > Custom domain, e criar no DNS um `CNAME` para `carlosabdoamaral.github.io` (ou registros `A` para o domínio raiz).
   - Trocar `siteUrl` em `content/fatos.json` pelo domínio novo (canonical, hreflang, Open Graph, JSON-LD e sitemap usam esse valor).
   - Marcar "Enforce HTTPS" quando o certificado sair.
3. Cadastrar o site na ficha do Google Maps do restaurante e no Google Search Console, enviando o `sitemap.xml`.

Observação: num site de projeto (`usuario.github.io/projeto/`) o `robots.txt` publicado não fica na raiz do domínio, então os buscadores não o leem. O `noindex` na página é o que vale. Com domínio próprio, o `robots.txt` passa a ser lido.

## Tornar o repositório privado

Settings > General > Change visibility. No plano gratuito do GitHub, o Pages deixa de funcionar com o repositório privado.

## Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Workflow falha em `configure-pages` | Pages não ativado ou fonte diferente de "GitHub Actions" | Passo 1 de "Ativar o GitHub Pages" |
| Página antiga depois do deploy | Cache do navegador ou da CDN (até 10 min) | Recarregar sem cache; esperar alguns minutos |
| 404 em `/pt` sem barra | O Pages redireciona para `/pt/` | Usar sempre o link com barra final |
| Fotos não carregam | Arquivo novo não otimizado | Rodar `npm run imagens` e versionar `public/img/` |
