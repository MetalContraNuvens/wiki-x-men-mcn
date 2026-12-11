/**
 * Tema padrão: escuro.
 *
 * O plugin de darkmode (`@quartz-community/darkmode`) decide o tema inicial por
 * `localStorage["theme"] ?? preferência do SO` — ou seja, quem nunca escolheu
 * nada e está com o SO em claro vê a wiki clara.
 *
 * Este script roda DEPOIS do script do plugin (mesmo bundle `prescript`, na
 * ordem dos componentes: `left` antes de `beforeBody`) e corrige o padrão:
 * sem escolha salva, o tema é escuro. A escolha salva (toggle) e a
 * alternância manual não são tocadas — o clique no botão continua salvando
 * em `localStorage["theme"]` e o `s()` do plugin lê o atributo na navegação.
 */
if (localStorage.getItem("theme") === null) {
  document.documentElement.setAttribute("saved-theme", "dark")
}
