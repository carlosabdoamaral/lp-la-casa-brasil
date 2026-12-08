# 07. Decisões técnicas

Registro das decisões tomadas durante a construção. A arquitetura geral está no doc 04.

| Data | Decisão | Motivo |
|---|---|---|
| 2026-12-08 | Idiomas: espanhol (`/`) e português (`/pt/`). Sem inglês | Aprovado por Carlos (doc 06, seção 0) |
| 2026-12-08 | Gerador próprio (`scripts/build.mjs`, sem dependências) com marcadores `{{texto}}` (escapado) e `{{{html}}}` (fragmento pronto) | Uma página em dois idiomas não justifica framework. Um marcador sem valor interrompe o build, para nenhum texto faltar em silêncio |
| 2026-12-08 | Fatos comuns em `content/fatos.json`, textos em `content/es.json` e `content/pt.json` | Endereço, telefone, horário e nota existem uma vez só. Os dois idiomas não divergem |
| 2026-12-08 | Imagens otimizadas por `npm run imagens` (sharp) e versionadas em `public/img/`. Originais em `assets-origem/` fora do git | O CI não tem os originais. As versões otimizadas são públicas, como aprovado |
| 2026-12-08 | Logo vetorizado com potrace a partir da arte "Promo Pitaya" (DfC3fnElYFA), ampliada 8× e binarizada. Ferramenta usada só localmente, fora do projeto | Não há vetor oficial (P9). O traçado preserva a geometria do original. Trocar pelo arquivo do dono quando ele enviar |
| 2026-12-08 | Telhado de contorno (`src/svg/telhado.svg`) redesenhado em geometria limpa, com a mesma inclinação da máscara das fotos (25,2% da altura) | É o motivo gráfico animado (desenho do traço). O logo continua sendo o traçado fiel |
| 2026-12-08 | Fontes servidas pelo próprio site: Fraunces (variável, eixos SOFT/WONK/opsz), Figtree (variável) e Caveat 600. Licenças OFL em `public/fonts/` | Sem requisição a terceiros e sem atraso de carregamento |
| 2026-12-08 | Tamanho do título do hero em `cqi` (13,6 no desktop e 12 abaixo de 1024 px), com `white-space: nowrap` por linha | A linha mais larga mede ~7,1em. O título fica sempre em 3 linhas sem cortar, em qualquer largura |
| 2026-12-08 | `overflow-x: clip` no `html` e no hero | Folhas e telhado vazam de propósito. Sem isso, o celular alargava a página para 470 px e escondia o botão do menu |
| 2026-12-08 | Barra fixa "Cómo llegar / Llamar" no celular, visível sempre que os botões do hero estão fora da tela | No celular a foto vem primeiro e os botões do hero ficam abaixo da dobra |
| 2026-12-08 | Selo "Abierto ahora" calculado no navegador com `Intl` no fuso America/Santiago. No celular mostra só "Abierto ahora" ou "Cerrado" | Funciona para quem está em outro fuso. A versão curta cabe ao lado do menu |
| 2026-12-08 | `meta robots noindex` na demonstração, com `robots.txt` liberado | O Google precisa rastrear a página para ler o `noindex`. Trocar `NOINDEX` para `false` em `scripts/build.mjs` na publicação definitiva |
| 2026-12-08 | "Cómo llegar" aponta para `https://maps.google.com/?cid=14631360860757812582` | CID da ficha do Maps. Conferido: abre "La Casa Brasil" em Pío Nono 262 |
| 2026-12-08 | Sem testes automatizados e sem ferramentas de teste no repositório | Regra do projeto. A validação é feita no navegador |
