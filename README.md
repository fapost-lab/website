# fapost.in

The website for [FaPost](https://github.com/fapost-lab/core) — an open-source platform for
building conversational assistants and automating multichannel communication.

A static site. No build step, no dependencies: `index.html` carries its own styles, and the
fonts are self-hosted in `public/assets/fonts` (SIL OFL, see `OFL.txt`), so the page makes no
third-party request except Cloudflare Web Analytics. The legal pages (privacy, terms, refund,
dpa, subprocessors) share `public/assets/legal.css`.

## Layout

```
public/          everything that gets served
src/index.js     the Worker: redirects /signup to the managed cloud, serves everything else from public/
wrangler.jsonc   deployment config
```

## Local preview

```bash
python3 -m http.server 8080 --directory public
```

Then open <http://localhost:8080>.

## Deployment

Cloudflare Workers serves `public/` as static assets. A push to `main` triggers
`npx wrangler deploy`; the custom domain is attached in the Cloudflare dashboard.

## Related

| | |
|---|---|
| Platform | [fapost-lab/core](https://github.com/fapost-lab/core) |
| Documentation | [docs.fapost.in](https://docs.fapost.in) |

The FaPost name and logo are covered by the
[Trademark Policy](https://github.com/fapost-lab/core/blob/main/TRADEMARK.md), not by this
repository's licence.
