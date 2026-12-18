# PRD — Product Requirements Document
## Projeto: **METACONSCIÊNCIA — A Engenharia do Teatro Social**
**Formato:** Experiência Web Interativa / Ensaio Digital Imersivo (*Awwwards SOTD / FWA Caliber*)
**Base Conceitual:** Roteiro de **CINTRA** | Apresentado por **Thiago Macedo Brasil e CINTRA**
**Versão:** 1.0 (Produção / Spec Completa de Ponta a Ponta)

---

## 1. VISÃO GERAL, TESE DO PRODUTO & CONCEITO CRIATIVO

### 1.1 O Conceito Central (*The High Concept*)
O site não é uma "página institucional sobre uma palestra". **O próprio site é o Teatro.**
Utilizando a máxima do *meio como mensagem*, a experiência coloca o visitante inicialmente na posição passiva de **espectador** (rolando uma página guiada por luzes, roteiro e direção de atenção) para, progressivamente, quebrar a quarta parede digital e revelar os mecanismos da própria interface, culminando no **despertar dentro do palco** — o clímax dedicado às conclusões finais da obra.

### 1.2 Objetivo do Produto
Apresentar de forma completa, rigorosa e sensorial toda a jornada conceitual dos 30 tópicos do roteiro *Metaconsciência: A Engenharia do Teatro Social*, preservando suas nuances epistemológicas e contextualizações (psicologia, sociologia, behaviorismo, filosofia contemplativa), enquanto **amplifica dramaticamente e interativamente os capítulos finais (Tópicos 27 a 30, Encerramento e Frase Final)** como o ponto de convergência e transformação do usuário.

### 1.3 Princípios Inegociáveis da Experiência
1. **Rigor sem Paranoia nem Misticismo Dogmático:** O site deve refletir a postura intelectual do roteiro — separar metáfora de fato científico (ex.: Jung como lente interpretativa, hipnose ≠ controle mental, observador ≠ prova metafísica).
2. **Coerência Ética da Interface:** Um site sobre manipulação e captura de atenção **não pode usar *dark patterns*** (sem pop-ups agressivos, sem contagem regressiva falsa, sem rastreamento invasivo). Quando o site direcionar a atenção do usuário, ele o fará *conscientemente* para depois revelar o truque.
3. **Agência Progressiva:** No início, a interface conduz o usuário. No final, o usuário assume controle das camadas visuais, da própria narrativa e do "palco".

### 1.4 Público-Alvo
• Curadores de design digital, entusiastas de ensaios interativos e tecnologia criativa.
• Pessoas interessadas em psicologia, comportamento humano, comunicação, sociologia, filosofia prática e autoconhecimento crítico.
• Participantes, organizadores de eventos e contratantes potenciais da palestra de Thiago Macedo Brasil e CINTRA.

---

## 2. DIREÇÃO DE ARTE & DESIGN SYSTEM (DO MACRO AO MICRO)

### 2.1 Metáfora Visual: *Do Véu à Arquitetura Exposta*
A estética evolui junto com a jornada alquímica descrita no roteiro (**Nigredo → Albedo → Rubedo → Palco Lúcido**):
• **Início (O Véu / Nigredo):** Escuridão teatral profunda, feixes de luz volumétricos (*spotlights*), texturas de tecido translúcido em WebGL, alto contraste e mistério controlado.
• **Meio (A Engenharia / Albedo):** Clareza estrutural. Surgem linhas de *grid* arquitetônicas, diagramas esquemáticos, tipografia técnica monoespaçada e transparência de dados.
• **Clímax & Conclusões Finais (A Síntese / Rubedo & Luz Plena):** O escuro não "vence" nem é destruído; as luzes de serviço do teatro se acendem. O usuário vê os bastidores do palco digital (coordenadas, camadas Z, *wireframes* suaves) integrados com elegância editorial quente (dourado envelhecido e carmesim contido), simbolizando **acordar dentro do teatro**.

### 2.2 Paleta de Cores (Design Tokens)
```css
:root {
  /* Fundos - Progressão Teatral */
  --bg-obsidian: #070709;       /* Escuridão de plateia / Abertura */
  --bg-stage-void: #0D0E12;     /* Palco em penumbra */
  --bg-albedo-paper: #EAE6DF;   /* Ato da Clarificação / Contraste Editorial */
  --bg-charcoal-grid: #15171E;  /* Superfícies de diagramas */

  /* Textos */
  --text-bone: #F4F1EA;         /* Texto primário em fundo escuro */
  --text-ash: #9A9893;          /* Textos secundários e notas */
  --text-ink: #111114;          /* Texto primário em modo Albedo */

  /* Acentos Conceituais */
  --accent-spotlight: #D8B467;  /* Luz de palco / Chave de Salomão / Alquimia */
  --accent-rubedo: #B83B35;     /* Emoção, Sombra, Impulso, Rubedo */
  --accent-epistemic: #5C899D;  /* Selo de "Lente / Contextualização Científica" */

  /* Bordas e Guias (Arquitetura do Teatro) */
  --line-ghost: rgba(244, 241, 234, 0.12);
  --line-active: rgba(216, 180, 103, 0.55);
}
```

