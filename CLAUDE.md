# Portfólio Cecília Bezerra — briefing do projeto

> Leia este arquivo inteiro antes de qualquer tarefa. Ele reúne decisões já tomadas com a Cecília
> (estratégia, textos, design, interações). Não reabra decisões marcadas como **decidido** sem ela pedir.
> Fale com ela em português do Brasil, de forma direta. Ela é exigente: mostre o resultado funcionando,
> teste em celular, tablet e computador antes de dizer que está pronto, e não diga "testei" sem ter testado.

## ⚠ Como trabalhar (decidido em 02/12, vale acima de tudo)

**A base é o site antigo, não uma página em branco.** A Cecília já tinha um site pronto no ChatGPT. Refazer do zero gasta tempo e tokens e corre o risco de terminar igual ou pior. O trabalho é **evoluir o que existe**, com melhorias claras e verificáveis.

1. **Monte a base primeiro.** O HTML da página inicial antiga está em `site-antigo/index-original.html`. Baixe também os arquivos que ele referencia (CSS, JS e as outras páginas, como `/trajetoria/` e `/projetos/...`) de `https://cecilia-bezerra-portfolio.ceciliabezerra0001.chatgpt.site/` para `site-antigo/`. Esse é o ponto de partida do site novo. Se algo não baixar, avise.
2. **Melhore em cima da base, item por item**, seguindo a lista "Melhorias" logo abaixo e na ordem das fases. Edite trechos; não reescreva arquivos inteiros sem necessidade. Um commit por item, com mensagem clara em português.
3. **Mantenha o que funciona.** Estrutura, componentes, estilos e interações do site antigo que não estão na lista de melhorias continuam como estão (só limpe CSS duplicado quando isso não mudar o visual).
4. **Economize.** Não refaça o que já está bom. Mostre prints só no fim de cada fase (390, 820 e 1440 px), não a cada pequena mudança. Pergunte só o que mudar o resultado, sempre com opções de múltipla escolha.
5. **Ao fim de cada fase, mostre um antes/depois** e a lista do que mudou, para ela confirmar que ficou melhor do que o anterior. Nada pode ficar pior: se uma mudança piorar algo, volte atrás.
6. **Referências de outros profissionais** (seção 12) servem só para entender princípios. Não copie layout nem texto deles.

### Melhorias, por fase

**Fase 1 · Conteúdo e posicionamento (meta: o site antigo, corrigido, no ar)**
- Primeira dobra com o novo posicionamento e os textos da seção 7 (título, subtítulo, selo "Aberta a vagas de CRM & Lifecycle", botões). Sai "Comunicação com intenção. Marketing com direção." e "Marketing • Estratégia • Conteúdo".
- Remover os 7 laboratórios demonstrativos com números inventados. No lugar, uma única seção: a régua de CRM interativa (seção 8), marcada como exemplo ilustrativo.
- Remover os filtros por área e corrigir contagens que não batem ("13 projetos" com 6 cartões).
- Ordem das seções e foco: CRM e o case do WhatsApp primeiro; SEO e conteúdo como "também faço".
- Trajetória: datas da seção 2 (meutudo desde ago/2021, cargo atual Analista de Marketing (atua também em inbound); Tumb dez/2023–set/2024 em paralelo; Vector; Contax), remover o texto técnico "meta-viewport…" que aparecia na página e cursos "a confirmar".
- Case WhatsApp: período "em menos de um ano"; frase da sexta-feira completa e com a ressalva de correlação; trocar os rótulos SEG/QUA/SEX do funil por nomes de etapas.
- E-mail ceciliabezerra01@gmail.com em todo lugar; botão de currículo único ("Baixar currículo"); tirar o link do currículo antigo até o novo ficar pronto.

**Fase 2 · Marca e visual**
- Logo animado "Cecília Be." e monograma "cb." (seção 5, "Marca"); trocar o favicon.
- Nada de serifa; destaques em Plus Jakarta Sans 800 na cor `--brand` (seção 5).
- Paleta padrão Ameixa clara; manter o seletor Dia/Noite; visitantes não trocam paleta.
- Foto em arco com anéis de vidro em órbita (já existia: refinar, não refazer).
- Menos texto por seção, mais imagens reais nos cartões; transições em degradê entre seções.
- Usar `referencias/proposta-design-mais-recente.dc.html` como guia de refinamento visual (espaçamentos, cartões com ilustração, movimento), aplicando sobre a base antiga, não substituindo ela inteira.

