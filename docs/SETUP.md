# Setup & Deployment

How this project is configured and deployed. Written during the move to the
`caissaits.com` domain, so it also records what the migration needs.

The site is a static Nuxt build on GitHub Pages. The chat and inquiry API is a
separate Cloudflare Worker. The two are configured in different places, which is
the main thing to keep straight.

```
caissaits.com                      GitHub Pages  <-  .github/workflows/deploy.yml
  └─ POST /api/chat, /api/inquiry  Cloudflare Worker  <-  workers/digital-twin
```

## Local development

```bash
pnpm install
cp .env.example .env     # then fill it in
pnpm run dev             # http://localhost:3000
```

| Variable | Required | Notes |
| --- | --- | --- |
| `OPENROUTER_API_KEY` | Yes, for chat | `OPENROUTER_API` is accepted as an alias. |
| `NUXT_PUBLIC_CHAT_API_URL` | No | Defaults to the same-origin `/api/chat`, which the dev server provides. |
| `SHEETS_WEBHOOK_URL` | No | Without it the dev server logs inquiries and reports success. The deployed Worker does **not** — see below. |
| `SHEETS_WEBHOOK_SECRET` | No | Required only alongside `SHEETS_WEBHOOK_URL`. |

`.env` is gitignored. Never commit real values.

## GitHub Actions

`deploy.yml` builds the site and deploys the Worker on every push to `main` or
`master`, and on manual dispatch. It needs three settings under
**Settings → Secrets and variables → Actions**.
Repository scope is enough; these also resolve for the `production` environment
the workflow declares.

| Name | Kind | Value |
| --- | --- | --- |
| `NUXT_PUBLIC_CHAT_API_URL` | Variable | `https://chester-digital-twin-api.chesteragsamosam.workers.dev/` |
| `CLOUDFLARE_API_TOKEN` | Secret | Cloudflare dashboard → My Profile → API Tokens |
| `CLOUDFLARE_ACCOUNT_ID` | Secret | Cloudflare dashboard → Workers & Pages → account ID |

`NUXT_PUBLIC_CHAT_API_URL` is a **variable**, not a secret: it is a public URL
and is already committed in `workers/digital-twin/wrangler.toml`. The workflow
reads `vars.X || secrets.X`, so either slot works, but a variable is correct.

The `SHEETS_*` pair does **not** belong here. It is read by the Worker, not by
the build.

### Failure modes

- **`NUXT_PUBLIC_CHAT_API_URL` missing** — the build job fails on purpose, with
  an error naming the setting. Nothing deploys.
- **`CLOUDFLARE_API_TOKEN` missing** — the site still deploys, but the Worker
  deploy is skipped with a warning. The site comes up and chat is broken,
  because the Worker still runs its previous code. This is the quiet one.

## Cloudflare Worker

The API Worker is `chester-digital-twin-api`, defined by
`workers/digital-twin/wrangler.toml`. Its secrets live on the Worker in
Cloudflare, not in this repository, so they survive moving the repository and
are not re-entered after a migration.

```bash
npx wrangler secret put OPENROUTER_API_KEY --config workers/digital-twin/wrangler.toml
npx wrangler secret put SHEETS_WEBHOOK_URL --config workers/digital-twin/wrangler.toml
npx wrangler secret put SHEETS_WEBHOOK_SECRET --config workers/digital-twin/wrangler.toml
```

The two `SHEETS_*` secrets are **not optional in production**, despite being
optional locally. Without them the Worker rejects every quote-form submission
with `503 The quote form is not connected yet. Email me directly instead.` —
it does not log and accept the way the dev server does
(`server/api/inquiry.post.ts` logs; `workers/digital-twin/src/index.ts` returns
503). A deploy that omits them leaves the form visibly broken for visitors.
See `scripts/google-sheets/README.md` for generating the webhook.

Non-secret Worker config is the `[vars]` block in `wrangler.toml` — `SITE_URL`
and `NUXT_PUBLIC_CHAT_API_URL` — and is version-controlled. Changing it needs a
deploy, not a dashboard edit.

### Spam and abuse protection

The quote form writes a sheet row and emails the owner for every submission,
and the chat calls a paid-for model API, so both are guarded in layers.
Layers 1 to 4 are always on; 5 and 6 need the one-time setup below.

1. **Origin allowlist** (`ALLOWED_ORIGINS`). Stops other websites using the API
   from a browser. It does not stop `curl`, which can send any `Origin`.
