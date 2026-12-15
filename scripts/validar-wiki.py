#!/usr/bin/env python3
"""Validador de conteúdo da wiki (Publicar-Wiki).

Uso:
    python3 scripts/validar-wiki.py [caminho-do-conteudo]

O caminho é opcional e o padrão é `Publicar-Wiki` (relativo ao diretório
atual). Só usa a biblioteca padrão do Python.

Sai com código != 0 e lista `arquivo:linha: mensagem` quando encontra:

- linha dentro de callout sem prefixo `>` — na prática: linha em branco
  encerrando o callout seguida de bloco `>` órfão (conteúdo que continua o
  grupo, mas fora dele), ou conteúdo de qualidade (`###`, `_Exige`,
  `_Sistema:`) fora do grupo nas páginas de qualidades;
- callouts colados sem linha em branco separadora;
- `###` de qualidade fora de callout nas páginas de qualidades
  (`sistemas/qualidades/*.md`, exceto `criacao-de-qualidades.md`);
- link interno (wikilink `[[...]]` ou markdown relativo) com destino
  inexistente — aliases de frontmatter e basename único contam como
  destino válido (semântica Obsidian/Quartz);
- âncora sem heading ou `id="..."` correspondente na página de destino
  (a âncora mantém o acento do título; slug estilo GitHub);
- imagem referenciada fora de `imagens/<path-da-pagina>/` ou embed
  quebrado. Exceções documentadas: página `index.md` usa a pasta do
  diretório pai (`personagens/index.md` -> `imagens/personagens/`) e a
  home (`index.md` na raiz) usa `imagens/inicio/`. Carimbos
  reutilizáveis em `imagens/secreto/` são exceção intencional e não
  espelham a página que os usa;
- alias de frontmatter que slugifica para o caminho da própria página
  — o Quartz gera um redirect nesse caminho e sobrescreve o conteúdo
  com um meta refresh para si mesmo (loop, página inacessível);
- slug de página fora do padrão minúsculo sem acento
  (`^[a-z0-9]+(-[a-z0-9]+)*$` por componente do caminho);
- sessão fora do padrão só-código (`sessoes/sNN eNN.md`, sem título);
- hashtag acidental em texto corrido (classe `#409-E` da #403 e
  hashtags isoladas com letra), via `scripts/verificar-hashtags.py`
  — exceções documentadas lá (código, links, âncoras, referência
  numérica pura, notação de dados `#D`/`+#B`/`+#R1`);
- wikilink com pipe sem escape dentro de linha de tabela
  (`[[alvo|rótulo]]` em célula quebra a renderização e vira texto cru;
  o correto é `[[alvo\\|rótulo]]`).

Avisos (não afetam o código de saída): imagem em pasta de página
(`imagens/<pagina>/...`) não referenciada por nenhuma página — órfã.
É aviso, não erro, porque a raiz de `imagens/` é área de staging/limpeza
manual e uma órfã em pasta de página pode ser posicionamento em curso;
o aviso mantém a órfã visível sem bloquear o trabalho. Imagens soltas
na raiz de `imagens/` são staging não publicado e são ignoradas.
"""

import importlib.util
import re
import sys
import unicodedata
from pathlib import Path
from urllib.parse import unquote

SLUG_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
SESSAO_RE = re.compile(r"^s\d{2}e\d{2}$")
# Linha de blockquote/callout: um único `>` (transcrições usam `>>`).
QUOTE_RE = re.compile(r"^\s{0,3}>(?!>)")
CALLOUT_RE = re.compile(r"^\s{0,3}>\s*\[!(\w+)\]([-+]?)")
HEADING_RE = re.compile(r"^\s{0,3}(#{1,6})\s+(.*?)\s*$")
QUOTE_HEADING_RE = re.compile(r"^\s{0,3}>\s*(#{1,6})\s+(.*?)\s*$")
WIKILINK_RE = re.compile(r"(!?)\[\[([^\]\n]+)\]\]")
MDLINK_RE = re.compile(r"(!?)\[[^\]\n]*\]\(\s*(<[^>\n]+>|[^\s)\n]+)(?:\s+\"[^\"]*\")?\s*\)")
IMG_HTML_RE = re.compile(r"<img\b[^>]*\bsrc=\"([^\"]+)\"", re.IGNORECASE)
ID_RE = re.compile(r"\bid=\"([^\"]+)\"")
INLINE_CODE_RE = re.compile(r"`[^`\n]*`")
IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".avif", ".jfif"}