**Fase 3 · Interações e utilidades**
- Painel "Resumo em 30 s", palavra alternando no título, contador 20 → 90 mil, barra de progresso, régua com "Ver acontecer" (seção 8), todos respeitando `prefers-reduced-motion`.
- Responsividade e acessibilidade (seção 9).

**Fase 4 · Área de configuração (`/configuracao`)**
- O site antigo já tinha essa página, mas o login era do ChatGPT e não vai funcionar fora de lá. Reaproveite o desenho e as funções dela (paletas, Dia/Noite, espelho, editor) e troque o login (seção 11).

**Fase 5 · Publicar** no GitHub Pages, depois da aprovação dela.

---

## 1. Objetivo

Um portfólio pessoal que faça a Cecília ser chamada para entrevistas de **Analista de CRM & Lifecycle (pleno)**,
CLT, a partir de R$ 4.500 + benefícios, em Fortaleza (presencial) ou remoto.

O portfólio **não é um currículo**. Ele mostra o que ela sabe fazer e como pensa, com imagens, interação e pouco texto.
Público principal: recrutadores e gestores de CRM/growth com pouco tempo.

## 2. Posicionamento (decidido)

**Frase-mãe:** Analista de CRM & Lifecycle em fintech, com IA aplicada.

**Promessa:** transforma canais próprios (e-mail, push e WhatsApp) em cadastro, ativação e retenção, com segmentação, testes e IA.

**Diferencial:** mais de 10 anos de carreira (carteira assinada desde 2015) sempre perto do cliente: retenção, vendas, backoffice, Customer Success e, hoje, CRM.
Ela sabe por que alguém cancela, onde o cadastro trava e o que faz voltar.

### Fatos confirmados (use só estes; nunca invente números)

| Fato | Fonte |
|---|---|
| meutudo (fintech de crédito): Customer Success ago/2021–ago/2022; Redatora SEO set/2022–jul/2025; **Analista de Marketing jul/2025–atual** (atua também em inbound; em 2026, estratégias de conteúdo para link building e press release) | LinkedIn |
| Configura campanhas e jornadas de e-mail na **Insider**, com segmentação, testes A/B, ajuste de sequência e intervalos | LinkedIn |
| Acompanha aberturas, cliques, CTR, descadastros e cadastros gerados | LinkedIn |
| Testes A/B em comunicações e no blog/site (pop-ups, mensagens de saída) | LinkedIn |
| Canal de WhatsApp: **20 mil → 90 mil seguidores orgânicos em menos de 1 ano** | currículo e portfólio antigo |
| Estratégia da sexta-feira: post de sexta ficava no topo no fim de semana → mais cliques e cadastros → sexta passou a levar CTA de cadastro. **Correlação observada, não teste controlado** (dizer isso) | portfólio antigo |
| Peças do WhatsApp: Dia das Mães (160 encaminhamentos), "Boa noite, boletos pagos" (88 encaminhamentos), Dia do Trabalhador, Planilha financeira, Do WhatsApp para o e-mail, Refinanciamento, Aniversariantes | portfólio antigo |
| Skill no Claude: curadoria → calendário → copy e imagem → publicação → planilha → análise, ciclo semanal. Criada em conta corporativa à qual ela não tem mais acesso: descrever, não mostrar código | portfólio antigo |
| Podcast experimental com IA (ElevenLabs): formatos, vozes, revisão de roteiros e áudios, publicação no Spotify | LinkedIn |
| Mais de 1.000 artigos publicados no blog (600+ na página de autora) | portfólio antigo |
| Releases que viraram matéria: VEJA, Extra, Mobilidade Sampa, Amazônia Press, Economia S/A, Portal !YOBA (links na seção 7) | portfólio antigo |
| Link building: A Crítica, Jornal Contábil, Midiamax, HPG | portfólio antigo |
| Vector: backoffice (ago/2017–abr/2021) e vendas (jun/2016–jul/2017); Contax: agente de retenção (jan/2015–mar/2016) | LinkedIn |
| tumb. (escrita assim, minúscula e com ponto final): empresa de gestão de redes sociais cofundada (trabalho majoritariamente manual, com pouco uso de IA), dez/2023–set/2024, em paralelo (Tia Cuca Sobremesas, Aurora Bianca Estética) | currículo |
| Autoral: newsletter "Entre dados e decisões" no LinkedIn; 12 carrosséis no LinkedIn | portfólio antigo |
| Formação: Tecnóloga em Marketing, UNIASSELVI (abr/2024–abr/2026) | LinkedIn |
| Fortaleza/CE · inglês intermediário | currículo |

