# still up?

A personal design blog that feels like a late-night conversation with a friend who designs for fun. Built with [Astro](https://astro.build) as a fully static site, so it hosts for free on GitHub Pages.

- Warm "desk lamp" dark theme, with a **big light** toggle for a paper-colored light mode (remembered per visitor)
- Home page that greets you as a chat, with tap-to-reply chips
- A live "it's 1:12 am where you are" clock in the header
- Posts in Markdown or MDX, each with the time you wrote it, what was in your mug, and a color palette
- MDX components for chat threads, handwritten margin notes, and click-to-copy color swatches
- Archive grouped by month, about page, 404, RSS feed, and sitemap

## Run it locally

Requires Node 22.

```bash
npm install
npm run dev        # http://127.0.0.1:4747
npm run build      # outputs static files to dist/
npm run preview    # serve the built site
npm run check      # type-check
```

## Write a post

Add a file to `src/content/posts/`. The filename becomes the URL (`my-post.md` → `/posts/my-post`).

```md
---
title: My post
description: One sentence that shows up in lists and link previews.
date: 2026-12-18
time: 1:47 am            # optional, when you were writing
drink: chamomile         # optional, what was in the mug
palette: ['#14111b', '#ffb35c', '#ff8a7a']   # optional
tags: [color]            # optional
draft: false             # optional, true hides the post
---

Write here.
```

Use `.mdx` to drop in components (see `src/content/posts/the-kitchen-at-1am.mdx` for an example):

```mdx
import Chat from '../../components/Chat.astro';
import Msg from '../../components/Msg.astro';
import Aside from '../../components/Aside.astro';
import Swatches from '../../components/Swatches.astro';

<Aside>a handwritten note in the margin</Aside>

<Swatches colors={['#ffb35c', '#8fd3c7']} caption="click to copy" />

<Chat>
  <Msg from="me" at="1:38 am">a message from you</Msg>
  <Msg from="you">a message from your friend</Msg>
</Chat>
```

Your name, tagline, email, and footer links live in `src/site.ts`. The "currently…" note is in `src/pages/index.astro`. Colors and fonts are CSS variables at the top of `src/styles/global.css`.

## Deploy to GitHub Pages

1. Push this project to a GitHub repository.
2. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds the site and publishes it.

The workflow sets the site URL and base path automatically, so it works both as a project site (`you.github.io/repo-name`) and a user site (`you.github.io`). To use a custom domain, add it under **Settings → Pages**; the workflow picks it up.