def _load_hashtag_checker():
    """Carrega verificar-hashtags.py (mesmo diretório) — fonte única da
    regra de hashtag acidental (#403/#408/#474)."""
    path = Path(__file__).resolve().parent / "verificar-hashtags.py"
    spec = importlib.util.spec_from_file_location("verificar_hashtags", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def slugify_heading(text):
    """Slug de âncora estilo GitHub/Quartz: minúsculo, acento mantido,
    pontuação removida, cada espaço vira hífen. Depois, a limpeza do
    transformer SemanticaEAncoras (#399): sem hífens repetidos e sem
    hífen no início/fim (os que sobravam dos emojis do título)."""
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", text)          # imagem
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)       # link md
    text = re.sub(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]",
                  lambda m: m.group(2) or m.group(1), text)    # wikilink
    text = re.sub(r"<[^>]+>", "", text)                        # html
    text = text.replace("`", "").replace("*", "").replace("_", " ")
    text = re.sub(r"\s#+\s*$", "", text)
    out = []
    for ch in text.strip().lower():
        if ch.isalnum() or ch in "-_":
            out.append(ch)
        elif ch.isspace():
            out.append("-")
        # demais caracteres (pontuação, emoji) somem
    slug = re.sub(r"-{2,}", "-", "".join(out))
    return slug.strip("-")



def slugify_path(text):
    """Slug de caminho estilo Quartz: minúsculo, acento mantido, espaço
    vira hífen, pontuação/emoji somem; `/` separa componentes.
    Ex.: "Sistemas/Sistema de Legado" -> "sistemas/sistema-de-legado",
    mas "cenário" continua "cenário" (≠ "cenario")."""
    parts = []
    for part in text.strip().strip("/").split("/"):
        out = []
        for ch in part.strip().lower():
            if ch.isalnum() or ch in "-_":
                out.append(ch)
            elif ch.isspace():
                out.append("-")
        parts.append("".join(out))
    return "/".join(p for p in parts if p)


def parse_frontmatter(lines):
    """Retorna (aliases, índice da primeira linha do corpo)."""
    if not lines or lines[0].strip() != "---":
        return [], 0
    aliases = []
    in_aliases = False
    for i in range(1, len(lines)):
        line = lines[i]
        if line.strip() in ("---", "..."):
            return aliases, i + 1
        m = re.match(r"^aliases:\s*(.*)$", line)
        if m:
            rest = m.group(1).strip()
            in_aliases = True
            if rest.startswith("["):
                aliases += [a.strip().strip("\"'") for a in
                            rest.strip("[]").split(",") if a.strip()]
                in_aliases = False
            elif rest:
                aliases.append(rest.strip("\"'"))
                in_aliases = False
            continue
        if in_aliases:
            m = re.match(r"^\s+-\s+(.*)$", line)
            if m:
                aliases.append(m.group(1).strip().strip("\"'"))
                continue
            in_aliases = False
    return aliases, 0


class Page:
    def __init__(self, root, path):
        self.path = path
        self.rel = path.relative_to(root).as_posix()        # ex. sessoes/s01e11.md
        self.key = self.rel[:-3] if self.rel.endswith(".md") else self.rel
        self.lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
        self.aliases, self.body_start = parse_frontmatter(self.lines)
        self.anchors = set()
        seen = {}
        in_fence = False
        for line in self.lines[self.body_start:]:
            if line.lstrip().startswith("```"):
                in_fence = not in_fence
                continue
            if in_fence:
                continue
            for m in ID_RE.finditer(line):
                self.anchors.add(m.group(1))
            m = QUOTE_HEADING_RE.match(line) or HEADING_RE.match(line)
            if m:
                slug = slugify_heading(m.group(2))
                if slug in seen:                            # duplicado: -1, -2...
                    seen[slug] += 1
                    slug = f"{slug}-{seen[slug]}"
                else:
                    seen[slug] = 0
                self.anchors.add(slug)


