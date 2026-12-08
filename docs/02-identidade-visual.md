# 02. Identidade visual e direção de arte

Base: o avatar e 10 posts recentes do Instagram (`assets-origem/ig/`). As cores foram medidas nos pixels das imagens, não estimadas.

## 1. Análise da marca

| Elemento | O que existe hoje | Evidência |
|---|---|---|
| Cor institucional | Verde-oliva acinzentado **#535A49** | Fundo do logo (amostra de pixels: #535A49, #525949, #545849) e títulos das artes do executivo |
| Fundo | Creme de papel **#F8F4EB**, com textura de papel nas artes | Fundo da arte "Promo Pitaya" (cor dominante em 98% da imagem) |
| Logo | Telhado de casa em linha (duas águas com beiral) sobre "LA CASA BRASIL" em sans condensada caixa-alta, com filetes horizontais | Avatar e cabeçalho das artes |
| Tipografia das artes | Serifa bold de cantos suaves ("Menú"), sans condensada caixa-alta ("EJECUTIVO QUINCENAL"), manuscrita ("Opción 1", "Pitaya") | Artes de 03/11 e 30/11 |
| Ilustração | Folhas tropicais em traço fino (bananeira, palmeira), setas e talheres desenhados à mão, carimbos circulares verdes ("POR SOLO 9.990") | Artes de promoção e executivo |
| Fotografia | Luz quente de fim de tarde, mesa de madeira escura, prato cinza-grafite, foco no prato com o salão desfocado | Fotos de strogonoff, parrilla, parmegiana |
| Ambiente | Banco de couro caramelo, paredes brancas, quadros (pôsteres esportivos e de futebol), bandeira do Brasil feita de musgo | Fotos do salão |
| Tom de voz | Caloroso, exclamativo, com emoji de bandeira e coração, espanhol do Chile com palavras em português ("más vezes") | Legendas e respostas às avaliações |
| Personalidade | Casa de família brasileira: comida feita na hora, porção generosa, orgulho do Brasil sem clichê de carnaval | Avaliações ("te sientes como en casa") |

O que **não** é a marca: verde e amarelo saturados da bandeira, samba, papagaio e praia. O dono escolheu o oliva e o creme. O site respeita isso e usa o verde e amarelo só como acento pequeno, no mesmo lugar em que o dono usa (💚💛 no fim da frase).

## 2. Conceito criativo: "A porta de casa"

O telhado do logo vira o sistema visual. Ele é a moldura das fotos (máscara em forma de casa que se abre na rolagem), o divisor entre seções e o cursor de leitura. O site se comporta como uma visita: chegar na porta (hero), sentar à mesa (pratos), o almoço do dia (executivo), o fim de semana (feijoada), o que dizem os vizinhos (avaliações), a sala (ambiente) e o caminho de volta (como chegar).

Direção: editorial caloroso. Papel creme, serifa expressiva grande, fotos grandes de comida com luz quente e o traço à mão das artes do dono como segunda camada. Sofisticação pela precisão, não pelo luxo.

## 3. Paleta (contraste WCAG medido)

| Token | Hex | Papel | Contraste |
|---|---|---|---|
| `--creme` | #F8F4EB | Fundo principal | — |
| `--papel` | #EFE8D8 | Fundo alternado, cartões | — |
| `--oliva` | #535A49 | Cor da marca, títulos, botão primário | 6,54:1 sobre creme (AA) |
| `--oliva-escuro` | #2F3428 | Seções escuras (feijoada, rodapé) | 11,65:1 com creme (AAA) |
| `--tinta` | #1F221B | Texto corrido | 14,68:1 sobre creme (AAA) |
| `--dende` | #C9822B | Acento quente (tirado do dourado da comida), só decorativo ou texto grande sobre oliva-escuro | 4,09:1 sobre oliva-escuro (AA texto grande) |
| `--dende-escuro` | #9A5A14 | Links e destaques em texto sobre creme | 4,97:1 (AA) |
| `--guarana` | #B8322A | Selo "aberto agora", detalhes pequenos | 5,42:1 sobre creme (AA) |
| `--folha` | #7C8A5C | Ilustração de folhas, nunca texto | 3,39:1 (só decorativo) |

Verde e amarelo da bandeira: só como dois pontos no selo do rodapé.

