# Hugo Peres

Personal homepage at [hugueds.github.io](https://hugueds.github.io/).

## Preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` from this directory and open
[localhost:8000](http://localhost:8000/). There is no dependency installation or build step.

## Publishing

In GitHub Settings → Pages, use **Deploy from a branch**, select **master**
and **/ (root)**. The site files are served directly. The empty `.nojekyll`
file skips Jekyll processing.

## Editing

- Update the introduction, profile links and selected projects in `index.html`.
- Shared styles live in `style.css`. Pixel artwork is in `art/` and the optional
  Web Audio melody is in `music.js`. No scripts are needed for navigation.
- Blog pages are plain HTML. Keep the blog indexes, RSS feeds and
  `sitemap.xml` in sync when adding posts. Old placeholder URLs redirect to
  the archive. The English and Portuguese Hello World posts retain their URLs.
