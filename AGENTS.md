# AGENTS.md — Wiki Pública (wiki-x-men-mcn)

## Função deste repositório

Wiki pública da campanha de RPG **X-Men**, publicada como site estático via Quartz 5. A história começa em 1997, quando a cidade ainda se chama Coronado City; após a morte de Richard Night, passa a se chamar Night City. A campanha pode avançar para além do ponto de partida. Origem: `MetalContraNuvens/wiki-x-men-mcn`.

Todo o conteúdo em `Publicar-Wiki/` é destinado aos jogadores. Não incluir segredos ou antecedentes privados de personagens.

## Regras de revelação (privado → público)

- Nenhum conteúdo do repositório privado `x-men-rpg` (lore secreta, dossiês internos, spoilers de sessão) pode ser copiado, adaptado ou resumido para esta wiki sem autorização explícita do Narrador.
- A transferência privado → público é deliberadamente manual. Não implementar, automatizar ou presumir publicação.
- Publicação: `npx quartz build` + deploy. Nunca fazer build, commit ou push de publicação sem ordem explícita do Narrador.

## Estrutura

- `Publicar-Wiki/` — fonte dos artigos públicos (Markdown + frontmatter YAML) compilados pelo workflow de publicação.
- `content/` — conteúdo do Quartz/upstream; o workflow público atual compila `Publicar-Wiki/`.
- `quartz.config.ts` — configuração do Quartz 5 (título, tema cyberpunk e plugins).
- `quartz/` — framework Quartz; não editar sem necessidade explícita.
- `docs/` — documentação do framework; padrão do upstream, não editar.
- `private/` — ignorado pelo `.gitignore`; nunca versionar conteúdo restrito aqui.

## Convenções de conteúdo

- Idioma: pt-BR.
- Frontmatter YAML obrigatório: `title`, `description`, `aliases`.
- Wikilinks `[[...]]` suportados (Obsidian-flavored habilitado no Quartz).
- A ambientação acompanha uma cronologia móvel: 1997 é o começo da campanha, não seu limite. Coronado City é o nome da cidade antes da morte de Richard Night; depois, ela se chama Night City.
- O conteúdo deve refletir apenas material público aprovado pelo Narrador.

## Precedência da verdade

1. Sessão mais recente (`SxxEyy`), vinda do NBLM.
2. `[LORE]` local (fonte: repositório privado `x-men-rpg`).
3. `[REFERÊNCIA]` (inspiração externa, só canônica se assimilada).

Esta wiki não é fonte primária da verdade; a fonte é o repositório privado `x-men-rpg`.
