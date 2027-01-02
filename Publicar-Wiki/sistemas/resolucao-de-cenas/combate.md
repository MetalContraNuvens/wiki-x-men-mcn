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
> Sustentar função básica com passivo de 0 a 4 também gasta [[#economia-de-ações-por-rodada|Ação Secundária]] ou [[#economia-de-ações-por-rodada|Reação]]; os limiares e as oito funções estão em [[sistemas/resolucao-de-cenas/passivo-de-funcao-basica|Passivo de Função Básica]].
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
> **É terminantemente proibido realizar o mesmo tipo de ação como [[#economia-de-ações-por-rodada|Ação Primária]], Secundária e [[#economia-de-ações-por-rodada|Reação]] dentro da mesma rodada**, salvo permissão explícita de uma [[sistemas/resolucao-de-cenas/armas#qualidade-q|Qualidade]].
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
> _Você comanda seus aliados no meio da luta e as suas ordens deixam a ação deles mais certeira._
>
> - **Custo:** Efeito de Iniciativa (Intenção Liderar).
> - **Efeito:** Quando você coordena, faça um teste de **Status com Reputação** (Dificuldade padrão Desafiadora 9). Você distribui **+1R1 por GS** entre os seus aliados. Cada aliado instruído que execute a sua ordem direta recebe **+1R1 por GS** em todos os testes ativos daquela ação.
>
> ### 🎭 FALA COMPLEXA
>
> _Você fala com calma no meio do combate: explica, ameaça ou negocia enquanto a luta continua._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]] + [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você desenvolve argumentos detalhados, ameaças elaboradas ou propostas de rendição/negociação durante o combate (ex: "Seus filhos são meus reféns no esconderijo, desistam ou morrerão!").
>
> ### 🎭 FALA CURTA
>
> _Você grita uma ordem curta e aponta onde está o perigo._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você faz uma comunicação tática rápida, indicando alvos ou posições na cena (ex: "Protejam o Rei!", "Inimigo atrás da árvore!").
>
> ### 🎭 CAVALGAR
>
> _Você conduz a sua montaria com as rédeas e a voz, sem sair da sela._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você emite ordens diretas à sua montaria e conduz ela: faça um teste de **Sobrevivência com [[sistemas/resolucao-de-cenas/atributos-e-especialidades#sobrevivência|Cavalgar]]**. Se a sua montaria não tem treino para a guerra, você faz um teste de [[sistemas/resolucao-de-cenas/intriga#intriga-com-animais|Intriga com Animais]].
>
> ### 🎭 EXCLAMAÇÃO
>
> _Você grita uma palavra só, e quem ouve entende o aviso na hora._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Você comunica uma única palavra ou grita um alerta (ex: "Corra!", "Cuidado!", "Lute!").

> [!note]- <span id="saque"></span>⚔️ Saque
> ### ⚔️ <span id="regras-de-carga-e-volume"></span>Regras de Carga e Volume
>
> Você soma o volume final dos itens que você porta — o [[sistemas/resolucao-de-cenas/armas#volume|Volume]] com o modificador de qualidade de [[sistemas/resolucao-de-cenas/armas|Armas]] — e essa soma determina a sua penalidade de mobilidade e de ações.
>
> - **Carregar / Equipar (Passivo):** Todo item que você tem Equipado você também está Carregando. Você pode estar Carregando um item sem ele estar Equipado.
> - **Limite de Equipamento:** Você equipa itens de [[sistemas/resolucao-de-cenas/armas#volume|Volume]] até a sua graduação em **Atletismo + Força**.
> - **Penalidades por [[sistemas/resolucao-de-cenas/armas#volume|Volume]]:** Para cada nível de Volume Total que você mantém, você sofre **-1 em todos os Passivos** e em [[sistemas/resolucao-de-cenas/testes|testes]] ativos de Agilidade, Atletismo e Percepção.
> - **Colapso por Volume:** Se o Volume reduzir o seu [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] (Deslocamento) a menos de 0, você larga itens imediatamente até o seu [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] voltar a 0.
>
> ### ⚔️ <span id="carregar-equipar"></span>CARREGAR / EQUIPAR
>
> _Você carrega muita coisa no corpo; o que está na sua mão, pronto para usar, é outra história._
>
> - **Custo:** Passivo.
> - **Efeito:** Você ataca e recebe bônus de [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] com os itens que você tem **Equipados**.
>
> ### ⚔️ <span id="recarregar"></span>RECARREGAR
>
> _Você repõe a munição da sua arma e deixa ela pronta para o próximo disparo._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação de Saque]].
> - **Efeito:** Você recarrega a sua arma de Pontaria. Você conta a munição que gastou; as características do disparo já estão na sua arma como item só, em [[sistemas/resolucao-de-cenas/armas|Armas]].
>
> ### ⚔️ <span id="desempacotar"></span>DESEMPACOTAR
>
> _Você abre a mochila ou o baú e procura o que guardou lá dentro._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você vasculha mochilas, baús ou recipientes no seu corpo ou no ambiente imediato e equipa ou guarda um ou mais itens que estavam protegidos/guardados neles.
>
> ### ⚔️ <span id="saque-duplo"></span>SAQUE DUPLO
>
> _Você puxa uma arma para cada mão de uma vez só._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você equipa ou guarda até duas armas de uma vez, uma em cada mão, desde que elas estejam ao alcance dos seus braços.
>
> ### ⚔️ <span id="pegar-do-chão"></span>PEGAR DO CHÃO
>
> _Você se abaixa, apanha o que caiu no chão e volta a ficar de pé._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você se abaixa, equipa ou guarda até dois itens caídos no solo, um em cada mão, e volta a ficar de pé.
>
> ### ⚔️ <span id="soltar-desempalar"></span>SOLTAR / DESEMPALAR
>
> _Você puxa a sua arma cravada e ela sai rasgando o que estava atravessado._
>
> - **Custo:** Passivo (no momento do Saque).
> - **Efeito:** Quando você quer remover, durante um Saque, uma arma cravada num corpo ou objeto, faça um teste de **Atletismo com Força** contra Dificuldade igual à _Durabilidade_ do item/armadura.
>   - Cada tentativa sua causa 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]] ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] no alvo empalado.
>   - Cada GS adicional seu causa mais 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]] ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] no alvo empalado.
>
> ### ⚔️ <span id="remover-arma-empalada"></span>REMOVER ARMA EMPALADA
>
> _Você tira com cuidado a arma cravada em você ou num aliado, sem piorar o ferimento mais do que o necessário._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você desempala uma arma cravada em você ou num aliado com um teste de **Cura com Cuidados** (Dificuldade $9 + \frac{1}{3}$ [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]]).
>   - Quando você consegue, a remoção causa 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]] ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] em quem estava empalado.
>   - Se você tirar uma **Falha Crítica**, a remoção causa obrigatoriamente 1 **[[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]]** em quem estava empalado.
>
> ### ⚔️ <span id="saque-guardar"></span>SAQUE / GUARDAR
>
> _Você pega ou guarda uma arma ou item que está ao alcance da sua mão._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você equipa ou guarda uma única arma ou item ao alcance das suas mãos.
>
> ### ⚔️ <span id="saque-rápido"></span>SAQUE RÁPIDO
>
> _Você faz uma lâmina leve aparecer na sua mão num gesto só._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Você equipa ou guarda uma única arma leve de [[sistemas/resolucao-de-cenas/armas#alcance|Alcance]] 0 e Volume 0, como uma faca ou um canivete. A sua arma com design **Natural** já está equipada em você.
>
> ### ⚔️ <span id="remover-parte-do-traje"></span>REMOVER PARTE DO TRAJE
>
> _Você arranca uma peça rígida do seu traje e volta a se mexer com mais liberdade._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você desprende componentes de proteção rígida do seu traje — capacete, placas de torso, joelheiras — e recupera mobilidade. Para cada ponto de Volume de armadura que você remove, o seu traje perde **6 de [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]]**. Você para antes de o Volume da armadura do seu traje chegar a zero.
>
> ### ⚔️ <span id="pegar-no-ar"></span>PEGAR NO AR
>
> _Você apanha no ar o objeto que vem voando na sua direção._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Você intercepta um objeto arremessado ou lançado na direção do alcance das suas mãos e equipa ou guarda ele.
>
> ### ⚔️ <span id="largar-entregar"></span>LARGAR / ENTREGAR
>
> _Você solta o que tem nas mãos ou passa para o aliado colado em você._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Você larga no solo ou entrega nas mãos de um aliado até dois itens que você tem equipados, com o aliado a 0 metros de você.

> [!note]- <span id="foco"></span>🎯 Foco
> ### 🎯 AÇÃO FURTIVA
>
> _Você se move sem ser percebido e escolhe o momento de aparecer._
>
> - **Custo:** Efeito de Iniciativa (Intenção Surpreender).
> - **Efeito:** Você age sem ser percebido por qualquer oponente cujo **Passivo de Notar** seja inferior ao resultado da sua rolagem de Iniciativa (_Agilidade com Esgueirar_).
>   - Quem não percebe você fica sem você como alvo e perde o atributo **Percepção** na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] contra o seu ataque furtivo.
>   - Quando você realiza uma ação ostensiva, como atacar, todo mundo na cena descobre a sua posição imediatamente após a conclusão da ação.
> - **Modificadores Situacionais para Furtividade / Notar:**
>   - _Luz:_ Luz/Sombra forte (-1B Furtividade / +1B Notar); Baixa Luz (+1B Furtividade / -1B Notar); Escuridão Total (+2B Furtividade / -2B Notar).
>   - _Som:_ Local Barulhento (+1B Furtividade / -1B Notar); Local Silencioso e Reverberante (-1B Furtividade / +1B Notar).
>   - _Cobertura:_ Obstáculo Médio (+1B Furtividade / -1B Notar); Obstáculo Maior (+2B Furtividade / -2B Notar).
>   - _Volume:_ -1B na Furtividade para cada 2 pontos de Volume Carregado.
>
> ### 🎯 PASSAR O TURNO
>
> _Você espera a hora certa de agir, em vez de agir na sua vez._
>
> - **Custo:** Passivo.
> - **Efeito:** Se você ainda não utilizou as suas Ações Primária e Secundária, você adia a sua atuação para um momento posterior da rodada.
>   - Ao final do turno de qualquer combatente, você declara que vai assumir o seu turno.
>   - Se a rodada encerrar sem você ter agido, você recebe **+2B na Iniciativa de Combate** ou em outro teste no início da próxima rodada.
>
> ### 🎯 FADIGA
>
> _Você força o corpo além do limite e paga por isso depois._
>
> - **Custo:** Passivo (Máximo 1 vez por rodada).
> - **Efeito:** Você aceita 1 ponto de **Fadiga** e sofre penalidade cumulativa de -1 em todos os testes ativos/passivos. Você acumula Fadiga até a sua graduação no atributo **Vigor**. Estes são os usos imediatos da Fadiga em combate:
>   - Você ignora metade do seu Volume Total (arredondado para baixo) por 1 rodada.
>   - Você ignora a sua Penalidade de Armadura (PA) por 1 rodada.
>   - Você ignora 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] ativa sua por 1 rodada.
>   - Você ignora todos os seus [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]] ativos por 1 rodada.
>   - Você ganha 1 [[#economia-de-ações-por-rodada|Ação Secundária]] ou 1 Reação EXTRA no seu turno.
>
> ### 🎯 PROCURAR
>
> _Você varre o lugar com os olhos à procura do que está escondido._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você faz um teste de **Percepção com Notar** contra o Passivo de Esgueirar de alvos ocultos ou contra a Dificuldade estática do ambiente para detectar armadilhas ou passagens secretas.
>
> ### 🎯 CONCENTRAR
>
> _Você para, respira e foca o próximo ataque._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você recebe **+1B no seu próximo teste de Ataque**.
>   - Quando você está numa posição elevada, como uma sacada, passarela ou telhado, a sua arma de Pontaria alcança mais longe: Curta Distância passa a Média; Média passa a Longa; Longa recebe +1B adicional.
>
> ### 🎯 MIRAR
>
> _Você firma a mira no alvo e aceita ficar mais exposto enquanto isso._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você aplica os efeitos de _Concentrar_ e, em contrapartida, abre mão da Percepção na sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] até o início do seu próximo turno.
>
> ### 🎯 PREPARAR
>
> _Você espera o momento exato e reage quando ele chega._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]] ou [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você declara o gatilho para uma Reação específica sua.
>   - Se você preparou como _Ação Secundária_, você recebe **+1B** no teste da Reação quando o gatilho for acionado.
>   - Se você preparou como _Ação Primária_, você recebe **+1D** no teste da Reação quando o gatilho for acionado.
>
> ### 🎯 DESARMAR
>
> _Você bate na arma do oponente para tirar ela da mão dele._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você prepara o seu próximo ataque para desarmar. Se o seu ataque superar a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] e o Passivo de Luta do alvo, o que for maior, você sacrifica Graus de Sucesso (GS) do Dano para remover a arma do inimigo. A sua arma com design **Desarmar** concede **+1D** neste teste.
>   - **-1 GS:** O alvo perde a empunhadura: a arma dele deixa de estar Equipada e continua Carregada por ele.
>   - **-2 GS:** Você arremessa a arma do alvo a 1 metro de distância para cada 6 entre os Dados Válidos (mínimo 1m), em direção aleatória.
>   - **-3 GS:** Você escolhe a direção na qual a arma do alvo cai.
>   - **-4 GS:** Se você tem uma mão livre, você equipa a arma desarmada imediatamente.
>
> ### 🎯 DERRUBAR
>
> _Você tira o equilíbrio do oponente e joga ele no chão._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você prepara o seu próximo ataque para derrubar o alvo. Se o seu ataque superar a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] e o Passivo de Equilíbrio/Cavalgar do alvo, o que for maior, você sacrifica GS do dano para derrubar ele. Com o design _Agarrar_ na sua arma, você pode cair junto com o alvo para ganhar **+1D** no teste.
>   - **-1 GS:** O alvo cai no mesmo lugar e amortece a queda: ele soma Agilidade na [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]] do impacto.
>   - **-2 GS:** O alvo cai sem jeito: a [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]] do impacto dele fica sem a Agilidade somada.
>   - **-3 GS:** Você arremessa o alvo a 2 metros de distância para cada 6 nos Dados Válidos (-1m para cada 2 graduações em Atletismo+Vigor do alvo).
>   - **-4 GS:** O alvo cai de mau jeito e sofre 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]] ou 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] imediata.
>
> ### 🎯 <span id="supressão"></span>SUPRESSÃO
>
> _Você faz fogo de cobertura sobre uma área e obriga quem está nela a se proteger._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]] de Foco.
> - **Efeito:** Quando você faz fogo de cobertura sobre uma área para distrair quem está nela, você rola o seu ataque uma vez e compara o resultado com a [[sistemas/resolucao-de-cenas/atributos-e-especialidades#vontade|Coragem]] passiva de cada personagem em cena. Quem tem Coragem passiva menor que o seu resultado busca cobertura ou fica atrás da cobertura onde já está. O dano é ilustrativo e interpretativo: o narrador decide os efeitos no cenário. Para personagem sem ficha, o narrador estima a Coragem passiva pela [[sistemas/resolucao-de-cenas/atributos-e-especialidades#vontade|Vontade]]: Vontade 3 vale 12, e o público geral e muitas crianças tendem a Vontade 2, Coragem passiva 8.
>
> ### 🎯 DISTRAIR
>
> _Você joga poeira ou um pano no rosto do oponente e quebra o ritmo dele._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você arremessa poeira, líquido ou panos no rosto do inimigo. Faça um teste de **Ladinagem com Prestidigitação** contra o _Passivo de Notar_ do alvo.
>   - **1 GS:** O alvo perde a primeira [[#economia-de-ações-por-rodada|Reação]] dele no turno; ele aceita [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] se quiser ter outra.
>   - **2 GS:** O alvo fica sem realizar Reações contra você neste turno.
>   - **3 GS:** O alvo perde a Percepção na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] dele até o final do próximo turno dele.
>   - **4 GS:** O alvo perde TODAS as Reações durante a rodada inteira.
>
> ### 🎯 FINTAR
>
> _Você finge que vai fazer uma coisa e faz outra._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Quando uma Reação adversária, como um [[#contra-ataque|Contra-ataque]], está para cancelar uma ação sua, você usa _Fintar_: aborta a sua própria ação como blefe, aceita 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] e realiza outra [[#economia-de-ações-por-rodada|Ação Primária]] ou [[#economia-de-ações-por-rodada|Secundária]] no mesmo turno.
>
> ### 🎯 ADAPTAÇÃO
>
> _Você muda a sua postura de combate quando a cena muda._
>
> - **Custo:** Passivo.
> - **Efeito:** Você altera a sua Intenção de Combate ao final do seu turno. Você rola a nova Iniciativa; se a ordem mudar, a sua nova posição vale a partir da próxima rodada. Os demais benefícios da sua nova Intenção entram em vigor imediatamente.
>
> ### 🎯 ADAPTAÇÃO RÁPIDA
>
> _Você muda a sua postura na hora, em resposta ao que outro combatente fez._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Você executa a manobra _Adaptação_ imediatamente, em resposta às ações de outros combatentes fora do seu turno.

> [!note]- <span id="deslocamento"></span>🏃 Deslocamento
> ### Movimento Passivo (MOV)
>
> Você calcula o seu deslocamento base por ação pela fórmula:
> $$\mathbf{MOV = 3m + \left\lfloor \frac{\text{Atletismo} + \text{Correr}}{2} \right\rfloor}$$
>
> - **Reduções:** Cada 4 pontos no seu total de [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]]+[[sistemas/resolucao-de-cenas/intriga#frustração|Frustração]]+[[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]], ou cada 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] sua, reduz o seu [[#movimento-passivo-mov|MOV]] em -1m.
> - **Morfologia:** Se você é bípede, você perde -1m de [[#movimento-passivo-mov|MOV]] para cada 2 de Volume Carregado. Se você é quadrúpede, você perde -1m de MOV para cada 4 de Volume Carregado.
> - **Arrastar:** Para mover um inimigo preso pelo seu _Agarrar_, faça um teste de **Atletismo com Força** contra o _Passivo de Força_ do oponente. Você move vocês dois em 1m por GS, até o seu [[#movimento-passivo-mov|MOV]] máximo. Se você arrastar o oponente 1m além do seu MOV, ele cai.
>
> ### 🏃 CORRIDA
>
> _Você corre com tudo o que tem para atravessar o campo de batalha._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você faz o maior deslocamento do seu turno: **$3 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]]**, com a multiplicação aplicada antes das penalidades de Volume ou Terreno.
>   - Depois que você se move pelo menos $1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]], qualquer ataque feito contra você ou por você sofre **-1D na rolagem de Ataque**.
>   - Você soma $+1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] adicional ao se deslocar para: _Fugir_ (afastar-se); _Matar/Conter_ (alcançar o alvo); _Guardar_ (alcançar o protegido).
>
> ### 🏃 MOVIMENTO
>
> _Você se desloca pelo campo sem correr._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você se desloca até $1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] em terreno desobstruído. Em terreno complexo que exige teste — Escalar, Salto, Equilíbrio — você avança 1m de movimento por GS obtido no teste.
>
> ### 🏃 ESQUIVAR / CAIR
>
> _Você sai da frente do golpe ou se joga no chão para ele passar._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Se você ainda não realizou manobra de deslocamento na rodada, você se move até $\frac{1}{2} \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] ou se joga no chão para evitar um ataque.
>   - Você faz um teste de **Agilidade com Rapidez** com os modificadores de [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]]. O seu resultado substitui a sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|Defesa de Combate (DC)]] contra o ataque.
>   - Se a sua esquiva não provocar uma [[#falha-crítica-do-atacante-na-dc|Falha Crítica]] no atacante, você aceita 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] ou cai no chão sofrendo 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]]/[[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]].
>
> ### 🏃 PROTEGER
>
> _Você se coloca entre o golpe e o seu aliado._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Você se move até $\frac{1}{2} \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] — ou $1 \times$ [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] se você estiver na Intenção _Guardar_ — para interceptar um ataque direcionado a um aliado seu, abrindo mão da Agilidade na sua própria [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]].
>   - Se o atacante não tiver alcance para ajustar o golpe, ele ataca você, o protetor.
>   - Se o atacante mantiver o alvo original, você atua como _Obstáculo Médio/Maior_ para o aliado. Se o ataque falhar no alvo original mas superar a sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]], você sofre o dano.
>
> ### 🏃 LEVANTAR / MONTAR / DESMONTAR
>
> _Você se levanta do chão ou sobe e desce da sua montaria._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você se levanta do solo permanecendo no mesmo metro, ou monta/desmonta da sua montaria. Se o seu [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] for 3 ou menor, você gasta 1 Reação adicional além da Ação Secundária.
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
> _Você voa para onde quiser, subindo ou descendo._
>
> Você se desloca a sua velocidade VOO em metros em qualquer direção (+10m na descida / -10m na subida). Você pode voar duas vezes no mesmo turno.
>
> ### 🏃 PLANAR (Reação)
>
> _Você muda a direção do seu voo no meio do caminho._
>
> Você redireciona o seu deslocamento aéreo em até metade da sua velocidade VOO.
>
> ### 🏃 NADAR (Ação Secundária)
>
> _Você nada enquanto o peso do que você carrega tenta te afundar._
>
> Na água, o seu corpo afunda 1m por turno (+1m por ponto de Volume que você carrega). Você se desloca na água 1m para cada 2 níveis em Atletismo + 2m para cada nível na especialidade Nadar.

