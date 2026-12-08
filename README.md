# La Casa Brasil · landing page

Site de uma página para La Casa Brasil, restaurante brasileiro em Pío Nono 262, Bellavista (Recoleta, Santiago do Chile). Idiomas: espanhol (`/`) e português (`/pt/`).

Status: em construção (demonstração, com `noindex`). Marco B concluído: base, cabeçalho, menu e hero.

## Como rodar

Requer Node 20 ou superior.

```bash
npm install          # sharp e fontes (dependências de desenvolvimento)
npm run imagens      # só quando houver fotos novas em assets-origem/ig-hd (fora do git)
npm run build        # gera dist/ (es em /, pt em /pt/)
python -m http.server 5178 -d dist   # prévia local em http://localhost:5178
```

## Onde mudar o quê

| O quê | Arquivo |
|---|---|
| Endereço, telefone, horário, nota, links | `content/fatos.json` |
| Textos em espanhol / português | `content/es.json` / `content/pt.json` |
| Estrutura HTML (cabeçalho, menu, hero, rodapé) | `src/template.html` |
| HTML das seções 1 a 6 (mesa até cómo llegar) | `scripts/secoes.mjs` |
| Preço e validade do menú ejecutivo | `executivo` em `content/fatos.json` (depois da data o preço some sozinho) |
| Distribuição das estrelas | `distribuicao` em `content/fatos.json` |
| Cores, fontes, espaços | `src/css/tokens.css` |
| Comportamento (menu, horário, animações) | `src/js/main.js` |
| Feriados (selo "Feriado · horario sujeto a cambios") | `horario.feriados` em `content/fatos.json` (atualizar todo ano) |
| Fontes (reduzir de novo depois de trocar) | `python scripts/fontes.py` |
| Sair da demonstração (liberar o Google) | `NOINDEX` em `scripts/build.mjs` |


## Documentação

| Documento | Conteúdo |
|---|---|
| [docs/01-pesquisa-empresa.md](docs/01-pesquisa-empresa.md) | Fatos com fonte, pendências e ativos |
| [docs/02-identidade-visual.md](docs/02-identidade-visual.md) | Paleta, tipografia, componentes, movimento |
| [docs/03-pesquisa-mercado.md](docs/03-pesquisa-mercado.md) | Concorrência e referências |
| [docs/04-arquitetura.md](docs/04-arquitetura.md) | Pilha, estrutura e decisões técnicas |
| [docs/05-estrutura-site.md](docs/05-estrutura-site.md) | Seções, conteúdo e CTAs |
| [docs/06-plano-de-execucao.md](docs/06-plano-de-execucao.md) | Marcos e decisões aprovadas |
| [docs/07-decisoes-tecnicas.md](docs/07-decisoes-tecnicas.md) | Decisões tomadas na construção |
| [docs/08-historico-desenvolvimento.md](docs/08-historico-desenvolvimento.md) | O que foi entregue em cada marco |
| [docs/09-guia-de-deploy.md](docs/09-guia-de-deploy.md) | Build, GitHub Pages, domínio e saída da demonstração |
| [docs/10-entrega-final.md](docs/10-entrega-final.md) | Estado da entrega, pendências e manutenção |

Autor: Carlos Amaral, Engenheiro de Software.
