---
title: "Intriga"
description: "Regras de cena social, tratamento, postura e manobras de intriga."
aliases:
  - "Intriga"
  - "Sistemas/Sistema de Intriga"
  - "sistemas/resolução-de-cenas/intriga"
---

Intriga se resolve nesta ordem: [[#estrutura-geral-e-fluxo-da-cena|Estrutura e Fluxo da Cena]], [[#tratamento-e-valor-de-postura-vp|Tratamento e Valor de Postura]], [[#defesas-da-intriga-e-tolerância-psíquica|Defesas]], [[#proximidade-emocional-e-escolha-de-perícia|Proximidade Emocional]], [[#tipos-de-iniciativa|Iniciativa]], [[#manobras-de-intriga|Manobras]], [[#modalidades-especiais-de-intriga|Modalidades Especiais]], [[#regras-complementares-e-idiomas|Regras Complementares]] e [[#matriz-de-traços-de-personalidade|Traços de Personalidade]]. Cada etapa fica recolhida num grupo azul; clique no grupo para abrir, ou num link interno para ir direto à seção já expandida. Use o filtro no topo da página para achar uma manobra ou regra sem rolar a página inteira.

> [!note]- <span id="estrutura-geral-e-fluxo-da-cena"></span>🎭 Estrutura Geral e Fluxo da Cena
> Toda cena de interação interpessoal, conflito político ou negociação entre personagens possui uma dimensão narrativa/interpretativa e uma dimensão mecânica/sistêmica. A aplicação das regras visa resolver os impasses operacionais mantendo a imersão do jogo.
>
> ```
> [ 1º INTRODUÇÃO ]  ──>  [ 2º DIÁLOGO ]  ──>  ( IMPASSE / FIM )  ──>  [ 3º INTRIGA ]
>  (Apresentação,          (Interação oral,         (Aferição de Tom        (Rolagens de
>   Trajes, Postura)        Estratégia, Tom)         e Intenções)            Manobras e NEI)
> ```
>
> ### As Três Fases da Cena
>
> 1. **Introdução:** Os personagens são apresentados e descritos quanto às suas vestimentas, postura física, linguagem corporal e expressões iniciais.
> 2. **Diálogo:** Interação interpretativa livre entre os interlocutores até o encerramento da cena ou ocorrência de um **Impasse**. O Narrador avalia a intenção, a estratégia e a Proximidade Emocional adotada.
> 3. **Intriga:** Inicia-se mediante um **Impasse** ou ao término natural do Diálogo. O Narrador estabelece a duração da intriga (geralmente de **2 a 5 turnos**), determina a **Proximidade Emocional** e o [[#tratamento-e-valor-de-postura-vp|**Tratamento**]] oferecido, e os jogadores rolam suas [[#tipos-de-iniciativa|**Iniciativas**]] e [[#manobras-de-intriga|**Manobras**]].
>
> **Impasse:** Ocorre quando se torna inviável prosseguir com a interpretação pura sem antes definir sistematicamente as consequências de [[#manobras-de-intriga|influência]] e impacto psicológico entre as partes.
>
>

> [!note]- <span id="tratamento-e-valor-de-postura-vp"></span>🗣️ Tratamento e Valor de Postura (VP)
> O tom percebido durante a fase de Diálogo converte-se no **Tratamento** mecânico da intriga. Ele estabelece o **Valor de Postura (VP)** do personagem, atuando como uma proteção passiva (análoga à armadura física em [[sistemas/resolucao-de-cenas/combate|combate]]) derivada do grau de cortesia e formalidade da interação.
>
> ### Tabela de Níveis de Tratamento
>
> | Nível de Tratamento | Valor de Postura (VP) | Descrição do Tom | Exemplo Cênico |
> | :------------------ | :-------------------: | :----------------------------------------------------- | :------------------------------------------------ |
> | **Solenidade** | **VP 7** | Polidez absoluta, protocolo estrito e máximo respeito. | Audiência formal com uma autoridade (diretor, juiz, prefeito). |
> | **Formal** | **VP 5** | Educação refinada, compostura profissional. | Comerciante atendendo cliente de alto status. |
> | **Informal** | **VP 3** | Linguagem despojada, irreverente ou cotidiana. | Conversa entre amigos em um bar. |
> | **Emocional** | **VP 1** | Emoções à flor da pele, descontrole ou tensão verbal. | Discussão acalorada ou briga de bar. |
> | **Animalesco** | **VP 0** | Ausência total de civilidade ou pudor. | Violência verbal, escatologia e intimidação crua. |
>
> ### Mecânica do Valor de Postura
>
> $$\text{Valor de Postura (VP)} = \text{Tabela de Tratamento}$$
>
> Qualquer **Influência** (dano psíquico) aplicada por uma Manobra só reduz a **[[sistemas/resolucao-de-cenas/intriga#compostura|Compostura]]** do alvo na quantidade em que **exceder** o seu Valor de Postura (VP).
>
>
>
>

> [!note]- <span id="defesas-da-intriga-e-tolerância-psíquica"></span>🛡️ Defesas da Intriga e Tolerância Psíquica
> ### Defesa de Intriga (DI)
>
> A **Defesa de Intriga (DI)** representa a dificuldade passiva que o oponente precisa superar em um teste de [[#manobras-de-intriga|Manobra]] para infligir [[#manobras-de-intriga|Influência]].
>
> $$\mathbf{DI = Astúcia + Percepção + Status + Situacional}$$
>
> - **Modificador Situacional:** Varia conforme a adequação do local, vestimenta ou contexto (geralmente $+3$ para inadequado, $+6$ para grande peso, $+12$ para totalmente inapropriado).
>
>
> ### Compostura
>
> A **Compostura** é a reserva de saúde psicológica e capacidade de resistência do personagem contra pressões externas.
>
> $$\mathbf{Compostura = 3 \times Graduação\ em\ Vontade}$$
>
> - **Perda de Compostura:** Quando a Influência de um ataque excede o [[sistemas/resolucao-de-cenas/intriga#tratamento-e-valor-de-postura-vp|VP]] do alvo, a Compostura é reduzida pelo valor excedente.
> - **Derrota em Intriga:** Quando a Compostura chega a **zero (0)**, o personagem é derrotado e sofre os efeitos dos **Níveis de Efetividade da Intriga ([[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]])**. A Compostura não atinge valores negativos e retorna ao total após a resolução das consequências.
>
>
> ### Frustração
>
> A **Frustração** é a salvaguarda final para impedir a derrota imediata quando uma consequência mecânica violaria gravemente a coerência do personagem.
>
> - **Absorção por Traço de Personalidade:** O jogador pode aceitar **1 ponto de Frustração** para cada Traço de Personalidade (Objetivo, Motivação, Vício ou Virtude) contrariado na intriga.
> - **Redução de Influência:** Cada ponto de Frustração aceito reduz a Influência sofrida em um valor igual à graduação em **Vontade** do personagem.
> - **Penalidade Ativa:** Cada ponto de Frustração impõe uma penalidade fixa de **$-1$ em todos os [[sistemas/resolucao-de-cenas/testes|testes]]** do personagem.
> - **Limite Extremo:** Se a Frustração acumulada exceder a graduação em Vontade, o personagem é derrotado imediatamente e recebe um **[[sistemas/defeitos/lista-de-desvantagens|Defeito permanente]]**.
> - **Recuperação:** A Frustração é removida ao final de um turno de intriga ou combate em que o jogador interprete devidamente seu Vício/Virtude ou declare uma ação prolongada de descanso.
>
>
> ### Níveis de Efetividade da Intriga (NEI)
>
> Ao ser derrotado, o personagem deve aceitar Níveis de Efetividade da Intriga (NEI) para absorver a Influência excedente até que sua [[sistemas/resolucao-de-cenas/intriga#compostura|Compostura]] retorne a um valor maior que zero.
>
> - **1º NEI:** Reduz (2 + [[sistemas/resolucao-de-cenas/intriga#tratamento-e-valor-de-postura-vp|VP]]) de Influência.
> - **2º NEI:** Reduz (3 + [[sistemas/resolucao-de-cenas/intriga#tratamento-e-valor-de-postura-vp|VP]]) de Influência.
> - **3º NEI:** Reduz (5 + [[sistemas/resolucao-de-cenas/intriga#tratamento-e-valor-de-postura-vp|VP]]) de Influência.
> - **4º NEI:** Reduz toda a Influência restante (Capitulação Absoluta).
>
> **Duração:** o tempo indicado nos efeitos por NEI de cada Manobra conta após o encerramento da cena de intriga. Durante a própria intriga, quem controla o alvo é a iniciativa [[sistemas/resolucao-de-cenas/intriga#imposição|Imposição]].
>
> **Obrigatoriedade Interpretativa:** Ao aceitar um NEI, o jogador fica estritamente vinculado à consequência da Manobra. O descumprimento ou má interpretação das obrigações do NEI autoriza o Narrador a impor pontos de [[sistemas/resolucao-de-cenas/intriga#frustração|Frustração]] adicionais na narrativa.
>
>
>
>

> [!note]- <span id="proximidade-emocional-e-escolha-de-perícia"></span>💞 Proximidade Emocional e Escolha de Perícia
> A **Proximidade Emocional** equivale ao "deslocamento" em intriga. Ela dita se o teste da [[#manobras-de-intriga|Manobra]] utilizará a perícia **Persuasão** ou **Manipulação**.
>
> | Passo | Estado Emocional | Perícia Exigida | Descrição da Proximidade |
> | :---: | :--- | :---: | :--- |
> | **1** | **Afetuoso** | **Persuasão** | Ama ou sente grande afeto pelo interlocutor. |
> | **2** | **Amigável** | **Persuasão** | Considera o interlocutor um aliado próximo ou amigo. |
> | **3** | **Afável** | **Persuasão** | Possui alguma consideração positiva pelo interlocutor. |
> | **4** | **Indiferente** | **Persuasão ou Manipulação** | Opinião indefinida; postura neutra. |
> | **5** | **Desgostoso** | **Manipulação** | Possui desconfiança ou desapreço ("pé atrás"). |
> | **6** | **Inamistoso** | **Manipulação** | Sente raiva, desprezo ou hostilidade declarada. |
> | **7** | **Malicioso** | **Manipulação** | Ódio profundo, desejo de arruinar o interlocutor. |
>
> **Nota de Sistema:** A perícia **Manipulação** representa o uso de distância psíquica e manobras indiretas, não se limitando a mentiras ou desonestidade.
>
>

> [!note]- <span id="tipos-de-iniciativa"></span>🚦 Tipos de Iniciativa
> O teste ativo de Iniciativa estabelece a ordem dos Turnos de Intriga. O resultado do teste e a Dificuldade superada concedem bônus ou efeitos táticos adicionais.
>
> ### Apoiar
> * **Teste:** `Persuasão ou Manipulação + Empatia` vs. Dificuldade Situacional de Sinergia (Rotineiro 6 a Muito Difícil 18).
> * **Função:** Abre mão de agir para conceder bônus diretos a um aliado na cena.
> * **Resultados por GS:**
>   * <span class="gs-fc">Falha Crítica:</span> $-2B$ nas Manobras do aliado até o fim da cena de intriga.
>   * <span class="gs-1">1 GS:</span> Soma metade da graduação em Persuasão/Manipulação (arredondado para baixo) por GS nas rolagens do aliado.
>   * <span class="gs-2">2 GS:</span> $+1B$ de Apoio para cada graduação que você possuir na especialidade utilizada pelo aliado.
>   * <span class="gs-3">3 GS:</span> O interlocutor passa a ser afetado pelo menor [[sistemas/resolucao-de-cenas/intriga#tratamento-e-valor-de-postura-vp|VP]] da dupla.
>   * <span class="gs-4">4 GS:</span> O aliado pode utilizar a sua Influência na Manobra no lugar da dele.
>
> ### <span id="coagir"></span>Coação
> * **Teste:** `Atletismo + Força` vs. `Passivo de Coragem`.
> * **Função:** Intimidação física ostensiva. Substitui atributos de Influência pelo **[[sistemas/resolucao-de-cenas/armas#dna|DnA do ataque]]** da arma empunhada.
> * **Resultados por GS:**
>   * <span class="gs-fc">Falha Crítica:</span> $-1B$ até o fim da cena de intriga.
>   * <span class="gs-f">Falha:</span> Sem efeito.
>   * <span class="gs-1">1 GS:</span> Um grande machado é também um grande argumento. Você pode usar o [[sistemas/resolucao-de-cenas/armas#dna|DnA]] do ataque como [[#manobras-de-intriga|Influência]] das Manobras que você utilizar.
>   * <span class="gs-2">2 GS:</span> Quanto mais próximo do perigo, pior. Some seu DnA do ataque nos testes de Persuasão/Manipulação, mas a partir do alcance da sua arma, receba $-1$ para cada metro de distância do oponente (mín. 0).
>   * <span class="gs-3">3 GS:</span> Os brutamontes podem oprimir os pequenos. Você pode fazer uma *Intriga Rápida com Atletismo*.
>   * <span class="gs-4">4 GS:</span> Seu oponente treme tanto que se perde nas palavras. Receba $+1\text{ DI}$ para cada ponto de [[sistemas/resolucao-de-cenas/combate#barras-de-vida-e-lesões|VA]] que recebeu.
>
> ### Etiqueta
> * **Teste:** `Status + Criação` vs. `Defesa de Intriga (DI)`.
> * **Função:** Utiliza polidez e protocolo para anular o [[sistemas/resolucao-de-cenas/intriga#tratamento-e-valor-de-postura-vp|Valor de Postura (VP)]] do alvo.
> * **Resultados por GS:**
>   * <span class="gs-fc">Falha Crítica:</span> $-1B$ até o fim da cena de intriga.
>   * <span class="gs-1">1 GS:</span> Ignora 1 ponto de [[sistemas/resolucao-de-cenas/intriga#tratamento-e-valor-de-postura-vp|VP]] do oponente. Permite *Intriga Rápida com Status*.
>   * <span class="gs-2">2 GS:</span> Ignora 2 pontos de [[sistemas/resolucao-de-cenas/intriga#tratamento-e-valor-de-postura-vp|VP]] do oponente. Recebe [[sistemas/resolucao-de-cenas/intriga#efeitos-de-idioma|Efeitos de Idioma]] no comum.
>   * <span class="gs-3">3 GS:</span> Ignora 3 pontos de [[sistemas/resolucao-de-cenas/intriga#tratamento-e-valor-de-postura-vp|VP]] do oponente. Ignora a Astúcia na [[sistemas/resolucao-de-cenas/intriga#defesa-de-intriga-di|DI]] do interlocutor.
>   * <span class="gs-4">4 GS:</span> Ignora 5 pontos de [[sistemas/resolucao-de-cenas/intriga#tratamento-e-valor-de-postura-vp|VP]] do oponente. Converte dados Bônus de Idioma em Dados de Teste ($D$).
>
> ### Escudo de Reputação
> * **Teste:** `Status + Reputação` vs. `Passivo de Coragem`.
> * **Função:** Alavanca títulos, posição social ou fama.
> * **Resultados por GS:**
>   * <span class="gs-fc">Falha Crítica:</span> $-1$ de Influência.
>   * <span class="gs-1">1 GS:</span> Permite realizar uma *Intriga Rápida com Status*.
>   * <span class="gs-2">2 GS:</span> Recebe [[sistemas/resolucao-de-cenas/intriga#efeitos-de-idioma|Efeitos de Idioma]] aplicáveis à situação.
>   * <span class="gs-3">3 GS:</span> Ignora o Status na [[sistemas/resolucao-de-cenas/intriga#defesa-de-intriga-di|DI]] do interlocutor.
>   * <span class="gs-4">4 GS:</span> Utiliza a graduação de Status inteira como Influência na Manobra.
>
> ### Sentir Motivação
> * **Teste:** `Percepção + Empatia` vs. `Passivo de Atuar`.
> * **Função:** Leitura de microexpressões e linguagem não verbal.
> * **Resultados por GS:**
>   * <span class="gs-fc">Falha Crítica:</span> Interpreta exatamente o que o alvo deseja que você acredite.
>   * <span class="gs-1">1 GS:</span> $+1B$ em todos os testes; revela [[sistemas/resolucao-de-cenas/intriga#compostura|Compostura]] perdida e Frustrações acumuladas do alvo.
>   * <span class="gs-2">2 GS:</span> $+1$ de Influência; identifica as motivações imediatas aparentes do alvo.
>   * <span class="gs-3">3 GS:</span> $+1D$ em todos os testes (substitui o $+1B$); identifica se o alvo está usando Manipulação ou Persuasão.
>   * <span class="gs-4">4 GS:</span> Revela a [[sistemas/resolucao-de-cenas/intriga#compostura|Compostura]] máxima e Frustrações prévias do alvo; identifica motivações subconscientes e concede $+1$ de Influência para desconstruir intrigas pré-existentes.
>
> ### Imposição
> * **Teste:** `Persuasão + Provocar` vs. `Passivo de Dedicação`.
> * **Função:** Ditador de ritmo; dita as manobras e o tom do oponente no turno.
> * **Resultados por GS:**
>   * <span class="gs-fc">Falha Crítica:</span> Perde o primeiro turno da intriga.
>   * <span class="gs-1">1 GS:</span> Escolhe 1 Manobra do oponente na intriga.
>   * <span class="gs-2">2 GS:</span> Escolhe 2 Manobras do oponente na intriga.
>   * <span class="gs-3">3 GS:</span> Escolhe 2 opções entre Manobras ou Iniciativa do oponente.
>   * <span class="gs-4">4 GS:</span> Escolhe 3 opções entre Manobras ou Iniciativa do oponente.
>
> ### Teimar
> * **Teste:** `Vontade + Dedicação` vs. Dificuldade por Diferença de Tratamento (Automático 0 a Formidável 12).
> * **Função:** Postura defensiva e irredutível; recusa ser influenciado.
> * **Resultados por GS:**
>   * <span class="gs-fc">Falha Crítica:</span> VP se torna 0 e [[sistemas/resolucao-de-cenas/intriga#compostura|Compostura]] se reduz a 1 imediato.
>   * <span class="gs-f">Falha:</span> Substitui a [[sistemas/resolucao-de-cenas/intriga#compostura|Compostura]] atual pelo resultado numérico do teste.
>   * <span class="gs-1">1 GS:</span> $+1\text{ DI}$ por Grau de Sucesso obtido.
>   * <span class="gs-2">2 GS:</span> Aceita 1 ponto de [[sistemas/resolucao-de-cenas/intriga#frustração|Frustração]] desvinculado dos seus Traços de Personalidade.
>   * <span class="gs-3">3 GS:</span> Sempre que o interlocutor sofrer Falha Crítica ao tentar influenciá-lo, recupere toda a [[sistemas/resolucao-de-cenas/intriga#compostura|Compostura]].
>   * <span class="gs-4">4 GS:</span> Aceita [[sistemas/resolucao-de-cenas/intriga#frustração|Frustração]] adicional desvinculada dos Traços de Personalidade.
>
> ### Ponderar
> * **Teste:** `Astúcia + Lógica` vs. Dificuldade por Perturbação Ambiental (Desafiador 9 a Heroico 21).
> * **Função:** Observação analítica prévia; age sempre por último na rodada.
> * **Resultados por GS:**
>   * <span class="gs-fc">Falha Crítica:</span> Perde o primeiro e o último turno da intriga.
>   * <span class="gs-f">Falha:</span> Perde apenas o primeiro turno da intriga.
>   * <span class="gs-1">1 GS:</span> Perde o primeiro turno; ganha $+2B$ em todos os testes de Manobras por GS.
>   * <span class="gs-2">2 GS:</span> Obtém sacadas lógicas sobre o Diálogo atual.
>   * <span class="gs-3">3 GS:</span> Mantém o turno de ação; os dados Bônus ganhos podem exceder o teto padrão.
>   * <span class="gs-4">4 GS:</span> Obtém sacadas lógicas abrangentes para além da cena; $+1D$ em todos os testes de Manobras.
>
> ### Tagarelar
> * **Teste:** `Manipulação + Charme` vs. `Passivo de Dedicação`.
> * **Função:** Prolixidade e distração para estender a duração da intriga.
> * **Resultados por GS:**
>   * <span class="gs-fc">Falha Crítica:</span> Perde o primeiro turno da intriga.
>   * <span class="gs-1">1 GS:</span> $+1$ turno de duração na intriga; $+1$ de Influência para Charme.
>   * <span class="gs-2">2 GS:</span> $+2$ turnos na intriga; $+1B$ nos testes de Charme.
>   * <span class="gs-3">3 GS:</span> $+3$ turnos na intriga; converte todos os dados Bônus de Charme em Dados de Teste ($D$).
>   * <span class="gs-4">4 GS:</span> Ignora a Percepção na [[sistemas/resolucao-de-cenas/intriga#defesa-de-intriga-di|DI]] do interlocutor.
>
> ### Sair da Intriga / Iniciar Combate
> * **Teste:** `Agilidade + Rapidez` vs. Dificuldade Situacional da Ação Física (Base: Automático 0).
> * **Função:** Ruptura cênica; encerra a intriga abruptamente ou inicia um combate surpresa.
> * **Resultados por GS:**
>   * <span class="gs-fc">Falha Crítica:</span> Sem efeito.
>   * <span class="gs-f">Falha:</span> $-1$ Turno na duração da intriga.
>   * <span class="gs-1">1 GS:</span> $-1$ Turno na intriga.
>   * <span class="gs-2">2 GS:</span> $-2$ Turnos na intriga.
>   * <span class="gs-3">3 GS:</span> $-2$ Turnos na intriga.
>   * <span class="gs-4">4 GS:</span> $-3$ Turnos na intriga (encerra a intriga imediatamente se os turnos chegarem a 0).
>
>
> ### Mecânica de Intriga Rápida
> Quando a superioridade de um Atributo entre os interlocutores for igual ou superior a **3 graduações** e a consequência não interferir em acordos históricos vitais, o alvo vulnerável inicia a intriga com apenas **1 de [[sistemas/resolucao-de-cenas/intriga#compostura|Compostura]]**. A disputa é resolvida em uma **única rolagem de Manobra**.
>
>
>
>

> [!note]- <span id="manobras-de-intriga"></span>🎯 Manobras de Intriga
>  As Manobras representam os ataques dialéticos direcionados à [[sistemas/resolucao-de-cenas/intriga#compostura|Compostura]] do oponente. A Influência básica é calculada multiplicando a graduação do **Atributo de Influência** da Manobra pelos **[[sistemas/resolucao-de-cenas/testes#graus-de-sucesso-gs|Graus de Sucesso]] (GS)** obtidos no teste.
>
> $$\mathbf{Influ\hat{e}ncia = Atributo_{Influ\hat{e}ncia} \times GS}$$
>
>
> ### Barganha
> * **Atributo de Influência:** **Astúcia**
> * **Perícia de Rolagem:** `Persuasão/Manipulação + Barganha` vs. `DI`
> * **Consequência:** Induz o alvo a uma troca (monetária, serviço ou bens).
> * **Modificadores Situacionais:**
>   * $+6$: Oferece algo que o alvo almeja intensamente.
>   * $+3$: Oferta generosa para os padrões do alvo.
>   * $\text{DI}+3$: Proposta vergonhosa, desonrosa ou desagradável.
>   * $\text{DI}+12$: Exige que o alvo abra mão de algo com profundo apego emocional.
> * **Efeitos por [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]] Sofrido:**
>   * **1 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Considera um mau negócio; cumprirá até encontrar a primeira oportunidade de abandonar o acordo.
>   * **2 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Considera uma troca justa; só voltará atrás se descobrir fraude ou engano.
>   * **3 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Considera um bom negócio; persistirá na transação apesar de reveses menores.
>   * **4 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Considera um negócio excelente; justifica o acordo por motivos além dos citados na negociação.
>
>
> ### Charme
> * **Atributo de Influência:** **Persuasão**
> * **Perícia de Rolagem:** `Persuasão/Manipulação + Charme` vs. `DI`
> * **Consequência:** Conquistar a simpatia do alvo através de elogios e afinidade.
> * **Modificadores Situacionais:**
>   * $+6$: Alvo considera você um amigo íntimo; ou oferta de presente altamente desejado.
>   * $+3$: Compartilham interesses em comum; ou oferta de presente simpático.
>   * $\text{DI}+3$: Alvo possui interesses opostos aos seus.
>   * $\text{DI}+6$: Alvo considera que "não pega bem" andar com você ou o vê como inimigo.
> * **Efeitos por [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]] Sofrido:**
>   * **1 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Releva pequenas gafes cometidas no Diálogo; pode acompanhá-lo por mais alguns minutos.
>   * **2 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Perdoa ofensas moderadas do Diálogo; pode acompanhá-lo por mais 1 hora.
>   * **3 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Apazigua nervosismo, ignora ofensas graves ou desiste de iniciar um combate; acompanha-o por 1 dia.
>   * **4 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Apazigua fúria cega e desenvolve afeto duradouro; interpreta ofensas como brincadeira e acompanha-o por até 1 semana.
>
>
> ### Convencer
> * **Atributo de Influência:** **Astúcia**
> * **Perícia de Rolagem:** `Persuasão/Manipulação + Convencer` vs. `DI`
> * **Consequência:** Indução por raciocínio lógico e argumentação estruturada.
> * **Modificadores Situacionais:**
>   * $+6$: Argumentos sustentados por provas físicas ou evidências irrefutáveis.
>   * $+3$: Argumentos reforçam as crenças fundamentais do alvo.
>   * $\text{DI}+3$: Argumentos enfraquecem as crenças fundamentais do alvo.
>   * $\text{DI}+6$: Argumentos deixam intactas as contraprovas que o alvo possui.
> * **Efeitos por [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]] Sofrido:**
>   * **1 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Enxerga sentido parcial; segue a lógica até surgir a primeira variável fora do argumento.
>   * **2 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Acredita na razão das palavras; segue o raciocínio até que a lógica seja desacreditada.
>   * **3 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Aceita a tese integralmente; mantém a posição até que cada ponto seja desconstruído.
>   * **4 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Apoia a posição ostensivamente e concede auxílio mesmo em pontos além dos debatidos na intriga.
>
>
> ### Incitar
> * **Atributo de Influência:** **Vontade**
> * **Perícia de Rolagem:** `Persuasão/Manipulação + Incitar` vs. `DI`
> * **Consequência:** Imputar crimes/falhas morais a terceiros (para instigar ataque) ou virtudes/injustiças (para mobilizar auxílio).
> * **Modificadores Situacionais:**
>   * $+6$: Imputações confirmam o que o alvo já suspeitava sobre o terceiro.
>   * $+3$: Imputações alinham-se perfeitamente com o senso moral do alvo.
>   * $\text{DI}+3$: Imputações são irrelevantes para o senso moral do alvo.
>   * $\text{DI}+6$: Imputações contrariam abertamente as opiniões prévias do alvo.
> * **Efeitos por [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]] Sofrido:**
>   * **1 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Toma atitudes a favor/contra a facção apontada até que se torne um inconveniente.
>   * **2 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Atua ativamente a favor/contra desde que não gere grandes riscos pessoais.
>   * **3 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Atua com grande esforço pessoal, aceitando riscos moderados.
>   * **4 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Atua com empenho total, custe o que custar, independente dos perigos.
>
>
> ### Intimidar
> * **Atributo de Influência:** **Vontade**
> * **Perícia de Rolagem:** `Persuasão/Manipulação + Intimidar` vs. `DI`
> * **Consequência:** Coação psicológica para afastar o alvo ou forçar cooperação por medo.
> * **Modificadores Situacionais:**
>   * $+6$: Alvo está lesionado, indefeso ou em menor número severo.
>   * $+3$: Alvo está ferido, cansado ou desarmado.
>   * $\text{DI}+3$: Alvo possui proteção, escolta ou armas relevantes.
>   * $\text{DI}+6$: Alvo está em maior número evidente.
> * **Efeitos por [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]] Sofrido:**
>   * **1 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Sente-se ameaçado; retira-se do local rapidamente (podendo atacar para abrir caminho).
>   * **2 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Busca afastar-se sem confronto; entrega pertences ou revela informações para se livrar do agressor.
>   * **3 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Paralisado pelo medo; não consegue fugir nem atacar (apenas defende-se se for atacado).
>   * **4 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Paralisado e totalmente indefeso, incapaz de reagir ou prestar auxílio de forma consciente.
>
>
> ### Provocar
> * **Atributo de Influência:** **Percepção**
> * **Perícia de Rolagem:** `Persuasão/Manipulação + Provocar` vs. `DI`
> * **Consequência:** Farpas e insultos para induzir o alvo a uma reação impulsiva e irracional.
> * **Modificadores Situacionais:**
>   * $+6$: Alvo já estava prestes a agir e a provocação serviu como gatilho imediato.
>   * $+3$: Insulto atinge pontos emocionais sensíveis do alvo.
>   * $\text{DI}+3$: Insulto atinge aspectos sobre os quais o alvo possui alta auto-estima.
>   * $\text{DI}+6$: Alvo encontrava-se em um estado emocional oposto à provocação.
> * **Efeitos por [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]] Sofrido:**
>   * **1 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Impulsionado a uma ação curta e imediata sem risco à vida (sem teste de Coragem).
>   * **2 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Impulsionado a agir por até 2 horas, aceitando risco moderado (Coragem 9).
>   * **3 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Impulsionado a agir em algum momento da semana, aceitando risco elevado (Coragem 15).
>   * **4 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Reage de forma imediata e totalmente irracional até o final do dia.
>
>
> ### Seduzir
> * **Atributo de Influência:** **Manipulação**
> * **Perícia de Rolagem:** `Persuasão/Manipulação + Seduzir` vs. `DI`
> * **Consequência:** Linguagem corporal e insinuações para despertar comportamento libidinoso.
> * **Modificadores Situacionais:**
>   * $+6$: Ambos já estavam dispostos à interação romântica/sexual.
>   * $+3$: Compatibilidade presente, ambiente privado ou alvos embriagados.
>   * $\text{DI}+3$: Risco de interrupção imediata por terceiros.
>   * $\text{DI}+6$: Presença de familiares ou do parceiro romântico oficial do alvo.
>   * $\text{DI}+12$: Incompatibilidade de orientação sexual ou aversão física total.
> * **Efeitos por [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]] Sofrido:**
>   * **1 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Encantado; mantém pudor e cortesia formal, oferecendo pequenas gentilezas.
>   * **2 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Excitado; mantém tom formal, mas concede favores maiores em até 2 horas.
>   * **3 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Entrega-se à atração; reduz o pudor ao nível Informal e aceita riscos moderados até o fim do dia.
>   * **4 [[sistemas/resolucao-de-cenas/intriga#níveis-de-efetividade-da-intriga-nei|NEI]]:** Apaixonado/Descontrolado; atua sob tom Animalesco, pronto para cumprir qualquer exigência até a noite seguinte.
>
>
>
>

> [!note]- <span id="modalidades-especiais-de-intriga"></span>✉️ Modalidades Especiais de Intriga
> ### Intriga com Animais
> Aplicam-se integralmente as regras do sistema padrão, efetuando a substituição das Manobras:
>
> ```
> [ Charme / Barganha / Seduzir ]      ──>  Encantar (rola Persuasão com Encantar)
> [ Intimidar / Incitar / Provocar ]   ──>  Treinar (rola Manipulação com Treinar)
> ```
>
> Encantar e Treinar são especialidades de [[sistemas/resolucao-de-cenas/atributos-e-especialidades#manipulação|Manipulação]], ativas e só para animais: Encantar rola **Persuasão** com Encantar, Treinar rola **Manipulação** com Treinar. O Atributo de Influência de cada Manobra continua o da Manobra substituída.
>
> * **Intriga Rápida com Animais:** `Persuasão com Encantar` ou `Manipulação com Treinar` vs. `Vontade do Animal`.
> * **Atuação Passiva:** Substituída por `Dedicação Passiva`.
> * **Cálculo da [[sistemas/resolucao-de-cenas/intriga#defesa-de-intriga-di|Defesa de Intriga (DI)]] do Animal:** $\mathbf{DI = Vontade - Ast\acute{u}cia}$.
>
> | Patamar de Dificuldade | Faixa de Resultado ($\mathbf{Vontade - Ast\acute{u}cia}$) |
> | :---: | :---: |
> | **Fácil (3)** | Valor negativo ou $0$ |
> | **Desafiadora (9)** | $1$ ou $2$ |
> | **Difícil (15)** | $3$ ou $4$ |
> | **Heroica (21)** | $5$ ou mais |
>
>
> ### Intriga por Texto
> Utilizada em comunicações à distância por texto (mensagens, e-mail). A rolagem e a Influência são as mesmas da intriga falada: Persuasão ou Manipulação com a especialidade da Manobra, Influência pelo Atributo de Influência da Manobra. O custo do texto é tempo: o remetente estabelece o Tipo de Iniciativa (**[[sistemas/resolucao-de-cenas/intriga#ponderar|Ponderar]]**, **[[sistemas/resolucao-de-cenas/intriga#etiqueta|Etiqueta]]** ou **[[sistemas/resolucao-de-cenas/intriga#escudo-de-reputação|Escudo de Reputação]]**) e o Tratamento da mensagem com base na sua graduação no idioma usado — no idioma natal, a graduação é o Status atual.
>
> #### Tabela de Redação e Envio de Mensagens
>
> | Graduação no idioma usado | Tratamento Máximo Oferecido | Manobras por Hora de Escrita | Máx. Manobras por Mensagem | Máx. Manobras por E-mail |
> | :---: | :---: | :---: | :---: | :---: |
> | **Graduação 2** | VP 3 (Informal) | 1 Manobra | 1 Manobra | 4 Manobras |
> | **Graduação 3** | VP 5 (Formal) | 2 Manobras | 3 Manobras | 5 Manobras |
> | **Graduação 4+** | VP 7 (Solenidade) | 3 Manobras | 5 Manobras | 6 Manobras |
>
> * **Penalidade de Tratamento:** Redigir em Tratamento Solene impõe $-2$ Manobras/hora; Tratamento Formal impõe $-1$ Manobra/hora. Se o resultado de Manobras/hora for $0$, a mensagem não pode ser escrita.
> * **Restrições:** O remetente não pode utilizar Tratamento Animalesco.
> * **Reação do Destinatário:** Ao ler a mensagem, o destinatário pode aceitar a intriga, **[[sistemas/resolucao-de-cenas/intriga#teimar|Teimar]]** para resistir, ou tentar **[[sistemas/resolucao-de-cenas/intriga#sair-da-intriga-iniciar-combate|Sair da Intriga]]** (substituindo Agilidade+Rapidez por `Vontade + Dedicação` contra Dificuldade Desafiadora 9). Se a mensagem possuir o Tratamento adequado, a intriga nunca é reduzida a menos de 1 turno.
>
>
> ### Intriga com Fontes Escritas
> Ocorre quando um personagem estuda uma fonte escrita (livro, artigo, site, revista) para extrair conhecimento. O autor da fonte atua como o interlocutor passivo.
>
> * **Teste de Leitura:** `Conhecimento + Pesquisa` vs. Dificuldade por Tempo Gasto.
> * **Tabela de Tempo de Leitura:**
>   * **Fácil (3):** 3 períodos ao longo de 3 dias $\implies$ O Autor executa **5 Manobras**.
>   * **Desafiadora (9):** 2 períodos ao longo de 3 dias $\implies$ O Autor executa **3 Manobras**.
>   * **Difícil (15):** 1 período do dia (3 horas em 1 dia) $\implies$ O Autor executa **2 Manobras**.
>   * **Heroica (21):** Mínimo de 1 hora de leitura contínua $\implies$ O Autor executa **1 Manobra**.
> * **Mecânica de Resolução:** Cada GS obtido no teste de Pesquisa autoriza o leitor a fazer **1 pergunta direta** ao conteúdo da fonte. O leitor não pode influenciar o autor, mas pode ter sua [[sistemas/resolucao-de-cenas/intriga#compostura|Compostura]] reduzida pelas ideias da fonte.
> * **Falha Crítica:** O leitor absorve conclusões distorcidas transmitidas por uma projeção mental fictícia ("vozes da sua cabeça").
> * **[[sistemas/resolucao-de-cenas/intriga#efeitos-de-idioma|Bônus de Erudição]]:** Recebe $+1B$ no teste para cada 2 graduações que possuir no idioma da fonte — graduação 1 compreende sem bônus, graduação 0 é Barreira Linguística; no idioma natal, a graduação é o Status atual.
>
>
>
>

> [!note]- <span id="regras-complementares-e-idiomas"></span>📚 Regras Complementares e Idiomas
> ### Efeitos de Idioma
> Cada idioma é uma especialidade passiva de [[sistemas/resolucao-de-cenas/atributos-e-especialidades#status|Status]], de lista aberta e nomeada pelo jogador: francês, inglês, crioulo, gírias de rua, sinais. A graduação num idioma é consultada nestes efeitos; as rolagens da intriga são de Persuasão ou Manipulação com a especialidade da Manobra.
> * **Idioma Natal:** Registrado na criação da ficha. Sua graduação é igual ao Status atual do personagem, gratuita e nos dois sentidos: subiu o Status, o natal sobe; caiu o Status, o natal cai. Exigência de 4B num idioma é cumprida pelo natal quando o Status é 4 ou mais.
> * **Idioma comprado:** A graduação é a investida na especialidade daquele idioma, sob Status.
> * **Graduação:** 0, não compreende o idioma e vale a Barreira Linguística; 1, compreende, sem bônus de Erudição; cada 2 graduações concedem $+1B$ de Erudição — graduações 2–3, $+1B$; 4–5, $+2B$; 6–7, $+3B$.
> * **Barreira Linguística:** Com graduação 0 no idioma utilizado pelo atacante, o atacante sofre **$-3D$ em todos os testes** de Persuasão ou Manipulação e fica impedido de participar de intrigas por Texto ou Fontes Escritas.
> * **Bônus de Erudição:** Demonstrar domínio de idiomas acadêmicos ou rituais concede o bônus da graduação durante toda a intriga. Gírias de Rua é idioma de rua: com graduação 1 ou mais, compreende quem fala gíria e afasta a Barreira Linguística.
> * **Analfabetismo:** É defeito de [[sistemas/resolucao-de-cenas/atributos-e-especialidades#status|Status]], na [[sistemas/defeitos/lista-de-desvantagens#inabilidade|Inabilidade]]. No idioma natal, mesmo Status 1 escreve o básico do próprio idioma, ainda que analfabeto funcional para os padrões modernos.
> * **Destrave:** Os Efeitos de Idioma entram na intriga pelo grau de sucesso de [[sistemas/resolucao-de-cenas/intriga#etiqueta|Etiqueta]] e de [[sistemas/resolucao-de-cenas/intriga#escudo-de-reputação|Escudo de Reputação]], como dito em cada iniciativa.
>
>
> ### Memória em Intriga
> Quando o personagem realiza um teste de **Memória** durante a fase de Diálogo e recorda dados cruciais para a negociação:
> * **1 GS em Memória:** Concede $+1B$ na Iniciativa ou em todas as Manobras nas quais a informação lembrada seja relevante.
> * **3+ GS em Memória:** Concede $+1D$ na Iniciativa ou nas Manobras aplicáveis.
>
>

> [!note]- <span id="matriz-de-traços-de-personalidade"></span>🧭 Matriz de Traços de Personalidade
> ### Objetivos e Motivações
>
> | Objetivo | Descrição do Objetivo | Motivação | Descrição da Motivação |
> | :--- | :--- | :--- | :--- |
> | **Iluminação** | Alcançar compreensão profunda e transcendental. | **Fé** | Crença espiritual ou filosofia de vida inabalável. |
> | **Maestria** | Atingir o ápice técnico em uma arte ou perícia. | **Rotina** | Disciplina diária e rigor de prática contínua. |
> | **Fama** | Ser reconhecido e celebrado em todo o cenário. | **Atenção** | Busca constante por ser o centro dos olhares. |
> | **Conhecimento** | Descobrir segredos ocultos e dados esquecidos. | **Curiosidade** | Impulso de desbravar o desconhecido. |
> | **Amor** | Encontrar um vínculo romântico verdadeiro e pleno. | **Paixão** | Emoções intensas que guiam as decisões. |
> | **Poder** | Ascender a posições de autoridade e domínio. | **Controle** | Desejo inabalável de comandar seu entorno. |
> | **Segurança** | Estabelecer proteção física e estabilidade aos seus. | **Medo** | Preocupação com perigos e busca por abrigo. |
> | **Vingança** | Fazer justiça própria contra quem o prejudicou. | **Dor** | Mágoa profunda derivada de traumas sofridos. |
> | **Riqueza** | Acumular fortunas e recursos de grande escala. | **Ganância** | Apetite insaciável por bens materiais. |
> | **Liberdade** | Viver sem restrições ou amarras externas. | **Independência** | Desejo de autossuficiência e autonomia total. |
> | **Redenção** | Redimir erros passados através de boas ações. | **Culpa** | Remorso por falhas prévias e busca de perdão. |
>
>
> ### Vícios e Virtudes
>
> | Vício | Descrição do Vício | Virtude | Descrição da Virtude |
> | :--- | :--- | :--- | :--- |
> | **Ganancioso** | Desejo desmedido por acumular riquezas. | **Caridoso** | Generosidade e disposição em ajudar terceiros. |
> | **Devasso** | Indulgência excessiva em prazeres carnais. | **Casto** | Pureza, moderação e autocontrole sensório. |
> | **Covarde** | Hesitação e medo diante do perigo ou desafio. | **Corajoso** | Bravura e firmeza para encarar ameaças. |
> | **Desonesto** | Propensão a mentir, enganar ou trair acordos. | **Honesto** | Integridade absoluta, fala e age com verdade. |
> | **Arrogante** | Orgulho desmedido, desvalorizando terceiros. | **Humilde** | Visão modesta quanto à própria importância. |
> | **Preconceituoso** | Julgamento injusto e aversão a certos grupos. | **Justo** | Equidade e busca imparcial pelo que é certo. |
> | **Bruto** | Comportamento insensível, rude. | **Gentil** | Trata terceiros com afabilidade e consideração. |
> | **Impiedoso** | Crueldade e ausência total de compaixão. | **Piedoso** | Misericórdia e facilidade em oferecer o perdão. |
> | **Traiçoeiro** | Propenso a violar a confiança alheia por ganho. | **Devoto** | Lealdade inabalável a uma causa ou pessoa. |
> | **Tolo** | Imprudência, inocência ou julgamento falho. | **Sábio** | Discernimento, prudência e vasto julgamento. |
>
>

