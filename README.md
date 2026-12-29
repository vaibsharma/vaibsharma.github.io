# vaibsharma.co.in

My portfolio: work history, experiments, and notes. A React app, published by GitHub Pages from `docs/` on `master`.

## 100 Days to Inference

Each day is a folder in the [ml-learning](https://github.com/vaibsharma/ml-learning) repo, with the post in `README.md` and that day's code beside it. The copies in `content/days` are generated, so edit the originals.

```sh
npm run day           # creates the next day's folder in ml-learning
npm start             # previews it, drafts included
npm run day:publish   # pushes the day to ml-learning, then builds and pushes this site
```

- Write the post and a one-sentence `summary` before publishing. Publishing stops if either is missing.
- Publish with this repo on `master` and ml-learning on `main`. This repo can't have other uncommitted changes. In ml-learning, only the day folders are committed.
- If you miss a date, run `npm run day` when you're back. The day number carries on from the last post.
- To correct an old post, edit it in ml-learning and run `npm run day:publish` again.
- Images and links can point to files in the day's folder, and `$x^2$` shows an equation. For a large one, put `$$` on its own line above and below it. Write a dollar amount as `\$5`.
- The topics are in `src/Data/days.json`. Each post can use its own title.
- ml-learning is expected next to this repo. Set `ML_LEARNING_DIR` if it's somewhere else.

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