### Pendências para confirmar com a Cecília antes de publicar
- [x] **E-mail público (decidido):** ceciliabezerra01@gmail.com em todo o site, currículo e botões de contato. (ceciliabezerra0001@gmail.com é só o login do LinkedIn; não exibir.)
- [ ] Graduação concluída em abril de 2026?
- [ ] Número de WhatsApp para contato (opcional).
- [ ] Domínio próprio (ex.: ceciliabezerra.com.br) ou endereço gratuito do Netlify/GitHub Pages?

## 3. Stack e publicação

- Site estático: **HTML + CSS + JavaScript puro**, sem framework, para ela conseguir editar textos sozinha.
  Estrutura sugerida: `index.html`, `css/style.css`, `js/main.js`, `assets/img/`, `assets/curriculo.pdf`.
- Publicação gratuita: **GitHub Pages** ou **Netlify**. Ajude-a a configurar e explique cada passo em linguagem simples.
- Nada de dependência pesada. Fontes via Google Fonts. Imagens em WebP, com `width`/`height` e `loading="lazy"` (menos na primeira dobra).
- Use git desde o primeiro commit, com mensagens claras em português.

## 4. Imagens

A foto e as peças estão hospedadas no site antigo (feito no ChatGPT). Baixe para `assets/img/` e confira se abriram:

Base: `https://cecilia-bezerra-portfolio.ceciliabezerra0001.chatgpt.site/assets/`

| Arquivo | Uso |
|---|---|
| `retrato-cecilia.webp` | Foto P&B da primeira dobra (**essencial**) |
| `monograma-cb-transparente.png` | Monograma (favicon/assinatura) |
| `trabalhador.webp`, `maes.webp`, `whatsapp-boa-noite.webp`, `planilha.webp`, `whatsapp-email.webp`, `refin.webp`, `whatsapp-aniversariantes.webp`, `home-whatsapp-horizontal-v54.webp` | Peças do case WhatsApp |
| `pagina-de-autora-v17.png` | Página de autora no blog |
| `instagram-editorial-cover-v62.webp` | Redes sociais (Tumb) |
| `carrosseis/01_link_building-01.webp`, `carrosseis/07_checklist_email-01.webp`, `carrosseis/10_lembranca_de_marca-01.webp` | Carrosséis |
| `home-newsletter-horizontal-v54.webp`, `newsletter-edicao-01-v17.png` | Newsletter |
| `curriculo-cecilia-bezerra.pdf` | **Não usar** o antigo: o currículo novo será refeito (cargo atual é Analista de Marketing, não "Redatora Sênior") |

Se algum arquivo não baixar, peça à Cecília. Nunca deixe espaço vazio sem um placeholder bonito e identificado.

## 5. Design (decidido)

**Direção:** clara, clean, contínua, com **um único ponto focal** na primeira dobra (foto + título). Nada de grade de blocos soltos (ela rejeitou o "bento"). Pouco texto, bastante respiro, imagens em todas as seções.

**Por quê (dados):** a impressão estética de um site se forma em ~50 ms (Lindgaard et al., 2006) e páginas de baixa complexidade visual e estrutura familiar são julgadas mais bonitas (Tuch et al./Google Research, 2012).

### Tipografia (decidido em 02/12: **nada de serifa em lugar nenhum**)
- Uma única família: **Plus Jakarta Sans** (400–800), curva e fluida.
- Destaques (a palavra que alterna no título, "bem", "conversar") são feitos pela **cor `--brand` e peso 800**, nunca por outra fonte. Ela não gosta de serifa e quer tudo com curvatura e movimento.
- Ela também não gostou de Space Grotesk.

