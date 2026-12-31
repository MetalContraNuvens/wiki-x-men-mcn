---
title: "Armas"
description: "Sistema de armas corpo a corpo, arremesso e pontaria: E, Q, V, A, valores do ataque e lista de armas."
aliases:
  - "Armas"
  - "Sistema de Armas"
---

Você empunha, arremessa ou dispara a sua arma para atacar. Esta página mostra o que a sua arma é, o que você faz com ela e como o seu ataque ganha os valores dele. O dano de cada ataque entra na [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|Fórmula de Dano]] do [[sistemas/resolucao-de-cenas/combate|Combate]]; as manobras de ataque moram lá. Use o filtro no topo da página para achar uma arma ou regra.

A sua arma é um objeto que você carrega e usa. O dano é do seu **ataque** com ela: o mesmo objeto nas suas mãos rende um ataque, e outro jeito de você golpear com ele rende outro. A sua arma tem só quatro características comuns, e o resto é cálculo do seu ataque ou design especial dela.

> [!note]- <span id="a-arma-quatro-características"></span>A arma: quatro características
>
> | Letra | Característica | Varia |
> |---|---|---|
> | E | Especialidades | 1 a 3 |
> | Q | [[#qualidade-q\|Qualidade]] | 0 a 3 |
> | V | [[#volume\|Volume]] | 0 ou mais |
> | A | [[#alcance\|Alcance]] | 0 a 3 |
>
> **E, Especialidades**: você ataca com a sua arma de mais de um jeito, e E conta quantas especialidades de Luta ela põe nas suas mãos. Quando a sua arma também golpeia de perto, o arremesso fica fora dessa conta: arremessar soma +1 T só no seu ataque de arremesso. Com uma faca, você corta e perfura — E 2 — e ainda pode arremessá-la. Com uma espada, você corta e perfura — E 2. Quando Arremesso é a única especialidade de ataque da sua arma, ela ocupa E 1: a sua shuriken tem E 1. A sua arma varia de 1 a 3 em E. O E é do design da sua arma, e o nome de cada especialidade é o mesmo do teste que você rola para acertar. No seu ataque, E entra no [[#treinamento|Treinamento]]: T = (E − 1) + modificador (especialidade) − 1 se V + A = 0, mínimo 0; com uma arma de puro arremesso, o seu ataque tem piso T 1. Cada nível de T remove 1B da sua rolagem, soma +1 DnA e +3 [[#crítico|Crítico]] ao seu ataque.
>
> ### Especialidade (base)
>
> Você escolhe como golpear, e esta tabela diz os valores básicos do seu ataque naquele tipo de golpe. Depois, Q, V, A e treinamento modificam esses valores.
>
> | Base | Contusão | Perfuração | Corte | Arremesso |
> |---|---|---|---|---|
> | DnA | 2 | 3 | 3 | 3 |
> | Cru | +2 | 0 | −2 | +2 |
> | Crí | 0 | 6 | 4 | 6 |
> | Pre | 0 | 12 | 9 | 6 |
> | Est | 6V | 3V | 3V | 0 |
> | T | 0T | 0T | 0T | +1T |
>
> Quando você golpeia de perto, você usa Corte, Perfuração ou Contusão, especialidades de Luta. Quando você arremessa a sua arma, você usa Arremesso, especialidade de Pontaria.
>
> **Q, [[#qualidade-q|Qualidade]]**: a sua arma é bem ou mal feita, e Q diz quanto: 0 Improvisada, 1 Comum, 2 Superior, 3 Extraordinária. A sua arma tem uma Qualidade só, dela inteira, valendo para todos os ataques que você faz com ela. No seu ataque, Q modifica DnA, modificador de ataque, [[#qualidade-q|volume final]], Pre e Est, pela tabela Q abaixo. Pre e Est são multiplicação da base (especialidade).
>
> ### Qualidade (Q)
>
> | Modifica | Improvisada | Comum | Superior | Extraordinária | Fórmula |
> |---|---|---|---|---|---|
> | Q | 0 | 1 | 2 | 3 | — |
> | DnA | −1 | 0 | +1 | +2 | Q − 1 |
> | Mod. Ataque | −1 | 0 | +1 | +2 | Q − 1 |
> | [[#volume\|Volume]] final | +1 | 0 | −1 | −2 | 1 − Q |
> | Pre | −1/3 | 0 | +1/3 | +2/3 | × (Q + 2) / 3 |
> | Est | −2/3 | −1/3 | 0 | +1/3 | × (Q + 1) / 3 |
> | [[#qualidade-q\|Durabilidade]] | 12 | 15 | 18 | 21 | 12 + 3Q |
>
> O Modificador de Ataque (Q − 1) soma no resultado da sua rolagem para acertar: arma Superior acerta mais fácil, arma Improvisada acerta mais difícil.
>
> **V, [[#volume|Volume]]**: a sua arma tem tamanho e massa, e V diz quanto ela ocupa nas suas mãos e no seu corpo. O Volume da sua arma não tem teto: a tabela de montagem desta página é só uma referência com as armas conhecidas, e a fórmula vale para qualquer V que o objeto tenha. Quando o excesso de cálculo ficar incoerente com o objeto no mundo, o design especial da arma corrige o resultado, com decisão do Roque antes de aplicar design novo por coerência. No seu ataque, V aumenta o [[#cruel|Cruel]]: Cruel = 2V − 2, antes da base (especialidade). V também dá Est = 6V na contusão, 3V na perfuração e no corte e 0 no arremesso e [[#rápido|Rápido]] = 1 − V. O V que alimenta [[#cruel|Cruel]] e Est é o original da sua arma, sem o modificador de Q: a Qualidade deixa a sua arma mais leve de você carregar, e o impacto dela continua o do Volume original.
>
> ### Volume
>
> - **Cruel:** quando você acerta, o tamanho da sua arma entra no trauma: 2V − 2 (em V0, −2; cada ponto de V soma +2).
> - **Estilhaçador:** quando você golpeia para quebrar a proteção do alvo, o Volume da sua arma rende 6V em Contusão, 3V em Perfuração e Corte, 0 em Arremesso.
> - **Rápido:** quanto maior a sua arma, mais devagar você a move: 1 − V (em V0, +1; cada ponto de V reduz 1); com Rápido negativo, a sua arma é lenta nas suas mãos.
>
> **A, [[#alcance|Alcance]]**: a sua arma alcança metros além do seu tamanho, e A diz quanto você golpeia longe do seu corpo. No seu ataque, A aumenta o [[#cruel|Cruel]]: Cruel += 2A. Quando você empunha a sua arma com duas mãos, você soma +2 DnA. Você empunha com 1 mão se V0/A0; com 2 mãos se A ≥ 2 ou V + A ≥ 3; senão, com 1,5 mãos. Se a sua arma é Maleável, você conta A0 no cálculo de mãos. Quando você arremessa a sua arma, A continua sendo o alcance dela nas suas mãos; a distância de voo vem do arremesso.
>
> ### Alcance
>
> - **Cruel:** quando você acerta de longe, o alcance da sua arma entra no trauma: +2A.
> - **DnA:** quando você empunha com duas mãos, você soma +2. Você empunha com 1 mão se V0/A0; com 2 mãos se A ≥ 2 ou V + A ≥ 3; senão, com 1,5 mãos. Se a sua arma é Maleável, você conta A0 no cálculo de mãos.
> - **Rápido:** quando a sua arma é comprida, você a move mais devagar: −1 se A ≥ 2.
>
> A sua arma ainda pode ter características especiais únicas de design, o jeito próprio dela de funcionar nas suas mãos. Isso vem por último: primeiro o que é comum a todas, depois o design corrige o que sair fora do esperado.
>

> [!note]- <span id="o-ataque-características-calculadas"></span>O ataque: características calculadas
>
> Cada jeito de você atacar com a sua arma, cada especialidade de E, é um ataque seu, com valores próprios calculados a partir das quatro características dela. O [[#treinamento|Treinamento]] é do seu ataque: com uma faca, você precisa de mais treinamento para arremessá-la do que para furar com ela na mão.
>
> Quando você acerta, o seu dano entra na [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|Fórmula de Dano]] do Combate: DANO = (DnA × GS) + DnB, onde DnB é o seu atributo mais o Cruel do seu ataque. Por padrão, você usa Atletismo como atributo do dano em ataque de Luta e Agilidade em ataque de Pontaria; Luta e Pontaria são o teste que você rola para acertar. O design da sua arma pode trocar esse atributo: [[#design-especial|Acuidade]] troca o atributo do seu dano para Agilidade. Dano líquido = DANO − VA efetivo. DnA é teto e precisão do seu ataque; Cruel é piso de trauma dele. O [[#crítico|Crítico]] entra no seu dano em 4+ Graus de Sucesso.
>
> ### Treinamento
>
> Quanto mais jeitos a sua arma põe nas suas mãos, mais treinamento o seu ataque pede: T = (E − 1) + modificador (especialidade) − 1 se V + A = 0, mínimo 0. Quando você arremessa uma arma que também golpeia de perto, o arremesso fica fora de E e o modificador dele é +1T, só no seu ataque de arremesso. Quando você golpeia em Contusão, Perfuração ou Corte, o modificador é 0T. Arma pequena e curta, V0 e A0, reduz o Treinamento em 1: com uma faca, E 2, V0/A0, o seu ataque tem T 0 no corpo a corpo e T 1 quando você arremessa. Com uma arma de puro arremesso, a sua arma tem E 1 e o seu ataque tem piso T 1, inclusive em V0/A0: a sua shuriken, E 1, V0/A0, tem T 1, porque arremessá-la pede treinamento.
>
> | Modifica | T0 | T1 | T2 | T3 | Fórmula |
> |---|---|---|---|---|---|
> | Rolagem | 0 | −1B | −2B | −3B | −T B |
> | DnA | 0 | +1 | +2 | +3 | +T |
> | Crí | 0 | +3 | +6 | +9 | +3T |
>
> ### DnA
>
> O DnA é o teto e a precisão do seu ataque: DnA = base (especialidade) + T + (Q − 1) + 2 se você empunha a sua arma com duas mãos. Você empunha com 1 mão se V0/A0; com 2 mãos se A ≥ 2 ou V + A ≥ 3; senão, com 1,5 mãos. Se a sua arma é Maleável, você conta A0 no cálculo de mãos.
>
> Quando a sua arma é de 1,5 mãos e você a empunha com uma mão só, o seu ataque sofre −2 DnA. Na montagem, o DnA mostrado é o de você empunhando com duas mãos. Você decide as mãos pelo tamanho e pelo alcance da sua arma, do mesmo jeito para todas: 1 mão se V0/A0; 2 mãos se A ≥ 2 ou V + A ≥ 3; senão, 1,5 mãos. Se a sua arma é Maleável, você conta A0 no cálculo de mãos. O design só entra como exceção quando o resultado ficar esquisito frente à realidade.
>
> ### Cruel
>
> Quando você acerta, o Cruel do seu ataque sempre entra no DnB: é o trauma que o seu golpe entrega, e você não escolhe omitir.
>
> Cruel = base (especialidade) + (2V − 2) + 2A.
>
> ### Crítico
>
> Quando o seu ataque acerta muito bem, o Crítico entra no DnB a partir do quarto Grau de Sucesso.
>
> Crí = base (especialidade) + 3T.
>
> ### Precisão
>
> Quando você faz um [[sistemas/resolucao-de-cenas/combate#ataque-preciso|Ataque Preciso]], a Precisão do seu ataque ignora VA em valor igual à Precisão.
>
> Pre = base (especialidade) × (Q + 2) / 3.
>
> ### Estilhaçador
>
> Quando você faz um [[sistemas/resolucao-de-cenas/combate#ataque-poderoso|Ataque Poderoso]], o Estilhaçador do seu ataque reduz o VA do alvo pelo seu valor.
>
> Est = base (especialidade) × (Q + 1) / 3.
>
> Quando você calcula Pre e Est, o terço da [[#qualidade-q|Qualidade]] sai exato: ele é calculado só sobre a base da especialidade, que é múltipla de 3 (Pre 0/12/9/6, Est 6V/3V/3V/0). Você calcula nesta ordem: primeiro base × fator da Qualidade, depois os modificadores diretos de soma ou subtração sobre esse resultado.
>
> ### Rápido
>
> O Rápido diz quão depressa você move a sua arma: Rápido (Rap) = 1 − V − 1 se A ≥ 2. O Rápido age quando você divide o seu ataque, no [[sistemas/resolucao-de-cenas/combate#ataque-duplo|ataque dividido]] (duplo, ou mais instâncias por qualidade/poder): primeiro você divide os dados do seu ataque, depois cada instância ganha +Rap B.
>
> **Arma lenta:** com Rápido negativo, a sua arma é lenta nas suas mãos. Cada instância do seu ataque dividido perde B igual ao valor negativo do Rápido.
>
> [[sistemas/resolucao-de-cenas/combate#ataque-poderoso|Ataque Poderoso]]
>

> [!note]- <span id="montagem-com-design-especial"></span>Montagem com design especial
>
> Você escolhe a sua arma nesta tabela, uma linha por arma. No seletor de especialidade de cada arma, você troca o jeito de atacar com ela e a tabela recalcula DnA, Cruel, [[#crítico|Crítico]], [[#precisão|Precisão]], [[#estilhaçador|Estilhaçador]] e Rápido do seu ataque. No seletor de qualidade abaixo dos filtros, você troca a Qualidade de todas as armas de uma vez: o padrão é Comum, e trocar para Extraordinária recalcula a tabela inteira, inclusive o V exibido, que é o volume final da arma. No seletor de empunhadura, você troca entre empunhar com 1 e 2 mãos e a tabela recalcula o DnA do seu ataque (+2 só com duas mãos; 1 mão se V0/A0; 2 mãos se A ≥ 2 ou V + A ≥ 3; senão, 1,5 mãos. Maleável conta A0 no cálculo de mãos), e o filtro de mãos mostra só as armas que você empunha com 1 mão, só as de 1,5 mãos ou só as de 2 mãos. No filtro dedicado, você busca por nome, mostra só as armas de uma especialidade e ordena por qualquer coluna.
>
> A tabela abre em Qualidade comum, com você empunhando com 2 mãos, para comparar com o modelo antigo. O Punho é a arma que todo personagem tem: quando você está desarmado ou solta outra arma, o seu Punho fica equipado automaticamente, pronto para o seu ataque de Contusão.
>
> <div data-tabela-armas>
>
> | Arma | Ataque | V/A/T | DnA | Cru | Crí | Pre | Est | Rap | Mãos | Design |
> |---|---|---|---|---|---|---|---|---|---|---|
> | Punho | Contusão | V0/A0/T0 | 2 | 0 | 0 | 0 | 0 | +1 | 1 | [[#design-especial\|Natural]] |
> | Cassetete | Contusão | V0/A1/T0 | 4 | +2 | 0 | 0 | 0 | +1 | 1,5 |  |
> | Bastão | Contusão | V0/A2/T0 | 4 | +4 | 0 | 0 | 0 | 0 | 2 | [[#design-especial\|Def]], [[#design-especial\|Haste]] |
> | Nunchaku | Contusão | V0/A1/T2 | 2 | +1 | 0 | 0 | 0 | +1 | 1 | [[#design-especial\|Maleável]] |
> | Corrente | Contusão | V2/A3/T2 | 4 | +5 | 0 | 0 | +8 | -2 | 1,5 | [[#design-especial\|Maleável]] |
> | Chicote | Contusão | V0/A3/T2 | 2 | +3 | 0 | 0 | 0 | 0 | 1 | [[#design-especial\|Maleável]] |
> | Martelo | Contusão | V0/A0/T0 | 2 | +2 | 0 | 0 | +4 | +1 | 1 | [[#design-especial\|Denso]] |
> | Marreta | Contusão | V2/A1/T0 | 4 | +8 | 0 | 0 | +12 | -1 | 2 | [[#design-especial\|Denso]] |
> | Escudo | Contusão | V1/A0/T0 | 4 | +2 | 0 | 0 | +4 | 0 | 1,5 | [[#design-especial\|Def]] |
> | Faca | Corte | V0/A0/T0 | 3 | -4 | +4 | +9 | 0 | +1 | 1 |  |
> | Garra | Corte | V0/A0/T0 | 3 | -4 | +4 | +9 | 0 | +1 | 1 | [[#design-especial\|Natural]] |
> | Chakram | Corte | V0/A0/T0 | 3 | -4 | +4 | +9 | 0 | +1 | 1 | Retorno |
> | Kama | Corte | V0/A1/T0 | 5 | -2 | +4 | +9 | 0 | +1 | 1,5 | [[sistemas/resolucao-de-cenas/combate#derrubar\|Derrubar]] |
> | Machadinha | Corte | V0/A0/T0 | 3 | -4 | +4 | +9 | 0 | +1 | 1 |  |
> | Machado | Corte | V2/A1/T0 | 5 | +2 | +4 | +9 | +4 | -1 | 2 |  |
> | Sabre | Corte | V0/A1/T0 | 5 | -2 | +4 | +9 | 0 | +1 | 1,5 | [[#design-especial\|Acuidade]] |
> | Wakizashi | Corte | V0/A1/T1 | 6 | -2 | +7 | +9 | 0 | +1 | 1,5 | [[#design-especial\|Acuidade]] |
> | Espada | Corte | V1/A1/T1 | 6 | 0 | +7 | +9 | +2 | 0 | 1,5 |  |
> | Katana | Corte | V0/A1/T1 | 6 | -2 | +7 | +9 | 0 | +1 | 1,5 | [[#design-especial\|Acuidade]] |
> | Tridente | Perfuração | V3/A2/T0 | 5 | +8 | +6 | +12 | +6 | -3 | 2 | [[#design-especial\|Desarmar]], [[#design-especial\|Haste]] |
> | Soco inglês | Contusão | V0/A0/T0 | 2 | 0 | 0 | 0 | 0 | +1 | 1 | Mão livre |
> | Manopla | Contusão | V1/A0/T0 | 4 | +2 | 0 | 0 | +4 | 0 | 1,5 | Mão livre |
> | Tonfa | Contusão | V0/A1/T0 | 4 | +2 | 0 | 0 | 0 | +1 | 1,5 | [[#design-especial\|Def]] |
> | Pé de cabra | Contusão | V1/A1/T0 | 4 | +6 | 0 | 0 | +8 | 0 | 1,5 | [[#design-especial\|Denso]] |
> | Estilete | Perfuração | V0/A0/T0 | 3 | -2 | +6 | +12 | 0 | +1 | 1 |  |
> | Sai | Perfuração | V0/A0/T0 | 3 | -2 | +6 | +12 | 0 | +1 | 1 | [[#design-especial\|Desarmar]], Def |
> | Lança curta | Perfuração | V1/A2/T0 | 5 | +4 | +6 | +12 | +2 | -1 | 2 | [[#design-especial\|Haste]] |
> | Foice curta | Corte | V0/A1/T0 | 5 | -2 | +4 | +9 | 0 | +1 | 1,5 | [[sistemas/resolucao-de-cenas/combate#derrubar\|Derrubar]] |
> | Shuriken | Arremesso | V0/A0/T1 | 4 | 0 | +9 | +6 | 0 | +1 | 1 |  |
> | Motosserra | Corte | V3/A1/T0 | 5 | +6 | +4 | +9 | +8 | -2 | 2 | Denso |
> | Leque de guerra | Contusão | V0/A0/T0 | 2 | 0 | 0 | 0 | 0 | +1 | 1 | Def |
>
> </div>
>
> <span id="design-especial"></span>
>
> Aqui entra o jeito próprio da sua arma, as características únicas de design dela, corrigindo o que a montagem comum deixar fora do esperado. Os designs acumulam livremente na mesma arma: você pode ter vários de uma vez, e cada um vale pelo seu efeito. Cada design abre pelo que a sua arma é no mundo e o que você faz com ela; os valores vêm depois. Com uma arma maleável de contusão, o seu golpe é tudo ou nada de propósito: no golpe perfeito, toda a velocidade vai no alvo.
>
> - **Def:** você se protege com a sua arma em combate: +1 de defesa de combate.
> - **Natural:** a sua arma faz parte do seu corpo e já está equipada em você, sem [[sistemas/resolucao-de-cenas/combate#saque-guardar|Saque]].
> - **Maleável:** a sua arma dobra e chicoteia nas suas mãos, e você a controla com mais treinamento: +2 T, sem aumentar DnA nem Crí; [[#cruel|Cruel]] pela metade. Quando você usa a manobra [[sistemas/resolucao-de-cenas/combate#estrangular|Estrangular]] com ela, ela remove a penalidade de [[#treinamento|Treinamento]] (T).
> - **Denso:** a sua arma concentra peso no impacto, e o seu golpe bate como arma maior: Cruel e [[#estilhaçador|Estilhaçador]] como se o Volume dela fosse +1.
> - **Acuidade:** você fere pela precisão do gesto com a sua arma: o atributo do seu dano é Agilidade.
> - **Desarmar:** a sua arma foi feita para você arrancar a arma do oponente: +1D na manobra [[sistemas/resolucao-de-cenas/combate#desarmar|Desarmar]].
> - **Derrubar:** a sua arma engancha o oponente para você o pôr no chão: +1D na manobra [[sistemas/resolucao-de-cenas/combate#derrubar|Derrubar]].
> - **Retorno:** você arremessa a sua arma e ela volta para você: no arremesso, a sua arma volta para a sua mão ao fim do seu ataque.
> - **Mão livre:** você empunha a sua arma e continua usando aquela mão: a mão que empunha continua livre para você [[sistemas/resolucao-de-cenas/combate#agarrar|agarrar]], [[sistemas/resolucao-de-cenas/combate#saque-guardar|sacar]] e usar objetos.
> - **Exótica:** a sua arma pede um jeito estranho de você a usar, e você a domina com mais treinamento: +1 T, sem aumentar DnA nem Crí; a perícia de uso é outra.
> - **Haste:** a sua arma tem cabo comprido e você golpeia de longe com ela; quando o alvo está mais perto que o alcance máximo da haste, você segue a regra de [[sistemas/resolucao-de-cenas/combate#modificadores-de-ataque|Haste]] no Combate.
> - **Condição:** com a sua arma, você impõe um estado no alvo: o seu ataque impõe a condição indicada em vez de dano; os valores da tabela são a referência do seu ataque para acertar e resistir.
>
>

> [!note]- <span id="pontaria-disparo"></span>Pontaria: Disparo
>
> Você atira com a sua arma usando Disparo, especialidade de [[sistemas/resolucao-de-cenas/atributos-e-especialidades#pontaria|Pontaria]]; quando você lança a sua arma com a mão, você usa Arremesso, pelos valores da especialidade acima. Com [[sistemas/resolucao-de-cenas/combate#modificadores-de-ataque|Ricochete]], o seu tiro contorna cobertura e linha direta; com Supressão, você faz fogo de cobertura, sem alvo, no [[sistemas/resolucao-de-cenas/combate#ataque|Combate]].
>
> Arma é objeto; quem tem dano é o ataque. A sua arma é de luta ou de
> tiro: um fuzil e uma lâmina são itens separados, e para furar de perto
> você empunha a lâmina como arma própria. A arma de tiro guarda
> Q, V, A e D. Bala se conta e é padrão: tipo de bala não se diferencia para
> dano. As características do disparo moram na arma, pelo design
> dela.
>
> ### A arma de tiro
>
> | Letra | Característica | Varia |
> |---|---|---:|
> | Q | Qualidade | 0 a 3 |
> | V | Volume | 0 ou mais |
> | A | Alcance | 0 a 2 |
> | D | Design | características especiais únicas |
>
> #### Q — Qualidade
>
> 0 Improvisada, 1 Comum, 2 Superior, 3 Extraordinária.
>
> | Modifica | Q0 | Q1 | Q2 | Q3 | Fórmula |
> |---|---:|---:|---:|---:|---|
> | DnA | −1 | 0 | +1 | +2 | Q − 1 |
> | Mod. Ataque | −1 | 0 | +1 | +2 | Q − 1 |
> | Pre | −1/3 | 0 | +1/3 | +2/3 | × (Q + 2) / 3 |
> | Durabilidade | 12 | 15 | 18 | 21 | 12 + 3Q |
> | Alcance Máximo | metade | valor do A | dobro | quádruplo | × 2^(Q−1) |
>
> #### V — Volume
>
> Porte e calibre da arma: V0 pistola e revólver, V1 submetralhadora,
> V2 espingarda e fuzil de assalto, V3 fuzil de
> precisão, V4 fuzil .50 e metralhadora, V5 minigun. Esses exemplos e a tabela abaixo são referência: arma maior entra pelo V dela, e a fórmula calcula Cru e Crí para qualquer V.
>
> | Modifica | V0 | V1 | V2 | V3 | V4 | V5 | Fórmula |
> |---|---:|---:|---:|---:|---:|---:|---|
> | Cru | −4 | 0 | +4 | +8 | +12 | +16 | 4V − 4 |
> | Crí | 4 | 8 | 12 | 16 | 20 | 24 | 4V + 4 |
>
> Arma com V2 ou mais, pelo Volume original dela, é de duas mãos: atirar com uma mão só custa
> −2B na rolagem.
>
> #### A — Alcance
>
> Categoria de distância da arma, nas categorias do combate:
> A0 Curta, A1 Média, A2 Longa. O Alcance Máximo da arma vem do A.
> O que o Alcance faz no ataque está na relação de Alcance, abaixo.
>
> | A | Categoria | Alcance Máximo | Redutor de ataque por distância |
> |---|---|---:|---|
> | 0 | Curta | 50 m | −2 depois de 10 m e −2 a cada 5 m adicionais |
> | 1 | Média | 150 m | −2 depois de 20 m e −2 a cada 10 m adicionais |
> | 2 | Longa | 300 m | −2 depois de 40 m e −2 a cada 20 m adicionais |
>
> A Qualidade amplia o Alcance Máximo, pela tabela de Qualidade.
>
> #### D — Design
>
> - **Semiautomática**: permite [[sistemas/resolucao-de-cenas/combate#ataque-preciso|Ataque Preciso]] em cada instância do
>   [[sistemas/resolucao-de-cenas/combate#ataque-duplo|Ataque Duplo]].
> - **Automática**: rajada, e permite [[sistemas/resolucao-de-cenas/combate#ataque-amplo|Ataque Amplo]] em cada instância
>   do [[sistemas/resolucao-de-cenas/combate#ataque-duplo|Ataque Duplo]].
> - **Escopeta**: dano Vorpal, pela relação de Alcance.
> - **Transpassar**: o tiro atravessa o alvo ou a cobertura e pode
>   atingir um segundo alvo atrás, na mesma linha, pela relação de
>   Alcance.
> - **Mira**: dá Visão Aguçada e permite Procurar e Concentrar com
>   uma ação primária, pela relação de Alcance.
> - **Laser**: +1B na rolagem, pela relação de Alcance.
> - **Silenciada**: o tiro preserva a posição do atirador pelo som.
> - **Anti-blindagem**: Pre dobra contra veículo e estrutura.
>
> - **Recuo**: o recuo da arma pede corpo para segurar; o atributo do dano é Atletismo no lugar de Agilidade.
> - **Flechas**: design do arco. DnB soma Atletismo no lugar de
>   Agilidade; a sua graduação em Força soma ao DnB no
>   [[sistemas/resolucao-de-cenas/combate#ataque-poderoso|Ataque Poderoso]],
>   por B abandonado. O arco não fica carregado: recarregar sempre
>   imediatamente antes de atacar. O Crítico entra uma vez só, a
>   partir de 4 GS.
> - **Virote**: design da besta. Recarregar gasta ação primária. O
>   Crítico entra uma vez só, a partir de 4 GS.
>
> ### O ataque de disparo
>
> Base do disparo: **DnA 7, Pre 0, Cru 0**.
>
> - **T = 1 de base** para toda arma de disparo. Semiautomática e
>   Automática reduzem −1T; Flechas somam +1T. Cada T: −1B, +1 DnA,
>   +3 Crí.
> - **DnA = 7 + T + (Q − 1).**
> - **Cruel = (4V − 4)**, mais design.
> - **Crí = (4V + 4) + 3T.**
> - **DnB = Agilidade + Cruel**, salvo design.
> - **Rápido (Rap) = 1 − V − 1 se A ≥ 2**, pela fórmula da luta:
>   você divide o seu tiro no
>   [[sistemas/resolucao-de-cenas/combate#ataque-duplo|Ataque Duplo]]
>   e cada instância ganha +Rap B.
> - Dano bruto = (DnA × Graus de Sucesso) + DnB.
>
> A sua arma de tiro ocupa no seu corpo o Volume dela: a Qualidade
> modifica DnA, modificador de ataque, Precisão, Durabilidade e
> Alcance Máximo, pela tabela Q acima, e o Volume que ela ocupa
> continua o V da arma. O Modificador de Ataque (Q − 1) soma no
> resultado da sua rolagem para acertar.
>
> Arma de fogo pode ser Semiautomática ou Automática, pelo design. O
> Crítico do disparo entra uma vez a partir de 2 GS e de novo a
> partir de 4 GS. Cartucho é quantos tiros a arma dá antes de
> recarregar: quando o cartucho acaba, recarregar é característica
> de todas as armas, pela manobra [[sistemas/resolucao-de-cenas/combate#recarregar|Recarregar]] do [[sistemas/resolucao-de-cenas/combate|Combate]]. Arco e
> besta têm cartucho 1. Arma Automática gasta 3 balas em qualquer
> ataque padrão e 10 balas em [[sistemas/resolucao-de-cenas/combate#ataque-amplo|Ataque Amplo]]; na rajada, o ataque se
> divide em instâncias gastando 3 balas por instância.
>
> #### Relação de Alcance
>
> O Alcance é a característica principal do disparo: os valores do
> ataque que dependem da distância saem da relação entre a categoria
> da arma e a distância efetiva do alvo. Pre vale para todo tiro;
> Tra, Vor, Las e Mir valem para a arma que tem o design.
> O narrador diz a distância até o seu alvo em metros inteiros, e é
> dela que sai a categoria do alvo: até 50 m ele está em Curta, de 51
> a 150 m em Média e acima de 150 m em Longa.
> Penetrante é o bônus de Precisão quando o A da arma é maior que o
> A do alvo. A distância até o alvo também reduz o seu ataque, em
> metros: com arma A0, o seu resultado sofre **−2 depois de 10 m e
> mais −2 a cada 5 m adicionais**; com arma A1, **−2 depois de 20 m
> e mais −2 a cada 10 m adicionais**; com arma A2, **−2 depois de
> 40 m e mais −2 a cada 20 m adicionais**. O redutor acumula com a
> distância: uma arma A0 atirando a 23 m sofre −6, uma A1 a 45 m
> sofre −6 e uma A2 a 85 m sofre −6. A Precisão do tiro nas linhas
> 0×1, 0×2 e 1×2 é 0, pela tabela.
>
> | A arma × A alvo | Pre | Pen | Tra | Vor | Las | Mir |
> |---|---:|---|---|---|---|---|
> | 0×0 | 6 | — | — | — | +1B | — |
> | 0×1 | 0 | — | — | — | +1B | — |
> | 0×2 | 0 | — | — | — | — | — |
> | 1×0 | 9 | +3 | atravessa | sim | +1B | — |
> | 1×1 | 6 | — | — | — | +1B | sim |
> | 1×2 | 0 | — | — | — | +1B | sim |
> | 2×0 | 12 | +6 | atravessa | sim | +1B | — |
> | 2×1 | 9 | +3 | atravessa | sim | +1B | sim |
> | 2×2 | 6 | — | — | — | +1B | sim |
>
> - **Pre** = tabela × (Q + 2) / 3.
> - **Pen**: bônus de Precisão já somado no Pre da linha.
> - **Tra**: o tiro atravessa, como no design Transpassar.
> - **Vor**: dano Vorpal.
> - **Las**: +1B na rolagem.
> - **Mir**: Procurar e Concentrar com uma ação primária.
>
> ### Montagem do disparo (qualidade comum, Q1)
>
> Parêntese ao lado da arma: (V/A).
>
> | Arm | Tre | DnA | Cru | Crí | Car | Des |
> |---|---:|---:|---:|---:|---:|---|
> | Pistola (0/0) | 0 | 7 | −4 | 4 | 15 | Semiautomática |
> | Revólver (0/0) | 1 | 8 | −4 | 7 | 6 | — |
> | Submetralhadora (1/0) | 0 | 7 | 0 | 8 | 30 | Automática |
> | Espingarda (2/1) | 1 | 8 | +4 | 15 | 6 | Escopeta, Recuo |
> | Fuzil de assalto (2/1) | 0 | 7 | +4 | 12 | 30 | Automática |
> | Rifle de ferrolho (2/1) | 1 | 8 | +4 | 15 | 5 | Transpassar |
> | Fuzil de precisão (3/2) | 1 | 8 | +8 | 19 | 5 | Mira |
> | Fuzil .50 (4/2) | 1 | 8 | +12 | 23 | 10 | Mira, Anti-blindagem, Transpassar, Recuo |
> | Metralhadora (4/2) | 0 | 7 | +12 | 20 | 100 | Automática, Recuo |
> | Minigun (5/2) | 0 | 7 | +16 | 24 | 100 | Automática, Recuo |
> | Arco (1/1) | 2 | 9 | 0 | 14 | 1 | Flechas |
> | Besta (2/1) | 1 | 8 | +4 | 15 | 1 | Virote |
>
> ### Em teste
>
> Custo do design e arma longa em espaço fechado são valores em teste.
