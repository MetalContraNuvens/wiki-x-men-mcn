---
title: "Sistema de Trajes"
description: "Sistema de Trajes: 6 Níveis de Traje (NT) com VA, Volume e PV requisito, qualidade, economia de traços e poderes de traje extraordinário via Legados de Fortuna."
aliases:
  - "Sistema de Trajes"
---

![Trajes do Eco](../../imagens/sistemas/recursos/trajes/trajes-eco.jpg)

O traje não é apenas a proteção do personagem: mais do que [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|VA]], ele define Volume, custo de acesso e o que a tecnologia pode — e não pode — fazer. A base é uma escala direta de 6 Níveis de Traje (NT); variações só ocorrem via defeitos e qualidade de Fortuna próprios para Trajes.

## Níveis de Traje (NT)

| NT | Nível de Traje | VA  | Volume | PV  |
| :-: | :------------- | :-: | :----: | :-: |
| 0  | Leve           |  0  |   0    |  2  |
| 1  | Acolchoado     |  6  |   1    |  3  |
| 2  | Reforçado      | 12  |   2    |  4  |
| 3  | Armadurado     | 18  |   3    |  5  |
| 4  | Blindado       | 24  |   4    |  6  |
| 5  | Pesado         | 30  |   5    |  7  |

- **NT:** numera os níveis de 0 a 5 e serve de referência para os requisitos das [[sistemas/recursos/qualidades-e-defeitos-de-traje|qualidades e defeitos de traje]]: um traço pode exigir NT mínimo, máximo ou faixa (ex.: traje silencioso só em NT 0 a 2).
- **Nível de Traje:** nome de cada patamar na escala de NT 0 a 5.
- **VA:** entra na [[sistemas/resolucao-de-cenas/combate#a-equação-matriz-de-dano|equação matriz de dano]] do sistema de combate.
- **Volume:** efeito mecânico em [[sistemas/resolucao-de-cenas/combate#regras-de-carga-e-volume|Regras de Carga e Volume]], não redefinido aqui.
- **PV:** [[sistemas/recursos/padrao-de-vida|Padrão de Vida]] mínimo para criar e manter o traje; manter o traje é sustentar o patamar, e quem cai abaixo do PV requisito não sustenta mais o traje naquele nível de qualidade: ele decai.

## Qualidade

Todo traje tem uma qualidade: **improvisado**, **comum**, **superior** ou **extraordinário**. A qualidade afeta o VA como descrito na [[sistemas/resolucao-de-cenas/combate#tabela-de-qualidades-de-armas-e-armaduras-qa|Tabela de Qualidades de Armas e Armaduras (QA)]] do sistema de combate — improvisado perde um terço do VA, superior ganha um terço, extraordinário ganha dois terços — e afeta o PV requisito do traje:

| Qualidade      |   VA (QA)    | Volume | PV requisito |
| :------------- | :----------: | :----: | :----------: |
| Improvisado    |   −⅓ do VA   |   +1   |      −1      |
| Comum          | VA da tabela |   0    |      0       |
| Superior       |   +⅓ do VA   |   -1   |      +1      |
| Extraordinário |   +⅔ do VA   |   -2   |      +2      |

A **Durabilidade** do traje é a indicada na [[sistemas/resolucao-de-cenas/combate#tabela-de-qualidades-de-armas-e-armaduras-qa|tabela QA]] para a qualidade dele: Improvisado 6, Comum 12, Superior 15 e Extraordinário 21. Só com o defeito [[sistemas/recursos/qualidades-e-defeitos-de-traje#frágil|Frágil]] ela é metade desse valor, arredondada para baixo.

### NT por qualidade

Selecione a qualidade do traje: a tabela abaixo, igual à tabela de NT, mostra todos os NT já com VA, Volume e PV requisito modificados pela qualidade selecionada.

| NT | Nível de Traje | VA  | Volume | PV  |
| :-: | :------------- | :-: | :----: | :-: |
| 0  | Leve           |  0  |   0    |  2  |
| 1  | Acolchoado     |  6  |   1    |  3  |
| 2  | Reforçado      | 12  |   2    |  4  |
| 3  | Armadurado     | 18  |   3    |  5  |
| 4  | Blindado       | 24  |   4    |  6  |
| 5  | Pesado         | 30  |   5    |  7  |

**Não existe Volume negativo**: reduzir o Volume do traje abaixo de ZERO, seja por qualidade ou outro efeito, não é possível.

## Traje completo e elmo

Todos os níveis já consideram traje completo, com máscara/elmo/capacete. Pode ser removido em cena pela manobra [[sistemas/resolucao-de-cenas/combate#soltar-parte-de-armadura|⚔ SOLTAR PARTE DE ARMADURA]] do sistema de combate.

## Traços: qualidades e defeitos do traje

Trajes podem ter qualidades e defeitos próprios. O peso dos traços é **1:1**: uma qualidade se paga com um defeito. A economia depende da qualidade do traje:

- **Improvisado:** sem qualidade e com mais defeitos que qualidades — ao menos um defeito.
- **Comum:** sem traços.
- **Superior:** saldo zero — cada qualidade é comprada com um defeito.
- **Extraordinário:** pode ter defeitos, mas é possível adquirir qualidades além da quantidade de defeitos, através de Legados para adquirir Qualidades de Fortuna para o Traje.

Qualidade de traje não aumenta o PV requisito do traje: o **PV mínimo** de uma qualidade é o patamar de [[sistemas/recursos/padrao-de-vida|Padrão de Vida]] do personagem, desconectado do PV mínimo do NT — são patamares independentes e vale o maior dos dois. Um traje de PV mínimo 4 com uma qualidade de PV mínimo 5 e outra de PV mínimo 6 exige PV 6; se o PV do personagem cair para 5, ele perde só a qualidade de PV mínimo 6, não o traje nem as outras qualidades. O PV mínimo dos NTs na tabela acima não muda.

A lista de traços está em [[sistemas/recursos/qualidades-e-defeitos-de-traje|Qualidades e Defeitos de Traje]].

## Vários trajes

O custo de um traje é o maior PV mínimo entre o NT (já com os ajustes da qualidade e dos defeitos do traje) e as qualidades dele. **O PV mínimo exigido nunca fica abaixo de 1**: defeitos reduzem o custo, mas não tornam um traje gratuito. Para acumular vários trajes, **para cada 2 trajes com o mesmo custo, aumenta-se 1 de PV** para sustentar os dois. Exemplo: quem tiver 2 trajes de PV 7 (considerando NT e qualidades) precisa ter PV 8 para sustentar os 2. Traje de custo menor que o maior não aumenta o PV, e os pares se acumulam: 4 trajes do mesmo custo aumentam 2 de PV.

Para montar trajes e descobrir o PV necessário, use o [[sistemas/recursos/simulador-de-traje|Simulador de Traje]].

## Poderes de traje

Trajes podem ter "poderes" — voar, imunidades, superforça. Isso custa muito além de PV: é necessário adquirir estes poderes para o traje através de legados (assim como é feito para adquirir poderes mutantes).

## Navegação

[[sistemas/recursos/index|Recursos]] · [[sistemas/recursos/padrao-de-vida|Padrão de Vida]] · [[sistemas/recursos/qualidades-e-defeitos-de-traje|Qualidades e Defeitos de Traje]] · [[sistemas/recursos/simulador-de-traje|Simulador de Traje]] · [[sistemas/index|Sistemas]]