### Marca (decidido em 02/12) · referência: `referencias/logo-animado-aprovado.dc.html`
- **Logo animado (no site):** o texto "Cecília Bezerra" em Plus Jakarta Sans 800, com espaçamento negativo (~-0.045em). Animação **"Absorver"**: 0,7 s depois de abrir, um **ponto dourado** (`--accent`, círculo de ~0,3em) surge com crescimento suave no fim do nome; a partir de 1,3 s, as letras "z-e-r-r-a" se recolhem da **direita para a esquerda** (largura e opacidade até zero, 0,42 s cada, intervalo de 0,12 s, easing cubic-bezier(.65,0,.35,1)), e o ponto desliza junto até parar logo depois do "Be". Resultado final: **"Cecília Be."**. Para leitores de tela, o texto é sempre "Cecília Bezerra".
- **Onde roda:** ao carregar a página (nome completo no topo → "Cecília Be.") e de novo quando o menu encolhe ao rolar. Com `prefers-reduced-motion`, mostrar direto o estado final.
- **Monograma (favicon, currículo, assinatura de e-mail, avatar):** "cb" em minúsculas, Plus Jakarta Sans 800, branco, com o mesmo **ponto dourado** depois do b, dentro de um quadrado bem arredondado (raio ~33%) com gradiente `--brand` → `--brand2`. Versões: 512 px, 180 px (Apple), 32 px e 16 px (no 16 px pode ficar só o "cb", sem o ponto). Exportar em SVG e PNG.
- O **ponto dourado** é o elemento que liga logo e monograma: use-o com parcimônia em outros lugares (ex.: como marcador do cartão "90 mil"), nunca como enfeite gratuito.
- O favicon gerado a partir do monograma antigo é provisório: substitua pelo novo.

### Paletas (decidido: só a Cecília escolhe, na área de configuração; padrão = Ameixa clara)
Visitantes **não** trocam a paleta: eles só alternam **Dia/Noite**. Implementar com variáveis CSS; lembrar o modo Dia/Noite do visitante em `localStorage` (com try/catch).

| Paleta | bg | surface | ink | soft | line | tint | brand | brand2 | accent | onbrand |
|---|---|---|---|---|---|---|---|---|---|---|
| Ameixa clara (padrão) | #fbf7f9 | #ffffff | #241720 | #5f4d59 | #e9dde4 | #f4e7ee | #6b2e56 | #3d1c34 | #f2b84b | #ffffff |
| Ameixa noite | #160c14 | #221620 | #f6eef3 | #cdbac6 | #3a2a35 | #2a1b26 | #e2accb | #6b2e56 | #ffd16d | #2a1424 |
| Musgo e mel | #f6f8f6 | #ffffff | #1b2a22 | #4d5f55 | #dde6e0 | #e6eee9 | #2e4a3b | #1b2a22 | #e9b949 | #ffffff |
| Grafite e coral | #f7f7f6 | #ffffff | #1d1d1f | #56565c | #e4e4e2 | #f1ece9 | #b8462f | #5a2014 | #f2b84b | #ffffff |

Contraste mínimo 4.5:1 no texto. Teste as quatro paletas, nos modos Dia e Noite.

### Elementos de identidade que ficam
- Foto em **arco** (border-radius ~50% 50% 32% 32%) com gradiente brand→brand2 por trás e sombra suave.
- **Anel em órbita** girando devagar atrás da foto (26 s por volta).
- Brilho suave (radial com `--tint`) atrás da foto, sem caixa, se fundindo ao fundo.
- Sem "linhas" de corte de cor entre seções: transições em degradê.

## 6. Estrutura da página (uma página, com âncoras)

1. **Menu fixo** (sticky, fundo translúcido com blur): nome · O que faço · Régua de CRM · Case · Contato · botão **"Resumo em 30 s"** · seletor **Dia/Noite** em pílula · botão **"Currículo"**. No celular, links viram menu compacto; botões continuam acessíveis.
2. **Primeira dobra:** selo "Aberta a vagas de CRM & Lifecycle" · título · subtítulo · 2 botões · foto em arco + 1 cartão flutuante "Canal de WhatsApp · 90 mil seguidores".
3. **O que eu faço:** 3 cartões, cada um com ilustração de tela no topo:
   - Canais próprios que crescem (mockup de celular com post de WhatsApp).
   - Jornadas de CRM (mockup de e-mail "Falta só 1 passo" com botão "Continuar cadastro").
   - IA no dia a dia (fluxo Curadoria → Calendário → ✦ Claude → Copy + imagem → Análise).
