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

After editing images, CSS or JavaScript, run `python3 scripts/version_assets.py`
to refresh content hashes in asset URLs. Commit the updated references with the assets.

- Update the introduction, profile links and hobbies in `index.html`.
- Shared styles live in `style.css`. Pixel artwork is in `art/` and the animation
  code is in `atmosphere.js`. No scripts are needed for navigation.
- Blog pages are plain HTML. Keep the blog indexes, RSS feeds and
  `sitemap.xml` in sync when adding posts. Old placeholder URLs redirect to
  the archive. The English and Portuguese Hello World posts retain their URLs.
- The homepage and published posts include JSON-LD. Keep the profile and
  article metadata consistent with the visible text. The social preview
  image is `art/share.png` (1200 × 630).
- Keep language alternates reciprocal. Leave unfinished outlines and test
  posts out of the sitemap and mark them `noindex` until ready to publish.
- Open `/404.html` directly to preview the error page locally. GitHub Pages
  serves it for missing URLs.
- The landscape button switches between night and day. The homepage
  remembers the selection in local storage when available. Without scripts
  it shows the night scene. The blog retains its dark reading theme.

## Aurora preview

Open [the test page](http://localhost:8000/admin/) to see an animated
canvas over `art/dusk.png`. The homepage uses the same aurora at night
and animates birds, clouds and reflections during the day.
Both pages pause when hidden and start paused for reduced motion. This preview is unlisted and marked `noindex`.
Anyone with the URL can access it if the site is published.
