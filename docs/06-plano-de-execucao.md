# 06. Plano de execução

Status: **aprovado em 2026-12-08.**

## 0. Decisões aprovadas (2026-12-08)
1. Idiomas: espanhol (`/`) e português (`/pt/`). Inglês fica fora por enquanto.
2. Contato: botão "Llamar" (`tel:`) até o dono confirmar o WhatsApp.
3. Executivo: mostrar $9.990 com validade; depois de 15/12 troca sozinho para a versão sem preço.
4. Fotos: usar as 3 fotos HD do Instagram na demonstração. As versões otimizadas ficam públicas no repositório e na URL; o site fica com `noindex`.

## 1. Resumo da empresa
Restaurante brasileiro casual em Pío Nono 262 (Bellavista, Recoleta, Santiago), aberto de terça a domingo, das 12h às 21h. Tem nota 4,8 com 219 avaliações no Google, 16,1 mil seguidores no Instagram, nenhum site e nenhum concorrente local com site. Comida caseira (parrilla, strogonoff, parmegiana), menú ejecutivo quinzenal de $9.990 e feijoada nos fins de semana, sem reserva. Detalhes no doc 01.

## 2. Identidade visual
Oliva #535A49 e creme #F8F4EB do próprio logo e das artes, acento dendê tirado da comida, serifa suave Fraunces + Figtree, traço de folhas e a manuscrita das artes do dono. Doc 02.

## 3. Conceito criativo
"A porta de casa": o telhado do logo como moldura das fotos, divisor e fio da narrativa. A página é uma visita: porta, mesa, almoço, fim de semana, vizinhos, sala e caminho.

## 4. Referências
Tigermilk (paleta de duas cores, creme e verde), Gourou (traduzir a alma do lugar), Da Maria (editorial caloroso, um acento) e Fogo de Chão Santiago (ação principal na primeira dobra). Doc 03.

## 5. Arquitetura
HTML, CSS e JS puros, com um gerador estático de 1 arquivo para es, pt e en. Sem framework e sem testes automatizados. Deploy no GitHub Pages via Actions. Doc 04.

## 6. Estrutura e organização do repositório
Pastas `content/`, `src/`, `public/`, `scripts/` e `docs/`, com originais e briefing fora do git (doc 04, seção 3).

Cabeçalho com selo de "aberto agora" e menu hambúrguer · Hero · A mesa · Almoço da quinzena · Feijoada · Avaliações · A casa · Como chegar · Rodapé. Doc 05.

## 7. Animações
Telhado se desenhando, máscara de casa que se abre, títulos por linha, contador, parallax leve nas folhas e microinterações. Tudo desligado com `prefers-reduced-motion`. Doc 02, seção 8.

## 8. Estratégia de subagentes (fase de construção)

A pesquisa e o planejamento foram feitos nesta sessão, sem subagentes, porque o brief já existia e o trabalho era sequencial. Para a construção:

| Agente | Quando | Entrega | Paralelo? |
|---|---|---|---|
| Eu (tech lead) | Marcos B a G | Base do projeto, tokens, hero, integração, revisão e deploy | — |
| `copywriter` | Marco B | `content/es.json` só com fatos do brief e do doc 01, nas regras de `copy-conversao` | Sim, com o B |
| `dev-frontend` | Marco C | Seções 2 a 8 sobre a base e os tokens que eu entregar no B | Não. Depende do B |
| `localizador` | Marco E | `pt.json` (e `en.json`, se aprovado) a partir do espanhol aprovado | Sim, com o D |
| `seo-geo` | Marco F | Metas, hreflang, JSON-LD Restaurant, sitemap, robots com `noindex` de demonstração | Sim, com o E |
| `verificador-fatos` | Antes do G | Cada frase visível nos 3 idiomas conferida contra `briefing/` | Não. É portão |
| `auditor-acessibilidade` + `auditor-performance` | Antes do G | Relatório WCAG 2.2 AA e Lighthouse mobile, rodados fora do repositório. Instrução expressa: não instalar Playwright, axe nem outra ferramenta de teste no projeto | Sim, entre si |

Não entram: `engenheiro-testes` (testes proibidos), `dev-backend` (não há formulário nem API), `analytics` (só na produção, depois do aceite) e `simulador-personas` (opcional, só se você pedir).

## 9. Marcos de execução

| Marco | Entrega | Como valido | Aprovação |
|---|---|---|---|
| **A** (este) | Pesquisa, identidade, mercado, arquitetura, estrutura, plano | Docs 01 a 06 | **Agora** |
| 5 | Repositório público `lp-la-casa-brasil` no GitHub, com a base e os docs | URL confirmada pelo `gh` | Aviso explícito |
| **B** | Base do projeto, tokens, logo SVG, cabeçalho, menu e hero completo (es) | Prévia local no navegador em 1440, 1024, 768 e 390 px, com capturas | Sim |
| **C** | Seções 2 a 8 com conteúdo real | Prévia e capturas | Sim |
| **D** | Animações e microinterações | Prévia, gravação ou capturas, e teste de movimento reduzido | Sim |
| **E** | Responsividade fina, português (e inglês), acabamento | Prévia nos 4 tamanhos e nos idiomas | Sim |
| **F** | SEO, docs 07 a 10, README, workflow de deploy | Revisão dos arquivos e relatórios dos auditores | Sim |
| **G** | Publicação no GitHub Pages (`noindex`) e inspeção do endereço real | Capturas do site no ar e console sem erros | Sim. A proposta só começa depois |

## 10. Critérios de aprovação de cada marco
1. Nenhum fato sem fonte em `briefing/`. Suposições não aparecem como fato.
2. Contraste AA em todo texto. Foco visível. Menu operável por teclado.
3. Nenhum layout espremido do desktop no celular: a composição muda.
4. Fotos só da empresa. Nada de banco de imagens.
5. Sem arquivos ou ferramentas de teste no repositório.
6. Documentação atualizada no fim de cada marco.

## 11. Decisões pedidas antes do Marco B (respondidas na seção 0)
1. **Idiomas:** espanhol e português (recomendado) ou também inglês agora?
2. **Contato no hero, enquanto o WhatsApp não é confirmado:** usar "Llamar" (`tel:`, recomendado) ou já um botão de WhatsApp para esse número?
3. **Preço do executivo ($9.990, válido até 15/12):** mostrar com a data de validade e troca automática para a versão sem preço depois de 15/12 (recomendado), ou omitir o preço desde já?
4. **Fotos do Instagram na demonstração:** usar as 3 fotos HD do dono, sabendo que as versões otimizadas ficam públicas no repositório e na URL (o `noindex` só tira do Google), ou fazer a demonstração só com tipografia e ilustração até o dono autorizar?
