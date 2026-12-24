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

## A arma: quatro características

| Letra | Característica | Varia |
|---|---|---|
| E | Especialidades | 1 a 3 |
| Q | Qualidade | 0 a 3 |
| V | Volume | 0 a 5 |
| A | Alcance | 0 a 3 |

**E, Especialidades**: quantas especialidades de Luta e Pontaria a
mesma arma permite usar para atacar. Faca tem E 3: corte, perfuração e
arremesso. Espada tem E 2: corte e perfuração. Nenhuma arma passa de
3. É do design da arma, e o nome é o mesmo do teste que o jogador rola
para acertar. No ataque, E entra no treinamento: T = (E − 1) +
modificador (especialidade) − 2 se V + A = 0, mínimo 0.
Cada nível de T remove 1B da rolagem, soma +1 DnA e +3 Crítico.

### Especialidade (base)

É esta tabela que diz os valores básicos do ataque, que depois são
modificados pelo restante: Q, V, A e treinamento.

| Base | Contusão | Perfuração | Corte | Arremesso |
|---|---|---|---|---|
| DnA | 2 | 3 | 3 | 3 |
| Cru | +2 | 0 | −2 | +2 |
| Crí | 0 | 6 | 4 | 6 |
| Pen | 0 | 12 | 9 | 6 |
| Est | 6V | 3V | 3V | 0 |
| T | 0T | 0T | 0T | +1T |

Corte, Perfuração e Contusão são especialidades de Luta. Arremesso é
especialidade de Pontaria.

**Q, Qualidade**: 0 Improvisada, 1 Comum, 2 Superior, 3
Extraordinária. Uma só, da arma inteira, valendo para todos os
ataques dela. No ataque, Q modifica DnA, modificador de ataque,
volume final, Pen e Est, pela tabela QA abaixo. Pen e Est
são multiplicação da base (especialidade).

### Qualidade (QA)

| Modifica | Improvisada | Comum | Superior | Extraordinária | Fórmula |
|---|---|---|---|---|---|
| Q | 0 | 1 | 2 | 3 | — |
| DnA | −1 | 0 | +1 | +2 | Q − 1 |
| Mod. Ataque | −1 | 0 | +1 | +2 | Q − 1 |
| Volume final | +1 | 0 | −1 | −2 | 1 − Q |
| Pen | −1/3 | 0 | +1/3 | +2/3 | × (Q + 2) / 3 |
| Est | −2/3 | −1/3 | 0 | +1/3 | × (Q + 1) / 3 |
| Durabilidade | 12 | 15 | 18 | 21 | 12 + 3Q |

**V, Volume**: tamanho e massa do objeto. Nenhuma arma passa de 5. No
ataque, V aumenta o Cruel: Cruel = 2V − 2, antes da base (especialidade). V também dá
Est = 6V na contusão, 3V na perfuração e no corte e 0 no arremesso e Rápido = 1 − V. O V que alimenta Cruel e Est
é o original, sem o modificador de Q: qualidade deixa a arma mais
leve de carregar, não no impacto.

### Volume

| Modifica | V0 | V1 | V2 | V3 | V4 | V5 | Fórmula |
|---|---|---|---|---|---|---|---|---|
| Cru | −2 | 0 | +2 | +4 | +6 | +8 | 2V − 2 |
| Est | 0 | 3–6 | 6–12 | 9–18 | 12–24 | 15–30 | 3V ou 6V |
| Rap | +1 | 0 | −1 | −2 | −3 | −4 | 1 − V |


**A, Alcance**: metros além do tamanho de quem usa. No ataque, A
aumenta o Cruel: Cruel += 2A. Arma com A 2 ou mais é de duas mãos e
recebe +2 DnA. No arremesso, A não é distância de voo.

### Alcance

