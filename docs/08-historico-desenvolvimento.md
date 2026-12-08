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
