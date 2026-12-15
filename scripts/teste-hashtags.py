#!/usr/bin/env python3
"""Teste sintético de `scripts/verificar-hashtags.py` (issue #474).

Reproduz o caso #403 (`#409-E` em texto corrido gerando tag fantasma) e
as exceções documentadas no verificador. Sem dependência externa:

    python3 scripts/teste-hashtags.py

Sai != 0 listando os casos que falharem.
"""

import importlib.util
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location(
    "verificar_hashtags", HERE / "verificar-hashtags.py")
vh = importlib.util.module_from_spec(spec)
spec.loader.exec_module(vh)

# (descrição, linhas, tokens esperados)
CASES = [
    ("caso #403: #409-E em texto corrido acusa",
     ["Ela serviu na Kachiku Special Unit #409-E durante anos."],
     ["#409-E"]),
    ("variante minúscula #409-e acusa",
     ["Unidade #409-e mencionada."], ["#409-e"]),
    ("#409E sem hífen acusa",
     ["Unidade #409E mencionada."], ["#409E"]),
    ("hashtag isolada com letra acusa",
     ["Texto com #mutantes no meio."], ["#mutantes"]),
    ("escapado \\#409-E não acusa (correção da #403)",
     [r"Ela serviu na Kachiku Special Unit \#409-E durante anos."], []),
    ("código inline não acusa",
     ["O padrão `#409-E` é o exemplo."], []),
    ("bloco de código cercado não acusa",
     ["```", "Unit #409-E", "```", "Texto limpo."], []),
    ("âncora de wikilink não acusa",
     ["Veja [[sistemas/testes#dados|Testes]] e [[#resumo]]."], []),
    ("link Markdown e URL com fragmento não acusam",
     ["[página](https://exemplo.com/a#409-e) e "
      "https://exemplo.com/b#secao"], []),
    ("heading não acusa",
     ["## Unidade 409", "> ## Dentro de callout"], []),
    ("referência numérica pura não acusa (#408)",
     ["Caderno de Pesquisa #47 e issue #93."], []),
    ("notação de dados não acusa (#408)",
     ["Role #D, some +#B, tire –#D ou –#B, bônus +#R1 e +#R6."], []),
    ("notação parecida mas maior acusa",
     ["#Dante não é notação de dados."], ["#Dante"]),
    ("frontmatter não acusa",
     ["---", "title: X", "tags: [mutantes]", "---", "Texto limpo."], []),
    ("HTML com href/cor não acusa",
     ['<a href="#409-e">link</a> <span style="color:#fff">x</span>'], []),
    ("duas ocorrências na mesma página, linhas certas",
     ["Limpo.", "Unit #409-E aqui.", "E #s01e11 ali."],
     ["#409-E", "#s01e11"]),
]


def main():
    failures = []
    for desc, lines, expected in CASES:
        got = [token for _, token, _ in vh.find_in_lines(lines)]
        status = "ok " if got == expected else "FALHOU"
        print(f"[{status}] {desc}: esperado={expected} obtido={got}")
        if got != expected:
            failures.append(desc)

    # Ponta a ponta via CLI: árvore sintética com o caso #403.
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "elastic-girl.md"
        page.write_text("---\ntitle: Elastic Girl\n---\n\n"
                        "Kachiku Special Unit #409-E.\n", encoding="utf-8")
        run = subprocess.run(
            [sys.executable, str(HERE / "verificar-hashtags.py"), tmp],
            capture_output=True, text=True)
        ok = run.returncode == 1 and "elastic-girl.md:5:" in run.stdout \
            and "#409-E" in run.stdout
        print(f"[{'ok ' if ok else 'FALHOU'}] CLI acusa arquivo:linha:contexto "
              f"e sai 1 (rc={run.returncode})")
        if not ok:
            failures.append("CLI caso #403")
            print(run.stdout, run.stderr)
        page.write_text("---\ntitle: Elastic Girl\n---\n\n"
                        r"Kachiku Special Unit \#409-E." + "\n",
                        encoding="utf-8")
        run = subprocess.run(
            [sys.executable, str(HERE / "verificar-hashtags.py"), tmp],
            capture_output=True, text=True)
        ok = run.returncode == 0
        print(f"[{'ok ' if ok else 'FALHOU'}] CLI limpo após escape sai 0 "
              f"(rc={run.returncode})")
        if not ok:
            failures.append("CLI escapado")
            print(run.stdout, run.stderr)

    if failures:
        print(f"\n{len(failures)} caso(s) falharam.")
        return 1
    print(f"\nTodos os {len(CASES) + 2} casos passaram.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