> [!note]- <span id="defesa"></span>🛡️ Defesa
> ### Defesa de Combate (DC) Passiva
>
> Você calcula a Dificuldade base para ser atingido por qualquer ataque por:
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
> - **[[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] Defensiva:** Você aceita 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] para ignorar os seus [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]], [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]], PA ou Volume na sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] durante 1 rodada.
>
> ### Falha Crítica do Atacante na DC
>
> Quando um atacante tira uma **Falha Crítica** ao tentar superar a sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] em ataques de Luta, você ganha **+1D em qualquer Ataque contra aquele oponente no seu próximo turno**. Uma Falha Crítica em Pontaria pode atingir alvos involuntários na cena com dano de 1 GS.
>
> ### 🛡️ <span id="levantar-a-guarda"></span>LEVANTAR A GUARDA
>
> _Você firma a guarda e prepara o corpo para absorver o golpe._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você abre mão da Agilidade na sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] para preparar a absorção. Você executa a manobra _Deflexão_ e ganha **+1 de [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|VA]] até o final da rodada para cada graduação em Atletismo + especialidade do ataque equipado**. Se você trocar de arma, você perde o bônus.
>
> ### 🛡️ <span id="deflexão"></span>DEFLEXÃO
>
> _Você volta a pôr as suas armas em posição de aparar golpes._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você recupera o design **[[sistemas/resolucao-de-cenas/armas#design-especial|Def]]** das suas armas equipadas: +1 de defesa de combate, mesmo que você já tenha atacado com elas no turno. O seu escudo passa a atuar como _Obstáculo_ contra ataques de Pontaria.
>
> ### 🛡️ <span id="bloqueio"></span>BLOQUEIO
>
> _Você apara o golpe na hora, forçando o corpo para isso._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Você executa a manobra _Deflexão_ imediatamente e aceita 1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]]. Se você estiver impossibilitado de aceitar [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]], você sofre 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]] ou [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] voluntária.
>
> ### 🛡️ <span id="recuperar-o-fôlego"></span>RECUPERAR O FÔLEGO
>
> _Você para um instante e recupera o fôlego no meio da luta._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]] + [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você pausa para recuperar a sua [[#barra-de-saúde-3x-vigor|Saúde]]. Faça um teste de **Vigor com Vitalidade** (Dificuldade Automática 0).
>   - Cada GS seu recupera **3 pontos da sua [[#barra-de-saúde-3x-vigor|Saúde]]**.
>   - Se você receber qualquer [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] na mesma rodada, a sua recuperação é cancelada.
>   - _Modificadores:_ Volume (-1B a cada 2 de Volume); Deitado (+2B); Sentado/Montado (+1B); Sequencial (+1D por turno seguido dedicando-se a esta manobra); Local Quente/Elevado (-1B).

> [!note]- <span id="ataque"></span>🗡️ Ataque
>
> Arma é objeto; quem tem dano é o **ataque**. A mesma arma tem danos diferentes em ataques diferentes, e os valores de cada ataque — [[sistemas/resolucao-de-cenas/armas#dna|DnA]], [[sistemas/resolucao-de-cenas/armas#cruel|Cruel]], [[sistemas/resolucao-de-cenas/armas#crítico|Crítico]], [[sistemas/resolucao-de-cenas/armas#precisão|Precisão]], [[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]] e [[sistemas/resolucao-de-cenas/armas#rápido|Rápido]] — vêm do sistema de [[sistemas/resolucao-de-cenas/armas|Armas]].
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
> > - **[[#fórmula-de-dano|VA]] efetivo:** o Valor de Armadura (VA) do alvo reduzido pela **[[sistemas/resolucao-de-cenas/armas#precisão|Precisão]]** do ataque.
> > - **[[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]]:** o ataque reduz o [[#fórmula-de-dano|VA]] do alvo pelo seu [[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]], conforme a manobra usada.
>>
> - **[[sistemas/resolucao-de-cenas/armas#cruel|Cruel]]** — dano que sempre entra no DnB; o atacante não escolhe omitir.
> - **[[sistemas/resolucao-de-cenas/armas#crítico|Crítico]]** — dano que entra no DnB a partir do quarto Grau de Sucesso.
> - **[[sistemas/resolucao-de-cenas/armas#precisão|Precisão]]** — no [[#ataque-preciso|Ataque Preciso]], ignora VA em valor igual à Precisão.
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
> - **Ajudar:** Você e outros atacantes atacam o mesmo alvo juntos. Cada ajudante reduz a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do alvo em valor igual à graduação dele em Luta/Pontaria (até o mínimo de 0).
> - **Derrubado:** Você sofre -1B na rolagem de Ataque enquanto estiver jogado no chão.
> - **[[sistemas/resolucao-de-cenas/armas#design-especial|Haste]]:** Alvo mais perto que o alcance máximo da haste exige [[#ataque-desajeitado|Ataque Desajeitado]] ou ataque com o bastão da haste.
> - **Furtivo:** Você ganha +1D no Ataque e o seu ataque ignora a Percepção na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do alvo.
> - **Inimigo Indefeso:** Você ganha +1D no Ataque contra o inimigo indefeso e o seu ataque ignora a Agilidade na [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do alvo.
> - **Submerso:** -2D em Luta e -1D em Pontaria (impossível arremessar armas).
> - **Terreno Superior / Inferior:** +1B / -1B no teste de Luta (não afeta Pontaria).
> - **Distância de Pontaria:** Curta, Média e Longa são categorias do ataque, pelo Alcance da arma — A0 Curta, A1 Média, A2 Longa. O que a distância faz no seu tiro, inclusive o redutor de ataque pelos metros até o alvo, está na [[sistemas/resolucao-de-cenas/armas#relação-de-alcance|Relação de Alcance]] em Armas.
> - **Ricochete:** Você usa a manobra de [[sistemas/resolucao-de-cenas/atributos-e-especialidades#pontaria|Disparo]] e Arremesso para atingir o alvo pelo ricochete numa superfície: o seu tiro chega ao alvo mesmo com cobertura e sem linha direta até ele.
>
> ### Modificadores de Dano
>
> - **Carga:** Quando você ataca com Luta no final de um deslocamento, você ganha **+2 de DnB para cada 3m que você se deslocou** em linha reta antes do golpe.
> - **Montado:** Na sua investida montada, você adiciona o _Nível de Tração_ como DnB para cada ponto de Força da sua montaria.
> - **Atropelar:** Você guia a sua montaria sobre os inimigos. Faça um teste de **Sobrevivência com Cavalgar** contra a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] dos alvos.
>   - DnA = TP (+1/+2/+4).
>   - DnB = TP (+4/+8/+16) + [[#regras-de-carga-e-volume|Carga]] + Atletismo+Vigor da montaria.
>   - A sua montaria perde -2m de [[sistemas/resolucao-de-cenas/combate#movimento-passivo-mov|MOV]] e você sofre -1D no teste para cada alvo atropelado após o primeiro.
>
> ### 🗡️ <span id="ataque-amplo"></span>ATAQUE AMPLO
>
> _Você gira a arma num arco largo e atinge todo mundo ao seu redor._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você executa um [[#ataque-desajeitado|Ataque Desajeitado]] com a especialidade do seu ataque, Corte ou Contusão, varrendo um arco de 180º contra múltiplos alvos adjacentes a você.
>   - Você compara o resultado do seu ataque com a [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] do primeiro alvo; se você atingir ou passar, você resolve o dano e segue para o próximo alvo da linha.
>   - A sua varredura atinge todos no arco, incluindo os seus aliados.
>
> ### 🗡️ <span id="ataque-poderoso"></span>ATAQUE PODEROSO
>
> _Você segura a arma com as duas mãos e bate com toda a força._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você golpeia com as duas mãos. Você abandona B de precisão na rolagem, sem limite, e soma a sua graduação em **Força ao DnB por B abandonado**.
>   - Você aplica o **[[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]]** do seu ataque e reduz o [[#fórmula-de-dano|VA]] do alvo.
>   - Se um poder ou qualidade seu der uma variante, você troca a especialidade somada: no golpe acrobático, você abandona B e soma Acrobacia.
>
> ### 🗡️ <span id="quebrar-objeto"></span>QUEBRAR OBJETO
>
> _Você mira no objeto, não na pessoa: rasga a roupa, arranca um pedaço da armadura._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você mira no objeto como alvo: objeto solto, arma e traje vestido — você rasga a roupa, arranca um pedaço da armadura com as mãos.
>   - Você rola contra a [[sistemas/resolucao-de-cenas/armas#qualidade-q|Durabilidade]] do objeto, que atua como [[#defesa-de-combate-dc-passiva|DC]], [[#barra-de-saúde-3x-vigor|Saúde]] e VA dele. O **[[sistemas/resolucao-de-cenas/armas#estilhaçador|Estilhaçador]]** do seu ataque soma contra a [[sistemas/resolucao-de-cenas/armas#qualidade-q|Durabilidade]].
>   - Você destrói o objeto ao reduzir a [[sistemas/resolucao-de-cenas/armas#qualidade-q|Durabilidade]] dele a Zero.
>
> ### 🗡️ <span id="ataque-preciso"></span>ATAQUE PRECISO
>
> _Você escolhe um ponto fraco do alvo e acerta exatamente ali._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você designa uma área anatômica específica ou uma fenda na armadura do alvo. Você sacrifica Graus de Sucesso (GS) do Dano para restringir a absorção do alvo:
>   - **-1 GS:** Você aplica a **[[sistemas/resolucao-de-cenas/armas#precisão|Precisão]]** do seu ataque contra o VA do alvo.
>   - **-2 GS:** O alvo reduz o dano só com as barras seguintes à de [[#barra-de-saúde-3x-vigor|Saúde]].
>   - **-3 GS:** O alvo só reduz o dano utilizando a barra de [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]].
>
> ### 🗡️ <span id="ataque-duplo"></span>ATAQUE DUPLO
>
> _Você ataca com uma arma e, em seguida, com a outra._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você faz dois ataques, o segundo imediato com OUTRA arma que você tem equipada. Você divide dados, bônus e penalidades entre os dois ataques, com diferença máxima de 1D, 1B e -1 F F F entre eles.
>   - O modificador de [[sistemas/resolucao-de-cenas/armas#rápido|Rápido]] das suas armas entra inteiro em cada ataque seu, positivo ou negativo, fora da divisão.
>
> ### 🗡️ <span id="agarrar"></span>AGARRAR
>
> _Você segura o oponente e não deixa ele se afastar._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você ataca e sacrifica pelo menos 1 GS para prender um membro ou o corpo do oponente. Na Intenção _Conter_, você ganha +1D por GS na Iniciativa.
>   - **-1 GS:** Você segura 1 membro do alvo. Vocês dois ficam incapazes de usar aquele membro ou itens defensivos e vocês não se afastam um do outro.
>   - **-2 GS:** Você envolve 2 membros do alvo. Vocês dois ficam impedidos de realizar Ações de Deslocamento ou usar armas de alcance > 0.
>   - **-3 GS:** Você prende o corpo do oponente ao seu. Vocês dois são considerados _Indefesos_.
>   - **-4 GS:** Você imobiliza o alvo por completo: ele realiza só a ação _Libertar_. Você mantém a imobilização nos turnos seguintes sem rolar novos ataques.
>
> ### 🗡️ <span id="libertar"></span>LIBERTAR
>
> _Você se solta da pegada de quem está te segurando._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você faz um teste de **Atletismo com Força** ou **Ladinagem com Contorcionismo** contra o _Passivo de Força_ de quem te prende. Cada GS seu anula 1 GS da imobilização. Se você se libertar de garras, você sofre dano equivalente aos GS anulados.
>
> ### 🗡️ <span id="estrangular"></span>ESTRANGULAR
>
> _Você aperta a garganta de um alvo indefeso e não solta._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você ataca com o design [[#agarrar|Agarrar]] da sua arma contra um alvo _Indefeso_. O alvo reduz o dano só com as barras seguintes à de [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]] e fica sem usar _Recuperar o Fôlego_ enquanto você estrangula ele. As [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]] de estrangulamento dele são limpas quando ele recuperar o fôlego após se libertar.
>
> ### 🗡️ <span id="ataque-rápido"></span>ATAQUE RÁPIDO
>
> _Você aproveita ter agido antes do alvo e ataca com mais precisão._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Primária]].
> - **Efeito:** Você ataca veloz e ganha **+1B para cada GS de vitória sua na Iniciativa de Combate** em relação à Iniciativa do alvo.
>
> ### 🗡️ <span id="ataque-desajeitado"></span>ATAQUE DESAJEITADO
>
> _Você ataca de um jeito improvisado, sem a postura certa para a arma._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você ataca aplicando o dobro de [[sistemas/resolucao-de-cenas/armas#treinamento|Treinamento]] do seu ataque, ou -1B se o [[sistemas/resolucao-de-cenas/armas#treinamento|Treinamento]] for 0.
>
> ### 🗡️ <span id="ataque-curto"></span>ATAQUE CURTO
>
> _Você encurta o golpe para acertar de mais perto do que o alcance cheio da arma._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você faz um ataque de Luta com o alcance do seu ataque -1m; ou um ataque de Pontaria reduzindo as categorias de distância: Longa passa a Média; Média passa a Curta; Curta sofre -1B.
>
> ### 🗡️ <span id="ataque-leve"></span>ATAQUE LEVE
>
> _Você controla a força do golpe para ferir menos._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Ação Secundária]].
> - **Efeito:** Você ataca controlado, com **-1 DnA**, e o seu ataque fica sem o dano [[sistemas/resolucao-de-cenas/armas#crítico|Crítico]]: o [[sistemas/resolucao-de-cenas/armas#crítico|Crítico]] fica fora do dano, mesmo com 4 ou mais Graus de Sucesso seus.
>
> ### 🗡️ <span id="contra-ataque"></span>CONTRA-ATAQUE
>
> _Você responde ao golpe do oponente com um golpe seu e pode cortar a ação dele no meio._
>
> - **Custo:** [[#economia-de-ações-por-rodada|Reação]].
> - **Efeito:** Você ataca com **-2D** e subtrai a Agilidade da sua [[sistemas/resolucao-de-cenas/combate#defesa-de-combate-dc-passiva|DC]] até o seu próximo turno.
>   - Se você causar 1 [[#barra-de-ferimentos-1x-vigor|Ferimento]], você interrompe uma ação adversária que não seja [[#economia-de-ações-por-rodada|Ação Primária]].
>   - Se você causar 1 [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]], você interrompe QUALQUER ação adversária, inclusive [[#economia-de-ações-por-rodada|Ação Primária]].
>   - Se o seu alvo estava em movimento, você aplica o DnB de _Carga_.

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
