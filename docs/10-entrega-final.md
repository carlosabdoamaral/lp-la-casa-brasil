# 10. Entrega final

Estado em 2026-12-08, depois da publicação e da inspeção do endereço real.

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
| Endereço | https://carlosabdoamaral.github.io/lp-la-casa-brasil/ (português em `/pt/`) |
| Deploy | GitHub Actions, workflow `pages.yml`, a cada push em `main`. Primeira publicação em 2026-12-08: build e deploy com sucesso |
| Modo | Demonstração com `noindex` |
| Inspeção do endereço real | Feita em 2026-12-08 (abaixo) |

## Inspeção do site no ar (2026-12-08)

- Página inicial, `/pt/`, CSS, JS, fontes, fotos, favicon, imagem de compartilhamento, `robots.txt` e `sitemap.xml` respondem 200.
- No navegador: título e `noindex` corretos, as três fontes carregadas, foto do hero em AVIF, nenhum link interno sem destino, sem rolagem horizontal, console sem erros.
- Selo de horário mostrou "Feriado · horario sujeto a cambios" (08/12 é feriado no Chile).
- Capturas da página inteira no ar: `docs/capturas/marco-g-no-ar-1440-es.jpg` e `docs/capturas/marco-g-no-ar-390-pt.jpg`.
- Aviso do GitHub Actions: as actions oficiais usadas (checkout, setup-node, configure-pages, upload-pages-artifact) ainda declaram Node 20 e o GitHub roda em Node 24. Não afeta o deploy hoje; atualizar as versões quando houver novas.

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
