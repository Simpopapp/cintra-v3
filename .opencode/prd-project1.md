# PRD — Metaconsciência: A Engenharia do Teatro Social

## 1. Escopo e fonte de verdade
- Planejamento: `.opencode/project1.md`, versão 1.0.
- Prólogo e cinco atos; trinta tópicos; destaque às conclusões 27–30.
- O arquivo de planejamento é uma especificação, não contém o PDF integral mencionado.
- Produzir adaptação editorial fiel aos conceitos disponíveis; não chamar a adaptação de transcrição integral.
- Validação literal e roteiro original dependem do envio da fonte pelo proprietário.

## 2. Arquitetura confirmada e decisões
- Código atual: TanStack Start, React 19, TypeScript e Tailwind v4.
- A página inicial ainda era o placeholder do template na inspeção de 18/12/2026.
- PRD e roadmap continham null antes desta execução.
- Manter TanStack Start: substituir a recomendação Next.js sem trocar a plataforma.
- A rota / orquestra o ensaio; /estudo apresenta os trinta capítulos em leitura acessível.
- Módulo src/components/experience reúne controles e cenografia.
- Conteúdo fixo em src/lib/script-content.ts; não é coleção crescente.
- Sem Cloud: reflexões explicitamente temporárias e privadas, sem contas ou envio.
- WebGL nativo em efeito de navegador, sem dependência gráfica pesada.
- Canvas decorativo não intercepta interação, para fora de viewport e em aba oculta.
- Movimento reduzido produz luz estática, sem animação de fundo.
- Áudio sintetizado por Web Audio, somente após clique voluntário.
- Diálogo Radix para índice e lentes: foco preso, Escape fecha e foco retorna.
- Exportação local em PNG e síntese em texto por Blob com URL revogada após atraso.
- Nada de OpenCode ou monitor durante implementação de remix.

## 3. Direção visual
- Preto teatral e luz dourada, fotografia original de palco e cadeira vazia.
- Título serif com ampla escala, texto sans e navegação monoespaçada.
- Marca de palco formada por arco e ponto, também aplicada ao favicon.
- Primeira tela renderiza conteúdo real imediatamente, sem preloader bloqueante.
- Convite, autoria, entrar na plateia e acesso ao roteiro visíveis.
- Imagem principal com dimensões explícitas e prioridade alta.
- Atos utilizam numeração romana e títulos editoriais, não cards de marketing.
- Primeiro ato revela mecanismos de enquadramento e atenção da própria página.
- Terceiro ato trata a pausa como prática voluntária e não pontuação.
- Último ato tem luz de trabalho, grade visível e texto acolhedor.
- Desktop e mobile preservam ordem de leitura e ausência de overflow.

## 4. Contrato do conteúdo
- Cada tópico tem id numérico único entre 1 e 30.
- Cada tópico pertence a exatamente um ato: 1–5, 6–12, 13–26, 27–29, 30.
- Cada tópico tem título, frase de destaque e parágrafo editorial.
- Lentes incluem qualificação do conceito quando disponível.
- Não atribuir comprovação científica a Jung, hermetismo ou consciência metafísica.
- Não atribuir com certeza a Frankl a frase popular de autoria incerta.
- Não usar sombra ou projeção para diagnóstico ou para invalidar críticas.
- Conteúdo clínico não substitui acompanhamento profissional.

## 5. Capítulos e critérios por tópico

