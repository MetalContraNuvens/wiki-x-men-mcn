#!/usr/bin/env python3
"""Verificação de hashtags acidentais na wiki (prevenção, desdobramento
das issues #403/#408).

Uso:
    python3 scripts/verificar-hashtags.py [caminho-do-conteudo]

O caminho é opcional e o padrão é `Publicar-Wiki` (relativo ao diretório
atual). Só usa a biblioteca padrão do Python. Também é importado pelo
`scripts/validar-wiki.py`, para a checagem rodar junto da validação
pré-publicação sem depender de alguém lembrar deste script.

Sai com código != 0 e lista `arquivo:linha: contexto` quando encontra,
em texto corrido, um padrão que o Quartz/Obsidian interpreta como
hashtag (tag) sem intenção editorial:

- `#<dígitos>-<letra>` ou `#<dígitos>_<letra>` — a classe do caso #403
  (`#409-E` na Elastic Girl gerou a página de tag fantasma `/tags/409-e_`);
- `#<dígitos><letra>` (ex.: `#409E`);
- hashtag isolada com letra (ex.: `#mutantes`, `#s01e11`), que também
  viraria tag — a wiki não usa tags de conteúdo (0 tags ao vivo na #408).

A correção mecânica é escapar o `#`: `\\#409-E` continua legível e não
gera tag (solução aplicada na #403).

Exceções documentadas (NÃO são acusadas):

- texto escapado `\\#...`;
- código inline (`` `#409-E` ``) e bloco de código cercado (``` / ~~~);
- wikilinks e embeds `[[...]]` inteiros — inclui âncora legítima
  `[[página#âncora]]` e `[[#âncora]]`;
- links Markdown `[texto](destino)` inteiros, URLs soltas
  (`https://...#fragmento`), autolinks e tags HTML (`<a href="#...">`,
  `style="color:#fff"`);
- headings (`## Título`, também dentro de callout `> ## Título`);
- frontmatter YAML (tags declaradas lá são intencionais por definição);
- referência numérica pura (`#47`, `issue #93`): sem letra, não gera
  tag — inventário da #408 (Phoenix, Habilidades);
- notação de dados do sistema: `#D`, `#B`, `#R<número>` (também com
  prefixo `+#B`, `–#D`) — inventário da #408 (Glossário, Testes).
  Qualquer outra hashtag com letra é acusada, inclusive `#R` seguido de
  letra ou token maior que a notação (ex.: `#Dante` acusa).
"""

import re
import sys
from pathlib import Path

# Token candidato a hashtag: # seguido de corpo de tag (letras com
# acento, dígitos, hífen, sublinhado, barra de tag aninhada).
CANDIDATE_RE = re.compile(r"#([\wÀ-ÖØ-öø-ÿ][\wÀ-ÖØ-öø-ÿ\-/]*)")
# Notação de dados do sistema (exceção documentada acima).
DICE_RE = re.compile(r"^[DB]$|^R\d+$")
# Regiões mascaradas antes da busca (substituídas por espaços, para
# preservar colunas e não colar texto vizinho).
MASK_RES = [
    re.compile(r"`+[^`\n]*`+"),                       # código inline
    re.compile(r"!?\[\[[^\]\n]*\]\]"),                # wikilink/embed
    re.compile(r"!?\[[^\]\n]*\]\([^)\n]*\)"),         # link/imagem md
    re.compile(r"https?://\S+"),                      # URL solta
    re.compile(r"<[^>\n]+>"),                         # tag HTML/autolink
    re.compile(r"%%[^%\n]*%%"),                       # comentário Obsidian
]
HEADING_RE = re.compile(r"^\s{0,3}(?:>\s*)?#{1,6}\s")
FENCE_RE = re.compile(r"^\s{0,3}(```+|~~~+)")


def _mask(line):
    for rx in MASK_RES:
        line = rx.sub(lambda m: " " * len(m.group(0)), line)
    return line


def find_in_lines(lines):
    """Retorna [(linha_1based, token, contexto)] das hashtags acidentais."""
    hits = []
    # Frontmatter YAML: pula até o fechamento.
    start = 0
    if lines and lines[0].strip() == "---":
        for i in range(1, len(lines)):
            if lines[i].strip() in ("---", "..."):
                start = i + 1
                break
    in_fence = False
    fence_marker = None
    for n in range(start, len(lines)):
        raw = lines[n]
        fence = FENCE_RE.match(raw)
        if fence:
            marker = fence.group(1)[:3]
            if not in_fence:
                in_fence, fence_marker = True, marker
            elif marker == fence_marker:
                in_fence, fence_marker = False, None
            continue
        if in_fence or HEADING_RE.match(raw):
            continue
        line = _mask(raw)
        for m in CANDIDATE_RE.finditer(line):
            before = line[m.start() - 1] if m.start() > 0 else ""
            # Escapado (\#), colado em palavra/URL/caminho (a#b, /#frag)
            # ou prefixo da notação de dados (+#B, –#D, -#B): não acusa.
            if before in ("\\", "+", "–", "—") or before.isalnum() \
                    or before in ("/", "_", ".", "=", "&", "?"):
                continue
            body = m.group(1).rstrip("-/")
            if not body or body.isdigit():
                continue          # referência numérica pura: não gera tag
            if DICE_RE.match(body):
                continue          # notação de dados do sistema
            if not any(ch.isalpha() for ch in body):
                continue          # sem letra não é tag (ex.: #409-2)
            hits.append((n + 1, "#" + body, raw.strip()[:120]))
    return hits


def scan(root):
    """Varre root/**/*.md; retorna (n_arquivos, [(rel, linha, token, ctx)])."""
    root = Path(root)
    files = sorted(p for p in root.rglob("*.md")
                   if "imagens" not in p.relative_to(root).parts)
    hits = []
    for path in files:
        lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
        rel = path.relative_to(root).as_posix()
        for lineno, token, ctx in find_in_lines(lines):
            hits.append((rel, lineno, token, ctx))
    return len(files), hits


def main(argv):
    root = Path(argv[1]) if len(argv) > 1 else Path("Publicar-Wiki")
    if not root.is_dir():
        print(f"erro: diretório de conteúdo não encontrado: {root}",
              file=sys.stderr)
        return 2
    n_files, hits = scan(root)
    for rel, lineno, token, ctx in hits:
        print(f"{rel}:{lineno}: hashtag acidental {token} — {ctx}")
    print(f"\n{n_files} arquivo(s) .md varridos, "
          f"{len(hits)} hashtag(s) acidental(is).")
    if hits:
        print("Corrija escapando o # (ex.: \\#409-E) ou, se for tag "
              "intencional, declare em `tags:` no frontmatter.")
        return 1
    print("Nenhuma hashtag acidental.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
