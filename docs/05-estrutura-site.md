# 05. Estrutura do site

Uma página por idioma: `/` (espanhol, principal), `/pt/` (português) e `/en/` (inglês, opcional, decisão pendente). A narrativa é uma visita à casa. Cada seção traz um motivo novo para continuar rolando e não repete o padrão de cartões.

Legenda: **[F]** fato com fonte · **[P]** depende de resposta do dono (pergunta Pn) · **[S]** suposição, não aparece como fato.

## 0. Cabeçalho fixo
- Logo em SVG (telhado + nome) à esquerda; à direita, o selo "Abierto ahora / Cerrado · abre martes 12:00" calculado no navegador [F horário] e o botão do menu hambúrguer (obrigatório em todos os tamanhos).
- O selo não conhece feriados (o Maps avisa que o horário muda neles). Nos feriados do Chile, o selo mostra "Horario sujeto a cambios hoy" a partir de uma lista de datas em `fatos.json`, ou some, se o dono preferir.
- Some ao rolar para baixo e volta ao rolar para cima.
- Menu em tela cheia (oliva-escuro): La mesa · Almuerzo · Feijoada · Lo que dicen · La casa · Cómo llegar · seletor de idioma ES / PT / EN · telefone e Instagram.

## 1. Hero: "La puerta de casa"
- Composição assimétrica. À esquerda, título display em Fraunces em 3 linhas: "Comida brasileña / hecha en casa, / en Pío Nono." Quarta linha manuscrita (Caveat): "pasa, la mesa está puesta". À direita, a foto HD do strogonoff [F post 03/12] dentro da máscara de telhado, que se desenha e se abre na entrada.
- Logo abaixo: "★ 4,8 · 219 reseñas en Google" [F], "Martes a domingo · 12:00 a 21:00" [F].
- CTAs: **Cómo llegar** (Maps, primário) e **Llamar** (`tel:`, secundário). O WhatsApp substitui "Llamar" quando S1 for confirmada [P3].
- Folhas tropicais em traço (como nas artes do dono) com parallax leve.
- No celular: foto em cima, ocupando 62% da altura, com o título sobreposto na borda inferior.

## 2. "La mesa": pratos da casa
- Faixa editorial horizontal. No desktop, três pratos em escada (tamanhos e alturas diferentes). No celular, carrossel com scroll-snap.
- Pratos com descrição das legendas do próprio dono:
  - Parrilla de la Casa [F post 21/11], foto HD.
  - Parmegiana de pollo [F post 05/11], foto HD.
  - Strogonoff de vacuno o pollo [F post 03/12].
- Linha final: "Lo más mencionado en las reseñas: açaí y coxinhas" com os números de menções [F Maps: açaí 24, coxinhas 12]. Sem foto até o dono enviar [P2].
- Sem preços, exceto os confirmados pelo dono [P1].

## 3. "Almuerzo de la quincena": Menú Ejecutivo
- Bloco em papel (#EFE8D8) que imita a arte do dono: carimbo circular girando "$9.990 · plato + bebestible + postre" [F post 30/11] e as duas opções da quinzena.
- Mostra "válido hasta 15/12". Depois dessa data o bloco troca sozinho (JS no navegador e o próximo build) para a versão sem preço e sem opções: "Menú ejecutivo: plato, bebestible y postre del día. Cambia cada 15 días, mira las opciones en Instagram". A seção nunca fica vazia. A atualização a cada 15 dias é feita editando `content/fatos.json`.
- Se o dono preferir não mostrar preço, a versão sem preço passa a ser a única.

## 4. "Fin de semana: feijoada"
- Seção escura (oliva-escuro), a única do site, para marcar a virada para o fim de semana.
- Título grande "Sábado y domingo, feijoada." e lista de ingredientes e acompanhamentos com as palavras do dono [F post 28/10].
- Aviso honesto: "Cantidad limitada · sin reserva, llega temprano" [F arte].
- Recorrência "todos los fines de semana" só depois de confirmar [S7, P6]. Até lá: "Sigue @lacasabrasilcl para saber la próxima fecha".
- Foto: a original sem texto, quando o dono enviar [P2]. Até lá, tipografia grande e ilustração das folhas, sem foto com texto aplicado.

## 5. "Lo que dicen quienes ya vinieron": avaliações
- Contador animado 4,8 e 219, e uma barra de distribuição (203/7/5/0/4) desenhada em SVG [F].
- Três citações literais [F], em tipografia grande, uma por vez, com troca suave. Cada uma leva o nome e o link para o Maps. Os textos completos serão copiados com login antes de publicar.
- Nuvem de temas: açaí 24 · coxinhas 12 · música 10 · arroz 7 [F].
- CTA: "Lee las 219 reseñas en Google".

## 6. "La casa": o salão
- Composição de duas fotos com máscara de telhado: o salão com o banco de couro e os quadros [F post 05/11] e a parede com a bandeira de musgo (pedir a original [P2]).
- Texto curto com fatos: atendimento brasileiro elogiado pelos clientes (citação de Sebastián Arenas) e acessibilidade completa para cadeira de rodas [F Maps].
- Música, rodízio ou futebol só se o dono confirmar [S6, P6].

## 7. "Cómo llegar"
- Mapa estático estilizado com as cores da marca, que vira o iframe do Google ao clicar.
- Endereço, horário em tabela acessível, telefone, Instagram.
- "A pasos de Metro Baquedano": verificar a distância a pé e o status das linhas antes de publicar.
- Botões: **Abrir en Google Maps** · **Pedir a domicilio** (ficha do Maps, até o dono indicar a plataforma [P4]).

## 8. Rodapé
- Telhado grande desenhado, "La Casa Brasil · Pío Nono 262, Recoleta, Santiago", horário, telefone, Instagram, seletor de idioma.
- Razão social e RUT quando o dono enviar [P7].
- Crédito: "Sitio por Carlos Amaral". Selo 💚💛 discreto.

## Mapa de CTAs

| CTA | Destino | Onde aparece |
|---|---|---|
| Cómo llegar | Google Maps (place id) | Hero, seção 7, menu |
| Llamar / WhatsApp | `tel:+56958264404` (WhatsApp depois de P3) | Hero, seção 7, menu, botão flutuante no celular |
| Pedir a domicilio | Ficha do Maps com "Pedir online" (plataforma depois de P4) | Seção 7, menu |
| Instagram | @lacasabrasilcl | Seções 3 e 4, rodapé |
| Reseñas | Ficha do Maps, aba de avaliações | Seção 5 |
