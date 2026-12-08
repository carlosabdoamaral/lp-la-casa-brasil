# 03. Pesquisa de mercado

Feita em 2026-12-08. Cada item diz como foi verificado. Os sites premiados foram vistos pela página do Awwwards (descrição, paleta, elementos e notas do júri). Os sites em si não foram navegados.

## 1. Concorrência local (busca "restaurante brasileño" no Google Maps, centrada em Pío Nono 262)

| Restaurante | Endereço | Nota | Site próprio | Observação |
|---|---|---|---|---|
| **La Casa Brasil** | Pío Nono 262 | 4,8 (219) | Não | Melhor nota do grupo local |
| Brasur | San Antonio 434, loc. 8 | 4,5 (609) | Não encontrado na busca web | Centro, tem "Pedir online" |
| Restaurant Muqueca | Manuel Montt 1426 | 4,5 (902) | Não encontrado (só TripAdvisor e Trip.com) | Providencia, aceita reserva pelo Maps |
| Bombar, Restaurante Brasileiro | Dardignac 080 | 4,6 (29) | Não encontrado | Concorrente mais próximo em Bellavista, perfil de bar (fecha 0h) |
| Brach, Cocina Brasileña | Bucarest 87 | 4,8 (51) | Não encontrado na busca web | Pastelaria brasileira, outro perfil |
| Fogo de Chão (2 unidades) | Costanera Center e Alonso de Córdova 4355 | 4,9 (2661), só a unidade Costanera | Sim, fogodechao.com | Churrascaria de rede, preço alto. Não é o mesmo público |

Verificação: lista do Maps e uma busca web por site oficial de cada um (Brasur, Muqueca, Bombar e Brach), sem resultado. A busca web não substitui conferir a ficha de cada um no Maps, o que não foi feito. A página Santiago do Fogo de Chão foi aberta: formulário de reserva no topo, texto institucional e estacionamento. Fogo de Chão e Rubaiyat (feijoada no último sábado do mês, segundo La Tercera) disputam outra faixa de preço.

Uma ressalva: a "Como Água para Chocolate" (Bellavista), citada no blog dicaschile.com.br, não é restaurante brasileiro. Ela aparece porque tem cardápio em português para turistas brasileiros. Isso não a torna concorrente, mas confirma que o turista brasileiro em Bellavista é um público procurado (apoia S3 e S8).

**Conclusão:** nenhum dos restaurantes brasileiros casuais verificados tem site encontrável na busca. O primeiro que tiver cardápio indexável, horário, mapa e avaliações ganha a busca "comida brasileña Bellavista".

## 2. Referências de design

### Tigermilk (Awwwards Site of the Day, 30/07/2023)
- URL: https://www.awwwards.com/sites/tigermilk (por index e Jonathan Da Costa)
- Interessante porque é um restaurante latino-americano com paleta de **dois tons, creme #FCF3EA e verde profundo #0D3026**, quase a mesma lógica de La Casa Brasil (creme e oliva). Prova que duas cores bastam para um site premiado.
- Inspira: paleta curta, ilustração como camada própria da marca, transições de página com personalidade.
- Não serve: cursor de elefante e navegação lúdica demais para um restaurante de bairro que precisa converter rápido no celular.
- Adaptação: usar o telhado do logo como o "personagem" da marca, no lugar de mascote.

### Gourou Indian Food (Honorable Mention, 17/02/2026)
- URL: https://www.awwwards.com/sites/gourou-indian-food (13G, Thomas Carré)
- Interessante porque a proposta declarada é "traduzir o DNA e a atmosfera do lugar", com street food e café tradicional. É o mesmo desafio: um lugar com alma, não uma marca corporativa.
- Inspira: cardápio como peça visual, rodapé com comida, transição "festa" entre seções.
- Não serve: paleta amarelo e azul saturada e navegação incomum.
- Adaptação: rodapé com o telhado e as folhas do dono, cardápio em formato de "carta da casa".

### Da Maria (Honorable Mention, 02/04/2026)
- URL: https://www.awwwards.com/sites/da-maria (Bastian Ramoser)
- Interessante porque descreve uma "abordagem editorial e calorosa" de restaurante, com fundo quase branco (#EFF0EC) e um único acento (#DA4143). Feita com GSAP.
- Inspira: tipografia grande como imagem, um único acento de cor, modal simples de contato.
- Não serve: navegação experimental.
- Adaptação: um acento (dendê) sobre creme e oliva, e títulos em Fraunces grande no lugar de fotos genéricas.

### Fogo de Chão Santiago (concorrente com site)
- URL: https://fogodechao.com/location/santiago-chile/
- Interessante pela conversão: a ação principal (reservar) fica no topo, antes de qualquer texto.
- Não serve: visual de rede, banner de cookies pesado e formulário de reserva, que La Casa Brasil não usa na feijoada.
- Adaptação: a primeira dobra mostra "aberto agora", "cómo llegar" e o contato direto, sem rolar.

## 3. Dados de conversão em restaurantes (fontes secundárias)

- O blog da Framer e o sitebuilderreport.com (lista de 2026) repetem o mesmo ponto: a foto boa de comida pesa mais que layout inventivo. Uma estrutura simples com fotos excelentes vence uma estrutura criativa com fotos fracas. Aplicação: o site gira em torno das 3 fotos HD reais.
- Thirsty Dumpling e Ma'ono aparecem nas listas como exemplos de restaurante de bairro com pedido online fácil. Não foram abertos.

## 4. O que muda no projeto por causa desta pesquisa

1. A prova social (4,8 e 219) sobe para perto do topo, porque é a maior vantagem sobre o grupo local.
2. "Cómo llegar" e "Abierto ahora" ficam na primeira dobra, porque quem está em Bellavista decide na hora.
3. A versão em português é uma vantagem competitiva, não um extra.
4. A animação tem identidade (o telhado), mas sem navegação experimental.
