---
title: "Testes"
description: Rolagem básica, graus de sucesso e a escada de dificuldade do sistema.
aliases:
  - "Sistemas/Testes Padrão"
  - "Testes"
  - "sistemas/resolução-de-cenas/testes"

---

Você declara o que seu personagem tenta fazer, rola os dados dele e compara o resultado com a dificuldade da situação. Igualar ou passar da dificuldade é sucesso, e passar por uma margem maior rende graus de sucesso.

## Você declara, rola e compara

1. Você declara a ação do seu personagem.
2. O narrador escolhe o [[sistemas/resolucao-de-cenas/atributos-e-especialidades|atributo]] e a [[sistemas/resolucao-de-cenas/atributos-e-especialidades|especialidade]] que você usa na ação: todo teste é atributo + especialidade.
3. O narrador olha a situação que você enfrenta e determina a Dificuldade dela.
4. Você rola **dados de teste** em número igual à graduação do seu atributo, mais os seus **dados de bônus** da especialidade. Com especialidade 0, você rola os dados do atributo com 0B.
5. Você rola de novo os valores de Rerolls obtidos em cada dado.
6. Você descarta uma quantidade de dados igual aos seus dados de bônus, sempre os menores, soma o restante e aplica os modificadores.
7. Você compara o resultado com a Dificuldade: **igualar ou exceder é sucesso**; ficar abaixo é falha.
8. O narrador descreve o desenrolar da sua ação.

Quem decide se você rola é o narrador, caso a caso: não há regra fixa que dispense a rolagem. Às vezes ele considera o seu resultado passivo, em Testes Passivos abaixo. Às vezes ele pede a rolagem mesmo numa situação Automática (0), para avaliar os seus graus de sucesso e o desenrolar da ação.

## Os dados que você rola

- **Dado de teste (#D):** dado que você rola e soma ao resultado. A graduação do seu atributo define quantos dados de teste você rola.
- **Dado de bônus (+#B):** dado extra que você rola, por [[sistemas/resolucao-de-cenas/atributos-e-especialidades|especialidade]] ou ajuda. Antes da soma, você descarta uma quantidade de dados igual aos seus dados de bônus, sempre os menores.
- **Dado de penalidade (–#D):** um dado subtraído dos seus dados de teste.
- **Dado de penalidade (–#B):** um dado subtraído dos seus dados de teste, começando pelo menor, depois que você descarta os dados de bônus e antes de somar.
- **Rerolls de Um (+#R1):** você rola de novo os primeiros dados que caíram 1 na rolagem.
- **Rerolls de Seis (+#R6):** você rola de novo os primeiros dados que caíram 6 na rolagem.
- **Modificador (+#/–#):** bônus ou penalidade que você aplica ao resultado do teste.

## A escada de dificuldade

A Dificuldade nasce da situação: o narrador escolhe o degrau que descreve o que você enfrenta, e o número vem depois do nome do degrau. A escada sobe em incrementos de 3 pontos, de Automática, a situação mais simples, até Heroico ou além.

| Situação | Dificuldade |
| :--- | :---: |
| Automática | 0 |
| Fácil | 3 |
| Rotineiro | 6 |
| Desafiador | 9 |
| Formidável | 12 |
| Difícil | 15 |
| Muito Difícil | 18 |
| Heroico | 21 ou mais |

Você encontra situações concretas de cada degrau, especialidade por especialidade, e os modificadores de ferramenta em [[sistemas/resolucao-de-cenas/dificuldades-padrao|Dificuldades Padrão]].

## Graus de Sucesso (GS)

Você tem sucesso ao igualar a Dificuldade. Quando você passa dela por uma margem maior, o sucesso rende mais graus:

| Você excede a Dificuldade por | Graus de Sucesso |
| :--- | :---: |
| 0 a 4 | **1 GS**, sucesso Marginal |
| 5 a 9 | **2 GS**, sucesso Grande |
| 10 a 14 | **3 GS**, sucesso Incrível |
| 15 ou mais | **4 GS**, sucesso Impressionante |

Ficar abaixo da Dificuldade é falha: você não alcança o que tentou, e o narrador descreve o desenrolar.

### O 5º Grau de Sucesso

Você alcança o **5º GS** só em rolagens de especialidades cujo teto de dados foi expandido por qualidades de poderes (+3, +7 ou +15). Se o seu teto de dados segue o comum, o seu resultado conta como 4 GS, mesmo alcançando o limiar do 5º GS. Para situações além do Heroico, veja [[sistemas/resolucao-de-cenas/dificuldade-super-heroica|Dificuldade Super-Heroica]].

O narrador pode exigir um grau específico para a sua ação dar certo, principalmente quando tempo e qualidade importam. Em [[sistemas/resolucao-de-cenas/intriga|Intriga]], os seus GS multiplicam o Atributo de Influência e destravam efeitos por grau; em [[sistemas/resolucao-de-cenas/combate|Combate]], os seus GS alimentam o dano.

## Tipos de teste

- **Teste Básico:** você usa o teste básico para quase qualquer ação. Quando o jogo ou a situação indica outro tipo, você usa o tipo indicado.
- **Teste Básico Estendido:** você enfrenta uma ação elaborada que exige dois ou mais testes bem-sucedidos para ser completada. Cada teste cobre uma quantidade de tempo específica.
- **Teste de Competição:** você e outro personagem tentam alcançar o mesmo objetivo contra a mesma Dificuldade. Quem ultrapassa a Dificuldade pela maior margem vence. Se vocês empatarem, vence quem está no seu turno.
- **Teste Entrópico:** você rola contra a Dificuldade 21, menos 3 para cada PD no pool.
- **Teste de Conflito:** você age diretamente contra outro personagem, como atacar, esgueirar-se ou seduzir, e o seu atributo enfrenta o atributo dele. A sua Dificuldade é a **Defesa** do oponente, em geral 4 x a graduação dele no atributo usado para resistir. Em [[sistemas/resolucao-de-cenas/combate|combate]], a defesa é uma soma de graduações. Em [[sistemas/resolucao-de-cenas/intriga|intriga]], a defesa é a [[sistemas/resolucao-de-cenas/intriga#defesa-de-intriga-di|DI]].

## Testes Passivos

Quando você não está rolando ativamente, o seu resultado passivo é **4 x a graduação do seu atributo**, mais os dados de bônus de uma especialidade aplicável.

**Exemplo:** com Percepção 4, o seu resultado passivo é 16. Com Notar 2B, o seu passivo sobe para 18. Um espião tentando passar despercebido por você rola Furtividade contra esse 18.

As suas defesas passivas usam fórmulas próprias: a [[sistemas/resolucao-de-cenas/intriga#defesa-de-intriga-di|DI]] na [[sistemas/resolucao-de-cenas/intriga|intriga]] e a DC no [[sistemas/resolucao-de-cenas/combate|combate]].

---