### 2.3 Sistema Tipográfico
A tipografia carrega a dualidade **Humano/Narrativo vs. Mecanismo/Engenharia**:
1. **Display Editorial (Voz da Consciência & Títulos):** *Cormorant Garamond* ou *Instrument Serif* (Itálico expressivo para perguntas reflexivas e frases de impacto).
2. **Corpo & Leitura Longa (Clareza Cognitiva):** *Inter* ou *Neue Haas Grotesk* (alta legibilidade, kerning preciso).
3. **Mecânica & Metadados (Engenharia do Roteiro):** *JetBrains Mono* ou *Space Mono* (para sequências `Atenção → Interpretação → Emoção`, rótulos de atos, timestamps e tags epistemológicas).

### 2.4 Micro-Design: O Cursor "Lente do Observador" & O Selo de Lente Epistemológica
• **Cursor Customizado (Desktop):** Um anel minimalista sutil que muda de estado:
  * Em áreas de texto comum: discreto ponto de luz (*foco de atenção*).
  * Sobre termos-chave (ex.: *Hipnose, Jung, Skinner, Lei Hermética, Frankl, Observador*): expande exibindo `[ + LENTE ]`, indicando que há uma **Contextualização de Rigor** disponível.
• **Componente `&amp;lt;EpistemicLens />`:** Como o roteiro possui blocos explícitos de *Contextualização* (páginas 2, 3, 4, 5 e 6), em vez de quebrarem o ritmo poético como notas de rodapé chatas, eles ganham um **botão/drawer lateral interativo elegante** com tag azul-ardósia (`LENTE INTERPRETATIVA` vs. `EVIDÊNCIA EMPÍRICA`). Isso preserva 100% da integridade intelectual dos autores.

---

## 3. ARQUITETURA DE INFORMAÇÃO & MACRO-ESTRUTURA (5 ATOS)

Para dar fluidez cinematográfica aos 30 tópicos sem torná-los uma lista cansativa, o site é estruturado em **1 Prólogo + 5 Atos Progressivos**, com peso crescente para os **Atos IV e V (Foco Extra nas Conclusões Finais)**:

| Ato | Título na Experiência | Tópicos do PDF Cobertos | Clima & Mecânica Dominante | Peso na Experiência |
| :--- | :--- | :--- | :--- | :--- |
| **00** | **O Convite (Prólogo)** | Abertura + Visão Geral | Quebra da 4ª parede. Abertura de cortina em WebGL. | 8% |
| **I** | **Os Véus da Percepção** | 1 a 5 (Hipnose, Persuasão, Atenção, Linguagem, Metaconsciência) | O site "manipula" suavemente a atenção do usuário e revela como fez. | 17% |
| **II** | **A Engenharia do Personagem** | 6 a 12 (Teatro Social, Chave, Correspondência, Roteiro, Jung, Persona, Desejo/Medo) | Construção de camadas. Diagramas interativos de papel social. | 18% |
| **III** | **O Automatismo & A Sombra** | 13 a 26 (Skinner, Jogos, Condicionamento, Pausa, Identidade, Sombra, Projeção, Ego, Observador, Pandora, Ego Espiritual, Alquimia, Fênix) | Fricção, pausa temporal, espelho de projeção e transição Nigredo→Rubedo. | 22% |
| **IV** | **A Grande Inversão & Síntese** *(FOCO EXTRA)* | 27, 28 e 29 (A Verdadeira Chave, A Grande Inversão, A Grande Síntese) | **Inversão física de layout/perspectiva** + Motor Interativo do Ciclo Externo↔Interno. | **17%** |
| **V** | **O Despertar no Palco** *(CLÍMAX / FOCO EXTRA)* | 30, Encerramento & Frase Final | **As 8 Perguntas Finais**, acendimento das luzes do teatro digital, revelação do "código do palco" e Manifesto de Saída. | **18%** |

　 **Navegação Global ("O Mapa do Roteiro"):** A qualquer momento, um ícone discreto no topo direito (`ROTEIRO [ 00 — 30 ]`) abre um *overlay* em tela cheia com os 30 capítulos mapeados em constelação/índice, permitindo saltar diretamente para qualquer conceito ou ativar o **"Modo Estudo / Texto Integral"**.

---

