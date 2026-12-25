---
title: "Armas"
description: "Sistema de armas corpo a corpo e arremesso: E, Q, V, A, valores do ataque e lista de armas."
aliases:
  - "Armas"
  - "Sistema de Armas"
---

Armas corpo a corpo e de arremesso. O dano de cada ataque entra na [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|Fórmula de Dano]] do [[sistemas/resolucao-de-cenas/combate|Combate]]; as manobras de ataque moram lá. Use o filtro no topo da página para achar uma arma ou regra.

Arma é um objeto. Arma não tem dano, como a maioria dos RPGs pressupõe.
Quem tem dano é o **ataque**. Toda arma tem só quatro características
comuns, e o resto é cálculo ou design especial.

> [!note]- <span id="a-arma-quatro-características"></span>A arma: quatro características
>
> | Letra | Característica | Varia |
> |---|---|---|
> | E | Especialidades | 1 a 3 |
> | Q | [[#qualidade-qa\|Qualidade]] | 0 a 3 |
> | V | [[#volume\|Volume]] | 0 a 5 |
> | A | [[#alcance\|Alcance]] | 0 a 3 |
>
> **E, Especialidades**: quantas especialidades de Luta a mesma arma
> permite usar para atacar. Arremesso não conta em E: arremessar soma
> +1 T só no ataque de arremesso. Faca tem E 2: corte e perfuração, e
> ainda pode ser arremessada. Espada tem E 2: corte e perfuração.
> Nenhuma arma passa de 3. É do design da arma, e o nome é o mesmo do
> teste que o jogador rola para acertar. No ataque, E entra no
> treinamento: T = (E − 1) + modificador (especialidade), mínimo 0.
> Cada nível de T remove 1B da rolagem, soma +1 DnA e +3 [[#crítico|Crítico]].
>
> ### Especialidade (base)
>
> É esta tabela que diz os valores básicos do ataque, que depois são
> modificados pelo restante: Q, V, A e treinamento.
>
> | Base | Contusão | Perfuração | Corte | Arremesso |
> |---|---|---|---|---|
> | DnA | 2 | 3 | 3 | 3 |
> | Cru | +2 | 0 | −2 | +2 |
> | Crí | 0 | 6 | 4 | 6 |
> | Pen | 0 | 12 | 9 | 6 |
> | Est | 6V | 3V | 3V | 0 |
> | T | 0T | 0T | 0T | +1T |
>
> Corte, Perfuração e Contusão são especialidades de Luta. Arremesso é
> especialidade de Pontaria.
>
> **Q, [[#qualidade-qa|Qualidade]]**: 0 Improvisada, 1 Comum, 2 Superior, 3
> Extraordinária. Uma só, da arma inteira, valendo para todos os
> ataques dela. No ataque, Q modifica DnA, modificador de ataque,
> [[#qualidade-qa|volume final]], Pen e Est, pela tabela QA abaixo. Pen e Est
> são multiplicação da base (especialidade).
>
> ### Qualidade (QA)
>
> | Modifica | Improvisada | Comum | Superior | Extraordinária | Fórmula |
> |---|---|---|---|---|---|
> | Q | 0 | 1 | 2 | 3 | — |
> | DnA | −1 | 0 | +1 | +2 | Q − 1 |
> | Mod. Ataque | −1 | 0 | +1 | +2 | Q − 1 |
> | [[#volume\|Volume]] final | +1 | 0 | −1 | −2 | 1 − Q |
> | Pen | −1/3 | 0 | +1/3 | +2/3 | × (Q + 2) / 3 |
> | Est | −2/3 | −1/3 | 0 | +1/3 | × (Q + 1) / 3 |
> | [[#qualidade-qa\|Durabilidade]] | 12 | 15 | 18 | 21 | 12 + 3Q |
>
> **V, [[#volume|Volume]]**: tamanho e massa do objeto. Nenhuma arma passa de 5. No
> ataque, V aumenta o [[#cruel|Cruel]]: Cruel = 2V − 2, antes da base (especialidade). V também dá
> Est = 6V na contusão, 3V na perfuração e no corte e 0 no arremesso e [[#rápido|Rápido]] = 1 − V. O V que alimenta [[#cruel|Cruel]] e Est
> é o original, sem o modificador de Q: qualidade deixa a arma mais
> leve de carregar, não no impacto.
>
> ### Volume
>
> - **Cruel:** 2V − 2 (V0 −2 até V5 +8).
> - **Estilhaçador:** 6V em Contusão, 3V em Perfuração e Corte, 0 em Arremesso.
> - **Rápido:** 1 − V (V0 +1 até V5 −4); Rápido negativo é arma lenta.
>
> **A, [[#alcance|Alcance]]**: metros além do tamanho de quem usa. No ataque, A
> aumenta o [[#cruel|Cruel]]: Cruel += 2A. Empunhar com duas mãos soma +2 DnA. 1 mão se V0/A0; 2 mãos se A ≥ 2 ou V + A ≥ 3; senão, 1,5 mãos. Maleável conta A0 no cálculo de mãos. No arremesso, A não é distância de voo.
>
> ### Alcance
>
> - **Cruel:** +2A.
> - **DnA:** +2 com duas mãos; 1 mão se V0/A0; 2 mãos se A ≥ 2 ou V + A ≥ 3; senão, 1,5 mãos. Maleável conta A0 no cálculo de mãos.
> - **Rápido:** −1 se A ≥ 2.
>
> Toda arma pode ter características especiais únicas de design. Isso
> vem por último: primeiro o que é comum a todas, depois o design
> corrige o que sair fora do esperado.
>

> [!note]- <span id="o-ataque-características-calculadas"></span>O ataque: características calculadas
>
> Cada especialidade de E é um ataque, com valores próprios calculados a
> partir das quatro características da arma. [[#treinamento|Treinamento]] é propriedade
> do ataque, não da arma: uma faca exige mais treinamento para
> arremessar do que para furar com ela.
>
> Na [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|Fórmula de Dano]] do Combate, DANO = (DnA × GS) + DnB, onde DnB é o atributo do
> atacante mais o Cruel. O atributo do dano, por padrão, é Atletismo em ataque de Luta e
> Agilidade em ataque de Pontaria; Luta e Pontaria são só o teste para
> acertar. Design pode dizer o contrário: [[#design-especial-por-último|Acuidade]] troca o atributo do
> dano para Agilidade. Dano líquido = DANO − VA efetivo.
> DnA é teto e precisão; Cruel é piso de trauma. [[#crítico|Crítico]] entra em 4+
> Graus de Sucesso.
>
> ### Treinamento
>
> T = (E − 1) + modificador (especialidade), mínimo 0. Arremesso não
> conta em E; o modificador dele é +1T, só no ataque de arremesso.
> Contusão, Perfuração e Corte têm modificador 0T. Faca, E 2, tem T 1
> no corpo a corpo e T 2 arremessando.
>
> | Modifica | T0 | T1 | T2 | T3 | Fórmula |
> |---|---|---|---|---|---|
> | Rolagem | 0 | −1B | −2B | −3B | −T B |
> | DnA | 0 | +1 | +2 | +3 | +T |
> | Crí | 0 | +3 | +6 | +9 | +3T |
>
> ### DnA
>
> DnA = base (especialidade) + T + (Q − 1) + 2 se empunhada com duas mãos. 1 mão se V0/A0; 2 mãos se A ≥ 2 ou V + A ≥ 3; senão, 1,5 mãos. Maleável conta A0 no cálculo de mãos.
>
> Arma de 1,5 mãos sofre −2 DnA quando empunhada com uma mão só.
> Na montagem, o DnA é o de duas mãos. A regra vale para todas as armas,
> sem marcar arma por arma: 1 mão se V0/A0; 2 mãos se A ≥ 2 ou V + A ≥ 3; senão, 1,5 mãos. Maleável conta A0 no cálculo de mãos. Design
> só entra como exceção quando o resultado ficar esquisito frente à realidade.
>
> ### Cruel
>
> Dano que sempre entra no DnB; o atacante não escolhe omitir.
>
> Cruel = base (especialidade) + (2V − 2) + 2A.
>
> ### Crítico
>
> Dano que entra no DnB a partir do quarto Grau de Sucesso.
>
> Crí = base (especialidade) + 3T.
>
> ### Penetrante
>
> No [[sistemas/resolucao-de-cenas/combate#ataque-preciso|Ataque Preciso]], ignora VA em valor igual ao Penetrante.
>
> Pen = base (especialidade) × (Q + 2) / 3.
>
> ### Estilhaçador
>
> No [[sistemas/resolucao-de-cenas/combate#ataque-poderoso|Ataque Poderoso]], reduz o VA do alvo pelo seu valor.
>
> Est = base (especialidade) × (Q + 1) / 3.
>
> O terço da [[#qualidade-qa|Qualidade]] não arredonda: ele é calculado só sobre a base
> da especialidade, que é múltipla de 3 (Pen 0/12/9/6, Est 6V/3V/3V/0),
> então o resultado é exato. Ordem de cálculo: a multiplicação da
> Qualidade vem antes de qualquer modificador direto de soma ou
> subtração — primeiro base × fator da Qualidade, depois os
> modificadores diretos sobre esse resultado.
>
> ### Rápido
>
> Rápido (Rap) = 1 − V − 1 se A ≥ 2. O Rápido age no [[sistemas/resolucao-de-cenas/combate#ataque-duplo|ataque dividido]] (duplo, ou mais
> instâncias por qualidade/poder): primeiro dividem-se os dados do
> ataque, depois cada instância ganha +Rap B.
>
> **Arma lenta:** Rápido negativo é arma lenta. Cada instância do ataque dividido perde B igual ao valor negativo do Rápido.
>
> [[sistemas/resolucao-de-cenas/combate#ataque-poderoso|Ataque Poderoso]]
>

> [!note]- <span id="montagem-com-design-especial"></span>Montagem com design especial
>
> Uma linha por arma. O seletor de especialidade de cada arma troca o ataque e recalcula DnA, Cruel, [[#crítico|Crítico]], [[#penetrante|Penetrante]], [[#estilhaçador|Estilhaçador]] e Rápido. O seletor de qualidade abaixo dos filtros vale para todas as armas de uma vez: o padrão é Comum, e trocar para Extraordinária recalcula a tabela inteira, inclusive o V exibido, que é o volume final. O seletor de empunhadura troca entre 1 e 2 mãos e recalcula o DnA (+2 só com duas mãos; 1 mão se V0/A0; 2 mãos se A ≥ 2 ou V + A ≥ 3; senão, 1,5 mãos. Maleável conta A0 no cálculo de mãos), e o filtro de mãos mostra só as de 1 mão, só as de 1,5 mãos ou só as de 2 mãos. O filtro dedicado busca por nome, mostra só as armas de uma especialidade e ordena por qualquer coluna.
>
> Qualidade comum, 2 mãos, para comparar com o modelo antigo. [[#design-especial-por-último|Def]]: +1 defesa de combate. [[#design-especial-por-último|Natural]]: não precisa ser sacada. [[#design-especial-por-último|Maleável]]: conta A0 no cálculo de mãos; +2 T, sem aumentar DnA nem Crí, [[#cruel|Cruel]] pela metade e sem penalidade de T em [[sistemas/resolucao-de-cenas/combate#estrangular|Estrangular]]. [[#design-especial-por-último|Denso]]: Cruel e Est como se V fosse +1. [[#design-especial-por-último|Acuidade]]: atributo do dano é Agilidade. [[#design-especial-por-último|Haste]]: cabo comprido, regra de alvo perto no Combate. [[#design-especial-por-último|Ocultável]], [[#design-especial-por-último|Derrubar]], [[#design-especial-por-último|Retorno]], [[#design-especial-por-último|Exótica]] e [[#design-especial-por-último|Condição]]: ver Design especial.
>
> <div data-tabela-armas>
>
> | Arma | Ataque | V/A/T | DnA | Cru | Crí | Pen | Est | Rap | Design |
> |---|---|---|---|---|---|---|---|---|---|
> | Punho | Contusão | V0/A0/T0 | 2 | 0 | 0 | 0 | 0 | +1 | [[#design-especial-por-último\|Natural]] |
> | Cassetete | Contusão | V0/A1/T0 | 4 | +2 | 0 | 0 | 0 | +1 |  |
> | Bastão | Contusão | V0/A2/T0 | 4 | +4 | 0 | 0 | 0 | 0 | [[#design-especial-por-último\|Def]], [[#design-especial-por-último\|Haste]] |
> | Nunchaku | Contusão | V0/A1/T2 | 4 | +1 | 0 | 0 | 0 | +1 | [[#design-especial-por-último\|Maleável]] |
> | Corrente | Contusão | V2/A3/T2 | 4 | +5 | 0 | 0 | +8 | -2 | [[#design-especial-por-último\|Maleável]] |
> | Chicote | Contusão | V0/A3/T2 | 4 | +3 | 0 | 0 | 0 | 0 | [[#design-especial-por-último\|Maleável]] |
> | Martelo | Contusão | V0/A0/T0 | 2 | +2 | 0 | 0 | +4 | +1 | [[#design-especial-por-último\|Denso]] |
> | Marreta | Contusão | V2/A1/T0 | 4 | +8 | 0 | 0 | +12 | -1 | [[#design-especial-por-último\|Denso]] |
> | Escudo | Contusão | V1/A0/T0 | 2 | +2 | 0 | 0 | +4 | 0 | [[#design-especial-por-último\|Def]] |
> | Faca | Corte | V0/A0/T1 | 4 | -4 | +7 | +9 | 0 | +1 | [[#design-especial-por-último\|Ocultável]] |
> | Garra | Corte | V0/A0/T1 | 4 | -4 | +7 | +9 | 0 | +1 | [[#design-especial-por-último\|Natural]] |
> | Chakram | Corte | V0/A0/T0 | 3 | -4 | +4 | +9 | 0 | +1 | Retorno |
> | Kama | Corte | V0/A1/T0 | 5 | -2 | +4 | +9 | 0 | +1 | [[sistemas/resolucao-de-cenas/combate#derrubar\|Derrubar]] |
> | Machadinha | Corte | V0/A0/T0 | 3 | -4 | +4 | +9 | 0 | +1 |  |
> | Machado | Corte | V2/A1/T0 | 5 | +2 | +4 | +9 | +4 | -1 |  |
> | Sabre | Corte | V0/A1/T0 | 5 | -2 | +4 | +9 | 0 | +1 | [[#design-especial-por-último\|Acuidade]] |
> | Wakizashi | Corte | V0/A1/T1 | 6 | -2 | +7 | +9 | 0 | +1 | [[#design-especial-por-último\|Acuidade]] |
> | Espada | Corte | V1/A1/T1 | 6 | 0 | +7 | +9 | +2 | 0 |  |
> | Katana | Corte | V0/A1/T1 | 6 | -2 | +7 | +9 | 0 | +1 | [[#design-especial-por-último\|Acuidade]] |
> | Tridente | Perfuração | V3/A2/T0 | 5 | +8 | +6 | +12 | +6 | -3 | [[#design-especial-por-último\|Desarmar]], [[#design-especial-por-último\|Haste]] |
> | Soco inglês | Contusão | V0/A0/T0 | 2 | 0 | 0 | 0 | 0 | +1 | Mão livre |
> | Tonfa | Contusão | V0/A1/T0 | 4 | +2 | 0 | 0 | 0 | +1 | [[#design-especial-por-último\|Def]] |
> | Pé de cabra | Contusão | V1/A1/T0 | 4 | +6 | 0 | 0 | +8 | 0 | [[#design-especial-por-último\|Denso]] |
> | Estilete | Perfuração | V0/A0/T1 | 4 | -2 | +9 | +12 | 0 | +1 | [[#design-especial-por-último\|Ocultável]] |
> | Sai | Perfuração | V0/A0/T0 | 3 | -2 | +6 | +12 | 0 | +1 | [[#design-especial-por-último\|Desarmar]], Def |
> | Lança curta | Perfuração | V1/A2/T0 | 5 | +4 | +6 | +12 | +2 | -1 | [[#design-especial-por-último\|Haste]] |
> | Foice curta | Corte | V0/A1/T0 | 5 | -2 | +4 | +9 | 0 | +1 | [[sistemas/resolucao-de-cenas/combate#derrubar\|Derrubar]] |
> | Shuriken | Arremesso | V0/A0/T0 | 3 | 0 | +6 | +6 | 0 | +1 | [[#design-especial-por-último\|Ocultável]] |
> | Bumerangue | Arremesso | V0/A0/T0 | 3 | 0 | +6 | +6 | 0 | +1 | Retorno |
> | Motosserra | Corte | V3/A1/T0 | 5 | +6 | +4 | +9 | +8 | -2 | Denso |
> | Bengala-espada | Perfuração | V0/A1/T0 | 5 | 0 | +6 | +12 | 0 | +1 | Ocultável |
> | Leque de guerra | Contusão | V0/A0/T0 | 2 | 0 | 0 | 0 | 0 | +1 | Def, Ocultável |
>
> </div>
>

> [!note]- <span id="design-especial-por-último"></span>Design especial (por último)
>
> Características únicas de cada arma entram aqui, corrigindo o que a montagem comum deixar fora do esperado. Arma maleável de contusão é tudo ou nada de propósito: no golpe perfeito, toda a velocidade vai no alvo.
>
> - **Def:** +1 de defesa de combate.
> - **Natural:** já está equipada, sem [[sistemas/resolucao-de-cenas/combate#saque--guardar|Saque]].
> - **Maleável:** +2 T, sem aumentar DnA nem Crí; [[#cruel|Cruel]] pela metade; na manobra [[sistemas/resolucao-de-cenas/combate#estrangular|Estrangular]], remove a penalidade de [[#treinamento|Treinamento]] (T).
> - **Denso:** Cruel e [[#estilhaçador|Estilhaçador]] como se o Volume fosse +1.
> - **Acuidade:** o atributo do dano é Agilidade.
> - **Desarmar:** +1D na manobra [[sistemas/resolucao-de-cenas/combate#desarmar|Desarmar]].
> - **Ocultável:** ao [[sistemas/resolucao-de-cenas/combate#saque--guardar|sacar]] a arma furtivamente, ganha +1B de Precisão no ataque.
> - **Derrubar:** +1D na manobra [[sistemas/resolucao-de-cenas/combate#derrubar|Derrubar]].
> - **Retorno:** no arremesso, a arma volta para a mão de quem arremessou ao fim do ataque.
> - **Mão livre:** a mão que empunha continua livre para [[sistemas/resolucao-de-cenas/combate#agarrar|agarrar]], [[sistemas/resolucao-de-cenas/combate#saque--guardar|sacar]] e usar objetos.
> - **Exótica:** +1 T, sem aumentar DnA nem Crí; a perícia de uso é outra.
> - **Haste:** cabo comprido; alvo mais perto que o alcance máximo da haste segue a regra de [[sistemas/resolucao-de-cenas/combate#modificadores-de-ataque|Haste]] no Combate.
> - **Condição:** o ataque impõe a condição indicada em vez de dano; os valores da tabela são a referência do ataque para acertar e resistir.
>

> [!note]- <span id="pontaria-categorias-pesquisadas-etapa-2"></span>Pontaria: categorias pesquisadas (Etapa 2)
>
> Arco, besta e zarabatana, e as armas de fogo por categoria — pistola leve/ocultável, pistola pesada/revólver, SMG, rifle de assalto, shotgun (slug e cartucho), rifle de precisão, metralhadora leve, lança-granadas, granadas (fragmentação, fumaça, flash e gás), taser de disparo, arma de rede/cola, tranquilizante, lança-chamas, railgun/arma de energia, microwaver/PEM, sônica e ácido/paintball — entram na Etapa 2, com os valores calculados pelo mesmo modelo: categoria e modo definem o ataque, o modelo é a pele, e arma não-letal impõe condição.
>