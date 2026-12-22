# Navve Web Page

Public-facing website for the [Navve](https://apps.apple.com) iOS app.

**Live site:** https://navveapp.com

---

## Structure

```
.
├── index.html                    # Single-page site (hero + privacy + terms)
├── wrangler.jsonc                # Cloudflare Workers config (site files + domains)
├── .assetsignore                 # Repo files that must not be published
├── docs/
│   ├── PRIVACY_POLICY.md         # Privacy policy (fetched + rendered at runtime)
│   └── TERMS_AND_CONDITIONS.md   # Terms & conditions (fetched + rendered at runtime)
└── .github/
    └── workflows/
        └── deploy.yml            # Old GitHub Pages deployment (kept during the move)
```

---

## How it works

`index.html` uses [marked.js](https://marked.js.org) (loaded via CDN) to fetch the two Markdown files at page load and render them into the `#privacy` and `#terms` sections. No build step is required — the site is entirely static.

---

## Deployment

The site is hosted on Cloudflare Workers (static assets, no build step). The repo is connected to the `navve-site` Worker, so every push to `main` runs `npx wrangler deploy`.

- `wrangler.jsonc` attaches `navveapp.com` and `www.navveapp.com`. Cloudflare creates the DNS records and certificates.
- A Cloudflare Redirect Rule sends `www.navveapp.com` to `navveapp.com`.
- Everything in the repo root is published except what `.assetsignore` lists. Add any new private or non-site file there.

Preview locally with `npx wrangler dev`.

---

## Updating content

Edit the Markdown files in `docs/` and push — the live site reflects changes immediately (no rebuild needed, the browser fetches them fresh).

| File | Purpose |
|------|---------|
| `docs/PRIVACY_POLICY.md` | Privacy policy shown at `#privacy` |
| `docs/TERMS_AND_CONDITIONS.md` | Terms shown at `#terms` |

---

## App Store link

The hero CTA uses Apple’s official badge artwork in `apple-badges/` (US and FR SVGs). The anchor wraps an `<img>` and points to:

```html
<a class="store-badge store-badge--apple-official" href="https://apps.apple.com/us/app/navve-save-places-trips/id6751201968">
  <img src="apple-badges/app-store-us.svg" width="120" height="40" alt="Download on the App Store" decoding="async" />
</a>
```

---

## Contact

Support: [admin@wimsightlabs.com](mailto:admin@wimsightlabs.com)
