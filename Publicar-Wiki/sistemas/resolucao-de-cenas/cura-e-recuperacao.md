---
title: "Cura e Recuperação"
description: Como Ferimentos e Lesões são removidos — repouso, atividade, Pontos de Cura e cuidados médicos.
aliases:
  - "Cura e Recuperação"
  - "sistemas/resolução-de-cenas/cura-e-recuperação"
---

Esta é a regra de remoção de [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimentos]] e [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesões]]. Quem cura é o corpo do paciente, num teste de **Vigor com Vitalidade**; o médico, com o teste de **Cura**, anula penalidades nesse teste e pode encurtar o intervalo da recuperação de Lesão. As dificuldades por atividade também estão tabeladas em [[sistemas/resolucao-de-cenas/dificuldades-padrao#tratar-ferimentos|Dificuldades Padrão]].

## Penalidades e limites

- Cada [[sistemas/resolucao-de-cenas/combate#barra-de-ferimentos-1x-vigor|Ferimento]] impõe **−1 em todos os testes e valores passivos**. O máximo de Ferimentos acumulados é a graduação em Vigor, e cada Ferimento aceito reduz 3 pontos de Dano Líquido, como definido em [[sistemas/resolucao-de-cenas/combate|Combate]].
- Cada [[sistemas/resolucao-de-cenas/combate#barra-de-lesões-vigor-1|Lesão]] impõe **−1D em todos os testes ativos** e **−4 em todos os valores passivos**. Cada Lesão aceita reduz Dano Líquido igual à graduação em Vigor. Ao acumular Lesões em número igual ao Vigor, o personagem morre imediatamente.
- As penalidades de Ferimentos e Lesões valem também nos testes de recuperação do próprio personagem. É essa espiral — quanto pior, pior rola para melhorar — que os cuidados médicos quebram.
- [[sistemas/resolucao-de-cenas/combate#barra-de-saúde-3x-vigor|Saúde]] e [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]] são sistemas vizinhos e não mudam: a Saúde volta com Recuperar o Fôlego e por inteiro minutos após o combate; estabilizar sangramento em cena segue a tabela de [[sistemas/resolucao-de-cenas/dificuldades-padrao#tratar-ferimentos|Dificuldades Padrão]] e não remove Lesão.

## Atividade no período

Vale para Ferimento e Lesão. O período é classificado pela atividade mais intensa dele; o narrador decide o caso concreto.

- **Repouso total:** cama ou equivalente, sem ação de cena além do básico.
- **Atividades leves:** rotina sem combate e sem esforço físico relevante.
- **Esforço intenso:** combate, fuga, trabalho físico, viagem forçada ou equivalente.

## Ferimentos: recuperação diária

A partir do dia seguinte ao de sofrer o Ferimento, a cada dia o personagem faz um teste de **Vigor com Vitalidade**, contra a dificuldade da atividade do dia:

| Atividade no dia | Dificuldade |
| :--- | :---: |
| Repouso total | 6 |
| Atividades leves | 9 |
| Esforço intenso | 12 |

- Cada [[sistemas/resolucao-de-cenas/testes#graus-de-sucesso-gs|Grau de Sucesso (GS)]] remove 1 Ferimento. GS além do número de Ferimentos é perdido: não vira Ponto de Cura nem cura Lesão.
- Falha não recupera nada naquele dia. Falha Crítica não tem consequência especial na recuperação de Ferimento.
- Em downtime de vários dias, rolar dia a dia em sequência, atualizando as penalidades conforme os Ferimentos saem.

## Lesões: recuperação por período

A rolagem de cura de Lesão é um teste de **Vigor com Vitalidade** por período. Sem cuidados médicos, o intervalo entre rolagens é de **7 dias**, contados de quando a Lesão foi sofrida ou da rolagem anterior. A dificuldade é a da atividade no período:

| Atividade no período | Dificuldade |
| :--- | :---: |
| Repouso total | 9 |
| Atividades leves | 15 |
| Esforço intenso | 21 |

- Cada GS gera **1 Ponto de Cura (PC)**. Ao rolar, enquanto houver 3 PC acumulados e Lesões restantes, gastar 3 PC remove 1 Lesão. PC não gasto acumula de um período para outro enquanto houver Lesão; curada a última Lesão, o PC restante zera, não fica guardado para a próxima.
- Falha não gera PC. **Falha Crítica causa 1 Lesão adicional imediatamente**, com morte se o total igualar o Vigor.
- Com cuidados médicos durante o período, o médico faz o teste de Cura no início do período de cuidados, contra a dificuldade da atividade declarada para o paciente, e os GS dele encurtam o intervalo até a rolagem do paciente em **1 dia por GS, até o mínimo de 3 dias**: intervalo = 7 − GS dias, nunca abaixo de 3. Com 4 GS, por exemplo, o intervalo volta para três dias. Falha ou Falha Crítica do médico não encurta nada: intervalo de 7 dias.
- Se os cuidados começarem no meio do período, o intervalo encurtado conta do início dos cuidados, sem passar da data original de 7 dias. Quebrar o regime declarado, com atividade acima da declarada, perde o encurtamento e a dificuldade do paciente passa a ser a da atividade real mais intensa do período.

## Cuidados médicos

O médico não cura no lugar do corpo: quem cura continua sendo o Vigor com Vitalidade do paciente. O teste de **Cura** do médico, contra a mesma dificuldade do teste de recuperação do paciente, anula penalidades nesse teste e, com sucesso sobrando, empurra a rolagem.

**Tempo do médico:** cuidar de paciente só com Ferimentos toma algumas horas do dia e permite outras atividades. Cuidar de paciente com Lesão é tratamento intensivo em cada dia do período, e fazer qualquer outra coisa no mesmo dia custa **1 [[sistemas/resolucao-de-cenas/combate#fadiga|Fadiga]]** ao médico. Cada paciente exige seu próprio teste e seu próprio tempo.

Resultado do teste de Cura do médico:

| Resultado | Efeito no teste de recuperação do paciente |
| :--- | :--- |
| Falha Crítica | −1D no teste do paciente, e nenhum encurtamento de intervalo |
| Falha | Nada |
| 1 GS | O paciente ignora a penalidade de todos os Ferimentos naquele teste |
| 2 GS | Ignora também a penalidade de 1 Lesão |
| 3 GS | Ignora também a penalidade de 2 Lesões |
| 4 GS | Ignora também a penalidade de 3 Lesões |

- A escada é cumulativa. GS além do necessário para ignorar as penalidades presentes vira **+1B por GS excedente** no teste do paciente. Exemplo: paciente com 1 Lesão e nenhum Ferimento, médico com 4 GS — 2 GS cobrem a Lesão e os outros 2 viram +2B. Penalidade já ignorada por outro efeito, como [[sistemas/qualidades/habilidades#recuperação-milagrosa|RECUPERAÇÃO MILAGROSA]] ou veneno, não consome GS do médico; esse GS conta como excedente.
- Os mesmos GS do médico valem para as duas coisas no período de Lesão: encurtar o intervalo e ignorar penalidades ou dar bônus na rolagem do paciente.
- Os [[sistemas/resolucao-de-cenas/dificuldades-padrao#modificadores-de-ferramenta|modificadores de ferramenta]] valem no teste do médico: sem equipamento ou equipamento improvisado/baixa qualidade **+3** na dificuldade, qualidade comum **0**, superior ou extraordinário **−3**. É por aí que hospital e medicina moderna entram: equipamento melhor, mais GS, intervalo mais curto.
- **Autocuidado não gera teste de Cura para si mesmo:** sem outro personagem cuidando, valem só o teste de Vigor com Vitalidade do paciente, suas penalidades e o intervalo de 7 dias na Lesão. Primeiros socorros em cena, como estancar sangramento e remover arma empalada, seguem as regras já publicadas.

## Ferimento e Lesão ao mesmo tempo

- São testes separados, cada um na sua cadência e dificuldade: Ferimento todo dia, Lesão ao fim do intervalo. Se caírem no mesmo dia, rolam os dois.
- O médico faz um teste de Cura correspondente a cada teste de recuperação que assiste. No mesmo paciente e no mesmo dia, o cuidado dos Ferimentos está incluído no tratamento intensivo da Lesão, sem Fadiga adicional por isso.

## Exemplo trabalhado

Paciente com 2 Lesões, em repouso total sob cuidados médicos. Dificuldade 9 para os dois. Médico com 4 GS: o intervalo até a rolagem do paciente cai de 7 para 3 dias; 3 GS ignoram a penalidade das 2 Lesões e o GS excedente dá +1B ao paciente. O paciente rola Vigor com Vitalidade contra 9 com +1B e sem as penalidades das Lesões, tira 2 GS e gera 2 PC — ainda não remove Lesão. No período seguinte, com 1 GS ou mais, completa 3 PC e remove 1 Lesão, sobrando o PC excedente para a próxima.
