# 10. Entrega final

Estado em 2026-12-08. Este documento é completado no Marco G, depois da publicação e da inspeção do endereço real.

## O que foi entregue

- Landing page de demonstração da La Casa Brasil (Pío Nono 262, Bellavista), em espanhol (`/`) e português (`/pt/`).
- Seções: hero, La mesa, Almuerzo (menú ejecutivo com preço e validade), Feijoada, Reseñas, La casa, Cómo llegar e rodapé. Menu em tela cheia e barra de ação no celular.
- Conteúdo só com fatos de fonte pública conferida (ficha do Google Maps e Instagram), revisado por verificação de fatos.
- Acessibilidade revisada pelo WCAG 2.2 AA, desempenho revisado (fontes reduzidas, imagens AVIF/WebP), movimento reduzido respeitado.
- Documentação de 01 a 10 e README.

## Publicação

| Item | Valor |
|---|---|
| Repositório | https://github.com/carlosabdoamaral/lp-la-casa-brasil (público) |
| Endereço | https://carlosabdoamaral.github.io/lp-la-casa-brasil/ (a publicar no Marco G) |
| Modo | Demonstração com `noindex` |
| Inspeção do endereço real | Pendente (Marco G) |

## Pendências que dependem do dono

1. WhatsApp: existe? Hoje o botão é "Llamar".
2. Link direto do PedidosYa (a página pede CAPTCHA, não foi obtido).
3. A feijoada é todo fim de semana?
4. A bandeira do Brasil feita de plantas continua no salão? (retirada do texto até confirmar)
5. Autorização para usar as fotos do Instagram no site definitivo e logo em vetor, se houver.
6. Domínio próprio, se quiser sair do endereço do GitHub.

## Manutenção

| Quando | O quê | Onde |
|---|---|---|
| A cada 15 dias | Preço, opções e validade do menú ejecutivo | `executivo` em `content/fatos.json` e `almuerzo` em `content/es.json` / `pt.json` |
| Quando a nota mudar | Nota, total e distribuição das estrelas, data | `content/fatos.json` e `resenas.data` nos JSONs de texto |
| Todo ano | Feriados do Chile | `horario.feriados` em `content/fatos.json` |
| Ao trocar uma foto | Otimizar | `npm run imagens` |
| Ao publicar definitivo | Tirar o `noindex` e ajustar o domínio | Doc 09, "Sair da demonstração" |

Assinatura: Carlos Amaral | Engenheiro de Software
