# yunusbulut

Source of my personal site, live at [yunusbulutt.github.io](https://yunusbulutt.github.io/).

Built with [Hugo](https://gohugo.io/) and plain CSS, deployed to GitHub Pages with GitHub Actions on every push to `main`.

## Run locally

```sh
hugo server
```

Then open http://localhost:1313.

## Add an article

Articles live on Medium and are listed from `data/writing.yaml`. Put the cover image in `assets/images/writing/` and add an entry:

```yaml
- title: Article title
  url: https://medium.com/...
  date: 2026-01-31
  readingTime: 5
  cover: images/writing/article-cover.jpg
```

Cards are sorted by date, newest first.

## Add a project

Each project is a folder under `content/` with an `_index.md`. Any section with a `project` block in its front matter shows up as a card on the home page:

```yaml
---
title: Project name
description: One sentence shown under the title on the project page.
project:
  summary: Short line shown on the card.
  color: '#2b3f9e'
  appStore: https://apps.apple.com/...
  platforms: iOS, Android
  category: FinanceApplication
  price:
    amount: 0
    currency: TRY
---
```

`platforms`, `category` and `price` only feed the structured data search engines read; they are not shown on the page.

Put the app icon next to it as `icon.png` and screenshots in a `screens/` folder. The first two screenshots appear on the card, all of them in the gallery on the project page. See `content/kuponda/` for a full example.
