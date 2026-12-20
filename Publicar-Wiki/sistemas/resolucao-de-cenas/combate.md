---
title: "Combate"
description: "Regras padrão de combate, turnos, ações e manobras."
aliases:
  - "Combate"
  - "Sistemas/Sistema de Combate"
  - "sistemas/resolução-de-cenas/combate"
---

> [!note]- ESTRUTURA FUNDAMENTAL DO TURNO E ECONOMIA DE AÇÕES
>
>
>
> O Sistema de Combate é estruturado em rodadas e turnos contínuos. Cada participante gerencia uma economia rígida de ações para atacar, defender, movimentar-se e executar manobras táticas.
>
> ### Economia de Ações por Rodada
>
> Cada combatente tem direito a **3 Ações por Rodada**, distribuídas da seguinte forma:
>
> - **Configuração Padrão:** 1 Ação Primária + 1 Ação Secundária + 1 Reação.
> - **Configuração Alternativa:** 2 Ações Secundárias + 1 Reação.
>
> ### Definições de Escala Temporal
>
> - **Turno:** A janela de atuação ativa do personagem. Ocorre quando chega a sua vez na ordem de iniciativa.
> - **Rodada:** O ciclo de tempo individual de CADA combatente. A rodada de um personagem começa no início de seu Turno e encerra imediatamente antes do início do seu próximo Turno na ordem de iniciativa. Como cada combatente possui sua própria ordem, existem múltiplas rodadas ocorrendo simultaneamente na cena.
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
> **É terminantemente proibido realizar o mesmo tipo de ação como Ação Primária, Secundária e Reação dentro da mesma rodada**, salvo permissão explícita de uma Qualidade.
>
> - _Exemplo 1:_ Se o combatente realizou um **Contra-ataque 🗡️** (Reação do Tipo Ataque), não pode executar outra manobra do Tipo Ataque (como _Ataque Poderoso_ ou _Ataque Leve_) como Ação Primária ou Secundária na mesma rodada.
> - _Exemplo 2:_ Se o combatente executou uma **Corrida 🏃** (Ação Primária do Tipo Deslocamento), não pode estender seu movimento realizando outra manobra do Tipo Deslocamento (como _Movimento_) como Ação Secundária ou Reação.
>
> ---
>
>
>

