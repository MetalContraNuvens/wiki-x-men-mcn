# Scripts de verificação da wiki

Dois checks complementares: um de conteúdo (offline, rápido) e um
comportamental (navegador headless contra a wiki ao vivo). Nenhum dos
dois tem dependência externa.

## Validador de conteúdo

```sh
python3 scripts/validar-wiki.py            # valida Publicar-Wiki/
python3 scripts/validar-wiki.py outro/dir  # valida outro diretório
```

Python 3, só biblioteca padrão. Sai `!= 0` listando `arquivo:linha`
quando encontra:

- linha dentro de callout sem prefixo `>` (linha em branco encerrando o
  callout seguida de bloco `>` órfão, ou conteúdo de qualidade fora do
  grupo);
- callouts colados sem linha em branco separadora;
- `###` de qualidade fora de callout nas páginas de qualidades
  (`sistemas/qualidades/*.md`, exceto `criacao-de-qualidades.md`);
- link interno (wikilink ou markdown relativo) com destino inexistente
  — aliases de frontmatter e basename único contam como destino válido;
- âncora sem heading ou `id="..."` correspondente na página de destino
  (a âncora mantém o acento do título);
- imagem referenciada fora de `imagens/<path-da-pagina>/` ou embed
  quebrado. Exceções: `index.md` de seção usa a pasta da seção
  (`personagens/index.md` → `imagens/personagens/`) e a home usa
  `imagens/inicio/`;
- slug de página fora do padrão minúsculo sem acento;
- sessão fora do padrão só-código (`sessoes/s01e11.md`).

Imagem em pasta de página não referenciada (órfã) é **aviso**, não
erro: a raiz de `imagens/` é staging de limpeza manual e uma órfã pode
ser posicionamento em curso — o aviso mantém ela visível sem bloquear.
Imagens soltas na raiz de `imagens/` são staging não publicado e são
ignoradas.

## Smoke test de âncoras/colapsáveis

```sh
node scripts/smoke-ancoras.mjs                                  # wiki ao vivo
node scripts/smoke-ancoras.mjs http://localhost:8080            # build local
CHROME_BIN=/caminho/do/chrome node scripts/smoke-ancoras.mjs    # Chrome fora do PATH
```

Node ≥ 22 (WebSocket/fetch nativos) + Chrome/Chromium instalado; fala
CDP direto, sem pacote npm. Abre, em aba nova, URLs com âncora dentro de
grupo recolhido — qualidade, página de sistema, `span id` em título de
callout e bloco `<details>` de sessão — e afirma grupo expandido (sem
`is-collapsed` no ancestral, `<details>` aberto) e alvo rolado para
dentro da viewport. Sai `!= 0` se algum caso falhar.

## CI (passo futuro)

O token atual não edita `.github/workflows/`. Para ligar o validador no
CI, o Roque pode colar o bloco abaixo em
`.github/workflows/validar-wiki.yaml` (o smoke test fica fora do CI por
enquanto: ele testa a wiki já deployada, não o PR):

```yaml
name: Validar conteúdo da wiki
on:
  pull_request:
    paths:
      - "Publicar-Wiki/**"
      - "scripts/**"
  push:
    branches: [v5]
    paths:
      - "Publicar-Wiki/**"
      - "scripts/**"
jobs:
  validar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.x"
      - run: python3 scripts/validar-wiki.py
```
