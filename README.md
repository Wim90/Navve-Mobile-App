# Navve website

The public website for the [Navve](https://apps.apple.com/us/app/navve-save-places-trips/id6751201968) iPhone app: https://navveapp.com

## Files

| File | Page |
|---|---|
| `index.html` | Home |
| `save-places-from-instagram-tiktok.html`, `restaurants-to-try.html`, `trip-planner.html` | Use cases |
| `about.html`, `support.html` | About, Support |
| `privacy.html`, `terms.html` | Legal text. Edit it here, in the page itself |
| `404.html` | Shown for unknown addresses |
| `style.css`, `site.js`, `img/` | Shared by every page |
| `robots.txt`, `sitemap.xml`, `llms.txt` | For search engines and AI assistants |
| `go/` | The share-link site, go.navveapp.com. A separate Cloudflare project, see `go/README.md` |

There is no build step. The menu and footer are repeated in each page, so change them in all of them.

## When something changes

- **Price, limits or requirements:** search the whole folder for the old value. They appear on several pages, in `llms.txt`, and in the structured data at the top of `index.html`.
- **New page:** add it to `sitemap.xml`, `llms.txt`, the menu and the footer.
- **Privacy policy or terms:** update the "Last updated" date.

## Deployment

Cloudflare Workers (static assets). Every push to `main` deploys to the `navve-site` Worker. `.assetsignore` lists the files that are not published.

Preview locally with `npx wrangler dev`.