> [!note]- INTENÇÕES DE COMBATE E INICIATIVA
>
>
>
> ### 🚦 Iniciativa de Combate
>
> A Iniciativa determina a ordem cronológica de atuação no turno. No início do combate (ou ao mudar de postura), cada combatente realiza o teste ativo especificado pela sua **Intenção de Combate**.
>
> #### Critérios de Desempate na Iniciativa
>
> Em caso de valores idênticos no teste de Iniciativa, aplique rigorosamente a seguinte hierarquia de desempate:
>
> 1. Maior Resultado no Teste Ativo.
> 2. Maior Resultado no Teste Ativo, somando os Dados Bônus (**Bs**) descartados.
> 3. Repetição do Teste Ativo.
> 4. Maior Valor Passivo da Especialidade utilizada.
> 5. Maior Graduação no Atributo exigido pela Iniciativa.
> 6. Maior Graduação na Especialidade exigida pela Iniciativa.
> 7. Rolagem de dado puro (desempate aleatório).
>
> #### Efeitos por Graus de Sucesso na Iniciativa
>
> A margem de vitória na rolagem de Iniciativa em relação ao oponente (ou em relação à Dificuldade estática) gera **[[sistemas/resolucao-de-cenas/testes#graus-de-sucesso-gs|Graus de Sucesso]] (GS)** que destravam modificadores de dano, precisão e mobilidade aplicados às manobras do turno.
>
> ### 🗡️🛡️🏃🎯🎭⚔️ Tabela de Intenções de Combate
>
> A Intenção reflete a atitude mental e tática do personagem. Ela determina o teste de Iniciativa e limita as opções de **Ação Primária** permitidas no turno.
>
> | Intenção         | Descrição Tática                                             | Teste de Iniciativa                 | Ação Primária Possível                 |
> | :--------------- | :----------------------------------------------------------- | :---------------------------------- | :------------------------------------- |
> | **Desprevenido** | Tranquilo, reage aos eventos sem preparo prévio.             | _Notar Passivo_                     | Saque ⚔️                                |
> | **Defender**     | Preparado para lutar minimizando danos sofridos.             | _Agilidade com Rapidez_             | Saque ⚔️ ou Ataque 🗡️ ou Defesa 🛡️        |
> | **Matar**        | Ímpeto agressivo focado em eliminar o oponente.              | _Agilidade com Rapidez_             | Saque ⚔️ ou Ataque 🗡️ ou Deslocamento 🏃 |
> | **Conter**       | Emprega meios físicos para imobilizar sem ferir gravemente.  | _Agilidade com Rapidez_             | Saque ⚔️ ou Foco 🎯 ou Deslocamento 🏃  |
> | **Focar**        | Esforço para ignorar o entorno e focar em uma tarefa.        | _Dedicação Passivo_                 | Saque ⚔️ ou Foco 🎯                     |
> | **Guardar**      | Posiciona-se para proteger uma pessoa, objeto ou passagem.   | _Percepção com Notar_               | Saque ⚔️ ou Defesa 🛡️ ou Deslocamento 🏃 |
> | **Fugir**        | Afasta-se da zona de engajamento buscando segurança.         | _Atletismo com Correr_              | Saque ⚔️ ou Deslocamento 🏃             |
> | **Surpreender**  | Move-se oculto e silencioso para pegar o inimigo sem guarda. | _Agilidade com Esgueirar_           | Saque ⚔️ ou Ataque 🗡️ ou Foco 🎯         |
> | **Liderar**      | Emite comandos e coordena a atuação do grupo ou tropa.       | _Conhecimento com Guerra/Coordenar_ | Saque ⚔️ ou Intriga 🎭                  |
>
> ---
>
>
>

> [!note]- ⚔️ AÇÕES DE SAQUE E GESTÃO DE EQUIPAMENTO
>
>
>
> ### ⚔️ Regras de Carga e Volume
>
> A soma do Volume dos itens portados determina a penalidade de mobilidade e ações do personagem.
>
> - **Carregar / Equipar (Passivo):** Todo item Equipado está sendo Carregado, mas nem todo item Carregado está Equipado.
> - **Limite de Equipamento:** Não é possível Equipar um item cujo Volume seja superior à graduação em **Atletismo + Força** do personagem.
> - **Penalidades por Volume:** Para cada nível de Volume Total mantido, o personagem sofre **-1 em todos os Passivos** e em [[sistemas/resolucao-de-cenas/testes|testes]] ativos de Agilidade, Atletismo e Percepção.
> - **Colapso por Volume:** Se o [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] (Deslocamento) for reduzido a menos de 0 devido ao Volume, o personagem é obrigado a largar itens imediatamente até que seu [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] se reatribua a 0.
>
> ### Tabela de Manobras de Saque e Equipamento
>
> #### ⚔️ CARREGAR / EQUIPAR
>
> - **Custo:** Passivo.
> - **Efeito:** Apenas itens devidamente **Equipados** podem ser usados como arma para realizar Ataques ou conceder bônus de [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]].
>
> #### ⚔️ RECARREGAR
>
> - **Custo:** Ação Primária ou Ação Secundária (conforme a arma).
> - **Efeito:** Prepara armas de Pontaria que possuem a propriedade _Recarregar_ (ex: espingardas, rifles de ferrolho). Já inclui a ação de sacar o projétil/munição escolhido.
>
> #### ⚔️ DESEMPACOTAR
>
> - **Custo:** Ação Primária.
> - **Efeito:** Permite vasculhar e equipar ou guardar um ou mais itens que estejam protegidos/guardados em mochilas, baús ou recipientes no corpo ou no ambiente imediato.
>
> #### ⚔️ SAQUE DUPLO
>
> - **Custo:** Ação Primária.
> - **Efeito:** Equipa ou guarda até duas armas simultaneamente (uma em cada mão) ao alcance dos braços.
>
> #### ⚔️ PEGAR DO CHÃO
>
> - **Custo:** Ação Primária.
> - **Efeito:** Abaixa-se e equipa ou guarda até dois itens caídos no solo (um em cada mão) e retorna à postura em pé.
>
> #### ⚔️ SOLTAR / DESEMPALAR
>
> - **Custo:** Passivo (no momento do Saque).
> - **Efeito:** Para remover uma arma cravada em um corpo ou objeto durante um Saque, faça um teste de **Atletismo com Força** contra Dificuldade igual à _Durabilidade_ do item/armadura.
>   - Cada tentativa causa 1 Ferimento ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] no alvo empalado.
>   - Cada GS adicional causa mais 1 Ferimento ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]].
>   - Armas com a propriedade _Escorregadia_ recebem **+1D** no teste, não causam dano ao desempalar e podem realizar esta manobra como **Reação**.
>
> #### ⚔️ REMOVER ARMA EMPALADA
>
> - **Custo:** Ação Primária.
> - **Efeito:** Um aliado ou o próprio personagem pode desempalar uma arma cravada mediante um teste de **Cura com Tratar Ferimento** (Dificuldade $9 + \frac{1}{3}$ [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]]).
>   - A tentativa bem-sucedida causa 1 Ferimento ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]].
>   - Uma **Falha Crítica** causa obrigatoriamente 1 **[[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]]**.
>
> #### ⚔️ SAQUE / GUARDAR
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Equipa ou guarda uma única arma ou item ao alcance das mãos.
>
> #### ⚔️ SAQUE RÁPIDO
>
> - **Custo:** Reação.
> - **Efeito:** Equipa ou guarda uma única arma leve de Alcance 0 e Volume 0 (como facas ou canivetes).
>
> #### ⚔️ SOLTAR PARTE DE ARMADURA
>
> - **Custo:** Ação Primária.
> - **Efeito:** Desprende componentes de proteção rígida (capacete, placas de torso, joelheiras) para recuperar mobilidade. Reduz **6 de [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]] para cada ponto de Volume de armadura removido**. Não pode reduzir o Volume da armadura a zero.
>
> #### ⚔️ PEGAR NO AR
>
> - **Custo:** Reação.
> - **Efeito:** Intercepta, equipa ou guarda um objeto arremessado ou lançado na direção do alcance das mãos.
>
> #### ⚔️ LARGAR / ENTREGAR
>
> - **Custo:** Reação.
> - **Efeito:** Larga no solo ou entrega nas mãos de um aliado até dois itens equipados na distância de 0 metros.
>
> ---
>
>
>

