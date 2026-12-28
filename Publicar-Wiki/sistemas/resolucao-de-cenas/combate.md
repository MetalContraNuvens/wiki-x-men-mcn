---
title: "Combate"
description: "Regras padrão de combate, turnos, ações e manobras."
aliases:
  - "Combate"
  - "Sistemas/Sistema de Combate"
  - "sistemas/resolução-de-cenas/combate"
---

Combate se resolve por tipo de ação, nesta ordem: [[#definições-de-escala-temporal|Turno]] e Economia de Ações, [[#iniciativa-de-combate|Iniciativa]], Intriga, Saque, Foco, Deslocamento, Defesa e Ataque por último. Cada etapa fica recolhida num grupo azul; clique no grupo para abrir, ou num link interno para ir direto à seção já expandida. Use o filtro no topo da página para achar uma manobra ou regra sem rolar a página inteira. Os valores de cada ataque vêm do sistema de [[sistemas/resolucao-de-cenas/armas|Armas]].

> [!note]- <span id="turno-e-economia-de-ações"></span>⏳ Turno e Economia de Ações
> O Sistema de Combate é estruturado em rodadas e turnos contínuos. Cada participante gerencia uma economia rígida de ações para atacar, defender, movimentar-se e executar manobras táticas.
>
> ### Economia de Ações por Rodada
>
> Cada combatente tem direito a **3 Ações por [[#definições-de-escala-temporal|Rodada]]**, distribuídas da seguinte forma:
>
> - **Configuração Padrão:** 1 [[#economia-de-ações-por-rodada|Ação Primária]] + 1 [[#economia-de-ações-por-rodada|Ação Secundária]] + 1 [[#economia-de-ações-por-rodada|Reação]].
> - **Configuração Alternativa:** 2 Ações Secundárias + 1 [[#economia-de-ações-por-rodada|Reação]].
>
> ### Definições de Escala Temporal
>
> - **Turno:** A janela de atuação ativa do personagem. Ocorre quando chega a sua vez na ordem de iniciativa.
> - **Rodada:** O ciclo de tempo individual de CADA combatente. A rodada de um personagem começa no início de seu [[#definições-de-escala-temporal|Turno]] e encerra imediatamente antes do início do seu próximo Turno na ordem de iniciativa. Como cada combatente possui sua própria ordem, existem múltiplas rodadas ocorrendo simultaneamente na cena.
>
> ### Classificação e Tipos de Ações
>
> As manobras dividem-se em 6 tipos funcionais:
>
> - **🗡️ Ataque:** Manobras agressivas destinadas a infligir dano, desarmar ou dominar fisicamente o oponente.
> - **🛡️ Defesa:** Ações passivas e ativas focadas em mitigar dano, bloquear ou esquivar de investidas.
> - **🏃 Deslocamento:** Ações que alteram a posição espacial, postura ou alcance no campo de batalha.
> - **🎯 Foco:** Manobras de preparação, concentração, furtividade, ajustamento tático ou aceitação de desgaste.
> - **🎭 [[sistemas/resolucao-de-cenas/intriga|Intriga]]:** Comunicação, comandos de liderança, táticas psicológicas e interação com montarias.
> - **⚔️ Saque:** Gestão de inventário, empunhadura, recarga, saques rápidos e manipulação de itens.
>
> ### Regra de Exclusividade do Tipo de Ação
>
> **É terminantemente proibido realizar o mesmo tipo de ação como [[#economia-de-ações-por-rodada|Ação Primária]], Secundária e [[#economia-de-ações-por-rodada|Reação]] dentro da mesma rodada**, salvo permissão explícita de uma [[sistemas/resolucao-de-cenas/armas#qualidade-qa|Qualidade]].
>
> - _Exemplo 1:_ Se o combatente realizou um **[[#contra-ataque|Contra-ataque]] 🗡️** (Reação do Tipo Ataque), não pode executar outra manobra do Tipo Ataque (como _Ataque Poderoso_ ou _Ataque Leve_) como [[#economia-de-ações-por-rodada|Ação Primária]] ou Secundária na mesma rodada.
> - _Exemplo 2:_ Se o combatente executou uma **[[#corrida|Corrida]] 🏃** (Ação Primária do Tipo Deslocamento), não pode estender seu movimento realizando outra manobra do Tipo Deslocamento (como _Movimento_) como [[#economia-de-ações-por-rodada|Ação Secundária]] ou Reação.

> [!note]- <span id="iniciativa"></span>🚦 Iniciativa
> ### 🚦 Iniciativa de Combate
>
> A [[#iniciativa-de-combate|Iniciativa]] determina a ordem cronológica de atuação no turno. No início do combate (ou ao mudar de postura), cada combatente realiza o teste ativo especificado pela sua **Intenção de Combate**.
>
> ### Critérios de Desempate na Iniciativa
>
> Em caso de valores idênticos no teste de Iniciativa, aplique rigorosamente a seguinte hierarquia de desempate:
>
> 1. Maior Resultado no Teste Ativo.
> 2. Maior Resultado no Teste Ativo, somando os Dados Bônus (**Bs**) descartados.
> 3. Repetição do Teste Ativo.
> 4. Maior Valor [[#economia-de-ações-por-rodada|Passivo]] da Especialidade utilizada.
> 5. Maior Graduação no Atributo exigido pela Iniciativa.
> 6. Maior Graduação na Especialidade exigida pela Iniciativa.
> 7. Rolagem de dado puro (desempate aleatório).
>
> ### Efeitos por Graus de Sucesso na Iniciativa
>
> A margem de vitória na rolagem de Iniciativa em relação ao oponente (ou em relação à Dificuldade estática) gera **[[sistemas/resolucao-de-cenas/testes#graus-de-sucesso-gs|Graus de Sucesso]] (GS)** que destravam modificadores de dano, precisão e mobilidade aplicados às manobras do turno.
>
> ### 🗡️🛡️🏃🎯🎭⚔️ Tabela de Intenções de Combate
>
> A Intenção reflete a atitude mental e tática do personagem. Ela determina o teste de Iniciativa e limita as opções de **Ação Primária** permitidas no turno.
>
> | Intenção | Teste de Iniciativa | Ação Primária Possível |
> | :--- | :--- | :--- |
> | **Desprevenido**<br><small>Tranquilo, reage aos eventos sem preparo prévio.</small> | _Notar Passivo_ | [Saque ⚔️](#saque)️ |
> | **Defender**<br><small>Preparado para lutar minimizando danos sofridos.</small> | _Agilidade com Rapidez_ | [Saque ⚔️](#saque)️ ou [Ataque 🗡️](#ataque)️ ou [Defesa 🛡️](#defesa)️ |
> | **Matar**<br><small>Ímpeto agressivo focado em eliminar o oponente.</small> | _Agilidade com Rapidez_ | [Saque ⚔️](#saque)️ ou [Ataque 🗡️](#ataque)️ ou [Deslocamento 🏃](#deslocamento) |
> | **Conter**<br><small>Emprega meios físicos para imobilizar sem ferir gravemente.</small> | _Agilidade com Rapidez_ | [Saque ⚔️](#saque)️ ou [Foco 🎯](#foco) ou [Deslocamento 🏃](#deslocamento) |
> | **Focar**<br><small>Esforço para ignorar o entorno e focar em uma tarefa.</small> | _Dedicação Passivo_ | [Saque ⚔️](#saque)️ ou [Foco 🎯](#foco) |
> | **Guardar**<br><small>Posiciona-se para proteger uma pessoa, objeto ou passagem.</small> | _Percepção com Notar_ | [Saque ⚔️](#saque)️ ou [Defesa 🛡️](#defesa)️ ou [Deslocamento 🏃](#deslocamento) |
> | **Fugir**<br><small>Afasta-se da zona de engajamento buscando segurança.</small> | _Atletismo com Correr_ | [Saque ⚔️](#saque)️ ou [Deslocamento 🏃](#deslocamento) |
> | **Surpreender**<br><small>Move-se oculto e silencioso para pegar o inimigo sem guarda.</small> | _Agilidade com Esgueirar_ | [Saque ⚔️](#saque)️ ou [Ataque 🗡️](#ataque)️ ou [Foco 🎯](#foco) |
> | **Liderar**<br><small>Emite comandos e coordena a atuação do grupo ou tropa.</small> | _Status com Reputação_ | [Saque ⚔️](#saque)️ ou [Intriga 🎭](#intriga-no-combate) |

> [!note]- <span id="intriga-no-combate"></span>🎭 Intriga no Combate
> ### 🎭 COORDENAR CAMPO DE BATALHA
>
> - **Custo:** Efeito de Iniciativa (Intenção Liderar).
> - **Efeito:** Teste de **Status com Reputação** (Dificuldade padrão Desafiadora 9). Distribui **+1R1 por GS** entre os aliados. Aliados instruídos que executem ordens diretas recebem **+1R1 por GS** em todos os testes ativos daquela ação.
>
> ### 🎭 FALA COMPLEXA
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]] + [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Desenvolve argumentos detalhados, ameaças elaboradas ou propostas de rendição/negociação durante o combate (ex: "Seus filhos são meus reféns no esconderijo, desistam ou morrerão!").
>
> ### 🎭 FALA CURTA
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Comunicação tática rápida indicando alvos ou posições na cena (ex: "Protejam o Rei!", "Inimigo atrás da árvore!").
>
> ### 🎭 CAVALGAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Emite ordens diretas à montaria e a conduz: teste de **Sobrevivência com [[sistemas/resolucao-de-cenas/atributos-e-especialidades#sobrevivência|Cavalgar]]**; montaria sem treino para a guerra exige teste de [[sistemas/resolucao-de-cenas/intriga#intriga-com-animais|Intriga com Animais]].
>
> ### 🎭 EXCLAMAÇÃO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Comunicado de uma única palavra ou grito de alerta (ex: "Corra!", "Cuidado!", "Lute!").

> [!note]- <span id="saque"></span>⚔️ Saque
> ### ⚔️ <span id="regras-de-carga-e-volume"></span>Regras de Carga e Volume
>
> A soma do volume final dos itens portados — o [[sistemas/resolucao-de-cenas/armas#volume|Volume]] com o modificador de qualidade de [[sistemas/resolucao-de-cenas/armas|Armas]] — determina a penalidade de mobilidade e ações do personagem.
>
> - **Carregar / Equipar (Passivo):** Todo item Equipado está sendo Carregado, mas nem todo item Carregado está Equipado.
> - **Limite de Equipamento:** Não é possível Equipar um item cujo [[sistemas/resolucao-de-cenas/armas#volume|Volume]] seja superior à graduação em **Atletismo + Força** do personagem.
> - **Penalidades por [[sistemas/resolucao-de-cenas/armas#volume|Volume]]:** Para cada nível de Volume Total mantido, o personagem sofre **-1 em todos os Passivos** e em [[sistemas/resolucao-de-cenas/testes|testes]] ativos de Agilidade, Atletismo e Percepção.
> - **Colapso por Volume:** Se o [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] (Deslocamento) for reduzido a menos de 0 devido ao Volume, o personagem é obrigado a largar itens imediatamente até que seu [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] se reatribua a 0.
>
> ### ⚔️ <span id="carregar-equipar"></span>CARREGAR / EQUIPAR
>
> - **Custo:** Passivo.
> - **Efeito:** Apenas itens devidamente **Equipados** podem ser usados como arma para realizar Ataques ou conceder bônus de [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]].
>
> ### ⚔️ <span id="recarregar"></span>RECARREGAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação de Saque]].
> - **Efeito:** Recarrega a arma de Pontaria. A munição se conta; as características do disparo já estão na arma como item só, em [[sistemas/resolucao-de-cenas/armas|Armas]].
>
> ### ⚔️ <span id="desempacotar"></span>DESEMPACOTAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Permite vasculhar e equipar ou guardar um ou mais itens que estejam protegidos/guardados em mochilas, baús ou recipientes no corpo ou no ambiente imediato.
>
> ### ⚔️ <span id="saque-duplo"></span>SAQUE DUPLO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Equipa ou guarda até duas armas simultaneamente (uma em cada mão) ao alcance dos braços.
>
> ### ⚔️ <span id="pegar-do-chão"></span>PEGAR DO CHÃO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Abaixa-se e equipa ou guarda até dois itens caídos no solo (um em cada mão) e retorna à postura em pé.
>
> ### ⚔️ <span id="soltar-desempalar"></span>SOLTAR / DESEMPALAR
>
> - **Custo:** Passivo (no momento do Saque).
> - **Efeito:** Para remover uma arma cravada em um corpo ou objeto durante um Saque, faça um teste de **Atletismo com Força** contra Dificuldade igual à _Durabilidade_ do item/armadura.
>   - Cada tentativa causa 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]] ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] no alvo empalado.
>   - Cada GS adicional causa mais 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]] ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]].
>
> ### ⚔️ <span id="remover-arma-empalada"></span>REMOVER ARMA EMPALADA
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Um aliado ou o próprio personagem pode desempalar uma arma cravada mediante um teste de **Cura com Cuidados** (Dificuldade $9 + \frac{1}{3}$ [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]]).
>   - A tentativa bem-sucedida causa 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]] ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]].
>   - Uma **Falha Crítica** causa obrigatoriamente 1 **[[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]]**.
>
> ### ⚔️ <span id="saque-guardar"></span>SAQUE / GUARDAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Equipa ou guarda uma única arma ou item ao alcance das mãos.
>
> ### ⚔️ <span id="saque-rápido"></span>SAQUE RÁPIDO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Equipa ou guarda uma única arma leve de [[sistemas/resolucao-de-cenas/armas#alcance|Alcance]] 0 e Volume 0 (como facas ou canivetes). Arma com design **Natural** já está equipada.
>
> ### ⚔️ <span id="remover-parte-do-traje"></span>REMOVER PARTE DO TRAJE
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Desprende componentes de proteção rígida (capacete, placas de torso, joelheiras) para recuperar mobilidade. Reduz **6 de [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]] para cada ponto de Volume de armadura removido**. Não pode reduzir o Volume da armadura a zero.
>
> ### ⚔️ <span id="pegar-no-ar"></span>PEGAR NO AR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Intercepta, equipa ou guarda um objeto arremessado ou lançado na direção do alcance das mãos.
>
> ### ⚔️ <span id="largar-entregar"></span>LARGAR / ENTREGAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Larga no solo ou entrega nas mãos de um aliado até dois itens equipados na distância de 0 metros.

> [!note]- <span id="foco"></span>🎯 Foco
> ### 🎯 AÇÃO FURTIVA
>
> - **Custo:** Efeito de Iniciativa (Intenção Surpreender).
> - **Efeito:** Torna as ações do combatente imperceptíveis para qualquer oponente cujo **Passivo de Notar** seja inferior ao resultado da rolagem de Iniciativa (_Agilidade com Esgueirar_).
>   - Alvos que não notarem o atacante não podem designá-lo como alvo e perdem o atributo **Percepção** em sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] contra o ataque furtivo.
>   - Ao realizar uma ação ostensiva (como atacar), a posição é revelada para todos na cena imediatamente após a conclusão da ação.
> - **Modificadores Situacionais para Furtividade / Notar:**
>   - _Luz:_ Luz/Sombra forte (-1B Furtividade / +1B Notar); Baixa Luz (+1B Furtividade / -1B Notar); Escuridão Total (+2B Furtividade / -2B Notar).
>   - _Som:_ Local Barulhento (+1B Furtividade / -1B Notar); Local Silencioso e Reverberante (-1B Furtividade / +1B Notar).
>   - _Cobertura:_ Obstáculo Médio (+1B Furtividade / -1B Notar); Obstáculo Maior (+2B Furtividade / -2B Notar).
>   - _Volume:_ -1B na Furtividade para cada 2 pontos de Volume Carregado.
>
> ### 🎯 PASSAR O TURNO
>
> - **Custo:** Passivo.
> - **Efeito:** Se ainda não utilizou suas Ações Primária e Secundária, o personagem pode adiar sua atuação para um momento posterior da rodada.
>   - Ao final do turno de qualquer combatente, o personagem pode declarar que assumirá seu turno.
>   - Se a rodada encerrar sem que tenha agido, recebe **+2B na Iniciativa de Combate** ou em outro teste no início da próxima rodada.
>
> ### 🎯 FADIGA
>
> - **Custo:** Passivo (Máximo 1 vez por rodada).
> - **Efeito:** Aceita 1 ponto de **Fadiga** (impondo penalidade cumulativa de -1 em todos os testes ativos/passivos). O limite máximo de Fadiga acumulável é igual à graduação no atributo **Vigor**. Usos imediatos de Fadiga em combate:
>   - Ignorar metade do Volume Total (arredondado para baixo) por 1 rodada.
>   - Ignorar a Penalidade de Armadura (PA) por 1 rodada.
>   - Ignorar 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] ativa por 1 rodada.
>   - Ignorar todos os [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]] ativos por 1 rodada.
>   - Ganhar 1 [[#economia-de-ações-por-rodada|Ação Secundária]] ou 1 Reação EXTRA no turno.
>
> ### 🎯 PROCURAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Realiza um teste de **Percepção com Notar** contra o Passivo de Esgueirar de alvos ocultos ou contra Dificuldade estática do ambiente para detectar armadilhas ou passagens secretas.
>
> ### 🎯 CONCENTRAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Recebe **+1B no próximo teste de Ataque**.
>   - Em posições elevadas (como sacadas, passarelas ou telhados), expande o alcance de armas de Pontaria: Curta Distância passa a Média; Média passa a Longa; Longa recebe +1B adicional.
>
> ### 🎯 MIRAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Aplica os efeitos de _Concentrar_ e, em contrapartida, abre mão da Percepção na sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] até o início do seu próximo turno.
>
> ### 🎯 PREPARAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]] ou [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Declara o gatilho para uma Reação específica.
>   - Se preparado como _Ação Secundária_: recebe **+1B** no teste da Reação quando o gatilho for acionado.
>   - Se preparado como _Ação Primária_: recebe **+1D** no teste da Reação.
>
> ### 🎯 DESARMAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Prepara o próximo ataque para desarmar. Se o ataque superar a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] e o Passivo de Luta do alvo (o que for maior), o atacante sacrifica Graus de Sucesso (GS) do Dano para remover a arma do inimigo. Arma com design **Desarmar** concede **+1D** neste teste.
>   - **-1 GS:** Perde a empunhadura (a arma deixa de estar Equipada, mas continua Carregada pelo alvo).
>   - **-2 GS:** A arma é arremessada a 1 metro de distância para cada 6 entre os Dados Válidos (mínimo 1m) em direção aleatória.
>   - **-3 GS:** O atacante escolhe a direção na qual a arma cai.
>   - **-4 GS:** Se possuir uma mão livre, o atacante equipa a arma desarmada imediatamente.
>
> ### 🎯 DERRUBAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Prepara o próximo ataque para derrubar o alvo. Se superar a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] e o Passivo de Equilíbrio/Cavalgar do alvo (o que for maior), sacrifica GS do dano para derrubá-lo. Com design _Agarrar_, é possível cair junto com o alvo para ganhar **+1D** no teste.
>   - **-1 GS:** O alvo cai no mesmo lugar, mas amortece a queda (soma Agilidade na [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]] do impacto).
>   - **-2 GS:** O alvo cai sem jeito (não soma Agilidade na [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]]).
>   - **-3 GS:** O alvo é arremessado a 2 metros de distância para cada 6 nos Dados Válidos (-1m para cada 2 graduações em Atletismo+Vigor do alvo).
>   - **-4 GS:** O alvo cai de mau jeito e sofre 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]] ou 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] imediata.
>
> ### 🎯 DISTRAIR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Arremessa poeira, líquido ou panos no rosto do inimigo. Teste de **Ladinagem com Prestidigitação** contra o _Passivo de Notar_ do alvo.
>   - **1 GS:** O alvo perde sua primeira [[#economia-de-ações-por-rodada|Reação]] do turno (pode aceitar [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] para ter outra).
>   - **2 GS:** O alvo fica impossibilitado de realizar Reações contra o atacante neste turno.
>   - **3 GS:** O alvo perde a Percepção em sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] até o final do seu próximo turno.
>   - **4 GS:** O alvo perde TODAS as Reações durante a rodada inteira.
>
> ### 🎯 FINTAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Caso uma ação do combatente esteja para ser cancelada por uma Reação adversária (como um [[#contra-ataque|Contra-ataque]]), o combatente pode usar _Fintar_ para abortar sua própria ação como blefe, aceitar 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] e realizar outra [[#economia-de-ações-por-rodada|Ação Primária]] ou [[#economia-de-ações-por-rodada|Secundária]] no mesmo turno.
>
> ### 🎯 ADAPTAÇÃO
>
> - **Custo:** Passivo.
> - **Efeito:** Permite alterar a Intenção de Combate ao final do turno. Rola-se a nova Iniciativa; se a ordem mudar, a nova posição vale a partir da próxima rodada. Os demais benefícios da nova Intenção entram em vigor imediatamente.
>
> ### 🎯 ADAPTAÇÃO RÁPIDA
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Executa a manobra _Adaptação_ imediatamente em resposta às ações de outros combatentes fora do seu turno.

> [!note]- <span id="deslocamento"></span>🏃 Deslocamento
> ### Movimento Passivo (MOV)
>
> O deslocamento base por ação é calculado pela fórmula:
> $$\mathbf{MOV = 3m + \left\lfloor \frac{\text{Atletismo} + \text{Correr}}{2} \right\rfloor}$$
>
> - **Reduções:** Cada 4 pontos no total de [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]]+[[sistemas/resolucao-de-cenas/intriga#frustração|Frustração]]+[[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] ou cada 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] reduz o [[#movimento-passivo-mov|MOV]] em -1m.
> - **Morfologia:** Bípedes perdem -1m de [[#movimento-passivo-mov|MOV]] para cada 2 de Volume Carregado. Quadrúpedes perdem -1m de MOV para cada 4 de Volume Carregado.
> - **Arrastar:** Para mover um inimigo preso por _Agarrar_, faça um teste de **Atletismo com Força** contra o _Passivo de Força_ do oponente. Move ambos em 1m por GS (limitado ao [[#movimento-passivo-mov|MOV]] máximo). Se arrastado 1m além do seu MOV, o oponente cai.
>
> ### 🏃 CORRIDA
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Projeta o maior deslocamento no turno, equivalente a **$3 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]]** (multiplicação aplicada antes de penalidades de Volume ou Terreno).
>   - Qualquer ataque feito contra ou pelo personagem após se mover pelo menos $1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] sofre **-1D na rolagem de Ataque**.
>   - Soma $+1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] adicional ao deslocar-se para: _Fugir_ (afastar-se); _Matar/Conter_ (alcançar alvo); _Guardar_ (alcançar protegido).
>
> ### 🏃 MOVIMENTO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Deslocamento simples de até $1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] em terreno desobstruído. Terrenos complexos que exijam testes (Escalar, Salto, Equilíbrio) concedem apenas 1m de movimento por GS obtido no teste.
>
> ### 🏃 ESQUIVAR / CAIR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Caso não tenha realizado manobra de deslocamento na rodada, pode mover-se até $\frac{1}{2} \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] ou jogar-se no chão para evitar um ataque.
>   - Teste de **Agilidade com Rapidez** com modificadores de [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]]. O resultado substitui a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] contra o ataque.
>   - Se a esquiva não provocar uma [[#falha-crítica-do-atacante-na-dc|Falha Crítica]] no atacante, o personagem deve aceitar 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] ou cair no chão sofrendo 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]]/[[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]].
>
> ### 🏃 PROTEGER
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Move-se até $\frac{1}{2} \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] (ou $1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] se estiver na Intenção _Guardar_) para interceptar um ataque direcionado a um aliado, abrindo mão da Agilidade na sua própria [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]].
>   - Se o atacante não tiver alcance para ajustar o golpe, é obrigado a atacar o protetor.
>   - Se o atacante mantiver o alvo original, o protetor atua como _Obstáculo Médio/Maior_. Se o ataque falhar no alvo original mas superar a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do protetor, este sofre o dano.
>
> ### 🏃 LEVANTAR / MONTAR / DESMONTAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Levanta-se do solo permanecendo no mesmo metro ou monta/desmonta em uma montaria. Se o [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] for 3 ou menor, exige 1 Reação adicional além da Ação Secundária.
>
> ### 🦅 Regras de Movimento Aéreo (VOO) e Queda Livre
>
> ### VOO Passivo
>
> $$\mathbf{VOO = (8m \times \text{Graduação em Voar}) + (2m \times \text{Graduação em Atletismo})}$$
>
> - Ataques contra alvos em voo sofrem **-1D no teste de Ataque**.
> - Volume/[[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] reduz o VOO em -4m por ponto.
> - [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]]/[[sistemas/resolucao-de-cenas/intriga#frustração|Frustração]]/[[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] reduzem o VOO em -1m por ponto.
>
> ### Queda Livre e Tabela de Dano de Impacto
>
> A gravidade puxa 10m por turno em voo e aproximadamente 40m por turno em Queda Livre. Ao atingir o solo, o terreno realiza um **Ataque Múltiplo** contra o personagem, ignorando sua Percepção na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] e ignorando 100% da [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]] de armadura.
>
> - _Base de Dano:_ 6 (terra/grama) ou 10 (rochas pontudas/concreto).
>
> | Altura da Queda        | Estrutura do Ataque de Impacto do Solo                     |
> | :--------------------- | :--------------------------------------------------------- |
> | **Até 12 metros**      | 1 Ataque com **1D (+1B para cada 3m)**.                    |
> | **Até 21 metros**      | 2 Ataques de **5D (+1B para cada 7m)**.                    |
> | **Até 40 metros**      | 3 Ataques de **6D (+1B para cada 8m)**.                    |
> | **Até 80 metros**      | 4 Ataques de **7D + 5B (+1 em cada ataque para cada 5m)**. |
> | **Acima de 80 metros** | 5 Ataques de **7D + 7B (+2 em cada ataque para cada 5m)**. |
>
> - _Queda na Água:_ Reduz -2D no primeiro ataque de impacto.
> - _Queda de Veículos:_ Equivale a uma queda livre de 1m para cada 3m de deslocamento do veículo por turno.
>
> ### 🏃 VOAR (Ação Secundária)
>
> Desloca a velocidade VOO em metros em qualquer direção (+10m na descida / -10m na subida). Pode ser feita duas vezes no mesmo turno.
>
> ### 🏃 PLANAR (Reação)
>
> Redireciona o deslocamento aéreo em até metade da velocidade VOO.
>
> ### 🏃 NADAR (Ação Secundária)
>
> Na água, o corpo afunda 1m por turno (+1m por ponto de Volume). O deslocamento aquático é de 1m para cada 2 níveis em Atletismo + 2m para cada nível na especialidade Nadar.

> [!note]- <span id="defesa"></span>🛡️ Defesa
> ### Defesa de Combate (DC) Passiva
>
> A Dificuldade base para ser atingido por qualquer ataque é calculada por:
> $$\mathbf{DC = Agilidade + Atletismo + Percepção + Modificadores}$$
>
> ### Tabela de Modificadores Situacionais de DC
>
> - **Obstáculo Menor:** +2 [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] (objeto menor do mesmo TP do alvo).
> - **Obstáculo Médio:** +4 [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] (objeto maior do mesmo TP do alvo).
> - **Obstáculo Maior:** +8 [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] (objeto de TP maior que o alvo, mas ainda visível).
> - **Penalidade por F F F:** -1 na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] para cada 2 pontos acumulados em [[#barra-de-ferimentos-1x-vigor|Ferimento]]+[[sistemas/resolucao-de-cenas/intriga#frustração|Frustração]]+[[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]].
> - **Penalidade por [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]]:** -3 na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] para cada [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] ativa.
> - **Penalidade por Volume:** -1 na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] para cada 2 de Volume Carregado na luta.
> - **[[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] Defensiva:** O combatente pode aceitar 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] para ignorar [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]], [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]], PA ou Volume na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] durante 1 rodada.
>
> ### Falha Crítica do Atacante na DC
>
> Quando um atacante tira uma **Falha Crítica** ao tentar superar a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] em ataques de Luta, o defensor ganha **+1D em qualquer Ataque contra aquele oponente em seu próximo turno**. Falhas Críticas em Pontaria podem atingir alvos involuntários na cena com dano de 1 GS.
>
> ### 🛡️ <span id="levantar-a-guarda"></span>LEVANTAR A GUARDA
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Abre mão da Agilidade na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] para preparar a absorção. Executa a manobra _Deflexão_ e ganha **+1 de [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]] até o final da rodada para cada graduação em Atletismo + especialidade do ataque equipado**. Perde o bônus se trocar de arma.
>
> ### 🛡️ <span id="deflexão"></span>DEFLEXÃO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Recupera o design **[[sistemas/resolucao-de-cenas/armas#design-especial|Def]]** das armas equipadas — +1 de defesa de combate (mesmo que já tenha atacado com elas no turno). Escudos passam a atuar como _Obstáculos_ contra ataques de Pontaria.
>
> ### 🛡️ <span id="bloqueio"></span>BLOQUEIO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Executa a manobra _Deflexão_ imediatamente e aceita 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] (se impossibilitado de aceitar [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]], sofre 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]] ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] voluntária).
>
> ### 🛡️ <span id="recuperar-o-fôlego"></span>RECUPERAR O FÔLEGO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]] + [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Pausa para recuperar [[#barra-de-saúde-3x-vigor|Saúde]]. Teste de **Vigor com Vitalidade** (Dificuldade Automática 0).
>   - Cada GS recupera **3 pontos de [[#barra-de-saúde-3x-vigor|Saúde]]**.
>   - A manobra é cancelada se o personagem receber qualquer [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] na mesma rodada.
>   - _Modificadores:_ Volume (-1B a cada 2 de Volume); Deitado (+2B); Sentado/Montado (+1B); Sequencial (+1D por turno seguido dedicando-se a esta manobra); Local Quente/Elevado (-1B).

> [!note]- <span id="ataque"></span>🗡️ Ataque
>
> Arma é objeto; quem tem dano é o **ataque**. A mesma arma tem danos diferentes em ataques diferentes, e os valores de cada ataque — [[sistemas/resolucao-de-cenas/armas#dna|DnA]], [[sistemas/resolucao-de-cenas/armas#cruel|Cruel]], [[sistemas/resolucao-de-cenas/armas#crítico|Crítico]], [[sistemas/resolucao-de-cenas/armas#penetrante|Penetrante]], [[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]] e [[sistemas/resolucao-de-cenas/armas#rápido|Rápido]] — vêm do sistema de [[sistemas/resolucao-de-cenas/armas|Armas]].
>
> > [!note] <span id="fórmula-de-dano"></span>Fórmula de Dano
> > $$\mathbf{DANO = (DnA \times GS) + DnB}$$
> >
> > $$\mathbf{DANO\ LÍQUIDO = DANO - VA\ EFETIVO}$$
> >
> > - **[[sistemas/resolucao-de-cenas/armas#dna|DnA]]** — multiplica pelos Graus de Sucesso: o DnA do ataque, já com a qualidade e os demais efeitos calculados da arma.
> > - **DnB** — soma direto: atributo do atacante, **[[sistemas/resolucao-de-cenas/armas#cruel|Cruel]]** do ataque, **[[sistemas/resolucao-de-cenas/armas#crítico|Crítico]]** do ataque em acerto crítico (4+ GS), bônus da manobra e modificadores situacionais de dano.
> > - **GS (Graus de Sucesso):** sucessos da rolagem de Ataque acima da [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] do alvo.
> > - **Atributo do DnB:** Atletismo em ataque de Luta, Agilidade em ataque de Pontaria. O design [[sistemas/resolucao-de-cenas/armas#design-especial|Acuidade]] troca o atributo do dano para Agilidade.
> > - **[[#fórmula-de-dano|VA]] efetivo:** o Valor de Armadura (VA) do alvo reduzido pelo **[[sistemas/resolucao-de-cenas/armas#penetrante|Penetrante]]** do ataque.
> > - **[[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]]:** o ataque reduz o [[#fórmula-de-dano|VA]] do alvo pelo seu [[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]], conforme a manobra usada.
>>
> - **[[sistemas/resolucao-de-cenas/armas#cruel|Cruel]]** — dano que sempre entra no DnB; o atacante não escolhe omitir.
> - **[[sistemas/resolucao-de-cenas/armas#crítico|Crítico]]** — dano que entra no DnB a partir do quarto Grau de Sucesso.
> - **[[sistemas/resolucao-de-cenas/armas#penetrante|Penetrante]]** — no [[#ataque-preciso|Ataque Preciso]], ignora VA em valor igual ao Penetrante.
> - **[[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]]** — no [[#ataque-poderoso|Ataque Poderoso]], reduz o VA do alvo pelo seu valor.
>
> #### Dano: Tamanho e Porte (TP)
>
> [[#dano-tamanho-e-porte-tp|Tamanho e Porte]] influencia o dano causado e o dano recebido, entrando na Fórmula de Dano acima.
>
> A diferença significativa de tamanho entre combatentes aplica modificadores proporcionais na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]], no Dano infligido, no Volume do corpo e na manobra _Atropelar_.
>
> - **TP 1 (Significativa):** +1 DnA / +2 DnB / +6 [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]].
> - **TP 2 (Grande):** +2 DnA / +4 DnB / +12 [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]].
> - **TP 3 (Extrema):** +4 DnA / +8 DnB / +24 [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]].
>
> #### Dano: Coletivos
>
> Grandes massas de combatentes são tratadas como entidades únicas que operam sob a mesma economia de ações de um indivíduo. O dano de um coletivo entra na Fórmula de Dano acima, com o [[#dano-tamanho-e-porte-tp|Tamanho e Porte]] do coletivo.
>
> ### Modificadores Situacionais de Ataque e Dano
>
> ### Modificadores de Ataque
>
> - **Ajudar:** Múltiplos atacantes contra o mesmo alvo. Cada ajudante reduz a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do alvo em valor igual à sua graduação em Luta/Pontaria (até o mínimo de 0).
> - **Derrubado:** -1B na rolagem de Ataque enquanto estiver jogado no chão.
> - **[[sistemas/resolucao-de-cenas/armas#design-especial|Haste]]:** Alvo mais perto que o alcance máximo da haste exige [[#ataque-desajeitado|Ataque Desajeitado]] ou ataque com o bastão da haste.
> - **Furtivo:** +1D no Ataque e ignora a Percepção na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do alvo.
> - **Inimigo Indefeso:** +1D no Ataque e ignora a Agilidade na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do alvo.
> - **Submerso:** -2D em Luta e -1D em Pontaria (impossível arremessar armas).
> - **Terreno Superior / Inferior:** +1B / -1B no teste de Luta (não afeta Pontaria).
> - **Distância de Pontaria:** Curta, Média e Longa são categorias do ataque, pelo Alcance da arma — A0 Curta, A1 Média, A2 Longa, em [[sistemas/resolucao-de-cenas/armas#pontaria-disparo-arremesso-e-supressão|Armas]].
> - **Ricochete:** Manobra de [[sistemas/resolucao-de-cenas/atributos-e-especialidades#pontaria|Disparo]] e Arremesso: atingir o alvo pelo ricochete em superfície, contornando a cobertura e a linha direta.
> - **Supressão:** Manobra de ataque, ação primária, sem alvo e com dificuldade fixa: fogo de cobertura sobre uma área, com objetivo de distração. O dano é ilustrativo e interpretativo, o narrador decide os efeitos no cenário. Oponente com [[sistemas/resolucao-de-cenas/atributos-e-especialidades#vontade|Coragem]] passiva menor que o ataque busca cobertura ou não pode sair dela.
>
> ### Modificadores de Dano
>
> - **Carga:** Ao atacar com Luta no final de um deslocamento, ganha **+2 de DnB para cada 3m deslocados** em linha reta antes do golpe.
> - **Montado:** Em investida montada, adiciona o _Nível de Tração_ como DnB para cada ponto de Força da montaria.
> - **Atropelar:** Guiar montaria sobre inimigos. Teste de **Sobrevivência com Cavalgar** contra a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] dos alvos.
>   - DnA = TP (+1/+2/+4).
>   - DnB = TP (+4/+8/+16) + [[#regras-de-carga-e-volume|Carga]] + Atletismo+Vigor da montaria.
>   - A montaria perde -2m de [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] e o atacante sofre -1D no teste para cada alvo atropelado após o primeiro.
>
> ### 🗡️ <span id="ataque-amplo"></span>ATAQUE AMPLO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Executa um [[#ataque-desajeitado|Ataque Desajeitado]] com a especialidade do ataque (Corte ou Contusão) varrendo um arco de 180º contra múltiplos alvos adjacentes.
>   - Compara o resultado do ataque com a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do primeiro alvo; se atingir ou passar, resolve o dano e segue para o próximo alvo da linha.
>   - A varredura atinge todos no arco (incluindo aliados).
>
> ### 🗡️ <span id="ataque-poderoso"></span>ATAQUE PODEROSO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Golpe com duas mãos. Abandona B de precisão na rolagem, sem limite, e soma a graduação em **Força ao DnB por B abandonado**.
>   - Aplica o **[[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]]** do ataque, reduzindo o [[#fórmula-de-dano|VA]] do alvo.
>   - Variantes por poder ou qualidade trocam a especialidade somada: o golpe acrobático abandona B e soma Acrobacia.
>
> ### 🗡️ <span id="quebrar-objeto"></span>QUEBRAR OBJETO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Manobra que mira o objeto como alvo. Vale para objeto solto, arma e traje vestido — rasgar a roupa, arrancar um pedaço da armadura com as mãos.
>   - A [[sistemas/resolucao-de-cenas/armas#qualidade-qa|Durabilidade]] do objeto atua como [[#defesa-de-combate-dc-passiva|DC]], [[#barra-de-saúde-3x-vigor|Saúde]] e VA dele. O **[[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]]** do ataque soma contra a [[sistemas/resolucao-de-cenas/armas#qualidade-qa|Durabilidade]].
>   - O objeto é destruído ao ter a [[sistemas/resolucao-de-cenas/armas#qualidade-qa|Durabilidade]] reduzida a Zero.
>
> ### 🗡️ <span id="ataque-preciso"></span>ATAQUE PRECISO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Designa uma área anatômica específica ou fenda na armadura. Sacrifica Graus de Sucesso (GS) do Dano para restringir a absorção do alvo:
>   - **-1 GS:** Aplica o **[[sistemas/resolucao-de-cenas/armas#penetrante|Penetrante]]** do ataque contra o VA do alvo.
>   - **-2 GS:** O alvo fica impossibilitado de reduzir o dano utilizando a barra de [[#barra-de-saúde-3x-vigor|Saúde]].
>   - **-3 GS:** O alvo só pode reduzir o dano utilizando a barra de [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]].
>
> ### 🗡️ <span id="ataque-duplo"></span>ATAQUE DUPLO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Dois ataques, o segundo imediato com OUTRA arma equipada. Dados, bônus e penalidades são divididos entre os dois ataques, com diferença máxima de 1D, 1B e -1 F F F entre eles.
>   - O modificador de [[sistemas/resolucao-de-cenas/armas#rápido|Rápido]] é a exceção: entra inteiro em cada ataque, positivo ou negativo, fora da divisão.
>
> ### 🗡️ <span id="agarrar"></span>AGARRAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Ataca e sacrifica pelo menos 1 GS para prender um membro ou o corpo do oponente. Na Intenção _Conter_, ganha +1D por GS na Iniciativa.
>   - **-1 GS:** Segura 1 membro do alvo. Ambos ficam incapazes de usar aquele membro ou itens defensivos e não podem se afastar.
>   - **-2 GS:** Envolve 2 membros. Impedidos de realizar Ações de Deslocamento ou usar armas de alcance > 0.
>   - **-3 GS:** Prende o corpo do oponente ao seu. Ambos são considerados _Indefesos_.
>   - **-4 GS:** Imobilização total. O alvo não pode realizar ações (exceto _Libertar_). O atacante mantém a imobilização nos turnos seguintes sem precisar rolar novos ataques.
>
> ### 🗡️ <span id="libertar"></span>LIBERTAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Teste de **Atletismo com Força** ou **Ladinagem com Contorcionismo** contra o _Passivo de Força_ do opressor. Cada GS anula 1 GS da imobilização. Libertar-se de garras causa dano equivalente aos GS anulados.
>
> ### 🗡️ <span id="estrangular"></span>ESTRANGULAR
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Realiza ataque com design [[#agarrar|Agarrar]] contra alvo _Indefeso_. O alvo não pode aceitar [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]] para reduzir o dano nem usar _Recuperar o Fôlego_. [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]] de estrangulamento são limpas ao recuperar o fôlego após libertar-se.
>
> ### 🗡️ <span id="ataque-rápido"></span>ATAQUE RÁPIDO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Ataque veloz que ganha **+1B para cada GS de vitória na Iniciativa de Combate** em relação à Iniciativa do alvo.
>
> ### 🗡️ <span id="ataque-desajeitado"></span>ATAQUE DESAJEITADO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Realiza um ataque aplicando o dobro de [[sistemas/resolucao-de-cenas/armas#treinamento|Treinamento]] do ataque (ou -1B se o [[sistemas/resolucao-de-cenas/armas#treinamento|Treinamento]] for 0).
>
> ### 🗡️ <span id="ataque-curto"></span>ATAQUE CURTO
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Ataque de Luta com alcance do ataque -1m; ou ataque de Pontaria reduzindo as categorias de distância (Longa passa a Média; Média passa a Curta; Curta sofre -1B).
>
> ### 🗡️ <span id="ataque-leve"></span>ATAQUE LEVE
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Ataque controlado com **-1 DnA**, sem dano [[sistemas/resolucao-de-cenas/armas#crítico|Crítico]]: o [[sistemas/resolucao-de-cenas/armas#crítico|Crítico]] não entra, mesmo com 4 ou mais Graus de Sucesso.
>
> ### 🗡️ <span id="contra-ataque"></span>CONTRA-ATAQUE
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Ataque com **-2D** que subtrai a Agilidade da [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do combatente até seu próximo turno.
>   - Se causar 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]], pode interromper uma ação adversária que NÃO seja [[#economia-de-ações-por-rodada|Ação Primária]].
>   - Se causar 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]], pode interromper QUALQUER ação adversária (inclusive [[#economia-de-ações-por-rodada|Ação Primária]]).
>   - Se o alvo estava em movimento, aplica o DnB de _Carga_.

> [!note]- <span id="barras-de-vida-e-lesões"></span>❤️‍🩹 Barras de Vida e Lesões
> ### Estrutura das Barras de Vitalidade
>
> O sistema divide o desgaste biológico em três camadas progressivas de integridade física: **Saúde**, **Ferimentos** e **Lesões**.
>
> ### Barra de Saúde (3x Vigor)
>
> - Representa o fôlego, energia e capacidade de absorção de impactos superficiais.
> - Cada ponto de Saúde reduz **1 ponto de Dano Líquido** (proporção 1:1).
> - Quando a Saúde chega a Zero, o combatente é derrotado, cai inconsciente e fica indefeso (acorda 2d6 horas depois). Se o combate encerrar e o personagem sobreviver, a Saúde é completamente restaurada em poucos minutos.
> - A Saúde nunca pode assumir valores negativos. Dano excedente deve ser obrigatoriamente convertido em [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]] ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]].
>
> ### Barra de Ferimentos (1x Vigor)
>
> - Representa cortes superficiais, contusões musculares e desgaste tecidual.
> - Cada ponto de Ferimento reduz **3 pontos de Dano Líquido** (proporção 1:3).
> - **Penalidade:** Cada Ferimento impõe **-1 em todos os testes e valores passivos**, incluindo o [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] e a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]].
>
> ### Barra de Lesões (Vigor - 1)
>
> - Representa fraturas expostas, hemorragias graves e danos a órgãos vitais.
> - Cada Lesão reduz **uma quantidade de Dano Líquido igual à graduação inteira de Vigor** do personagem (proporção 1:Vigor).
> - **Penalidade Severa:** Cada Lesão ativa impõe **-1D em TODOS os testes ativos** e **-4 em todos os valores passivos** de Atributos e Especialidades.
> - **Morte:** Ao acumular uma quantidade de Lesões igual à sua graduação no atributo **Vigor**, o personagem **MORRE IMEDIATAMENTE**.
> - **Remoção:** Ferimentos e Lesões são removidos pela regra de [[sistemas/resolucao-de-cenas/cura-e-recuperacao|Cura e Recuperação]] — repouso, atividade, Pontos de Cura e cuidados médicos.
>
> ### Tipos de Lesão por Especialidade do Ataque
>
> ### 🗡️ <span id="atordoar-contusão"></span>ATORDOAR (Contusão)
>
> Para cada [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] aceita para reduzir dano de ataque de Contusão, o alvo perde metade de sua [[#barra-de-saúde-3x-vigor|Saúde]] atual (arredondado para cima) e perde **1 [[#economia-de-ações-por-rodada|Ação Primária]], [[#economia-de-ações-por-rodada|Secundária]] ou [[#economia-de-ações-por-rodada|Reação]]** no seu próximo turno por [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] atordoante sofrida de uma só vez.
>
> ### 🗡️ <span id="empalar-perfuração"></span>EMPALAR (Perfuração)
>
> Para cada [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] aceita contra dano de ataque de Perfuração, a arma atravessa o corpo do alvo (podendo atingir quem está a 0m atrás) e fica empalada. Armas empaladas aplicam o **dobro do seu Volume no corpo do alvo** (itens de Volume 0 passam a contar como Volume 1).
>
> ### 🗡️ <span id="vorpal-corte"></span>VORPAL (Corte)
>
> Para cada [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] aceita contra dano de ataque de Corte, fogo ou veneno, o personagem recebe **1 Defeito permanente** imediatamente (escolhido pelo Narrador). Além disso, sofre **1 de Dano Líquido automático por sangramento/queimadura** ao final de cada um dos seus turnos enquanto a [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] persistir.
>
> ### Capacidade de Absorção por Graduação em Vigor
>
> A largura de cada tarja é o quanto ela absorve, numa unidade um pouco menor que um caractere: <span style="color:#2e9e4f">■</span> cada ponto de Saúde absorve 1, <span style="color:#8e44ad">■</span> cada Ferimento absorve 3, <span style="color:#c0392b">■</span> cada Lesão absorve o Vigor daquela linha. Com Vigor 7, o verde tem 21 unidades. Os números ao fim são os pontos de Saúde/Ferimentos/Lesões e o total absorvido.
>
> <div style="display:flex;align-items:center;gap:.5rem;margin:.25rem 0;overflow-x:auto"><span style="width:4.5rem;flex:none">Vigor 1</span><span style="display:flex;height:1rem;flex:none;border:1px solid #888;overflow:hidden"><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span></span><span style="flex:none">3/1/0 · absorve 6</span></div>
> <div style="display:flex;align-items:center;gap:.5rem;margin:.25rem 0;overflow-x:auto"><span style="width:4.5rem;flex:none">Vigor 2</span><span style="display:flex;height:1rem;flex:none;border:1px solid #888;overflow:hidden"><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 2" style="width:calc(2 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span></span><span style="flex:none">6/2/1 · absorve 14</span></div>
> <div style="display:flex;align-items:center;gap:.5rem;margin:.25rem 0;overflow-x:auto"><span style="width:4.5rem;flex:none">Vigor 3</span><span style="display:flex;height:1rem;flex:none;border:1px solid #888;overflow:hidden"><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span></span><span style="flex:none">9/3/2 · absorve 24</span></div>
> <div style="display:flex;align-items:center;gap:.5rem;margin:.25rem 0;overflow-x:auto"><span style="width:4.5rem;flex:none">Vigor 4</span><span style="display:flex;height:1rem;flex:none;border:1px solid #888;overflow:hidden"><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 4" style="width:calc(4 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 4" style="width:calc(4 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 4" style="width:calc(4 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span></span><span style="flex:none">12/4/3 · absorve 36</span></div>
> <div style="display:flex;align-items:center;gap:.5rem;margin:.25rem 0;overflow-x:auto"><span style="width:4.5rem;flex:none">Vigor 5</span><span style="display:flex;height:1rem;flex:none;border:1px solid #888;overflow:hidden"><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 5" style="width:calc(5 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 5" style="width:calc(5 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 5" style="width:calc(5 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 5" style="width:calc(5 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span></span><span style="flex:none">15/5/4 · absorve 50</span></div>
> <div style="display:flex;align-items:center;gap:.5rem;margin:.25rem 0;overflow-x:auto"><span style="width:4.5rem;flex:none">Vigor 6</span><span style="display:flex;height:1rem;flex:none;border:1px solid #888;overflow:hidden"><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 6" style="width:calc(6 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 6" style="width:calc(6 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 6" style="width:calc(6 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 6" style="width:calc(6 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 6" style="width:calc(6 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span></span><span style="flex:none">18/6/5 · absorve 66</span></div>
> <div style="display:flex;align-items:center;gap:.5rem;margin:.25rem 0;overflow-x:auto"><span style="width:4.5rem;flex:none">Vigor 7</span><span style="display:flex;height:1rem;flex:none;border:1px solid #888;overflow:hidden"><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Saúde: absorve 1" style="width:calc(1 * 0.8ch);flex:none;background:#2e9e4f;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Ferimento: absorve 3" style="width:calc(3 * 0.8ch);flex:none;background:#8e44ad;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 7" style="width:calc(7 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 7" style="width:calc(7 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 7" style="width:calc(7 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 7" style="width:calc(7 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 7" style="width:calc(7 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span><span title="Lesão: absorve 7" style="width:calc(7 * 0.8ch);flex:none;background:#c0392b;border-right:1px solid rgb(0 0 0 / 35%);box-sizing:border-box"></span></span><span style="flex:none">21/7/6 · absorve 84</span></div>
