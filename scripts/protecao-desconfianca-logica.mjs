// Lógica pura da proteção `desconfiança` (#407), separada do runner para ser
// testável localmente (scripts/testes-canal-relatos.mjs) sem rede.
//
// Regra: issue com marcador `<!-- relato-externo:id=... -->` no corpo OU com a
// label `desconfiança` só fecha com autorização humana verificável vinculada:
// comentário prévio de MetalContraNuvens contendo `/autorizo-fechar #<número>`,
// ou fechamento pelo próprio MetalContraNuvens. github-actions[bot] nunca
// autoriza. Remoção da label por não-autorizado é revertida.
//
// Limitação da plataforma (documentada, sem fingir bloqueio absoluto): o
// GitHub não impede atomicamente o fechamento por quem tem permissão de
// escrita. Este mecanismo reabre/repõe automaticamente logo após o evento.

export const DONO = "MetalContraNuvens"
export const LABEL = "desconfiança"
export const MARCADOR = /<!--\s*relato-externo:id=[0-9a-fA-F-]{36}\s*-->/

export function ehProtegida(issue) {
  if (!issue) return false
  if (typeof issue.body === "string" && MARCADOR.test(issue.body)) return true
  return (issue.labels ?? []).some((l) => (typeof l === "string" ? l : l?.name) === LABEL)
}

export function temAutorizacao(comentarios, numero) {
  const padrao = new RegExp(`/autorizo-fechar\\s+#${numero}\\b`)
  return (comentarios ?? []).some(
    (c) => c?.user?.login === DONO && typeof c?.body === "string" && padrao.test(c.body),
  )
}

/**
 * Decide a ação para um evento de issue.
 * evento: payload do GitHub (action, issue, sender, label?)
 * comentarios: comentários da issue (só necessários em `closed`)
 * Retorna { acao: "nenhuma"|"reabrir"|"repor-label"|"registrar-autorizacao", motivo }
 */
export function decidir(evento, comentarios = []) {
  const { action, issue, sender, label } = evento ?? {}
  const ator = sender?.login ?? ""
  if (!issue || ator === "github-actions[bot]") return { acao: "nenhuma", motivo: "bot/ausente" }

  if (action === "closed") {
    if (!ehProtegida(issue)) return { acao: "nenhuma", motivo: "não protegida" }
    if (ator === DONO) return { acao: "nenhuma", motivo: "fechada pelo responsável editorial" }
    if (temAutorizacao(comentarios, issue.number)) {
      return { acao: "nenhuma", motivo: "autorização vinculada encontrada" }
    }
    return {
      acao: "reabrir",
      motivo: `fechamento por ${ator} sem autorização de ${DONO} vinculada à issue`,
    }
  }

  if (action === "unlabeled") {
    if (label?.name !== LABEL) return { acao: "nenhuma", motivo: "outra label" }
    if (ator === DONO) return { acao: "nenhuma", motivo: "remoção pelo responsável editorial" }
    return { acao: "repor-label", motivo: `remoção da proteção por ${ator}` }
  }

  if (action === "created" && evento.comment) {
    const corpo = evento.comment.body ?? ""
    const padrao = new RegExp(`/autorizo-fechar\\s+#${issue.number}\\b`)
    if (ator === DONO && ehProtegida(issue) && padrao.test(corpo)) {
      return { acao: "registrar-autorizacao", motivo: "autorização registrada pelo responsável" }
    }
    return { acao: "nenhuma", motivo: "comentário comum" }
  }

  return { acao: "nenhuma", motivo: "evento não tratado" }
}