## 4. ESPECIFICAÇÃO DETALHADA SEÇÃO POR SEÇÃO (UX, INTERAÇÕES & CONTEÚDO)

### PRÓLOGO — O CONVITE PARA REMOVER OS VÉUS
• **Experiência de Entrada (Preloader Conceitual):**
  * Tela preta. Texto central digitado suavemente: *"As luzes estão acesas. Existe um palco. Existem personagens. Existem regras."*
  * Um único botão sem pressa: `[ ENTRAR NA PLATEIA ]` (também habilita opcionalmente o *Áudio Generativo Ambiente*).
  * Ao clicar, um *shader* de cortina/véu translúcido se abre com o movimento do mouse ou scroll.
• **Revelação Inicial (Scroll):**
  * O usuário lê: *"Agora imagine que, depois de assistir à peça durante anos, você descobre uma coisa:"*
  * Pausa dramática no scroll (*pin* via GSAP). As letras se rearranjam em escala monumental: **“VOCÊ TAMBÉM ESTÁ NO PALCO.”**
  * Subtítulo: *"Não é sobre quem está manipulando quem. É sobre que partes do roteiro você aprendeu a representar sem perceber."*
  * Exibição do mantra guia em barra horizontal fixa sutil: `VER O INVISÍVEL · QUESTIONAR O AUTOMÁTICO · RECONHECER OS MECANISMOS · INTEGRAR · ESCOLHER`.

---

### ATO I — OS VÉUS DA PERCEPÇÃO (Tópicos 1–5)
*Objetivo UX: Fazer o usuário **sentir** a captura de atenção e o enquadramento linguístico na prática.*

1. **Tópico 1 (Hipnose — O Primeiro Véu):**
   * Um feixe de luz segue o cursor. Enquanto tudo ao redor fica escuro, apenas onde o usuário olha ganha nitidez.
   * Texto central: *"Influenciar a experiência de alguém não significa possuir controle absoluto sobre essa pessoa."*
   * **Badge `[ + LENTE: PESQUISA EM HIPNOSE ]`:** Abre o texto completo diferenciando hipnose clínica/experimental de "controle mental".
2. **Tópico 2 (Persuasão, Manipulação e Propaganda):**
   * Cartões comparativos em *split-view* interativo. Ao passar o mouse sobre um mesmo fato neutro (ex.: *"Um projeto atrasou"*), três filtros alteram a cor e o subtexto mostrando como Persuasão, Manipulação e Propaganda constroem significados distintos.
3. **Tópico 3 (A Atenção — A Primeira Porta):**
   * **Micro-interação "O Sequestro Sutíl":** Um elemento vermelho pulsante aparece propositalmente no canto da tela desviando o olho do texto principal. Assim que o olho/cursor vai até lá, o elemento congela e exibe a pergunta-chave do roteiro: **“Quem está escolhendo aquilo para o qual eu estou olhando?”**
   * Fluxo horizontal interativo: `Atenção → Interpretação → Emoção → Significado → Decisão → Comportamento`. Clicar em cada nó expande sua definição.
4. **Tópico 4 (A Linguagem como Organizadora da Experiência):**
   * **Interruptor Semântico (*Framing Toggle*):** O usuário arrasta um *slider* entre duas frases sobre o mesmo evento:
     * Estado A: *"Ele cometeu um erro."* (Visual aberto, analítico, azulado).
     * Estado B: *"Ele é um fracasso."* (Visual fechado, pesado, borda vermelha, rótulo fixo).
   * Pílulas clicáveis de rótulos sociais: `Certo` / `Errado` / `Herói` / `Vilão` / `Vítima` / `Vencedor` — mostrando como palavras moldam relevância.
5. **Tópico 5 (Metaconsciência):**
   * **Escala de Distanciamento Cognitivo (3 Níveis de Zoom no Scroll):**
     * *Zoom 100% (Fusão):* `"Estou com raiva."` (Texto ocupa a tela toda, vibrando levemente).
     * *Zoom 60% (Observação):* `"Percebo que estou com raiva."` (O texto recua dentro de uma moldura).
     * *Zoom 20% (Metaconsciência):* `"Percebo que estou percebendo minha raiva e observando a história que minha mente constrói para justificá-la."`
   * Aforismos em destaque: `Pensamento ≠ Crença` · `Emoção ≠ Ação` · `Impulso ≠ Decisão`.

---

### ATO II — A ENGENHARIA DO TEATRO & DO PERSONAGEM (Tópicos 6–12)
*Objetivo UX: Mostrar a construção em camadas do "Eu Social".*

