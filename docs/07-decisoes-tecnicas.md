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
| 2026-12-08 | HTML das seções gerado por funções em `scripts/secoes.mjs`, uma por seção | As seções repetem estruturas (pratos, opções, citações, horário). Em funções, os dois idiomas saem do mesmo código |
| 2026-12-08 | Preço do menú ejecutivo ($9.990) com data de validade (`executivo.validoAte`). Depois da data, o navegador troca pela versão sem preço | Aprovado por Carlos. O preço muda a cada 15 dias e o site não pode mostrar um valor vencido |
| 2026-12-08 | Mapa do Google carregado só quando a pessoa toca em "Mostrar el mapa aquí" | Nada de terceiros carrega sem ação da pessoa. A página fica leve |
| 2026-12-08 | "Cómo llegar" passa a abrir a rota no Maps (`rotaUrl`, coordenadas da ficha). A ficha continua no link "Abrir en Google Maps" | No celular a rota é o que a pessoa quer ao tocar no botão |
| 2026-12-08 | Avaliações em espanhol também na página em português, com `lang="es"` e aviso "Avaliações no original" | Citação literal não se traduz. O `lang` faz o leitor de tela pronunciar certo |
| 2026-12-08 | Carrossel de citações manual (setas e posição "1 / 3"), sem rotação automática | Rotação automática atrapalha a leitura e o leitor de tela |
| 2026-12-08 | No celular e tablet os pratos viram faixa horizontal com `scroll-snap` | Três fotos grandes empilhadas ocupariam três telas |
| 2026-12-08 | Movimento só com CSS (transições) e `IntersectionObserver`, sem biblioteca de animação | Os efeitos são entradas únicas. Uma biblioteca pesaria mais que o próprio JS do site |
| 2026-12-08 | Contadores (4,8 e 219) começam do zero no navegador e terminam no valor real. O HTML já traz o número certo | Sem JS, para robôs e com movimento reduzido, o número aparece direto |
| 2026-12-08 | Com `prefers-reduced-motion` todas as entradas, máscaras, traços, carimbo e contadores aparecem no estado final, sem movimento | Respeita a preferência do sistema. Nada fica escondido esperando animação |
| 2026-12-08 | Celular deitado (até 1023 px de largura e até 540 px de altura): hero com texto e foto lado a lado | Na coluna única a foto ficava com 190 px e o selo girando cobria o prato |
| 2026-12-08 | Links de texto em linha (nota no hero, telefone e Instagram no rodapé) com área de toque de 44 px por padding e margem negativa | Alvo confortável no celular sem mudar o desenho |
| 2026-12-08 | Fraunces com o eixo SOFT fixado em 100 e as duas fontes reduzidas aos caracteres de es/pt (`scripts/fontes.py`, fonttools) | O site sempre usa SOFT 100: visual idêntico. Fraunces caiu de 121 KB para 59 KB e Caveat de 51 KB para 43 KB |
| 2026-12-08 | Um único CSS no build (`dist/css/site.css`) e preload da foto do hero antes do da fonte | Menos uma ida e volta antes do primeiro desenho; a foto principal (LCP) não disputa banda com a fonte |
| 2026-12-08 | Preço vencido some também no build, não só no navegador | Robôs, prévias de link e quem está sem JS também deixam de ver um preço vencido (desde o próximo build) |
| 2026-12-08 | Selo de horário nos feriados do Chile mostra "Feriado · horario sujeto a cambios" (lista em `horario.feriados`) | A ficha do Maps avisa que o horário muda em feriados. O site não afirma aberto nem fechado nesses dias |
| 2026-12-08 | Selo girando acompanha a rolagem em vez de girar sozinho; ponto do "Abierto" pulsa 4 vezes | Sem movimento contínuo de mais de 5 s (WCAG 2.2.2) |
| 2026-12-08 | `--dende-claro` (#d6903a) para texto pequeno sobre oliva-escuro | O dende original dá 4,09:1 nesse fundo; o claro dá 4,8:1 |
| 2026-12-08 | Links com `target="_blank"` recebem, no build, o aviso "(abre en una pestaña nueva)" só para leitor de tela | Um lugar só cuida de todos os links, inclusive os que vierem depois |
| 2026-12-08 | Workflow do Pages com o Node puro e só `workflow_dispatch` até o Marco G | Pages ainda não está ativado: um push antes disso só geraria uma execução com erro |
