# go.navveapp.com

Share links from the Navve app: `https://go.navveapp.com/s/<id>#<key>`. People with Navve go straight to the app; everyone else sees `public/index.html`.

This is a separate Cloudflare Worker (`navve-links`) from the marketing site (`navve-site`). In Cloudflare it is connected to this same repo with **Root directory** `go`.

- `public/.well-known/apple-app-site-association` tells iOS which app opens the links. It must be served as JSON over HTTPS with no redirect. Don't rename or move it.
- Apple keeps its own copy of that file, which can take up to a day to refresh: https://app-site-association.cdn-apple.com/a/v1/go.navveapp.com
