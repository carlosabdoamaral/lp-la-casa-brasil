# 08. Histórico de desenvolvimento

## Marco A: pesquisa e planejamento (2026-12-08)
- Docs 01 a 06. Plano aprovado com 4 decisões (doc 06, seção 0).

## Marco 5: repositório (2026-12-08)
- Repositório público criado: https://github.com/carlosabdoamaral/lp-la-casa-brasil (branch `main`).

## Marco B: base, identidade, cabeçalho, menu e hero (2026-12-08)

Entregue:
- Gerador estático, conteúdo em JSON (es e pt), tokens, CSS base e das seções, JS do comportamento.
- Logo em SVG vetorizado do original, telhado de contorno, folha em traço, favicon.
- Fotos otimizadas (AVIF e WebP em 480 a 1800 px) e imagem de compartilhamento 1200×630.
- Cabeçalho com selo de horário em tempo real, seletor de idioma e botão do menu.
- Menu em tela cheia: abre com animação de cortina, foco preso, Esc fecha, fundo inerte.
- Hero: título em 3 linhas que sobem, foto do strogonoff que "sobe do chão" na forma de casa, contorno do telhado que se desenha, selo girando, folhas com parallax leve, fatos (4,8 e 219, horário) e CTAs "Cómo llegar" e "Llamar".
- Barra fixa de ação no celular.
- Rodapé provisório com endereço, horário, contato e idioma.

Validado no navegador (prévia local):
- 1440×900 (es), 1280×800 (pt), 1024×768, 768×1024 e 390×844.
- Sem rolagem horizontal no celular. Botão do menu visível.
- Menu: `aria-expanded`, foco inicial em "Cerrar", Esc fecha e devolve o fundo.
- Console sem erros. Link do Maps abre a ficha correta.
- Capturas em `docs/capturas/`.

Pendente para os próximos marcos:
- Seções 2 a 7 (Marco C). Os links do menu apontam para elas e ainda não têm destino.
- Animações das seções e verificação com `prefers-reduced-motion` no navegador (Marco D).

## Marco C: seções com conteúdo real (2026-12-08)

Entregue:
- Conteúdo das legendas do Instagram e da ficha do Google conferido post a post (fontes em `briefing/fontes.md`, fora do repositório).
- Revisão do texto por um subagente copywriter. Itens duvidosos foram retirados ou ficaram como pergunta ao dono.
- 01 La mesa: três pratos (Parrilla de la Casa, Parmegiana, Strogonoff) em composição escalonada, o primeiro na forma de casa. Faixa com os temas mais citados nas avaliações.
- 02 Almuerzo: menú ejecutivo da quinzena com as duas opções, o que inclui, dias e validade. Selo de preço $9.990 que some sozinho depois de 15/12/2026.
- 03 Feijoada: única seção escura, com acompanhamentos, aviso de quantidade limitada e link para as datas no Instagram.
- 04 Reseñas: nota 4,8, distribuição das 219 avaliações em barras, três citações literais em carrossel manual.
- 05 La casa: foto do salão na forma de casa e acessibilidade.
- 06 Cómo llegar: horário em tabela, contato, retirada e delivery (Google Maps e PedidosYa), mapa sob demanda.
- Rodapé com navegação. Todos os links do menu têm destino.
- Tradução completa para português.

Validado no navegador (prévia local):
- 1440×900 (es), 1024×768 (es), 768×1024 (es) e 375×812 (pt). Sem rolagem horizontal.
- Carrossel: seta avança e atualiza "2 / 3". Mapa: botão troca a capa pelo iframe do Google com título acessível.
- Validade do preço: antes da data a versão com preço aparece.
- Console sem erros.
- Corrigido: no celular o selo de preço cobria o título. Agora fica no fluxo, acima das opções.

Pendente:
- Contadores, barras e entradas das seções com animação, e verificação com `prefers-reduced-motion` (Marco D).
- Link direto do PedidosYa (a página pede CAPTCHA, não foi contornada). Hoje o botão de pedido aponta para a ficha do Maps.
- Perguntas ao dono: feijoada é todo fim de semana? A bandeira de plantas continua no salão? WhatsApp?

## Marco D: animações (2026-12-08)

Entregue:
- Títulos das seções e as duas linhas da feijoada sobem de dentro de uma máscara.
- Fotos dos pratos entram em sequência e o enquadramento abre levemente.
- Selo de preço do almuerzo "carimba" depois que o papel aparece.
- Nota 4,8 e total de 219 avaliações contam até o valor real. Barras das estrelas crescem uma depois da outra.
- Foto do salão sobe na forma de casa enquanto o telhado se desenha.
- Folha da feijoada e telhado do mapa se desenham devagar.
- Corrigido: telhados com `data-desenha` no próprio elemento não desenhavam (faltava o seletor `.pronto[data-desenha]`).

Validado no navegador (prévia local):
- 1440×900 (es) e 375×812 (pt). Contadores terminam em "4,8" e "219". Sem rolagem horizontal. Console sem erros.
- Movimento reduzido: conferido no código (CSS em `base.css` e JS em `main.js`). A prévia não permite simular a preferência do sistema; dá para conferir no celular ativando "Reduzir movimento".

## Marco E: acabamento responsivo (2026-12-08)

Varredura feita em 320, 375, 600, 768, 844×390 (celular deitado), 1024, 1440 e 1920 px.

Corrigido:
- Celular deitado: o hero empilhado deixava a foto com 190 px e o selo cobria o prato. Agora texto e foto ficam lado a lado.
- Alvos de toque abaixo de 44 px: seletor de idioma (32 px de largura), links da navegação do rodapé (36 px), telefone e Instagram do rodapé e nota do hero (cerca de 20 px de altura). Todos com 44 px agora.

Conferido sem mudança:
- Nenhuma largura tem rolagem horizontal. Em 320 px nada vaza.
- Em 1920 px o conteúdo fica centralizado na largura máxima e a feijoada ocupa a tela inteira.

Movimento reduzido conferido de verdade: capturas feitas no Chrome headless com `prefers-reduced-motion: reduce` emulado pelo protocolo de depuração. Todas as seções aparecem completas, contadores no valor final e traços desenhados, sem precisar rolar.

Capturas da página inteira (com movimento reduzido):
- `docs/capturas/marco-e-pagina-1440-es.jpg`
- `docs/capturas/marco-e-pagina-390-pt.jpg`
- `docs/capturas/marco-e-deitado-844-es.jpg`

O script de captura ficou fora do repositório (ferramenta local, não faz parte do site).