4. **Régua de CRM interativa** (fundo `--tint`, bordas arredondadas).
5. **Case WhatsApp:** contador 20 mil → 90 mil + texto da sexta-feira + 3 peças reais em leque + link "Ler o case completo".
6. **Prova social:** "Releases que escrevi viraram matéria em" + nomes dos veículos em texto (não usar logos de terceiros).
7. **Contato:** faixa com `--brand`, "Vamos conversar?", botão de e-mail e LinkedIn.

Depois (fase 2): página do case completo do WhatsApp e galeria (e-mails, releases, carrosséis, newsletter).

## 7. Textos aprovados

- **Título:** "A mensagem certa, **[para a pessoa certa | na hora certa | pelo canal certo]**." (a expressão final inteira alterna, destacada em cor `--brand`)
- **Subtítulo:** "Sou a Cecília, analista de CRM. Desenho jornadas de e-mail, push e WhatsApp que transformam atenção em cadastro, com dados, teste e IA. Cinco anos em fintech."
- **Botões:** "Testar uma régua" · "Ver o case"
- **O que eu faço:** "Três coisas que eu entrego *bem*"
  - "Canais próprios que crescem" — "Calendário, copy e direção de arte para WhatsApp, com cada post pensado para um objetivo."
  - "Jornadas de CRM" — "Réguas de e-mail e push na Insider, com segmentação e teste A/B."
  - "IA no dia a dia" — "Uma skill no Claude que liga curadoria, produção e análise num ciclo semanal."
- **Régua:** "Escolha um momento do cliente e veja a régua que eu montaria"
- **Case:** "Seguidores orgânicos, em menos de um ano. O detalhe que virou estratégia: o post de sexta ficava no topo o fim de semana inteiro. A sexta passou a levar o convite para o cadastro."
- **Contato:** "Vamos *conversar*?"

Links dos releases:
- VEJA: https://veja.abril.com.br/economia/black-friday-leva-quase-3-em-cada-4-pessoas-a-cogitar-emprestimo/
- Extra: https://extra.globo.com/economia/noticia/2026/10/parar-de-apostar-melhorou-as-financas-de-52percent-dos-ex-jogadores-aponta-pesquisa.ghtml
- Mobilidade Sampa: https://mobilidadesampa.com.br/2026/09/motoristas-precisam-de-ate-r-30-mil-para-veiculo-novo/
- Amazônia Press: https://amazoniapress.com.br/busca-por-microcredito-em-2026-ja-cresceu-150-em-relacao-a-2025/
- Economia S/A: https://economiasa.com.br/blog/apos-divorcio-maioria-dos-jovens-aprende-a-se-virar-sozinho-financeiramente/
- Portal !YOBA: https://portalyoba.com.br/com-orcamento-apertado-busca-por-alternativas-de-credito-cresce-para-viabilizar-presentes-em-datas-sazonais/
- Newsletter: https://www.linkedin.com/newsletters/entre-dados-e-decis%C3%B5es-7518738476301824001/
- LinkedIn: https://www.linkedin.com/in/cecilia-bezerra-marketing/

## 8. Movimento e interações (cada um tem uma intenção — decidido)

| Recurso | Intenção | Detalhe |
|---|---|---|
| Palavra alternando no título | Explicar CRM numa linha | Troca a cada ~2,6 s, entrada de baixo para cima (0,5 s) |
| Entrada em sequência na 1ª dobra | Guiar o olhar: título → foto → botões | fade + subida de 22 px, atrasos 0 / .15 / .2 / .3 s |
| **"Resumo em 30 s"** | Atender o recrutador sem tempo | Painel lateral (entra da direita): 5 pontos-chave, "Copiar e-mail" com confirmação "E-mail copiado ✓", "Baixar currículo". Fecha com botão, Esc e clique fora; foco preso dentro enquanto aberto |
| Régua "▶ Ver acontecer" | Sentir o tempo passar numa jornada | Etapas acendem uma a uma a cada 1,4 s; a ativa sobe e ganha cor; as futuras ficam a 45% de opacidade; botão vira "Pausar" |
| Contador 20 → 90 mil | Sentir o crescimento | Dispara ao entrar na tela (IntersectionObserver), 1,6 s, easing cubic out, uma vez |
| Seções surgindo ao rolar | Ritmo de leitura | fade + 28 px, 0,8 s, uma vez |
| Barra de progresso no topo | Saber quanto falta | 3 px, cor `--brand` |
| Cartões sobem no hover | Mostrar o que é clicável | -6 px + sombra, 0,35 s |
| Cartão flutuante da foto | Dar vida sem distrair | Flutua 8 px, 5 s |
| Seletor Dia/Noite | Conforto de leitura | Transição suave de 0,3 s no fundo |

