# spuriousindices.github.io

Personal portfolio, built with GitHub Pages (Jekyll runs automatically, no setup needed).

## Where things live

| What | File |
| --- | --- |
| Site name, tagline, avatar, top navigation links | `_config.yml` |
| Header, nav, home-page portal hero, footer (shared by every page) | `_layouts/default.html` |
| List/grid toggle buttons | `_includes/view-toggle.html` |
| Colours, fonts, card styles | `assets/css/style.css` (colour variables at the top) |
| Home page | `index.html` |
| My projects | `projects.html` |
| Projects I like | `liked.html` |
| Favorite sites | `sites.html` |
| Screenshots, avatar (`avatar.jpg`) | `assets/img/` |
| Browser tab icon | `favicon.png` |

## Add an item to a page

Open the page's `.html` file, copy one `<article class="item">…</article>` block,
paste it inside the `<div class="items">`, and edit the title, description, links and image.

## Add a new page

1. Copy `projects.html` to a new name, e.g. `tools.html`, and change `title` and `description` at the top.
2. Add it to the `nav` list in `_config.yml`.

## Preview locally (optional)

```sh
gem install jekyll
jekyll serve
```
Then open http://localhost:4000.
