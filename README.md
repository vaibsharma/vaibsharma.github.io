# vaibsharma.co.in

My portfolio: work history, experiments, and notes. A React app, published by GitHub Pages from `docs/` on `master`.

## Add an entry

Create a Markdown file in `content/lab` or `content/notes`. The file name becomes the address: `content/notes/my-note.md` is published at `/notes/my-note/`.

```markdown
---
title: My note
date: 2026-12-28
summary: One sentence, shown in lists and link previews.
tags: [Kubernetes, vLLM]
draft: true
---

The note starts here.
```

- `draft: true` shows the entry in `npm start` but leaves it out of the published site.
- Lab entries also need `status: planned`, `running`, or `done`, shown as Up next, In progress, and Done. They can have `repo: https://...`.
- To post progress on a Lab entry, tick a box (`- [x]`) and add a dated line under Log.
- `external: https://...` links to a post published elsewhere. It needs no date or text.

### Turn on Writing

`content/writing` is hidden because `writing` isn't listed in `src/Data/site.json`. To show it, add this at the start of `sections`:

```json
"writing": {
  "title": "Writing",
  "intro": "Longer posts about systems I've built and what I learned from them."
},
```

Work history is in `src/Data/career.js`, and the reading list is in `src/Data/reading.js`.

## Preview

```sh
nvm use
npm install
npm start
```

Restart `npm start` after changing a file in `content/`.

## Publish

```sh
npm run build:docs
```

This builds the site and refreshes `docs/`. Commit, then merge to `master` to publish.