**Obrigatório:** com `prefers-reduced-motion: reduce`, desligar animações e mostrar o conteúdo final (palavra fixa, contador em 90, seções visíveis).

### Dados da régua interativa
- **Cadastro incompleto** (sucesso = cadastros concluídos em 7 dias): Gatilho · Saiu no passo 2 · Abandono registrado no app → +1 h · push · Continue de onde parou · Curto, sem oferta → +24 h · e-mail · O que falta e por quê · Teste A/B de assunto → +72 h · WhatsApp · Ajuda humana · Só com consentimento
- **Inativo há 30 dias** (sucesso = clientes reativados em 14 dias): Gatilho · 30 dias sem abrir · Segmento por último acesso → Dia 0 · e-mail · Uma novidade útil · Valor antes da oferta → Dia 5 · push · Oferta personalizada · Grupo controle de 10% → Dia 14 · Sai da régua · Evita cansar a base
- **Aniversário** (sucesso = cliques e encaminhamentos): 3 dias antes · Lista de brindes · Pauta por mês de nascimento → No dia · WhatsApp · Card para encaminhar · Feito para ser compartilhado → +2 dias · e-mail · Oferta do mês · Só para quem clicou → Depois · Planilha da semana · Ajusta a próxima rodada

Marcar a régua e o gráfico A/B como **exemplos ilustrativos** (não são dados reais da meutudo).

## 9. Responsividade e qualidade (critérios de aceite)

- Testar em **390 px (celular), 820 px (tablet) e 1440 px (computador)**, nas quatro paletas.
- Celular: tudo em uma coluna, título ~40 px, foto acima ou abaixo do título sem cortar, nenhum scroll horizontal.
- Tablet: cartões em 2 colunas.
- Alvos de toque ≥ 44 px; foco visível; `alt` em todas as imagens; botões são `<button>`, links são `<a>`.
- Lighthouse: Acessibilidade ≥ 95, Performance ≥ 90 no celular.
- Antes de dizer "pronto": tirar prints nas 3 larguras e mostrar para a Cecília.

## 10. Referências do site antigo (PDFs)

Os dois PDFs do portfólio feito no ChatGPT já estão em `referencias/`. **Abra os dois antes de desenhar**:
- `referencias/portfolio-antigo-pagina-inicial.pdf` (7 páginas): a página inicial antiga.
- `referencias/portfolio-antigo-configuracao.pdf` (2 páginas): a área de configuração.

### O que ela gostava e deve voltar (adaptado ao novo posicionamento)
- **Primeira dobra:** a foto P&B num recorte orgânico/arco, com **anéis finos e translúcidos em órbita** ao redor (efeito vidro, sombra suave) sobre fundo claro. É a referência visual mais importante. Ela já pediu para manter a foto e esses efeitos.
- **Menu:** (o monograma antigo não volta; à esquerda entra o logo animado da seção 5) à direita, um **seletor Dia/Noite em pílula** (☀ Dia · ☾ Noite) e o botão de menu (☰).
- **Botões em pílula** com contorno fino e texto na cor de destaque; link do LinkedIn discreto.
- **Cartões de trabalho com imagem real no topo**, rótulo pequeno em caixa alta ("EXPERIÊNCIA PROFISSIONAL · ESTRATÉGIA EDITORIAL"), título forte e um selo com o número ("20 mil → 90 mil").
- **Contato** com mini avatar e três cartões (WhatsApp, E-mail, LinkedIn) mais o botão "Baixar currículo".
- Tipografia sem serifa limpa e títulos em peso alto; acento em ferrugem/ameixa.

