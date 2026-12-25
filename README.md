# Latitudes

O espaço literário de Fabrício Figueiredo, em [iamfabri.com/latitudes](https://iamfabri.com/latitudes/): poemas em português e em inglês, histórias e outros textos que nascerem pelo caminho. [English](#english)

## O que tem aqui

- **Poemas:** cada um fica na língua em que foi escrito, sem tradução.
- **Na Oficina:** o que ainda está sendo escrito, como *Profundas Latitudes*, coletânea de poemas que vai virar livro, e um romance policial ainda sem título.

## Publicar um poema

Crie um arquivo `.md` em `src/content/poems`:

```markdown
---
title: "Título"
order: 1
language: pt-BR
---

Cada linha do arquivo é um verso.
Uma linha em branco começa outra estrofe.
```

`order` é a posição na página: o menor número aparece primeiro. `language` é `pt-BR` ou `en`. O texto aparece como foi digitado, sem formatação Markdown, inclusive os espaços no começo do verso; numa estrofe com versos recuados, cada trecho entre chaves começa onde o anterior termina. Para um respiro dentro da estrofe, use uma linha só com um espaço inseparável (U+00A0).

## Rodar

Feito com [Astro](https://astro.build). É preciso Node.js 24.

```powershell
npm ci
npm run dev
```

Abra <http://localhost:4321/latitudes/>. Um push na `main` monta e publica o site. O repositório é público e guarda o histórico: só envie textos prontos para serem lidos.

## Direitos

Copyright © Fabrício Figueiredo. Todos os direitos reservados. Os textos não podem ser copiados nem adaptados sem autorização. Veja [LICENSE](LICENSE).

---

## English

The literary space of Fabrício Figueiredo, at [iamfabri.com/latitudes](https://iamfabri.com/latitudes/): poems in Portuguese and English, stories and whatever else gets written along the way.

### What is here

- **Poems:** each one stays in the language it was written in, untranslated.
- **Na Oficina (in the workshop):** work in progress, such as *Profundas Latitudes*, a poetry collection that will become a book, and a crime novel that has no title yet.

### Publish a poem

Create one `.md` file in `src/content/poems`:

```markdown
---
title: "Title"
order: 1
language: en
---

Each line of the file is a verse.
A blank line starts a new stanza.
```

`order` is the position on the page: the lowest number comes first. `language` is `pt-BR` or `en`. The text shows as typed, with no Markdown formatting, leading spaces included; in a stanza with indented verses, each part in braces starts where the previous one ends. For a gap inside a stanza, use a line holding only a non-breaking space (U+00A0).

### Run

Built with [Astro](https://astro.build). You need Node.js 24.

```powershell
npm ci
npm run dev
```

Open <http://localhost:4321/latitudes/>. A push to `main` builds and publishes the site. The repository is public and keeps its history: only push texts that are ready to be read.

### Rights

Copyright © Fabrício Figueiredo. All rights reserved. The texts may not be copied or adapted without permission. See [LICENSE](LICENSE).
