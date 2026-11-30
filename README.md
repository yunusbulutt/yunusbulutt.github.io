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