### O que não repetir
- O texto antigo ("Comunicação com intenção. Marketing com direção.") e o selo "Marketing • Estratégia • Conteúdo": o posicionamento agora é CRM & Lifecycle (seção 7).
- Filtros por área no topo ("Todos, CRM & Inbound, SEO & Conteúdo…"): dispersam o posicionamento.
- Os 7 "laboratórios demonstrativos" com números inventados (conversão 4,2%, R$ 18 por lead, ROAS 3,1×). Fica só a régua de CRM, marcada como exemplo.
- Excesso de texto e de cartões repetidos; contagens que não batem ("13 projetos" com 6 cartões).

## 11. Área de configuração da Cecília (`/configuracao`)

No site antigo existia uma página só para ela, com login, onde ela mudava cores e textos sem mexer no código. **Ela quer isso de volta.**

### Funções (pela ordem de prioridade)
1. **Paletas:** escolher a paleta padrão do site entre as predefinidas, ver como fica antes de aplicar, criar uma "Nova paleta" e "Personalizar selecionada" (três cores: fundo escuro, médio e destaque, com aviso se o contraste ficar abaixo de 4,5:1). 
2. **Dia/Noite:** definir o modo padrão. O visitante também pode alternar.
3. **Espelho da página:** prévia ao vivo, em tamanho de celular, com a paleta e o modo escolhidos, antes de "Aplicar ao site".
4. **Editor de conteúdo:** editar textos, imagens e links da página (título, subtítulo, cases, peças, contatos) e "Adicionar e gerenciar conteúdos" (novos cases e peças na galeria), sem tocar no código.

### Paletas do site antigo (incluir como opções, além das quatro da seção 5)
| Nome | Escura | Média | Destaque |
|---|---|---|---|
| Papel e ameixa | #352536 | #5B3E59 | #E2ACCB |
| Noite e âmbar | #141E31 | #304466 | #F1BF72 |
| Ferrugem e âmbar (a que ela usava) | #372521 | #82432F | #F4BE74 |
| Marinho e ferrugem | #182A3A | #354C66 | #FFA68F |
| Cobalto e gelo | #192344 | #304DA4 | #B6C6FF |
| Grafite e lima | #242722 | #424C32 | #D9EA9B |
| Petróleo e coral | #143033 | #255252 | #FF9E92 |

No modo Dia, essas cores são usadas sobre fundo claro (papel). No modo Noite, a escura vira o fundo. Gere as variações (`bg`, `surface`, `ink`, `soft`, `line`, `tint`) a partir das três e confira o contraste de cada uma.

### Como fazer isso num site estático e gratuito
- O site é estático, então "salvar no site" precisa gravar os dados no repositório. Guarde tudo o que é editável em arquivos de dados (por exemplo `content/site.json` para textos, cases e contatos e `content/tema.json` para paletas e modo), e faça a página ler desses arquivos.
- Para a área com login e edição, use um **CMS gratuito baseado em git**, como o **Decap CMS**, que grava direto no GitHub e funciona com Netlify ou GitHub Pages. **Pesquise e confirme a forma de login recomendada hoje** antes de configurar; não presuma.
- Se o CMS não cobrir algo (o espelho ao vivo ou o editor de paleta com checagem de contraste), crie um widget próprio nele ou uma página `/configuracao` que gere o `tema.json`.
- **A área de configuração é só da Cecília, nunca dos visitantes.** Ela exige login, não aparece no menu nem em nenhum link do site, fica fora do sitemap e leva `noindex`. Quem acessar o endereço sem login vê só a tela de entrada. Os visitantes veem apenas o resultado: o site com a paleta e o modo que ela escolheu, mais o seletor Dia/Noite. Visitantes não trocam a paleta.
- Nada de senha no código.
- Explique a ela, em linguagem simples, como entrar, editar, salvar e desfazer.

## 12. Fundamentos de design e referências (do estudo de dez/2026)

A base é o site antigo (veja "Como trabalhar", no topo). Estes princípios guiam as melhorias. Das referências de outros profissionais, use só os princípios; nada de copiar layout ou texto.