6. **Tópico 6 & 7 (O Teatro Social & A Chave de Salomão):**
   * Visualização em **Camadas Isométricas (3D/CSS Perspective)** mostrando o palco: *Cultura, Família, Linguagem, Instituições, Tecnologia, Plateia, Figurino*.
   * Referência explícita em Lente: **Erving Goffman** (*A Representação do Eu na Vida Cotidiana*).
   * **A Chave de Salomão:** Uma chave geométrica minimalista em SVG acompanha o scroll como metáfora de abertura de estruturas fechadas (*Conhecimento, Pergunta, Percepção*).
7. **Tópico 8 & 9 (Segunda Lei Hermética & Quem Escreve o Roteiro?):**
   * **Espelho Vertical Simétrico:** Acima da linha do horizonte: `SOCIEDADE: Narrativa → Emoção Coletiva → Comportamento Coletivo`. Abaixo: `INDIVÍDUO: Pensamento → Emoção → Comportamento`. Com a nota clara: *"Formulação metafórica/hermética, não lei científica."*
   * Nuvem de camadas formativas da infância (vínculo, escola, religião, mídia, mercado).
8. **Tópico 10 (Arquétipo, Mito, Símbolo e Ritual — Lente Junguiana):**
   * **Esteira Cronológica Interativa em 7 Estágios:**
     `Arquétipo (modelo) → Mito (narrativa) → Símbolo (condensação) → Ritual (repetição) → Norma (expectativa) → Persona (papel) → Identidade ("Eu sou isso")`.
   * *Nota de Rigor visível:* Lente interpretativa de Carl Gustav Jung, não prova de entidades científicas literais.
9. **Tópico 11 & 12 (A Persona & Desejo/Medo como Motor):**
   * **Máscara Deslizante:** Interface mostra diversos papéis (`Pai, Mãe, Líder, Amigo, Profissional`). Funcional enquanto interface; aprisionante quando fundida ao ser.
   * **Balança Dinâmica:** Dois polos que movem o personagem na tela: **Desejos** (*Pertencimento, Amor, Status, Liberdade, Sentido*) vs. **Medos** (*Rejeição, Abandono, Vergonha, Exclusão*).

---

### ATO III — CONDICIONAMENTO, PAUSA & ALQUIMIA INTERIOR (Tópicos 13–26)
*Objetivo UX: Introduzir fricção consciente, desmontar automatismos e atravessar a sombra sem moralismo.*

10. **Tópicos 13, 14 & 15 (Recompensa, Jogos Psicológicos, Condicionamento):**
    * **Ciclo de Skinner Interativo:** `Comportamento → Recompensa → Repetição → Hábito → Identidade ("Eu faço" → "Eu sou")`.
    * **Triângulos/Pares de Jogos Psicológicos:** `Salvador ↔ Vítima`, `Acusador ↔ Defensor`, `Dominador ↔ Submisso`. Ao clicar em um polo, a interface mostra como ele automaticamente puxa o polo oposto na relação.
11. **Tópicos 16 & 17 (O Intervalo entre Estímulo e Resposta):**
    * **Experimento Interativo "A Pausa" (Hold-to-Respond):**
      * Um estímulo visual súbito aparece ("Ameaça / Crítica"). Um botão `[ REAGIR AGORA ]` tenta induzir o clique rápido.
      * Se o usuário **segurar a barra de espaço ou esperar 3 segundos sem clicar**, o tempo da tela desacelera e abre-se uma fenda luminosa: **O Intervalo.**
      * Aparecem as 4 perguntas da pausa: *"Estou sentindo raiva." → "Estou interpretando como ameaça." → "Meu impulso é reagir." → "Preciso reagir?"*
      * Badge `[ + LENTE: NOTA SOBRE AUTORIA (VIKTOR FRANKL) ]` com a contextualização exata do PDF.
12. **Tópicos 18, 19 & 20 (Identidade, A Sombra & Projeção):**
    * **A Sombra (Transição Estética Escura):** Não é "maldade". Cartões flutuantes em penumbra revelam qualidades reprimidas pelo papel social: *Agressividade, Ambição, Vulnerabilidade, Criatividade, Sexualidade, Coragem, Espontaneidade*. Pergunta: *"O que existe em mim que ainda não consigo olhar sem julgamento?"*
    * **Projeção (Efeito de Refração):** O texto reflete distorcido em um plano de vidro. Aviso epistemológico direto: *"Nem toda crítica é projeção. Nem todo incômodo revela algo reprimido."* Pergunta metaconsciente: **"Por que isso me afeta dessa maneira?"**