| Modifica | A0 | A1 | A2 | A3 | Fórmula |
|---|---|---|---|---|---|
| Cru | +0 | +2 | +4 | +6 | 2A |
| DnA | 0 | 0–2 | 0–2 | 2 | 2 se 2 mãos |
| Rap | 0 | 0 | −1 | −1 | −1 se A ≥ 2 |


Toda arma pode ter características especiais únicas de design. Isso
vem por último: primeiro o que é comum a todas, depois o design
corrige o que sair fora do esperado.

## O ataque: características calculadas

Cada especialidade de E é um ataque, com valores próprios calculados a
partir das quatro características da arma. Treinamento é propriedade
do ataque, não da arma: uma faca exige mais treinamento para
arremessar do que para furar com ela.

Na [[sistemas/resolucao-de-cenas/combate#fórmula-de-dano|Fórmula de Dano]] do Combate, DANO = (DnA × GS) + DnB, onde DnB é o atributo do
atacante mais o Cruel. O atributo do dano, por padrão, é Atletismo em ataque de Luta e
Agilidade em ataque de Pontaria; Luta e Pontaria são só o teste para
acertar. Design pode dizer o contrário: Acuidade troca o atributo do
dano para Agilidade. Dano líquido = DANO − VA efetivo.
DnA é teto e precisão; Cruel é piso de trauma. Crítico entra em 4+
Graus de Sucesso.

### Treinamento

T = (E − 1) + modificador (especialidade) − 2 se V + A = 0,
mínimo 0. Modificador (especialidade): Contusão, Perfuração e Corte 0T,
Arremesso +1T.

| Modifica | T0 | T1 | T2 | T3 | Fórmula |
|---|---|---|---|---|---|
| Rolagem | 0 | −1B | −2B | −3B | −T B |
| DnA | 0 | +1 | +2 | +3 | +T |
| Crí | 0 | +3 | +6 | +9 | +3T |

### DnA

DnA = base (especialidade) + T + (Q − 1) + 2 se A ≥ 2.

Arma de 1,5 mãos sofre −2 DnA quando empunhada com uma mão só.
Na montagem, o DnA é sempre o de duas mãos. A fórmula do Alcance é a
regra para todas as armas, sem marcar arma por arma: A3 é sempre duas
mãos, A1 e A2 podem ser, A0 não pode. Design só entra como exceção
quando o resultado da fórmula ficar esquisito frente à realidade.

### Cruel

Cruel = base (especialidade) + (2V − 2) + 2A.

### Crítico

Crí = base (especialidade) + 3T.

### Penetrante

Pen = base (especialidade) × (Q + 2) / 3.

### Estilhaçador

Est = base (especialidade) × (Q + 1) / 3.

O terço da Qualidade não arredonda: ele é calculado só sobre a base
da especialidade, que é múltipla de 3 (Pen 0/12/9/6, Est 6V/3V/3V/0),
então o resultado é exato. Ordem de cálculo: a multiplicação da
Qualidade vem antes de qualquer modificador direto de soma ou
subtração — primeiro base × fator da Qualidade, depois os
modificadores diretos sobre esse resultado.

### Rápido

Rápido (Rap) = 1 − V − 1 se A ≥ 2. O Rápido age no ataque dividido (duplo, ou mais
instâncias por qualidade/poder): primeiro dividem-se os dados do
ataque, depois cada instância ganha +Rap B.

**Arma lenta:** Rápido negativo é arma lenta. Cada instância do ataque dividido perde B igual ao valor negativo do Rápido.

Poderoso é característica do ataque, não da arma: abandona-se B de
precisão na rolagem e soma-se Força ao dano por B abandonado. Outras
versões da mesma mecânica vêm de poder ou qualidade, trocando a
especialidade somada — golpe acrobático abandona B e soma Acrobacia.
Sem limite de B abandonado: o custo é o ataque ficar mais difícil de acertar.

## Montagem com design especial

Uma linha por arma. O seletor de especialidade de cada arma troca o ataque e recalcula DnA, Cruel, Crítico, Penetrante, Estilhaçador e Rápido. O seletor de qualidade acima da tabela vale para todas as armas de uma vez: o padrão é Comum, e trocar para Extraordinária recalcula a tabela inteira. O filtro dedicado busca por nome, mostra só as armas de uma especialidade e ordena por DnA, Cruel ou Penetrante.

Qualidade comum, sempre 2 mãos quando pode, para comparar com o modelo antigo. Def: +1 defesa de combate. Natural: não precisa ser sacada. Maleável: +2 T, sem aumentar DnA nem Crí. Denso: Cruel e Est como se V fosse +1. Acuidade: atributo do dano é Agilidade.

<div data-tabela-armas>

| Arma | V/A | Ataque | DnA | Cru | Crí | Pen | Est | Rap | Design |
|---|---|---|---|---|---|---|---|---|---|
| Punho | V0/A0 | Contusão T0 | 2 | +0 | +0 | +0 | +0 | +1 | Natural |
| Cassetete | V0/A1 | Contusão T0 | 4 | +2 | +0 | +0 | +0 | +1 | Def |
| Bastão | V0/A2 | Contusão T0 | 4 | +4 | +0 | +0 | +0 | +0 | Def |
| Nunchaku | V0/A1 | Contusão T2 | 4 | +2 | +0 | +0 | +0 | +1 | Maleável |
| Corrente | V2/A3 | Contusão T2 | 4 | +10 | +0 | +0 | +8 | -2 | Maleável |
| Chicote | V0/A3 | Contusão T2 | 4 | +6 | +0 | +0 | +0 | +0 | Maleável |
| Martelo | V0/A0 | Contusão T0 | 2 | +2 | +0 | +0 | +4 | +1 | Denso |
| Marreta | V2/A1 | Contusão T0 | 4 | +8 | +0 | +0 | +12 | -1 | Denso |
| Escudo | V1/A0 | Contusão T0 | 2 | +2 | +0 | +0 | +4 | +0 | Def |
| Faca | V0/A0 | Corte T0 | 3 | -4 | +4 | +9 | +0 | +1 |  |
| Garra | V0/A0 | Corte T0 | 3 | -4 | +4 | +9 | +0 | +1 | Natural |
| Chakram | V0/A0 | Corte T0 | 3 | -4 | +4 | +9 | +0 | +1 |  |
| Kama | V0/A1 | Corte T0 | 5 | -2 | +4 | +9 | +0 | +1 |  |
| Machadinha | V0/A0 | Corte T0 | 3 | -4 | +4 | +9 | +0 | +1 |  |
| Machado | V2/A1 | Corte T0 | 5 | +2 | +4 | +9 | +4 | -1 |  |
| Sabre | V0/A1 | Corte T0 | 5 | -2 | +4 | +9 | +0 | +1 |  |
| Wakizashi | V0/A1 | Corte T1 | 6 | -2 | +7 | +9 | +0 | +1 |  |
| Espada | V1/A1 | Corte T1 | 6 | +0 | +7 | +9 | +2 | +0 |  |
| Katana | V0/A1 | Corte T1 | 6 | -2 | +7 | +9 | +0 | +1 |  |
| Tridente | V3/A2 | Perfuração T1 | 6 | +8 | +9 | +12 | +6 | -3 |  |

</div>

## Design especial (por último)

Características únicas de cada arma entram aqui, corrigindo o que a montagem comum deixar fora do esperado. Arma maleável de contusão é tudo ou nada de propósito: no golpe perfeito, toda a velocidade vai no alvo.

- **Def:** +1 de defesa de combate.
- **Natural:** já está equipada, sem Saque.
- **Maleável:** +2 T, sem aumentar DnA nem Crí.
- **Denso:** Cruel e Estilhaçador como se o Volume fosse +1.
- **Acuidade:** o atributo do dano é Agilidade.
- **Desarmar:** +1D na manobra Desarmar.