### 01. Hipnose: o primeiro véu
- Ato responsável: 1.
- Destaque editorial: Influenciar não é controlar.
- Texto de base: A atenção pode se estreitar, a percepção pode mudar. Mas influenciar a experiência de alguém não significa possuir controle absoluto sobre essa pessoa.
- Identificador de navegação: capitulo-1.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: Pesquisa em hipnose.
- Contextualização: Hipnose clínica e experimental não equivale a controle mental. As respostas variam entre pessoas e contextos..
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 02. Persuasão, manipulação e propaganda
- Ato responsável: 1.
- Destaque editorial: O mesmo fato. Três enquadramentos.
- Texto de base: Persuadir apresenta razões. Manipular pode ocultar intenções. Propaganda organiza mensagens para favorecer uma narrativa. Perguntar pelo contexto é mais útil do que confundir os três mecanismos.
- Identificador de navegação: capitulo-2.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 03. A atenção: a primeira porta
- Ato responsável: 1.
- Destaque editorial: Quem escolhe para onde você olha?
- Texto de base: Antes da decisão existe uma seleção. Aquilo que ganha espaço na atenção tende a ganhar espaço na interpretação. Observe como cor, contraste e posição também conduzem sua leitura nesta página.
- Identificador de navegação: capitulo-3.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 04. A linguagem organiza a experiência
- Ato responsável: 1.
- Destaque editorial: Uma palavra pode virar uma prisão.
- Texto de base: “Ele cometeu um erro” descreve um acontecimento. “Ele é um fracasso” transforma o acontecimento em identidade. Entre as frases há um mundo de possibilidades.
- Identificador de navegação: capitulo-4.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 05. Metaconsciência
- Ato responsável: 1.
- Destaque editorial: Perceber que você está percebendo.
- Texto de base: Não se trata de parar de pensar ou sentir. Trata-se de reconhecer o pensamento em curso, a emoção presente e a história que a mente constrói. Pensamento não é obrigação. Emoção não é ordem.
- Identificador de navegação: capitulo-5.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 06. O teatro social
- Ato responsável: 2.
- Destaque editorial: Os papéis começam antes de você.
- Texto de base: Família, cultura, instituições e linguagem formam o cenário. Aprendemos maneiras de aparecer diante dos outros. O papel é útil; esquecer que ele é um papel pode torná-lo uma prisão.
- Identificador de navegação: capitulo-6.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: Goffman e o teatro social.
- Contextualização: A dramaturgia social de Erving Goffman é uma lente sociológica para a apresentação de si na vida cotidiana, não uma afirmação de que todas as relações são falsas..
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 07. A chave de Salomão
- Ato responsável: 2.
- Destaque editorial: A pergunta abre o que parecia fechado.
- Texto de base: Aqui, a chave é uma metáfora de acesso: conhecimento, pergunta e percepção. Não é um objeto mágico nem a promessa de uma resposta definitiva.
- Identificador de navegação: capitulo-7.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 08. A correspondência
- Ato responsável: 2.
- Destaque editorial: Fora e dentro não são mundos isolados.
- Texto de base: A sociedade organiza narrativas, emoções e comportamentos coletivos. O indivíduo também interpreta, sente e age. A correspondência pode ajudar a pensar essas relações sem apagar suas diferenças.
- Identificador de navegação: capitulo-8.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: Metáfora, não lei científica.
- Contextualização: A formulação hermética é uma metáfora interpretativa. Não é uma lei científica nem estabelece causalidade universal..
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 09. Quem escreve o roteiro?
- Ato responsável: 2.
- Destaque editorial: Nem toda crença começou como escolha.
- Texto de base: Vínculos, escola, religião, mídia e mercado participam da formação dos nossos roteiros. Reconhecer essas influências não elimina a agência: abre espaço para revisar o que foi aprendido.
- Identificador de navegação: capitulo-9.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 10. Arquétipo, mito, símbolo e ritual
- Ato responsável: 2.
- Destaque editorial: A repetição dá forma à narrativa.
- Texto de base: Um modelo inspira uma história; a história se condensa num símbolo; o símbolo se repete num ritual. Expectativas podem virar normas, papéis e identidades. Esse percurso é uma lente, não uma fórmula universal.
- Identificador de navegação: capitulo-10.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: Lente junguiana.
- Contextualização: Arquétipos e símbolos são apresentados como conceitos interpretativos associados a Carl Gustav Jung. Não são entidades científicas literais comprovadas por esta experiência..
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 11. A persona
- Ato responsável: 2.
- Destaque editorial: Você tem um papel. Não é só o papel.
- Texto de base: Pai, mãe, líder, amigo, profissional. As interfaces sociais permitem viver com os outros. O problema não é vestir uma máscara: é confundi-la com a totalidade do ser.
- Identificador de navegação: capitulo-11.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 12. Desejo e medo
- Ato responsável: 2.
- Destaque editorial: O que move o personagem?
- Texto de base: Pertencimento, amor, liberdade e sentido podem orientar ações. Rejeição, vergonha e abandono podem restringi-las. Reconhecer essas forças não exige condená-las.
- Identificador de navegação: capitulo-12.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 13. Recompensa e repetição
- Ato responsável: 3.
- Destaque editorial: O que se repete começa a parecer você.
- Texto de base: Uma consequência pode favorecer a repetição de um comportamento. Com o tempo, “eu faço” pode parecer “eu sou”. Observar o ciclo permite perguntar se o hábito ainda serve à vida que você quer viver.
- Identificador de navegação: capitulo-13.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: Skinner e o condicionamento.
- Contextualização: O condicionamento operante, associado a B. F. Skinner, estuda relações entre comportamento e consequências. Este ciclo é uma simplificação didática, não um modelo completo da identidade..
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 14. Jogos psicológicos
- Ato responsável: 3.
- Destaque editorial: Um papel pode convocar outro.
- Texto de base: Salvador e vítima. Acusador e defensor. Dominador e submisso. Relações podem se organizar em padrões complementares. Nomear um padrão não autoriza diagnosticar outra pessoa.
- Identificador de navegação: capitulo-14.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 15. Condicionamento
- Ato responsável: 3.
- Destaque editorial: O automático também foi aprendido.
- Texto de base: Repetição, consequências e contexto moldam respostas. Reconhecer um automatismo não significa que tudo em você seja condicionado ou que a mudança dependa apenas de força de vontade.
- Identificador de navegação: capitulo-15.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 16. Entre estímulo e resposta
- Ato responsável: 3.
- Destaque editorial: Há um intervalo possível.
- Texto de base: Você percebe uma crítica. Sente uma emoção. Uma interpretação aparece. O impulso pede ação. Antes de responder, talvez exista espaço para perguntar: preciso reagir dessa maneira?
- Identificador de navegação: capitulo-16.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: Nota sobre Viktor Frankl.
- Contextualização: A frase popular sobre o espaço entre estímulo e resposta é frequentemente atribuída a Viktor Frankl, mas sua autoria exata não é estabelecida aqui. A prática não depende dessa atribuição..
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 17. A pausa
- Ato responsável: 3.
- Destaque editorial: Não reagir também pode ser uma escolha.
- Texto de base: Uma pausa não precisa negar a emoção. Ela pode permitir reconhecer o que se sente, a interpretação em curso e a ação possível. Em situações de perigo real, proteger-se continua sendo prioridade.
- Identificador de navegação: capitulo-17.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 18. Identidade
- Ato responsável: 3.
- Destaque editorial: Uma história não encerra uma vida.
- Texto de base: Identidade oferece continuidade. Mas uma descrição repetida pode parecer destino. Quem você foi não precisa definir, sozinho, todas as escolhas que ainda pode fazer.
- Identificador de navegação: capitulo-18.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 19. A sombra
- Ato responsável: 3.
- Destaque editorial: O que você ainda não consegue olhar?
- Texto de base: Agressividade, ambição, vulnerabilidade, criatividade, coragem. Qualidades incompatíveis com o papel ideal podem ser rejeitadas. Olhar para elas não significa obedecer a todos os impulsos.
- Identificador de navegação: capitulo-19.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: A sombra como lente.
- Contextualização: Sombra é empregada como lente junguiana de reflexão, não como diagnóstico clínico nem sinônimo de maldade..
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 20. Projeção
- Ato responsável: 3.
- Destaque editorial: Por que isso me afeta dessa maneira?
- Texto de base: Às vezes o outro toca algo que evitamos reconhecer. Outras vezes a crítica é pertinente e o incômodo responde a um problema real. A pergunta deve ampliar o olhar, não invalidar a experiência.
- Identificador de navegação: capitulo-20.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: Limites da projeção.
- Contextualização: Nem toda crítica é projeção. Nem todo incômodo revela algo reprimido. Não use esta lente para desqualificar denúncias, limites ou sofrimento..
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 21. A morte do ego
- Ato responsável: 3.
- Destaque editorial: Soltar uma identificação. Não desaparecer.
- Texto de base: A expressão pode nomear, metaforicamente, a flexibilização de uma narrativa rígida sobre si. Não implica destruir a personalidade ou abandonar responsabilidades.
- Identificador de navegação: capitulo-21.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 22. O observador
- Ato responsável: 3.
- Destaque editorial: Testemunhar sem transformar a experiência em prova.
- Texto de base: É possível notar pensamentos e emoções sem se fundir completamente a eles. A experiência de observar pode ser valiosa sem resolver questões metafísicas sobre a consciência.
- Identificador de navegação: capitulo-22.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: Experiência e evidência.
- Contextualização: Sentir-se como testemunha não constitui, por si só, prova científica de consciência metafísica independente do cérebro..
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 23. A caixa de Pandora
- Ato responsável: 3.
- Destaque editorial: Observar sem condenar.
- Texto de base: Vaidade, autoengano, insegurança e contradição. O que aparece quando a imagem ideal perde força? A investigação pede honestidade e cuidado, não um tribunal interior.
- Identificador de navegação: capitulo-23.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 24. O ego espiritual
- Ato responsável: 3.
- Destaque editorial: “Talvez eu esteja enganado.”
- Texto de base: “Sou superior porque tenho dinheiro” pode virar “sou superior porque despertei”. Muda o figurino, permanece o mecanismo. A metaconsciência precisa poder questionar a si mesma.
- Identificador de navegação: capitulo-24.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 25. Alquimia interior
- Ato responsável: 3.
- Destaque editorial: Dissolver. Clarificar. Integrar.
- Texto de base: Nigredo: confronto e dissolução. Albedo: discernimento. Rubedo: integração. A alquimia é aqui uma metáfora de transformação, não um procedimento científico ou promessa terapêutica.
- Identificador de navegação: capitulo-25.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 26. A fênix
- Ato responsável: 3.
- Destaque editorial: Uma forma pode se desfazer e se reorganizar.
- Texto de base: Transformar não é apagar a própria história. É poder usar o personagem sem confundi-lo com a totalidade. A imagem da fênix lembra que continuidade e mudança podem coexistir.
- Identificador de navegação: capitulo-26.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 27. A verdadeira chave
- Ato responsável: 4.
- Destaque editorial: Como construo aquilo que chamo de eu?
- Texto de base: Como penso? Como desejo? Como temo? Como interpreto? Como reajo? Que papel estou desempenhando? O que tento proteger? O que tento provar? Estou escolhendo ou apenas repetindo?
- Identificador de navegação: capitulo-27.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 28. A grande inversão
- Ato responsável: 4.
- Destaque editorial: Que partes do teatro eu continuo alimentando?
- Texto de base: A pergunta deixa de olhar apenas para fora. Não para culpar o indivíduo, mas para devolver-lhe agência. Somos atores, espectadores, coautores e portadores da chave ao mesmo tempo.
- Identificador de navegação: capitulo-28.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 29. A grande síntese
- Ato responsável: 4.
- Destaque editorial: O palco está fora. E também está dentro.
- Texto de base: Sociedade, cultura e linguagem participam da experiência. Interpretação, crença e identidade participam do comportamento. Repetido nas relações, o comportamento também reconstrói o mundo social.
- Identificador de navegação: capitulo-29.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