13. **Tópicos 21, 22, 23 & 24 (Morte do Ego, O Observador, Pandora & A Armadilha do Ego Espiritual):**
    * **O Observador + Nota de Ceticismo Saudável:** Experiência contemplativa demonstrada visualmente, acompanhada do rigor do texto: *"Sentir-se como testemunha não constitui, por si só, prova científica de consciência metafísica independente do cérebro."*
    * **A Caixa de Pandora:** Um cubo minimalista que o usuário abre revelando palavras cruas (*Vaidade, Autoengano, Insegurança, Contradição*) sob o lema: *"Observar sem condenar."*
    * **ALERTA CRÍTICO DE DESIGN — A Armadilha do Ego Espiritual (Tópico 24):** Um *glitch* elegante interrompe a estética "iluminada" caso pareça grandiosa demais. Mostra a troca de máscara: de `"Sou superior porque tenho dinheiro"` para `"Sou superior porque despertei"` (**Persona: "O Desperto"**). Surge o antídoto em destaque: **“Talvez eu esteja enganado.”**
14. **Tópicos 25 & 26 (Alquimia Interior & A Fênix):**
    * Transição de cor contínua durante o scroll em 3 atos cromáticos:
      * **NIGREDO** (Preto carvão: Dissolução e confronto)
      * **ALBEDO** (Cinza-prata/Marfim: Clarificação e separação)
      * **RUBEDO** (Carmesim & Ouro: Integração e transformação — *usar o personagem sem confundi-lo com a totalidade*).
    * A Fênix aparece não como ave clichê, mas como geometria sagrada regenerativa de linhas que se desfazem e se reorganizam em uma nova forma.

---

### ATO IV — A GRANDE INVERSÃO & A GRANDE SÍNTESE (Tópicos 27, 28 e 29) ★ **[FOCO EXTRA]**
*Aqui o site muda de tom: deixa de ser uma jornada explicativa e passa a confrontar e devolver o poder ao visitante.*

15. **Tópico 27 — A Verdadeira Chave:**
    * Desconstrução da busca fixa por "quem eu sou" para **como eu construo o que chamo de eu**.
    * Grade tipográfica limpa com as **9 Perguntas de Engenharia Interna**: *Como penso? Como desejo? Como temo? Como interpreto? Como reajo? Que papel estou desempenhando? O que estou tentando proteger? O que estou tentando provar? Estou escolhendo ou apenas repetindo?*

16. **Tópico 28 — A GRANDE INVERSÃO (Momento de Ruptura Visual):**
    * **Interação Signature (The Flip):** No topo da seção, lê-se a pergunta inicial do Ato I em estilo inquisitivo: **“Quem está manipulando o teatro?”**
    * Ao rolar ou clicar no gatilho central, **a câmera e a perspectiva da página sofrem uma inversão literal (rotação suave de eixo Z/perspectiva de plateia para dentro do palco)** — o holofote que apontava para "fora" vira 180° e ilumina o espaço do espectador, revelando a nova pergunta em tipografia monumental:
      > **“QUE PARTES DO TEATRO EU MESMO CONTINUO ALIMENTANDO?”**
    * Texto de acolhimento (anti-culpa): *"Isso não significa culpar o indivíduo; significa devolver-lhe agência."*
    * **Os 4 Papéis Simultâneos (Tabs/Cards Interativos):** O usuário percebe que é ao mesmo tempo:
      1. `ATOR` (quem executa o gesto)
      2. `ESPECTADOR` (quem observa)
      3. `COAUTOR` (quem reescreve pela repetição ou ruptura)
      4. `PORTADOR DA CHAVE` (quem pausa e questiona)

17. **Tópico 29 — A GRANDE SÍNTESE (O Simulador Sistêmico Vivo):**
    * Um **Diagrama Orbital Interativo em Canvas/SVG** conectando os três anéis do roteiro em movimento perpétuo:
      * **Anel Externo:** `Sociedade → Cultura → Linguagem → Narrativa → Norma → Papel Social`
      * **Anel Interno:** `Experiência → Interpretação → Crença → Identidade → Desejo/Medo → Comportamento`
      * **Elo do Ciclo:** `Comportamento → Repetição → Hábito → Relação → Grupo → Cultura → Sociedade`
    * **Interatividade:** O usuário pode clicar em **qualquer nó** (ex.: *Linguagem* ou *Hábito*) ou clicar em `[ INTERROMPER NO CICLO ]` para simular o efeito dominó da Metaconsciência: ao pausar um comportamento automático no anel interno, as linhas de conexão mudam de cor (de automático/cinza para consciente/dourado), demonstrando visualmente como a mudança individual reverbera na reconstrução da cultura.

---

### ATO V — O DESPERTAR DENTRO DO PALCO & AS CONCLUSÕES FINAIS (Tópico 30, Encerramento & Frase Final) ★ **[CLÍMAX ABSOLUTO / FOCO EXTRA]**