2. **Honeypot field.** A hidden `fax` input that people never fill in.
3. **Fill-time and link checks** (`shared/inquiry.ts`). The page reports how
   long the form was open; under two seconds is a script. A link in the name,
   or more than two in the message, is spam. All three get a normal-looking
   success and nothing is saved.
4. **Body size caps.** 128 KB for chat, 16 KB for the form, read as a stream.
5. **Rate limits.** `CHAT_LIMITER` (10 a minute) and `INQUIRY_LIMITER` (3 a
   minute) are Cloudflare Rate Limiting bindings declared in `wrangler.toml`;
   their counters are shared across Worker instances. The in-memory counters in
   `src/index.ts` are only a per-instance backstop. Nothing to set up: they
   take effect on the next Worker deploy. `period` can only be 10 or 60.
6. **Cloudflare Turnstile** on the quote form. This is what stops scripts that
   post straight to the Worker. It is off until both halves exist, so the form
   keeps working in the meantime:
   1. Cloudflare dashboard → **Turnstile** → add a widget for `caissaits.com`
      and `www.caissaits.com` (mode: Managed). Copy the site key and secret.
   2. GitHub → Settings → Secrets and variables → Actions → **Variables** (the
      `production` environment): add `NUXT_PUBLIC_TURNSTILE_SITE_KEY`. The site
      key is public.
   3. `npx wrangler secret put TURNSTILE_SECRET_KEY --config workers/digital-twin/wrangler.toml`
   4. Redeploy: push to `main`, which rebuilds the site and the Worker.

   Set the Worker secret and the site key together. With only the secret, the
   form shows no check and every real submission is refused; with only the
   site key, the check shows but is not enforced. To test locally, use
   Cloudflare's always-pass test keys (`1x00000000000000000000AA` for the site
   key, `1x0000000000000000000000000000000AA` for the secret). The dev server
   route (`server/api/inquiry.post.ts`) skips the Turnstile check.

The chat is not behind Turnstile: a token works once, so it would need a new
check per message. It relies on layers 1, 4 and 5.

**Your email address.** `SiteEmail` builds the `mailto:` link in the browser,
and the prerendered HTML shows "Email via the form" instead, so scrapers that
read the HTML don't get the address. It is still in `llms.txt`,
`llms-full.txt`, `README.md`, `SECURITY.md`, the résumé files and the
JavaScript bundle, so this lowers harvesting without ending it.

### CORS

`workers/digital-twin/src/index.ts` holds an explicit origin allowlist. A new
domain, Pages host or preview pattern has to be added there, and **the Worker
redeployed**, before the browser will let that origin call the API. A site that
loads fine but whose chat fails is usually this.

## Custom domain

The site serves from the `caissaits.com` apex, not a repository subpath, so it
builds at the root: `NUXT_APP_BASE_URL=/`. `public/CNAME` carries the domain into
the build output, which is what GitHub Pages reads.

1. **DNS** — four `A` records for the apex pointing at GitHub Pages, plus `www`
   as a `CNAME` to `chesteragsamosam.github.io`. Take the current IP addresses
   from GitHub's ["Managing a custom domain"][gh-domain] page rather than from
   any copy here; they change rarely but they do change.
2. **Settings → Pages** — source **GitHub Actions**, custom domain
   `caissaits.com`. Enable **Enforce HTTPS** once the certificate issues, which
   can take a few minutes after DNS resolves.
3. **Worker CORS** — confirm the domain is in the allowlist above and the Worker
   has been redeployed since.

[gh-domain]: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site

### If the domain changes again

`NUXT_PUBLIC_SITE_URL` is the single source of truth for canonical URLs and the
JSON-LD graph, which derives its `@id`s from it. The places that need a hand:

- `public/CNAME`
- `NUXT_PUBLIC_SITE_URL` in `.github/workflows/deploy.yml`, and the fallback in
  `nuxt.config.ts`
- `public/sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt` — absolute
  URLs, not generated
- `SITE_URL` in `workers/digital-twin/wrangler.toml`
- the CORS allowlist in `workers/digital-twin/src/index.ts`

## Preview builds

`wrangler.jsonc` at the repository root is for Cloudflare Workers Builds serving
the static site as assets on branch builds. It is separate from the API Worker
and needs no secrets. Its `name` determines the preview hostname, which the
Worker's preview CORS pattern has to match.