> [!note]- 🎯 AÇÕES DE FOCO E CONDIÇÕES TÁTICAS
>
>
>
> ### Tabela de Manobras de Foco
>
> #### 🎯 AÇÃO FURTIVA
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
> #### 🎯 PASSAR O TURNO
>
> - **Custo:** Passivo.
> - **Efeito:** Se ainda não utilizou suas Ações Primária e Secundária, o personagem pode adiar sua atuação para um momento posterior da rodada.
>   - Ao final do turno de qualquer combatente, o personagem pode declarar que assumirá seu turno.
>   - Se a rodada encerrar sem que tenha agido, recebe **+2B na Iniciativa de Combate** ou em outro teste no início da próxima rodada.
>
> #### 🎯 FADIGA
>
> - **Custo:** Passivo (Máximo 1 vez por rodada).
> - **Efeito:** Aceita 1 ponto de **Fadiga** (impondo penalidade cumulativa de -1 em todos os testes ativos/passivos). O limite máximo de Fadiga acumulável é igual à graduação no atributo **Vigor**. Usos imediatos de Fadiga em combate:
>   - Ignorar metade do Volume Total (arredondado para baixo) por 1 rodada.
>   - Ignorar a Penalidade de Armadura (PA) por 1 rodada.
>   - Ignorar 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] ativa por 1 rodada.
>   - Ignorar todos os [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]] ativos por 1 rodada.
>   - Ganhar 1 Ação Secundária ou 1 Reação EXTRA no turno.
>
> #### 🎯 PROCURAR
>
> - **Custo:** Ação Primária.
> - **Efeito:** Realiza um teste de **Percepção com Notar** contra o Passivo de Esgueirar de alvos ocultos ou contra Dificuldade estática do ambiente para detectar armadilhas ou passagens secretas.
>
> #### 🎯 CONCENTRAR
>
> - **Custo:** Ação Primária.
> - **Efeito:** Recebe **+1B no próximo teste de Ataque**.
>   - Em posições elevadas (como sacadas, passarelas ou telhados), expande o alcance de armas de Pontaria: Curta Distância passa a Média; Média passa a Longa; Longa recebe +1B adicional.
>
> #### 🎯 MIRAR
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Aplica os efeitos de _Concentrar_ e, em contrapartida, abre mão da Percepção na sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] até o início do seu próximo turno.
>
> #### 🎯 PREPARAR
>
> - **Custo:** Ação Secundária ou Ação Primária.
> - **Efeito:** Declara o gatilho para uma Reação específica.
>   - Se preparado como _Ação Secundária_: recebe **+1B** no teste da Reação quando o gatilho for acionado.
>   - Se preparado como _Ação Primária_: recebe **+1D** no teste da Reação.
>
> #### 🎯 DESARMAR
>
> - **Custo:** Ação Primária.
> - **Efeito:** Prepara o próximo ataque para desarmar. Se o ataque superar a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] e o Passivo de Luta do alvo (o que for maior), o atacante sacrifica Graus de Sucesso (GS) do Dano para remover a arma do inimigo. Armas com a propriedade _Desarmar_ concedem **+1D** neste teste.
>   - **-1 GS:** Perde a empunhadura (a arma deixa de estar Equipada, mas continua Carregada pelo alvo).
>   - **-2 GS:** A arma é arremessada a 1 metro de distância para cada 6 entre os Dados Válidos (mínimo 1m) em direção aleatória.
>   - **-3 GS:** O atacante escolhe a direção na qual a arma cai.
>   - **-4 GS:** Se possuir uma mão livre, o atacante equipa a arma desarmada imediatamente.
>
> #### 🎯 DERRUBAR
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Prepara o próximo ataque para derrubar o alvo. Se superar a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] e o Passivo de Equilíbrio/Cavalgar do alvo (o que for maior), sacrifica GS do dano para derrubá-lo. Com armas de _Agarrar_, é possível cair junto com o alvo para ganhar **+1D** no teste.
>   - **-1 GS:** O alvo cai no mesmo lugar, mas amortece a queda (soma Agilidade na [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]] do impacto).
>   - **-2 GS:** O alvo cai sem jeito (não soma Agilidade na [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]]).
>   - **-3 GS:** O alvo é arremessado a 2 metros de distância para cada 6 nos Dados Válidos (-1m para cada 2 graduações em Atletismo+Vigor do alvo).
>   - **-4 GS:** O alvo cai de mau jeito e sofre 1 Ferimento ou 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] imediata.
>
> #### 🎯 DISTRAIR
>
> - **Custo:** Ação Primária.
> - **Efeito:** Arremessa poeira, líquido ou panos no rosto do inimigo. Teste de **Ladinagem com Prestidigitação** contra o _Passivo de Notar_ do alvo.
>   - **1 GS:** O alvo perde sua primeira Reação do turno (pode aceitar [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] para ter outra).
>   - **2 GS:** O alvo fica impossibilitado de realizar Reações contra o atacante neste turno.
>   - **3 GS:** O alvo perde a Percepção em sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] até o final do seu próximo turno.
>   - **4 GS:** O alvo perde TODAS as Reações durante a rodada inteira.
>
> #### 🎯 FINTAR
>
> - **Custo:** Reação.
> - **Efeito:** Caso uma ação do combatente esteja para ser cancelada por uma Reação adversária (como um Contra-ataque), o combatente pode usar _Fintar_ para abortar sua própria ação como blefe, aceitar 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] e realizar outra Ação Primária ou Secundária no mesmo turno.
>
> #### 🎯 ADAPTAÇÃO
>
> - **Custo:** Passivo.
> - **Efeito:** Permite alterar a Intenção de Combate ao final do turno. Rola-se a nova Iniciativa; se a ordem mudar, a nova posição vale a partir da próxima rodada. Os demais benefícios da nova Intenção entram em vigor imediatamente.
>
> #### 🎯 ADAPTAÇÃO RÁPIDA
>
> - **Custo:** Reação.
> - **Efeito:** Executa a manobra _Adaptação_ imediatamente em resposta às ações de outros combatentes fora do seu turno.
>
> ---
>
>
>