18. **Tópico 30 — A PERGUNTA FINAL (Ferramenta Interativa de Auto-Investigação):**
    * Em vez de um simples texto estático, as perguntas finais do roteiro tornam-se um **Espelho Metaconsciente Interativo (100% privado, processamento local no browser, zero coleta de dados)**:
    * O usuário é convidado a escolher um papel ou incômodo cotidiano (ex.: *"Estou reagindo no automático em uma discussão"* ou *"Sinto necessidade de aprovação"*) e percorrer, passo a passo, as **8 Perguntas Finais**:
      1. *O que está acontecendo em mim?*
      2. *Como estou interpretando isso?*
      3. *Qual parte de mim está falando?*
      4. *Que medo ou desejo está participando?*
      5. *Qual papel estou desempenhando?*
      6. *Essa reação é escolha ou automatismo?*
      7. *Essa crença foi escolhida ou herdada?*
      8. *Preciso continuar representando esse papel?*
    * Ao final dos passos, o usuário pode gerar um **"Cartão de Lucidez" (exportável como imagem minimalista local)** contendo apenas as perguntas-chave selecionadas — sem diagnósticos prontos, honrando a proposta de manter a coragem de perguntar.

19. **ENCERRAMENTO — A REMOÇÃO DOS VÉUS (O Palco Iluminado):**
    * **Virada Cênica Final:** Todos os véus escuros e efeitos de neblina somem. As "luzes de trabalho" do teatro se acendem em um tom quente e cristalino. Pela primeira vez, o usuário vê **as bordas estruturais reais da página** (coordenadas de grid visíveis, indicadores sutis de layout, o mecanismo do site exposto com elegância arquitetônica).
    * **O Manifesto Final (Leitura Cadenciada):**
      > *"Talvez a verdadeira liberdade não seja sair do teatro. Talvez seja acordar dentro dele. Não precisamos destruir todas as instituições, rejeitar todos os papéis, desconfiar de todas as pessoas ou transformar o mundo em uma conspiração. Precisamos aprender a enxergar o mecanismo enquanto participamos dele."*
    * **Bloco Simétrico de Dualidades (Layout em Duas Colunas Espelhadas):**
      * `O palco está fora.` ↔ `Mas também está dentro.`
      * `O roteiro está na sociedade.` ↔ `Mas também está na mente.`
      * `A máscara está no rosto.` ↔ `Mas também pode estar na identidade.`
      * **Centro Unificador:** *“E a chave talvez sempre tenha estado na capacidade de observar.”*

20. **FRASE FINAL & FECHAMENTO DE ASSINATURA:**
    * Tipografia colossal de encerramento, com silêncio visual absoluto ao redor:
      > **“O maior véu não é aquilo que escondem de nós. É aquilo que repetimos tantas vezes que deixamos de perceber que aprendemos.”**
    * Síntese dos 4 verbos-guia em botões/âncoras que resumem a prática diária:
      1. *Ver o pensamento sem ser obrigado a obedecê-lo;*
      2. *Sentir a emoção sem ser obrigado a agir por ela;*
      3. *Reconhecer a persona sem confundi-la com o ser;*
      4. *Perceber o roteiro sem esquecer que também participamos da escrita.*
    * Chamada Final em caixa alta espaçada:
      `VER O INVISÍVEL · QUESTIONAR O AUTOMÁTICO · RECONHECER OS MECANISMOS · INTEGRAR AQUILO QUE FOI REJEITADO · E ENTÃO ESCOLHER.`
    * **Citação de Encerramento & Créditos Oficiais:**
      * *"O palco está dentro do ator. E o palco também é reconstruído pelos atores."*
      * *"Remover os véus não significa descobrir todas as respostas. Significa adquirir coragem para continuar perguntando."*
      * Assinatura: **METACONSCIÊNCIA — A Engenharia do Teatro Social** · Roteiro de **CINTRA** · Apresentado por **Thiago Macedo Brasil e CINTRA**.
    * **Footer Utilitário Discreto:**
      * `[ REINICIAR JORNADA COM LUZES ACESAS ]` (permite navegar o site todo desde o início já vendo os bastidores/linhas de código visual!)
      * `[ BAIXAR SÍNTESE / ROTEIRO ]`
      * `[ CONTATO / LEVAR ESTA PALESTRA ]`

---

## 5. ENGENHARIA DE ANIMAÇÃO, WEBGL & SOUND DESIGN

### 5.1 Coreografia de Scroll e Movimento
• **Smooth Scroll:** `Lenis` configurado com *lerp* suave (`0.085`) para dar sensação de "peso teatral" sem parecer lento.
• **Timeline Master:** `GSAP + ScrollTrigger` com *pinning* estratégico apenas nos 3 pontos de virada emocional:
  1. `"Você também está no palco"` (Prólogo)
  2. `"O Intervalo entre Estímulo e Resposta"` (Ato III)
  3. `"A Grande Inversão"` (Ato IV)