### A proposta mais recente (guia de refinamento visual, aplicado sobre a base antiga)
`referencias/proposta-design-mais-recente.dc.html` é a última versão desenhada com a Cecília, já com os ajustes que ela pediu (tema claro, ponto focal único, menos texto, movimento com intenção). Ela está num formato de componente (marcação HTML com `{{variáveis}}`, CSS no `<helmet>` e a lógica numa classe JavaScript no fim do arquivo). Leia para extrair layout, espaçamentos, CSS, textos e a lógica das interações (palavra alternando, régua com "Ver acontecer", contador, painel "Resumo em 30 s", barra de progresso). Aplique o que fizer sentido sobre a base antiga, em HTML/CSS/JS puro, sem substituir a base inteira. **Atenção:** a proposta ainda usa Instrument Serif nos destaques; troque por Plus Jakarta Sans 800 na cor `--brand` (seção 5). Outra exceção: a proposta tem um botão "Cores" para visitantes, que **saiu** (decisão posterior: visitantes só alternam Dia/Noite; a paleta é escolhida na área de configuração). Onde esta proposta e o site antigo divergirem, siga a lista de melhorias do topo; o que não estiver na lista, mantenha como no site antigo.

O que ela já rejeitou: grade de blocos soltos ("bento", achou segmentado e desconexo), fundo escuro como padrão, visual "sem graça" de relatório, Space Grotesk, excesso de texto, página sem imagens.

### Princípios (com a evidência)
1. **Primeira impressão em ~50 ms.** O julgamento estético de um site se forma em cerca de 50 milissegundos (Lindgaard et al., 2006). A primeira dobra decide se o recrutador fica.
2. **Simples e familiar vence.** Páginas de baixa complexidade visual e estrutura reconhecível são julgadas mais bonitas (Tuch et al., Google Research, 2012). Um ponto focal, hierarquia óbvia, muito respiro.
3. **O recrutador lê em segundos.** Na triagem de currículos, a primeira leitura leva em média 7,4 s (Ladders, 2018). No site, o cargo, a promessa e uma prova (90 mil) precisam estar visíveis sem rolar. O painel "Resumo em 30 s" existe por isso.
4. **Mostrar, não contar.** Os melhores portfólios de marketing mostram o trabalho em imagens e números de antes/depois, com contato sempre à mão (levantamento da Marketer Milk, 2026). Uma página basta para recrutador.
5. **Um efeito próprio torna o site memorável.** A tendência de 2026 é ter uma interação marcante e própria em vez de muitos enfeites (Webflow, tendências 2026). Aqui, esse efeito é a **régua de CRM interativa**, que prova o raciocínio dela.
6. **Tipografia com personalidade vinda do movimento.** Em vez de uma segunda fonte, a personalidade vem do logo animado, das curvas da Plus Jakarta Sans e do destaque por cor e peso. (Ela recusou serifa; decisão dela vale acima de tendência.)
7. **Movimento sempre com intenção** (seção 8) e desligado com `prefers-reduced-motion`.

### Referências de profissionais (para estudar, não copiar)
- **Corey Haines** (marketing): página simples e direta, chamada principal muito clara.
- **Pat Timmons** (marketing): cursor próprio e foto, toque humano sem perder clareza.
- **Adam Durrant** (marketing): cases apresentados com indicações e resultados.
Pesquise os sites atuais deles antes de usar como referência e descreva para a Cecília o que está aproveitando de cada um.

### Padrão de qualidade antes de mostrar qualquer coisa
- Composição equilibrada na primeira dobra, sem buracos, com a foto como protagonista.
- Escala tipográfica consistente (4 ou 5 tamanhos), alinhamentos limpos, espaçamentos múltiplos de 8.
- Cores com contraste ≥ 4,5:1 e transições em degradê entre seções, sem "linhas" de cor.
- Funciona e fica bonito em 390, 820 e 1440 px. Prints das três larguras antes de dizer que está pronto.
- Se algo parecer genérico ou "de template", refaça antes de mostrar: ela é exigente e vai perceber.

## 13. O que NÃO fazer

- Não recriar os 7 "laboratórios" do site antigo nem dados simulados apresentados como reais.
- Não transformar o site em currículo (nada de listas longas de cargos e cursos na página).
- Não usar fundo escuro como padrão.
- Não usar logos de veículos ou marcas de terceiros; nomes em texto.
- Não publicar sem a Cecília aprovar.