> [!note]- 🐘🏋️‍♀️🐜👨‍👨‍👦‍👦 ESCALA DE TAMANHO E PORTE (TP) E COLETIVOS
>
>
>
> ### Tamanho e Porte (TP) Passivo Geral
>
> A diferença significativa de tamanho entre combatentes aplica modificadores proporcionais na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]], no Dano infligido, no Volume do corpo e na manobra _Atropelar_.
>
> - **TP 1 (Significativa):** +1 Dano da Arma / +2 Dano Bônus / +6 [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]].
> - **TP 2 (Grande):** +2 Dano da Arma / +4 Dano Bônus / +12 [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]].
> - **TP 3 (Extrema):** +4 Dano da Arma / +8 Dano Bônus / +24 [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]].
>
> ### 👨‍👨‍👦‍👦 Regras de Coletivos
>
> Grandes massas de combatentes são tratadas como entidades únicas que operam sob a mesma economia de ações de um indivíduo.
>
> #### Níveis de Magnitude de Coletivos
>
> - **Nível 0:** Indivíduo (1 combatente).
> - **Nível 1:** Destacamento (5 a 15 combatentes).
> - **Nível 2:** Tropa (20 a 50 combatentes).
> - **Nível 3:** Companhia (60 a 200 combatentes).
> - **Nível 4:** Legião (300+ combatentes).
>
> #### Modificadores de Superioridade Numérica (MSN)
>
> - **Graus de Sucesso (GS):** Cada nível de diferença na escala de Coletivo concede **+1 GS ao Coletivo superior** e impõe **-1 GS ao Coletivo inferior** em todas as rolagens ativas.
>   - _Exemplo:_ Uma Tropa (Nível 2) atacando um Indivíduo (Nível 0) recebe +2 GS automáticos em seus testes, enquanto o Indivíduo sofre -2 GS contra a Tropa.
> - **Tamanho (TP):** Cada nível de Coletivo atribui 1 nível equivalente de Tamanho e Porte (TP) à massa.
>
> #### Tabela de Indisciplina (IND) e Fatores de Comando
>
> | Fator de Comando     |   Modificador na IND   | Descrição Tática                                                        |
> | :------------------- | :--------------------: | :---------------------------------------------------------------------- |
> | **IND Base**         | **12 / 9 / 6 / 3 / 0** | Base por Nível (Legião / Companhia / Tropa / Destacamento / Indivíduo). |
> | **Origem Militar**   |       **+0 IND**       | Tropa profissional disciplinada.                                        |
> | **Origem Civil**     |       **+3 IND**       | Recrutas e civis.                                                       |
> | **Origem Criminosa** |       **+6 IND**       | Bandoleiros e mercenários avessos a ordens rígidas.                     |
> | **Nível Verde**      |       **+3 IND**       | Unidades inexperientes e assustadiças.                                  |
> | **Nível Treinado**   |       **+0 IND**       | Soldados regulares preparados para a guerra.                            |
> | **Nível Veterano**   |       **-3 IND**       | Combatentes calejados em batalha.                                       |
> | **Nível Elite**      |       **-6 IND**       | Unidades táticas autônomas de altíssima precisão.                       |
>
> - **Sincronia de Iniciativa:** Quando o teste da Iniciativa _Liderar_ do comandante supera a IND do Coletivo, o Coletivo age **imediatamente após o Comandante**. Em caso de Falha Crítica, ocorre _Confusão Tática_ (o Coletivo desorganiza-se e realiza uma ação aleatória definida pelo Narrador).
> - **Especializações:** Atuar em condições favoráveis de doutrina (Guarnição, Causa Ideológica, Guerrilha ou Cerco) reduz a IND em **-3**. A IND mínima final de um Coletivo é sempre **Zero**.
>
> #### Resiliência e Degradação de Coletivos
>
> - Coletivos aceitam pontos de [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] sob ordens de um comandante com 4+ GS no teste de _Liderar_.
> - Coletivos **não possuem Barra de Saúde** e não sofrem [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]]/[[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]] individuais. Em vez disso, gerenciam **Moral** e acumulam níveis de **Desorganização** e **Fragmentação**.
> - Quando a Moral atinge Zero, o Coletivo **Debanda** e retira-se da batalha.
> - **Redução:** Quando derrotado por um Coletivo de nível inferior, em vez de ser destruído, o Coletivo é rebaixado em 1 Nível de magnitude (ex: Legião passa a Companhia), recupera TODA a Moral e limpa as condições de Desorganização.
>
> ---
>
>
>