### 5.2 Camada WebGL (React Three Fiber / Custom GLSL)
Um único `&amp;lt;Canvas>` fixo em *background* (`z-index: 0`, `pointer-events: none`) que recebe *uniforms* do progresso do scroll (`uProgress`, `uMouse`, `uActState`):
1. **Shader 1 (Abertura & Ato I):** Malha fluida sutil de tecido/véu reagindo ao cursor com iluminação direcional (*spotlight cone*).
2. **Shader 2 (Ato III - Sombra/Projeção):** Distorção sutil de refração e partículas de poeira em suspensão iluminadas por feixe diagonal.
3. **Shader 3 (Ato IV & V - Grande Síntese & Palco Lúcido):** As partículas dispersas convergem para geometria organizada (os 3 anéis da Síntese) e, no Ato V, o shader suaviza para uma grade arquitetônica limpa e luminosa.

### 5.3 Sound Design Generativo (Opt-in via Botão `[ SOM: OFF/ON ]`)
• Desenvolvido com **Web Audio API / Tone.js** (zero arquivos MP3 pesados):
  * *Ato I–II:* Drone grave sutil (55Hz–110Hz) criando ambiência de teatro fechado.
  * *Ato III (A Pausa):* Silêncio abrupto ao segurar o botão de pausa, restando apenas um pulso cardíaco mínimo.
  * *Ato IV (Inversão):* Filtro passa-alta abrindo gradualmente (sensação acústica de cortina subindo).
  * *Ato V (Luz Plena):* Acorde harmônico aberto e cristalino em frequência limpa, acompanhado de micro-cliques táteis suaves ao interagir com as 8 Perguntas Finais.

---

## 6. ARQUITETURA TÉCNICA, PERFORMANCE & STACK

### 6.1 Stack Recomendada
• **Framework:** Next.js 15+ (App Router, Static Site Generation / Edge Caching para TTFB &amp;lt; 100ms).
• **Linguagem:** TypeScript estrito.
• **Estilização:** Tailwind CSS v4 + CSS Variables para troca dinâmica de temas (`Nigredo / Albedo / Rubedo / Lúcido`).
• **3D / Shaders:** Three.js + React Three Fiber (`@react-three/fiber`) + `@react-three/drei`.
• **Animação:** GSAP (ScrollTrigger, SplitText) + Lenis.
• **Ícones/Diagramas:** SVG customizado controlado por código (nada de PNGs pesados para diagramas).

### 6.2 Estrutura de Diretórios Sugerida
```text
src/
├── app/
│   ├── layout.tsx              # Fontes, Metadata SEO/OG, LenisProvider
│   └── page.tsx                # Orquestrador dos 5 Atos
├── components/
│   ├── canvas/                 # Cena WebGL única + Shaders GLSL
│   ├── core/                   # EpistemicLens, CustomCursor, AudioController, MapOverlay
│   ├── acts/
│   │   ├── Act00Prologue.tsx
│   │   ├── Act01Veils.tsx
│   │   ├── Act02SocialTheater.tsx
│   │   ├── Act03ConditioningShadow.tsx
│   │   ├── Act04InversionSynthesis.tsx  # Foco Extra
│   │   └── Act05AwakeningFinale.tsx     # Foco Extra / Clímax
│   └── interactive/
│       ├── AttentionHijack.tsx
│       ├── FramingToggle.tsx
│       ├── StimulusResponsePause.tsx
│       ├── GrandSynthesisDiagram.tsx
│       └── FinalQuestionsMirror.tsx
├── data/
│   └── scriptContent.ts        # Fonte única de verdade com os 30 tópicos + contextualizações
└── styles/
    └── tokens.css              # Sistema cromático alquímico
```

### 6.3 Metas de Performance & Qualidade (Core Web Vitals)
• **LCP (Largest Contentful Paint):** &amp;lt; 1.8s (Prólogo carrega em HTML/CSS puro antes de hidratar o WebGL pesado).
• **CLS (Cumulative Layout Shift):** 0.00.
• **FPS Target:** 60fps constantes em desktop; fallback automático de *DPR* (Device Pixel Ratio máximo `1.5`) e redução de partículas em GPUs integradas/mobile.
• **Bundle Budget:** Lazy loading para os módulos interativos dos Atos III, IV e V via `next/dynamic`.

---

## 7. ACESSIBILIDADE, RESPONSIVIDADE & PRIVACIDADE

### 7.1 Experiência Mobile-First Real (Não Apenas "Encolhida")
• Em *touchscreens* (sem hover/mouse):
  * O *spotlight* de atenção segue a posição do dedo ou o centro vertical de leitura.
  * A interação **"O Intervalo" (Ato III)** funciona com *Touch & Hold*.
  * O **Diagrama da Grande Síntese (Ato IV)** adapta os três anéis concêntricos para um formato vertical interativo conectável por toque, mantendo 100% da clareza.
  * Os blocos `[ + LENTE ]` abrem como *Bottom Sheets* nativos confortáveis para o polegar.

