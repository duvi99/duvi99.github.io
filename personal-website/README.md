# Personal site and blog

A Jekyll site that GitHub Pages builds automatically. No installs needed: edit files on GitHub (or push from your computer) and the site updates in a minute or two.

## Put it online

1. Create a public repository named `your-github-username.github.io`.
2. Upload everything in this folder to it (Add file → Upload files, drag the contents in, commit).
3. Go to Settings → Pages and set Source to "Deploy from a branch", branch `main`, folder `/ (root)`.
4. Visit `https://your-github-username.github.io`.

## Make it yours

| What | Where |
|---|---|
| Name, email, links, site description | `_config.yml` |
| Home page intro and "What I work on" | `index.html` |
| Background, interests, publications | `about.md` |
| Colors and fonts | top of `assets/css/style.css` |
| Your CV | upload to `assets/`, then set `cv:` in `_config.yml` |

Also change `url:` in `_config.yml` to your real address, or the RSS feed and link previews will point to the wrong place.

## Write a post

Add a file to `_posts/` named `YYYY-MM-DD-short-title.md`:

```markdown
---
title: My post title
tags: [lbm, carbonates]
math: true      # only if the post has equations
---

First paragraph becomes the excerpt on the home page.
```

`_posts/2026-10-30-writing-a-post-a-formatting-guide.md` shows headings, math, code, tables and images. Delete both sample posts once you have your own.

A post with a future date won't appear until that date (after the next push).

## Preview on your computer (optional)

Install Ruby, then in this folder run:

```
bundle install
bundle exec jekyll serve
```

and open http://localhost:4000.