> [!note]- 🏃 AÇÕES DE DESLOCAMENTO E MOBILIDADE AÉREA/AQUÁTICA
>
>
>
> ### Movimento Passivo (MOV)
>
> O deslocamento base por ação é calculado pela fórmula:
> $$\mathbf{MOV = 3m + \left\lfloor \frac{\text{Atletismo} + \text{Correr}}{2} \right\rfloor}$$
>
> - **Reduções:** Cada 4 pontos no total de [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]]+Frustração+[[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] ou cada 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] reduz o MOV em -1m.
> - **Morfologia:** Bípedes perdem -1m de MOV para cada 2 de Volume Carregado. Quadrúpedes perdem -1m de MOV para cada 4 de Volume Carregado.
> - **Arrastar:** Para mover um inimigo preso por _Agarrar_, faça um teste de **Atletismo com Força** contra o _Passivo de Força_ do oponente. Move ambos em 1m por GS (limitado ao MOV máximo). Se arrastado 1m além do seu MOV, o oponente cai.
>
> ### Tabela de Manobras de Deslocamento
>
> #### 🏃 CORRIDA
>
> - **Custo:** Ação Primária.
> - **Efeito:** Projeta o maior deslocamento no turno, equivalente a **$3 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]]** (multiplicação aplicada antes de penalidades de Volume ou Terreno).
>   - Qualquer ataque feito contra ou pelo personagem após se mover pelo menos $1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] sofre **-1D na rolagem de Ataque**.
>   - Soma $+1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] adicional ao deslocar-se para: _Fugir_ (afastar-se); _Matar/Conter_ (alcançar alvo); _Guardar_ (alcançar protegido).
>
> #### 🏃 MOVIMENTO
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Deslocamento simples de até $1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] em terreno desobstruído. Terrenos complexos que exijam testes (Escalar, Salto, Equilíbrio) concedem apenas 1m de movimento por GS obtido no teste.
>
> #### 🏃 ESQUIVAR / CAIR
>
> - **Custo:** Reação.
> - **Efeito:** Caso não tenha realizado manobra de deslocamento na rodada, pode mover-se até $\frac{1}{2} \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] ou jogar-se no chão para evitar um ataque.
>   - Teste de **Agilidade com Rapidez** com modificadores de [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]]. O resultado substitui a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] contra o ataque.
>   - Se a esquiva não provocar uma Falha Crítica no atacante, o personagem deve aceitar 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] ou cair no chão sofrendo 1 Ferimento/[[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]].
>
> #### 🏃 PROTEGER
>
> - **Custo:** Reação.
> - **Efeito:** Move-se até $\frac{1}{2} \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] (ou $1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] se estiver na Intenção _Guardar_) para interceptar um ataque direcionado a um aliado, abrindo mão da Agilidade na sua própria [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]].
>   - Se o atacante não tiver alcance para ajustar o golpe, é obrigado a atacar o protetor.
>   - Se o atacante mantiver o alvo original, o protetor atua como _Obstáculo Médio/Maior_. Se o ataque falhar no alvo original mas superar a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do protetor, este sofre o dano.
>
> #### 🏃 LEVANTAR / MONTAR / DESMONTAR
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Levanta-se do solo permanecendo no mesmo metro ou monta/desmonta em uma montaria. Se o [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] for 3 ou menor, exige 1 Reação adicional além da Ação Secundária.
>
> ### 🦅 Regras de Movimento Aéreo (VOO) e Queda Livre
>
> #### VOO Passivo
>
> $$\mathbf{VOO = (8m \times \text{Graduação em Voar}) + (2m \times \text{Graduação em Atletismo})}$$
>
> - Ataques contra alvos em voo sofrem **-1D no teste de Ataque**.
> - Volume/[[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] reduz o VOO em -4m por ponto.
> - [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]]/Frustração/[[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] reduzem o VOO em -1m por ponto.
>
> #### Queda Livre e Tabela de Dano de Impacto
>
> A gravidade puxa 10m por turno em voo e aproximadamente 40m por turno em Queda Livre. Ao atingir o solo, o terreno realiza um **Ataque Múltiplo** contra o personagem, ignorando sua Percepção na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] e ignorando 100% da [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]] de armadura.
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
> #### 🏃 VOAR (Ação Secundária)
>
> Desloca a velocidade VOO em metros em qualquer direção (+10m na descida / -10m na subida). Pode ser feita duas vezes no mesmo turno.
>
> #### 🏃 PLANAR (Reação)
>
> Redireciona o deslocamento aéreo em até metade da velocidade VOO.
>
> #### 🏃 NADAR (Ação Secundária)
>
> Na água, o corpo afunda 1m por turno (+1m por ponto de Volume). O deslocamento aquático é de 1m para cada 2 níveis em Atletismo + 2m para cada nível na especialidade Nadar.
>
> ---
>
>
>

> [!note]- 🛡️ AÇÕES DE DEFESA E PARÂMETROS DE PROTEÇÃO
>
>
>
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
> - **Penalidade por F F F:** -1 na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] para cada 2 pontos acumulados em Ferimento+Frustração+[[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]].
> - **Penalidade por [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]]:** -3 na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] para cada [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] ativa.
> - **Penalidade por Volume:** -1 na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] para cada 2 de Volume Carregado na luta.
> - **[[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] Defensiva:** O combatente pode aceitar 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] para ignorar [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]], [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]], PA ou Volume na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] durante 1 rodada.
> - **Avolumado:** Quando atingido por arma com a propriedade _Avolumar_, a arma fica engalhada e adiciona 2 de Volume/GS ao defensor.
>
> ### Falha Crítica do Atacante na DC
>
> Quando um atacante tira uma **Falha Crítica** ao tentar superar a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] em ataques de Luta, o defensor ganha **+1D em qualquer Ataque contra aquele oponente em seu próximo turno**. Falhas Críticas em Pontaria podem atingir alvos involuntários na cena com dano de 1 GS.
>
> ### Tabela de Manobras de Defesa Ativa
>
> #### 🛡️ LEVANTAR A GUARDA
>
> - **Custo:** Ação Primária.
> - **Efeito:** Abre mão da Agilidade na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] para preparar a absorção. Executa a manobra _Deflexão_ e ganha **+1 de [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]] até o final da rodada para cada graduação em Atletismo + Especialidade da Arma utilizada**. Perde o bônus se trocar de arma.
>
> #### 🛡️ DEFLEXÃO
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Recupera a propriedade _Defensivo_ de suas armas equipadas (mesmo que já tenha atacado com elas no turno). Escudos passam a atuar como _Obstáculos_ contra ataques de Pontaria.
>
> #### 🛡️ BLOQUEIO
>
> - **Custo:** Reação.
> - **Efeito:** Executa a manobra _Deflexão_ imediatamente e aceita 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] (se impossibilitado de aceitar [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]], sofre 1 Ferimento ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] voluntária).
>
> #### 🛡️ RECUPERAR O FÔLEGO
>
> - **Custo:** Ação Primária + Ação Secundária.
> - **Efeito:** Pausa para recuperar Saúde. Teste de **Vigor com Vitalidade** (Dificuldade Automática 0).
>   - Cada GS recupera **3 pontos de Saúde**.
>   - A manobra é cancelada se o personagem receber qualquer [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] na mesma rodada.
>   - _Modificadores:_ Volume (-1B a cada 2 de Volume); Deitado (+2B); Sentado/Montado (+1B); Sequencial (+1D por turno seguido dedicando-se a esta manobra); Local Quente/Elevado (-1B).
>
> ---
>
>
>