### 30. A pergunta final
- Ato responsável: 5.
- Destaque editorial: Preciso continuar representando esse papel?
- Texto de base: A coragem de perguntar vale mais do que um diagnóstico pronto. Observe o que acontece em você, como interpreta, qual medo ou desejo participa e se a reação é escolha ou automatismo.
- Identificador de navegação: capitulo-30.
- Índice inclui número e título legível deste tópico.
- Leitura de estudo mantém o texto sem exigir animação.
- Estrutura utiliza artigo e heading com hierarquia consistente.
- Conteúdo não depende de hover nem de cursor personalizado.
- Ao saltar pelo índice, o capítulo fica abaixo do cabeçalho fixo.
- Lente: sem lente específica; manter limites gerais da experiência.
- Contextualização: apresentação reflexiva, sem inferência diagnóstica.
- Aceite: conteúdo disponível na leitura e no índice sem duplicar ids.
- Gate: teste de integridade dos dados e navegação no navegador.

## 6. Interações e regras verificáveis
- Enquadramento alterna entre evento específico e julgamento de identidade.
- Comparação distingue persuasão, manipulação e propaganda sem atribuir intenção real.
- Fluxo de atenção permite selecionar cada etapa e ler sua definição.
- Persona permite selecionar papéis sem julgar o visitante.
- Pausa: três segundos voluntários revelam perguntas; reagir oferece nova tentativa.
- Pausa: recomeçar limpa timer anterior; desmontar limpa timer.
- Pausa tem alternativa direta “Ler sobre o intervalo”, sem exigência temporal.
- Sombra pode ser revelada por botão, sem conteúdo inacessível em hover.
- Pandora revela palavras sem coletar informação.
- Inversão alterna a pergunta externa com a pergunta de agência interna.
- Quatro papéis mostram descrições por seleção explícita.
- Síntese tem três níveis: social, interior e retorno ao social.
- Todos os nós são selecionáveis e têm explicação textual.
- Interromper altera conexões e mensagem sem afirmar causalidade científica.
- Diagrama admite zoom por roda e pinch; controles zoom e reset também acessíveis.
- Perguntas finais possuem exatamente oito etapas, com anterior e próxima.
- Avançar não exige escrever: uma reflexão pode permanecer em branco.
- Texto digitado não é enviado, persistido, incluído no índice ou exportado.
- Exportação contém somente perguntas e assinatura, nunca as respostas.
- Recomeçar perguntas apaga respostas da memória do componente.
- Luzes podem acender e apagar; reinício mantém luzes acesas e retorna ao começo.
- Áudio inicia apenas com consentimento e para ao desligar/desmontar.
- Preferência de movimento reduzido é respeitada no desenho e no scroll.