## 4. Tipografia (fontes livres, servidas pelo próprio site)

| Papel | Fonte | Por quê |
|---|---|---|
| Display e títulos | **Fraunces** (variável, eixo SOFT alto, peso 600 a 800) | Serifa de cantos suaves, parente direta do "Menú" das artes, com caráter de casa e não de restaurante de luxo |
| Texto e interface | **Figtree** (400, 600) | Sans geométrica calorosa, ótima em celular |
| Rótulos | **Figtree** caixa-alta, espaçamento 0,14em | Ecoa "EJECUTIVO QUINCENAL" do dono |
| Acento manuscrito | **Caveat** (só 3 a 4 usos na página) | Ecoa "Opción 1". Nunca em texto informativo |

Escala fluida (clamp, base 17 px no celular e 18 px no desktop, razão 1,25): legenda 0,8rem · corpo 1rem · lead 1,25rem · h3 1,56rem · h2 clamp(2,2rem, 5vw, 3,8rem) · display clamp(3,2rem, 11vw, 9rem).

## 5. Espaço, grid e breakpoints

- Espaço em escala de 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144.
- Grid de 12 colunas com margem fluida `clamp(20px, 5vw, 72px)` e largura máxima de 1320 px. Texto corrido com até 62 caracteres por linha.
- Breakpoints: 480 (celular grande), 768 (tablet), 1024 (notebook), 1440 (desktop). No celular a composição muda: o hero vira foto em cima e título embaixo, e os pratos viram um carrossel horizontal com scroll-snap.

## 6. Imagens

- Formatos: AVIF com fallback WebP e `srcset` em 480, 800, 1200 e 1800 px.
- Tratamento: nenhum filtro que mude a comida. Só recorte e um leve ajuste de exposição. Grão de papel (SVG de ruído com 4% de opacidade) apenas nos fundos.
- Máscara assinatura: `clip-path` com a silhueta do telhado do logo. A foto entra recortada e se abre ao rolar.
- Texto `alt` descritivo, em cada idioma.

## 7. Componentes

| Componente | Especificação |
|---|---|
| Botão primário | Fundo oliva, texto creme, raio 999 px, altura mínima 48 px, ícone à esquerda. No hover o fundo escurece para oliva-escuro e o ícone desliza 2 px |
| Botão secundário | Contorno de 1,5 px oliva, texto oliva |
| Selo circular | Inspirado nos carimbos "POR SOLO 9.990": círculo oliva, texto girando devagar (desligado com movimento reduzido) |
| Cartão de prato | Sem caixa: foto, nome em Fraunces, descrição do dono em uma linha e o número do post como fonte |
| Selo "Abierto ahora" | Calculado pelo horário (ter. a dom., 12h às 21h, fuso America/Santiago) |
| Divisor | Linha do telhado em SVG, desenhada com `stroke-dashoffset` quando entra na tela |
| Menu hambúrguer | Painel em tela cheia, fundo oliva-escuro, links em Fraunces grande, telhado desenhado no topo, foco preso enquanto aberto, fecha com Esc |
| Bordas e sombras | Sem sombra pesada. Raio de 4 px em imagens retangulares e uma sombra única e suave nos cartões flutuantes |

## 8. Movimento

| Animação | Onde | Duração e curva |
|---|---|---|
| Telhado se desenhando | Abertura do hero e divisores | 1,2 s, cubic-bezier(.65,0,.35,1) |
| Abertura da máscara de casa | Fotos grandes ao entrar na tela | 0,9 s, ease-out |
| Texto por linhas (split por linha, slide-up) | Títulos h1 e h2 | 0,7 s, escalonamento de 60 ms |
| Contador | 4,8 e 219 avaliações | 1,4 s, só uma vez |
| Parallax leve | Folhas desenhadas e foto do hero (até 8% de deslocamento) | ligado ao scroll, sem sequestrar a rolagem |
| Microinterações | Botões, links e cartões de prato (zoom de 1,03 na foto) | 200 ms |

Com `prefers-reduced-motion`: tudo aparece no estado final, sem parallax e sem selo girando.

## 9. Reuso

Outros materiais da marca herdam creme, oliva, Fraunces e Figtree, a moldura de telhado e fotos reais.
