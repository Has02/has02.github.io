# Hasif Shaikh — Personal site

Astro site for [has02.github.io](https://has02.github.io). Tabs: Home, About, Work, Projects, Blog, Contact.

## Develop

```bash
npm install
npm run dev
```

## Write your content

You own all the words. Shells are ready — fill the bodies:

| What | Where |
|------|--------|
| Project write-ups | `src/content/projects/*.md` (below the `---` frontmatter) |
| Work write-ups | `src/content/work/*.md` |
| Blog posts | New file in `src/content/blog/` with `title`, `description`, `pubDate` |
| Home tagline / about hook | `src/pages/index.astro` (the `write-slot` spots) |
| About page | `src/pages/about.astro` |
| Project images | `public/projects/<slug>/` then set `image` / `images` in that project's markdown |
| YouTube / PDFs / zips | Frontmatter `youtube`, `attachments`, `links` on the project markdown |

Frontmatter keeps titles, dates, tags, links, and images. Tags power the keyword filters on Work and Projects.

### Giving images to the AI (or adding them yourself)

1. **Drag & drop into this chat** (best) — say which project/page they belong to.
2. **Drop files into the repo**, e.g. `public/projects/snapsculpts/photo-2.jpg`, then tell me the path.
3. **Paste a URL** to a hosted image and say where it should go.

Project covers already ported from Notion/Devpost live under `public/projects/`.

Detail URLs: `/projects/your-slug`, `/work/your-slug`, `/blog/your-slug`.

## Deploy

Pushes to `main` deploy via GitHub Actions. Set **Pages → Source → GitHub Actions**.