## 7. Entrega e limites
- Exportação da síntese identifica o texto como adaptação editorial.
- Contato não pode inventar email, telefone ou disponibilidade de palestra.
- Exibir aviso honesto enquanto o canal de contato real não foi informado.
- Não criar formulário sem destinatário e entrega verificável.
- PDF original não pode ser inventado nem substituído silenciosamente.
- Não anunciar aprovação Awwwards, score, 60fps garantidos ou Core Web Vitals não medidos.
- Recursos sem origem real ficam explicitamente pendentes no roadmap.

## 8. Segurança e acessibilidade
- Não criar autenticação desnecessária.
- Não incluir rastreamento ou serviço de IA em reflexões.
- Garantir Tab, Enter, Escape, foco visível e nomes de controles.
- Imagens cenográficas têm alt vazio; marca tem nome legível junto.
- Canvas aria-hidden; conteúdo narrativo existe em HTML server-rendered.
- Formulário de reflexão tem label correspondente.
- Diálogo tem título e descrição.
- Não sequestrar o scroll nativo nem obrigar o usuário a assistir introdução.
- Não publicar automaticamente; decisão permanece com proprietário.
- Links entre páginas usam TanStack Link.

## 9. Verificação por fase
- Fundação: todos os pilares preenchidos e coerentes.
- Conteúdo: teste de 30 ids, distribuição e 8 perguntas.
- Experiência: testes de regras, renderização inicial e índice.
- Clímax: inversão, pausa, síntese e perguntas exercitados em navegador.
- Exportações: baixar arquivos reais e inspecionar conteúdo/tamanho.
- Responsividade: screenshot 1280×1800 e telefone 390×844.
- Build: ler entrada nova de observabilidade; fallback oj typecheck se ausente.
- Fonte original: revisão pendente até proprietário fornecer PDF.
- Contato: pendente até proprietário informar canal.
- Performance de produção: medir após publicação, não inferir de dev.

## 10. Continuidade
- Roadmap identifica gates reais e pendências externas.
- Não usar timer de monitor; protocolo informa que ele está indisponível.
- Próximo remix começa nas dependências externas, sem repetir trabalho concluído.
- Cometer apenas arquivos intencionalmente alterados.
- Manter crédito autoral na abertura, estudo, exportação e encerramento.