def main(argv):
    root = Path(argv[1]) if len(argv) > 1 else Path("Publicar-Wiki")
    if not root.is_dir():
        print(f"erro: diretório de conteúdo não encontrado: {root}", file=sys.stderr)
        return 2

    hashtag_checker = _load_hashtag_checker()

    errors = []      # (arquivo, linha, mensagem)
    warnings = []

    def err(rel, line, msg):
        errors.append((rel, line, msg))

    md_files = sorted(p for p in root.rglob("*.md")
                      if "imagens" not in p.relative_to(root).parts)
    pages = {}
    for p in md_files:
        page = Page(root, p)
        pages[page.key] = page

    # Registro de destinos válidos: caminho, alias, basename único.
    by_basename = {}
    for key in pages:
        by_basename.setdefault(key.rsplit("/", 1)[-1], []).append(key)
    alias_to_key = {}
    for key, page in pages.items():
        for alias in page.aliases:
            alias_to_key.setdefault(alias, key)
            alias_to_key.setdefault(alias.casefold(), key)

    def resolve_page(target, from_key):
        """Resolve o destino de um link para a chave de uma página, ou None."""
        t = unquote(target).strip().strip("/")
        if t.endswith(".md"):
            t = t[:-3]
        if not t:
            return from_key
        candidates = [t]
        if t.startswith("./") or t.startswith("../"):
            base = Path(from_key).parent
            candidates = [(base / t).as_posix()]
            # normaliza ../ sem tocar o disco
            parts = []
            for part in candidates[0].split("/"):
                if part == "..":
                    if parts:
                        parts.pop()
                elif part not in ("", "."):
                    parts.append(part)
            candidates = ["/".join(parts)]
        for cand in candidates:
            if cand in pages:
                return cand
            if cand in alias_to_key:
                return alias_to_key[cand]
            if cand.casefold() in alias_to_key:
                return alias_to_key[cand.casefold()]
            base = cand.rsplit("/", 1)[-1]
            if "/" not in cand and len(by_basename.get(base, [])) == 1:
                return by_basename[base][0]
        return None

    referenced_images = set()   # caminhos relativos à raiz do conteúdo

    def check_image(src, page, lineno):
        src = unquote(src.strip().strip("<>"))
        if re.match(r"^(https?:|data:|mailto:)", src):
            return
        src_path = src.split("#", 1)[0]
        if src_path.startswith("/"):
            rel = src_path.lstrip("/")
        else:
            rel = (Path(page.key).parent / src_path).as_posix()
            parts = []
            for part in rel.split("/"):
                if part == "..":
                    if parts:
                        parts.pop()
                elif part not in ("", "."):
                    parts.append(part)
            rel = "/".join(parts)
        referenced_images.add(rel)
        if not (root / rel).is_file():
            err(page.rel, lineno, f"imagem/embed quebrado: {src} (resolve para {rel})")
            return
        # Exceção intencional: carimbos reutilizáveis de imagens/secreto/
        # não espelham a página que os usa (issue #412).
        if rel.startswith("imagens/secreto/"):
            return
        # Pasta esperada: imagens/<path-da-pagina>/
        if page.key == "index":
            expected = "imagens/inicio"
        elif page.key.endswith("/index"):
            expected = "imagens/" + page.key[: -len("/index")]
        else:
            expected = "imagens/" + page.key
        if not rel.startswith(expected + "/"):
            err(page.rel, lineno,
                f"imagem fora de {expected}/: {src} (resolve para {rel})")

    def check_link(target, page, lineno, is_embed):
        # \| é o pipe escapado de wikilink em tabela; vale como separador.
        target = target.replace("\\|", "|").split("|", 1)[0].strip()
        if re.match(r"^(https?:|mailto:|tel:)", target):
            return
        path_part, _, anchor = target.partition("#")
        ext = Path(path_part).suffix.lower()
        if is_embed or ext in IMAGE_EXTS:
            if path_part:
                check_image(path_part, page, lineno)
            return
        if ext and ext != ".md":
            # Arquivo não-página: tem que existir.
            rel = (Path(page.key).parent / unquote(path_part)).as_posix()
            if not (root / rel).exists():
                err(page.rel, lineno, f"link para arquivo inexistente: {target}")
            return
        dest_key = resolve_page(path_part, page.key)
        if dest_key is None:
            err(page.rel, lineno,
                f"âncora inexistente nesta página: {target}"
                if target.startswith("#") else
                f"link interno com destino inexistente: {target}")
            return
        if anchor:
            anchor = unquote(anchor)
            anchors = pages[dest_key].anchors
            if anchor not in anchors and slugify_heading(anchor) not in anchors:
                err(page.rel, lineno,
                    f"âncora sem heading/id correspondente: {target} "
                    f"(página de destino: {dest_key})")

    for key in sorted(pages):
        page = pages[key]
        rel = page.rel

        # --- slug / sessão -------------------------------------------------
        for part in Path(key).parts:
            if not SLUG_RE.match(part):
                err(rel, 1, f"slug fora do padrão minúsculo sem acento: {part!r} "
                            f"em {rel}")
        if key.startswith("sessoes/") and Path(key).name != "index":
            if not SESSAO_RE.match(Path(key).name):
                err(rel, 1, f"sessão fora do padrão só-código (sNN eNN): {rel}")

        # --- alias igual ao caminho da própria página ---------------------
        # O Quartz emite o redirect do alias no mesmo caminho da página e
        # o conteúdo vira meta refresh para si mesmo (loop). Alias de
        # caminho antigo acentuado é legítimo: o slug mantém o acento.
        for alias in page.aliases:
            if slugify_path(alias) == key:
                err(rel, 1, f"alias {alias!r} slugifica para o caminho da "
                            f"própria página ({key!r}): o redirect "
                            "sobrescreve o conteúdo (loop)")

        # --- hashtags acidentais (#403/#408/#474) -----------------------
        for lineno, token, _ctx in hashtag_checker.find_in_lines(page.lines):
            err(rel, lineno,
                f"hashtag acidental {token} (escapar como \\{token} "
                "ou declarar em `tags:` no frontmatter)")

        is_qualidades = (key.startswith("sistemas/qualidades/")
                         and Path(key).name != "criacao-de-qualidades")

        lines = page.lines
        # Blocos de blockquote (linhas consecutivas com um único `>`).
        blocks = []   # (início, fim_exclusivo, é_callout)
        i = page.body_start
        in_fence = False
        fence_lines = set()
        for n in range(page.body_start, len(lines)):
            if lines[n].lstrip().startswith("```"):
                in_fence = not in_fence
                fence_lines.add(n)
            elif in_fence:
                fence_lines.add(n)
        while i < len(lines):
            if i not in fence_lines and QUOTE_RE.match(lines[i]):
                j = i
                while j < len(lines) and QUOTE_RE.match(lines[j]):
                    j += 1
                blocks.append((i, j, bool(CALLOUT_RE.match(lines[i]))))
                i = j
            else:
                i += 1
        in_quote = set()
        for start, end, _ in blocks:
            in_quote.update(range(start, end))

        # --- callouts colados / órfãos ------------------------------------
        # Callout começando colado no grupo anterior (sem linha em branco
        # separadora): a linha anterior ainda é conteúdo `>` — os dois
        # grupos viram um bloco só e o segundo título vira texto comum.
        for n in range(page.body_start, len(lines)):
            if (n not in fence_lines and CALLOUT_RE.match(lines[n])
                    and n > 0 and (n - 1) in in_quote):
                err(rel, n + 1,
                    "callout colado no anterior sem linha em branco separadora")
        for idx, (start, end, is_callout) in enumerate(blocks):
            # Bloco `>` que não abre callout, logo depois de um callout
            # (só linhas em branco / linhas soltas entre eles): conteúdo
            # órfão — o grupo foi encerrado por linha em branco sem `>`.
            if not is_callout and idx > 0 and blocks[idx - 1][2]:
                prev_end = blocks[idx - 1][1]
                between = lines[prev_end:start]
                stray = [(prev_end + k + 1, l) for k, l in enumerate(between)
                         if l.strip()]
                first = lines[start]
                looks_like_continuation = bool(
                    QUOTE_HEADING_RE.match(first)
                    or re.match(r"^\s{0,3}>\s*(_Exige|_Sistema:)", first)
                    or stray)
                if looks_like_continuation:
                    for lineno, text in stray:
                        err(rel, lineno,
                            "linha dentro de callout sem prefixo `>`: "
                            f"{text.strip()[:60]!r}")
                    err(rel, start + 1,
                        "bloco `>` órfão após callout (linha em branco sem "
                        "`>` encerrou o grupo; conteúdo ficou fora dele)")

        # --- qualidades: ### e conteúdo fora do grupo ---------------------
        if is_qualidades:
            for n in range(page.body_start, len(lines)):
                if n in fence_lines or n in in_quote:
                    continue
                line = lines[n]
                if re.match(r"^###\s", line):
                    err(rel, n + 1, "### de qualidade fora de callout")
                elif re.match(r"^(_Exige|_Sistema:)", line):
                    err(rel, n + 1,
                        "conteúdo de qualidade fora do grupo (sem prefixo `>`)")

        # --- links e imagens ----------------------------------------------
        for n in range(page.body_start, len(lines)):
            if n in fence_lines:
                continue
            line = INLINE_CODE_RE.sub("", lines[n])
            for m in WIKILINK_RE.finditer(line):
                # Pipe sem escape em célula de tabela quebra o wikilink
                # na renderização (vira texto cru); exige \| escapado.
                if (line.lstrip().startswith("|")
                        and re.search(r"(?<!\\)\|", m.group(2))):
                    err(rel, n + 1,
                        "wikilink com pipe sem escape em linha de tabela "
                        f"(usar \\|): [[{m.group(2)[:60]}]]")
                check_link(m.group(2), page, n + 1, is_embed=bool(m.group(1)))
            # markdown: remove wikilinks já tratados para não duplicar
            line_md = WIKILINK_RE.sub("", line)
            for m in MDLINK_RE.finditer(line_md):
                dest = m.group(2)
                if m.group(1):                       # imagem ![..](..)
                    check_image(dest, page, n + 1)
                else:
                    check_link(dest, page, n + 1, is_embed=False)
            for m in IMG_HTML_RE.finditer(line):
                check_image(m.group(1), page, n + 1)

    # --- imagens órfãs em pasta de página (aviso) --------------------------
    imagens = root / "imagens"
    if imagens.is_dir():
        for img in sorted(imagens.rglob("*")):
            if not img.is_file() or img.suffix.lower() not in IMAGE_EXTS:
                continue
            rel = img.relative_to(root).as_posix()
            if len(Path(rel).parts) < 3:
                continue          # raiz de imagens/: staging, ignorado
            if rel not in referenced_images:
                warnings.append((rel, 1, "imagem em pasta de página não "
                                          "referenciada (órfã)"))

    for rel, line, msg in sorted(warnings):
        print(f"AVISO {rel}:{line}: {msg}")
    for rel, line, msg in sorted(errors):
        print(f"ERRO {rel}:{line}: {msg}")
    print(f"\n{len(pages)} páginas, {len(referenced_images)} imagens "
          f"referenciadas, {len(errors)} erro(s), {len(warnings)} aviso(s).")
    if errors:
        print("VALIDAÇÃO FALHOU")
        return 1
    print("VALIDAÇÃO OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
