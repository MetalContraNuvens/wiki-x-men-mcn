# Resgate de loops de transcrição — piloto S02E14

Documentação do piloto executado em 2026-12-14 (issues #384–#390). Método: original imutável → candidato separado → validação automática → relatório → aprovação humana → promoção. Nada do candidato foi publicado na wiki.

# Relatório do piloto de resgate de loops — S02E14 (2026-12-14)

Sem publicação. Original imutável, candidato separado, gate avaliado item a item.

## Base
- Original: `Publicar-Wiki/sessoes/s02e14.md` atual (branch v5), commit de origem `f081ca99` — já com o paliativo que reduziu 80 linhas "Edilson: Caralho." a 13. SHA-256 `491756fa…bd4f`, idêntico antes/depois.
- Clusters detectados no pré-paliativo (pai `11cd0729`, 80 ocorrências): 13 clusters, tamanhos 1,3,1,10,18,6,2,9,1,2,1,23,3.
- Candidato: SHA-256 `8321afc0…6fe9`. Diff restrito: 1 linha substituída por 2, só no cluster 13.

## Três cenários demonstrados
1. **Recuperado (cluster 13, linhas 1217–1221 do pré-paliativo)**: âncoras VTT 14/14 e 10/11, janela 8493s–8535s. A janela contém fala do Edd ausente no bot — projeto de traje e poder de modificar coisas — coerente com a fala seguinte dele sobre roupa e temperatura. Conteúdo: evidência suficiente. Falante: inequívoca. Reconstrução no candidato (2 linhas).
2. **Legítimas preservadas**: cluster 1 (ocorrência isolada de reação, sem fala substituída na janela) e cluster 2 (cena do xantô, repetições acompanhando a gag narrada). Detector gerou candidato; evidência não autorizou edição.
3. **Inconclusivos (10 clusters)**: âncoras ausentes/fracas (clusters 5, 8, 10, 12 sem âncora antes; 11 sem âncora depois) ou janela dominada por falas de terceiros já presentes no bot, sem atribuição inequívoca ao Edd. Nenhuma fala inventada; ficam registrados no manifesto para as madrugadas.

## Contabilidade
Detectados 13 = recuperados 1 + legítimos 2 + inconclusivos 10. Nenhum cluster desapareceu.

## Falsos positivos e falhas
- Clusters de ocorrência única (1, 3, 9) são candidatos do detector, não loops comprovados — confirma que detector ≠ autorização.
- Âncora textual falha quando a fala vizinha é curta ou muito divergente do ASR; 5 de 13 clusters ficaram sem âncora completa. Timestamps VTT sozinhos não resolvem sem âncora: falta o relógio do bot.
- Janelas entre âncoras contêm falas de todos os participantes já transcritas pelo bot entre as linhas do loop; separar o que é fala substituída do que já está no bot exige leitura de contexto por cluster — é o gargalo humano/agente, não o script.

## Tempos medidos (máquina)
Detecção <0,1s; parse VTT 0,24s; alinhamento dos 13 clusters ~1,4s; geração do candidato <0,1s; validações <0,1s. O custo real é a análise de janela e atribuição por cluster, não o processamento.

## Estimativa revisada
- Por cluster com âncora boa: minutos de análise. Cluster sem âncora: inconclusivo rápido ou investigação longa — teto por cluster é essencial.
- Sessão típica com 10–20 clusters: a maior parte do tempo é atribuição, não ferramenta. Manter 1 sessão por unidade e checkpoint por sessão.
- S02E14 completa (10 inconclusivos restantes) não é trivial: vários clusters grandes (18, 23 ocorrências) sem âncora antes precisam de estratégia de âncora alternativa (fala longa vizinha, busca por conteúdo) antes de prometer recuperação.

## Retomada
Estado todo em `manifesto.json` + `pacotes.json`. Retomar = ler manifesto, pular clusters com destino fechado, reprocessar inconclusivos a partir do original (nunca do candidato). Candidato descartável sem afetar o original.

## Gate
Integridade ✔ · Precisão (3 cenários) ✔ · Reprodutibilidade/idempotência ✔ (cmp nas duas provas) · Relatório ✔ · Runbook ✔ · Publicação: não feita, aguarda validação humana.


---

# Runbook — resgate de loops por sessão

## Iniciar uma sessão
1. Baixar o arquivo atual da wiki (branch v5) via GitHub API; salvar como `original.md`, registrar commit de origem e SHA-256. Nunca abrir o original em escrita.
2. Se houve paliativo de remoção, baixar também a versão pré-paliativo do histórico git como fonte de clusters.
3. Obter o VTT da sessão; sem VTT, sessão fica inconclusiva/pendente, sem reconstruir por plausibilidade.

## Gerar e validar candidato
1. `piloto.py`: detecta clusters (mesma fala standalone, intervalo ≤4 linhas) e gera `pacotes.json` com âncoras, timestamps e janela VTT por cluster. Detector gera candidato, não autorização.
2. Analisar um pacote por vez: só reconstruir com evidência positiva no VTT, conteúdo suficiente e falante inequívoco. O resto: legítimo ou inconclusivo, registrado.
3. Registrar reconstruções em `gerar_candidato.py` (contexto exato antes/depois) e gerar `candidato.md` sempre a partir do original.
4. Validar: hash do original inalterado; diff restrito aos clusters autorizados; duas execuções do original idênticas; reexecução sobre o candidato sem alteração; contabilidade detectados = recuperados + inconclusivos + legítimos.
5. Gravar `manifesto.json` (hashes, clusters, destinos, evidências, tempos) e relatório.

## Interromper e retomar
Checkpoint = manifesto + pacotes. Retomar lendo o manifesto, pulando destinos fechados, reprocessando inconclusivos do original. Hash divergente = parar e reportar.

## VTT ausente ou alinhamento impossível
Registrar inconclusivo com motivo, seguir para a próxima sessão. Nunca inventar fala nem completar frase do VTT por plausibilidade; preservar texto literal da legenda, saneando só nomes óbvios.

## Descartar candidato
Apagar `candidato.md` e derivados; original intacto por construção (hash confere).

## Promoção após aprovação
1. Conferir que o hash atual do arquivo na wiki é igual ao hash de origem do manifesto; divergiu, abortar.
2. Publicar o candidato como novo conteúdo do arquivo, commit por sessão, deploy verde, conferência ao vivo.
3. Atualizar a issue com manifesto, contabilidade e links; aguardando-teste, nunca fechar sem o Roque.

## Ajustes do GPT após a E04 (2026-12-14)

1. **Quatro categorias separadas** nos totais: recuperado; legítimo preservado; provável (conteúdo ou falante não inequívoco); inconclusivo. Nunca agrupar provável com inconclusivo nem legítimo com inconclusivo. Se a evidência não separar um subconjunto, declarar quantos e por quê.
2. **Confiança separada conteúdo × falante**, com evidência por inserção: cues VTT e timestamps, âncoras usadas, janela selecionada, alternativas rejeitadas, motivo da unicidade, justificativa observável de falante (não só coerência narrativa) e trecho exato inserido.
3. **Auditoria amostral dos casos-limite**: pelo menos o cluster de âncoras mais fracas e qualquer cluster com sobreposição de âncoras vizinhas — verificar unicidade da janela, alternativas rejeitadas e evidência de falante das inserções antes do fechamento.
4. **Denominador explícito**: detectadas, recuperadas, legítimas, prováveis, inconclusivas. Recuperadas/detectadas é rendimento bruto, não taxa de recuperação de falas substituídas.
5. VTT validado é pré-requisito por sessão; sem VTT, pendente. Relatar tempo real e limite de tentativas por cluster.