### 7.2 Acessibilidade Inclusiva (WCAG 2.1 AA)
• **`prefers-reduced-motion`:** Se ativado no OS do usuário, desativa o *pinning* agressivo, substitui rotações 3D da *Grande Inversão* por *cross-fade* limpo e reduz o shader de background a gradientes estáticos elegantes.
• **Navegação por Teclado & Leitores de Tela:** Toda a experiência pode ser percorrida via `Tab` / `Enter` / Setas. O `&amp;lt;Canvas>` possui `aria-hidden="true"`, enquanto toda a dramaturgia textual e os controles das interações possuem estrutura semântica rigorosa (`&amp;lt;main>`, `&amp;lt;section>`, `aria-live` para mudanças de estado nos simuladores).
• **Contraste:** Relação mínima de `4.5:1` garantida em todos os textos de leitura, inclusive durante transições de fundo.

### 7.3 Política de Privacidade Radical ("Zero Vigilância")
Coerente com a crítica à captura de atenção e manipulação:
• **Zero cookies de rastreamento publicitário ou pixels de terceiros.**
• A ferramenta interativa das **8 Perguntas Finais (Ato V)** roda **100% em memória local do navegador** (`React State`). Nenhuma reflexão escrita ou selecionada pelo visitante é enviada a servidores. Um selo discreto informa isso ao usuário: *`[ PROCESSAMENTO LOCAL · SEUS PENSAMENTOS NÃO SAEM DESTE DISPOSITIVO ]`*.

---

## 8. CRITÉRIOS DE ACEITE & CHECKLIST AWWWARDS (SOTD)

Antes do lançamento (*Go-Live*), o produto deve passar por validação rigorosa nas 4 dimensões de avaliação Awwwards:

1. **Design (Meta ≥ 8.5/10):**
   * [ ] A transição cromática *Nigredo → Albedo → Rubedo → Palco Lúcido* é imperceptivelmente fluida no scroll?
   * [ ] A tipografia possui hierarquia inconfundível entre poesia reflexiva, dado técnico e nota epistemológica?
   * [ ] O modo "Luzes Acesas" no Ato V transforma esteticamente o layout sem parecer um bug ou site quebrado?
2. **Usability (Meta ≥ 8.5/10):**
   * [ ] O visitante consegue ler todos os 30 pontos sem se perder ou ficar preso em animações lentas?
   * [ ] O índice `[ ROTEIRO 00–30 ]` permite acesso imediato a qualquer capítulo e retorno ao ponto exato?
   * [ ] Mobile mantém fluidez total nas interações da *Pausa*, *Grande Síntese* e *8 Perguntas Finais*?
3. **Creativity (Meta ≥ 9.0/10):**
   * [ ] O site **executa na interface** o que prega no texto (captura de atenção revelada, pausa forçada voluntária, inversão de perspectiva no Ato IV, revelação do próprio "palco HTML/Grid" no Ato V)?
   * [ ] O recurso `"Reiniciar Jornada com Luzes Acesas"` entrega valor real de re-exploração?
4. **Content (Meta ≥ 9.0/10):**
   * [ ] Todas as contextualizações de rigor (hipnose, Goffman, Jung, Skinner, Frankl, Lei Hermética, Observador) estão fiéis ao PDF original?
   * [ ] As conclusões finais (Tópicos 27–30, Encerramento e Frase Final) entregam o clímax emocional e intelectual com o destaque máximo solicitado?
   * [ ] Créditos a **CINTRA** e **Thiago Macedo Brasil** perfeitamente posicionados na abertura e no encerramento?

---

### PRÓXIMO PASSO RECOMENDADO PARA EXECUÇÃO
Com este PRD aprovado, o fluxo de produção segue em 3 *sprints*:
1. **Sprint 1 (Fundação & Roteiro Estruturado):** Setup Next.js + Tokens CSS + Banco `scriptContent.ts` com 100% do texto revisado + Esqueleto de acessibilidade e Navegação `[ 00–30 ]`.
2. **Sprint 2 (Engine Visual & Atos I–III):** Implementação do WebGL Shader único, `EpistemicLens`, `AttentionHijack`, `FramingToggle` e `StimulusResponsePause`.
3. **Sprint 3 (O Clímax — Atos IV e V + Polimento Awwwards):** Desenvolvimento minucioso da `Grande Inversão` (rotação de perspectiva), `Grande Síntese` (diagrama orbital interativo), `Espelho das 8 Perguntas Finais`, transição para o **Palco Lúcido**, áudio generativo e QA de performance 60fps.