> [!note]- 🛡️🗡️ BARRAS DE VIDA, DANO E TIPOS DE LESÃO
>
>
>
> ### Estrutura das Barras de Vitalidade
>
> O sistema divide o desgaste biológico em três camadas progressivas de integridade física: **Saúde**, **[[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]]** e **[[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]]**.
>
> #### Barra de Saúde (3x Vigor)
>
> - Representa o fôlego, energia e capacidade de absorção de impactos superficiais.
> - Cada ponto de Saúde reduz **1 ponto de Dano Líquido** (proporção 1:1).
> - Quando a Saúde chega a Zero, o combatente é derrotado, cai inconsciente e fica indefeso (acorda 2d6 horas depois). Se o combate encerrar e o personagem sobreviver, a Saúde é completamente restaurada em poucos minutos.
> - A Saúde nunca pode assumir valores negativos. Dano excedente deve ser obrigatoriamente convertido em [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]] ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]].
>
> #### Barra de Ferimentos (1x Vigor)
>
> - Representa cortes superficiais, contusões musculares e desgaste tecidual.
> - Cada ponto de Ferimento reduz **3 pontos de Dano Líquido** (proporção 1:3).
> - **Penalidade:** Cada Ferimento impõe **-1 em todos os testes e valores passivos**, incluindo o [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] e a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]].
>
> #### Barra de Lesões (Vigor - 1)
>
> - Representa fraturas expostas, hemorragias graves e danos a órgãos vitais.
> - Cada Lesão reduz **uma quantidade de Dano Líquido igual à graduação inteira de Vigor** do personagem (proporção 1:Vigor).
> - **Penalidade Severa:** Cada Lesão ativa impõe **-1D em TODOS os testes ativos** e **-4 em todos os valores passivos** de Atributos e Especialidades.
> - **Morte:** Ao acumular uma quantidade de Lesões igual à sua graduação no atributo **Vigor**, o personagem **MORRE IMEDIATAMENTE**.
> - **Remoção:** Ferimentos e Lesões são removidos pela regra de [[sistemas/resolucao-de-cenas/cura-e-recuperacao|Cura e Recuperação]] — repouso, atividade, Pontos de Cura e cuidados médicos.
>
> ### Efeitos de Dano Especial por Tipo de Arma
>
> #### 🗡️ ATORDOAR (Impacto)
>
> Para cada [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] aceita para reduzir dano de armas de impacto (bastões, martelos, escudos balísticos), o alvo perde metade de sua Saúde atual (arredondado para cima) e perde **1 Ação Primária, Secundária ou Reação** no seu próximo turno por [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] atordoante sofrida de uma só vez.
>
> #### 🗡️ EMPALAR (Perfuração)
>
> Para cada [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] aceita contra dano perfurante (projéteis, dardos, lâminas), a arma atravessa o corpo do alvo (podendo atingir quem está a 0m atrás) e fica empalada. Armas empaladas aplicam o **dobro do seu Volume no corpo do alvo** (itens de Volume 0 passam a contar como Volume 1).
>
> #### 🗡️ VORPAL (Corte / Queimadura / Veneno)
>
> Para cada [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] aceita contra dano de corte, fogo ou veneno, o personagem recebe **1 Defeito permanente** imediatamente (escolhido pelo Narrador). Além disso, sofre **1 de Dano Líquido automático por sangramento/queimadura** ao final de cada um dos seus turnos enquanto a [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] persistir.
>
> ### Tabela de Capacidade de Absorção por Graduação em Vigor
>
> | Graduação em Vigor | Saúde (3x Vig) | [Ferimentos](#barra-de-ferimentos-1x-vigor) (Max Vig) | [Lesões](#barra-de-lesões-vigor-1) Máximas (Vig - 1) | Capacidade Máxima de Abs. de Dano |
> | :----------------: | :------------: | :------------------: | :----------------------: | :-------------------------------: |
> | **Vigor 1** | 3 | 3 (1x3) | 0 (Morte na 1ª [Lesão](#barra-de-lesões-vigor-1)) | **6 Dano** |
> | **Vigor 2** | 6 | 6 (2x3) | 1 (1x2) | **14 Dano** |
> | **Vigor 3** | 9 | 9 (3x3) | 2 (2x3) | **24 Dano** |
> | **Vigor 4** | 12 | 12 (4x3) | 3 (3x4) | **36 Dano** |
> | **Vigor 5** | 15 | 15 (5x3) | 4 (4x5) | **50 Dano** |
> | **Vigor 6** | 18 | 18 (6x3) | 5 (5x6) | **66 Dano** |
> | **Vigor 7** | 21 | 21 (7x3) | 6 (6x7) | **84 Dano** |
>
> ---
>
>
>

> [!note]- 🎭 AÇÕES DE INTRIGA NO COMBATE
>
> ### Tabela de Manobras de Intriga em Cena de Ação
>
> #### 🎭 COORDENAR CAMPO DE BATALHA
>
> - **Custo:** Efeito de Iniciativa (Intenção Liderar).
> - **Efeito:** Teste de **Conhecimento com Guerra/Coordenar** (Dificuldade padrão Desafiadora 9). Distribui **+1R1 por GS** entre os aliados. Aliados instruídos que executem ordens diretas recebem **+1R1 por GS** em todos os testes ativos daquela ação.
>
> #### 🎭 FALA COMPLEXA
>
> - **Custo:** Ação Primária + Ação Secundária.
> - **Efeito:** Desenvolve argumentos detalhados, ameaças elaboradas ou propostas de rendição/negociação durante o combate (ex: "Seus filhos são meus reféns no esconderijo, desistam ou morrerão!").
>
> #### 🎭 FALA CURTA
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Comunicação tática rápida indicando alvos ou posições na cena (ex: "Protejam o Rei!", "Inimigo atrás da árvore!").
>
> #### 🎭 CAVALGAR
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Emite ordens diretas à montaria (exige teste de Intriga se a montaria não for treinada para a guerra).
>
> #### 🎭 EXCLAMAÇÃO
>
> - **Custo:** Reação.
> - **Efeito:** Comunicado de uma única palavra ou grito de alerta (ex: "Corra!", "Cuidado!", "Lute!").
>
> ---
>

> [!note]- 🗡️ AÇÕES DE ATAQUE, RESOLUÇÃO DE DANO E ARMAMENTO
>
>
>
> ### 🗡️ A Equação Matriz de Dano
>
> O dano infligido por um ataque bem-sucedido é calculado pela fórmula:
> $$\mathbf{DANO = (A \times GS) + B}$$
>
> $$\mathbf{DANO\ LÍQUIDO = DANO - VA}$$
>
> Onde:
>
> - $\mathbf{A}$ **(Dano da Arma):** Dano base da arma + QA (-1 a +2) + TP da arma (+1 / +2 / +4).
> - $\mathbf{GS}$ **(Graus de Sucesso):** Quantidade de sucessos obtidos na rolagem de Ataque que superaram a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] do alvo.
> - $\mathbf{B}$ **(Dano Bônus):** Bônus da Manobra + Atributo Requisito (Atletismo, Agilidade ou Luta) + TP (+2 / +4 / +8) + Modificadores Situacionais de Dano.
> - $\mathbf{VA}$ **(Valor de Armadura):** Armadura do alvo (3 a 30) + QA (-10 a +20) + TP do defensor (+6 / +12 / +24).
>
> ### Tabela de Qualidades de Armas e Armaduras (QA)
>
> | Atributo de Equipamento                                   |        Improvisado         |                                   Padrão                                   | Superior | Extraordinário |
> | :-------------------------------------------------------- | :------------------------: | :------------------------------------------------------------------------: | :------: | :------------: |
> | **Dano da Arma (A)**                                      |             -1             |                                     0                                      |    +1    |       +2       |
> | **Modificador de Ataque**                                 |             -1             |                                     0                                      |    +1    |       +2       |
> | **Volume**                                                |             +1             |                                     0                                      |    -1    |       -2       |
> | **[Valor de Armadura (VA)](#a-equação-matriz-de-dano)** | $-\frac{1}{3}$ [VA](#a-equação-matriz-de-dano)  |       0        | $+\frac{1}{3}$ [VA](#a-equação-matriz-de-dano) | $+\frac{2}{3}$ [VA](#a-equação-matriz-de-dano) |
> | **Penetrante**                                            |            -50%            |                                     0                                      |   +25%   |      +50%      |
> | **Estilhaçar**                                            |            -50%            |                                     0                                      |   +25%   |      +50%      |
> | **Alcance Máximo**                                        |            50m             |                                    100m                                    |   200m   |      400m      |
> | **Durabilidade**                                          |             6              |                                     12                                     |    15    |       21       |
>
> ### Modificadores Situacionais de Ataque e Dano
>
> #### Modificadores de Ataque
>
> - **Ajudar:** Múltiplos atacantes contra o mesmo alvo. Cada ajudante reduz a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do alvo em valor igual à sua graduação em Luta/Pontaria (até o mínimo de 0).
> - **Derrubado:** -1B na rolagem de Ataque enquanto estiver jogado no chão.
> - **Furtivo:** +1D no Ataque e ignora a Percepção na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do alvo.
> - **Inimigo Indefeso:** +1D no Ataque e ignora a Agilidade na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do alvo.
> - **Submerso:** -2D em Luta e -1D em Pontaria (impossível arremessar armas).
> - **Terreno Superior / Inferior:** +1B / -1B no teste de Luta; o modificador se aplica apenas aos testes de Luta.
> - **Falta de Treinamento:** -1B para cada nível de Treinamento exigido pela arma que o personagem não possuir.
>
> #### Modificadores de Dano
>
> - **Carga:** Ao atacar com Luta no final de um deslocamento, ganha **+2 de Dano Bônus para cada 3m deslocados** em linha reta antes do golpe.
> - **Montado:** Em investida montada, adiciona o _Nível de Tração_ da arma como Dano Bônus para cada ponto de Força da montaria.
> - **Atropelar:** Guiar montaria sobre inimigos. Teste de **Lidar c/ Animais com Cavalgar** contra a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] dos alvos.
>   - Dano A = TP (+1/+2/+4).
>   - Dano B = TP (+4/+8/+16) + Carga + Atletismo+Vigor da montaria.
>   - A montaria perde -2m de [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] e o atacante sofre -1D no teste para cada alvo atropelado após o primeiro.
>
> ### Propriedades das Armas
>
> - **Adaptável:** Sofre -2 no Dano da Arma quando equipada com apenas uma das mãos.
> - **Duas Mãos:** Exige ambas as mãos equipadas. Ataques montados só podem ser feitos como _Ataque Desajeitado_.
> - **Montada:** Desenvolvida para combates a cavalo; fora de montaria só pode ser usada como _Ataque Desajeitado_ e usa metade do Atletismo no DnB.
> - **Crítico (X):** Concede +X de Dano Bônus em Acertos Críticos (4+ GS). Perde o bônus se sacrificar GS para manobras.
> - **Cruel (X):** Adiciona +X de Dano Bônus permanente em todos os ataques.
> - **Engalhar (X):** Se a metade dos Dados Válidos do ataque for $\le X$, a arma fica presa no alvo ou estrutura.
> - **Enredar:** Ao atingir, reduz o [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] do alvo para 1m. Exige teste de _Atletismo com Força_ ou _Ladinagem com Contorcionismo_ contra o Passivo de Luta do atacante para se soltar.
> - **Haste:** Quando o oponente não estiver no alcance máximo da haste, a arma deve ser usada como Bastão ou realizar _Ataque Curto_.
> - **Tiro:** Disparos de arma de projétil exigem saque/recarga prévia da munição. O DnB utiliza a Agilidade da arma. Somam-se as estatísticas de Dano, Cruel, Penetrante e Crítico de ambos os componentes (Arma + Projétil).
>
> ---
>
>
>

> [!note]- 🗡️ MANOBRAS DE ATAQUE TÁTICO
>
>
>
> ### Tabela de Manobras de Ataque
>
> #### 🗡️ ATAQUE AMPLO
>
> - **Custo:** Ação Primária.
> - **Efeito:** Executa um _Ataque Desajeitado_ de corte ou contusão varrendo um arco de 180º contra múltiplos alvos adjacentes.
>   - Compara o resultado do ataque com a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do primeiro alvo; se atingir ou passar, resolve o dano e segue para o próximo alvo da linha.
>   - A varredura atinge todos no arco (incluindo aliados).
>
> #### 🗡️ ATAQUE PODEROSO
>
> - **Custo:** Ação Primária.
> - **Efeito:** Golpe brutal com duas mãos sacrificando até -1B para cada nível de _Poderoso_ da arma.
>   - Para cada dado sacrificado, soma a graduação em **Força como Dano Bônus**.
>   - Após o dano, reduz a [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]] do alvo em valor igual ao nível de _Estilhaçar_ da arma.
>   - Em caso de Falha, resolve como manobra _Quebrar Objeto_ contra a arma defensiva do oponente.
>
> #### 🗡️ QUEBRAR OBJETO
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Se o atacante estiver equipado com o objeto, faz teste de **Atletismo com Força** contra a Durabilidade. Se não, executa um _Ataque Poderoso_ contra o objeto.
>   - A Durabilidade (definida pela QA) atua simultaneamente como [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]], Saúde e [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]] do item.
>   - Soma o nível de _Estilhaçar_ da arma como Dano Bônus contra objetos.
>   - O objeto é destruído ao ter sua Durabilidade reduzida a Zero.
>
> #### 🗡️ ATAQUE PRECISO
>
> - **Custo:** Ação Primária.
> - **Efeito:** Designa uma área anatômica específica ou fenda na armadura. Sacrifica Graus de Sucesso (GS) do Dano para restringir a absorção do alvo:
>   - **-1 GS:** Reduz o nível de Penetrante necessário contra a [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]] do alvo.
>   - **-2 GS:** O alvo fica impossibilitado de reduzir o dano utilizando a barra de Saúde.
>   - **-3 GS:** O alvo só pode reduzir o dano utilizando a barra de [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]].
>
> #### 🗡️ ATAQUE DUPLO
>
> - **Custo:** Ação Primária.
> - **Efeito:** Executa um ataque de Ação Secundária guardando dados, bônus e penalidades para um segundo ataque imediato realizado com OUTRA arma equipada.
>   - O segundo ataque não pode ter diferença maior que 1D, 1B e -1 F F F em relação ao primeiro.
>   - Ganha **+1B em cada ataque para cada nível de Veloz** da arma utilizada.
>
> #### 🗡️ AGARRAR
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Ataca e sacrifica pelo menos 1 GS para prender um membro ou o corpo do oponente. Na Intenção _Conter_, ganha +1D por GS na Iniciativa.
>   - **-1 GS:** Segura 1 membro do alvo. Ambos ficam incapazes de usar aquele membro ou itens defensivos e não podem se afastar.
>   - **-2 GS:** Envolve 2 membros. Impedidos de realizar Ações de Deslocamento ou usar armas de alcance > 0.
>   - **-3 GS:** Prende o corpo do oponente ao seu. Ambos são considerados _Indefesos_.
>   - **-4 GS:** Imobilização total. O alvo não pode realizar ações (exceto _Libertar_). O atacante mantém a imobilização nos turnos seguintes sem precisar rolar novos ataques.
>
> #### 🗡️ LIBERTAR
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Teste de **Atletismo com Força** ou **Ladinagem com Contorcionismo** contra o _Passivo de Força_ do opressor. Cada GS anula 1 GS da imobilização. Libertar-se de garras causa dano equivalente aos GS anulados.
>
> #### 🗡️ ESTRANGULAR
>
> - **Custo:** Ação Primária.
> - **Efeito:** Realiza ataque com arma de Agarrar contra alvo _Indefeso_. O alvo não pode aceitar [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]] para reduzir o dano nem usar _Recuperar o Fôlego_. [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]] de estrangulamento são limpas ao recuperar o fôlego após libertar-se.
>
> #### 🗡️ ATAQUE RÁPIDO
>
> - **Custo:** Ação Primária.
> - **Efeito:** Ataque veloz que ganha **+1B para cada GS de vitória na Iniciativa de Combate** em relação à Iniciativa do alvo.
>
> #### 🗡️ ATAQUE DESAJEITADO
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Realiza um ataque aplicando o dobro da penalidade de Treinamento da arma (ou -1B se a arma não tiver penalidade).
>
> #### 🗡️ ATAQUE CURTO
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Ataque de Luta reduzindo -1m no alcance da arma; ou ataque de Pontaria reduzindo as categorias de distância (Longa passa a Média; Média passa a Curta; Curta sofre -1B).
>
> #### 🗡️ ATAQUE LEVE
>
> - **Custo:** Ação Secundária.
> - **Efeito:** Ataque rápido e controlado que reduz -1 no Dano base da Arma (A).
>
> #### 🗡️ CONTRA-ATAQUE
>
> - **Custo:** Reação.
> - **Efeito:** Ataque com **-2D** que subtrai a Agilidade da [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do combatente até seu próximo turno.
>   - Se causar 1 Ferimento, pode interromper uma ação adversária que NÃO seja Ação Primária.
>   - Se causar 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]], pode interromper QUALQUER ação adversária (inclusive Ação Primária).
>   - Se o alvo estava em movimento, aplica o Dano Bônus de _Carga_.
>
>

