# Deploying to Cloudflare Workers

This app is configured to deploy to **Cloudflare Workers** via the
[OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare). It serves its
synthetic demo dataset from bundled TypeScript seed modules, so **no database
binding is required** — the deploy is self-contained.

## One-time setup

1. Install dependencies (already done if you cloned and ran `npm install`):
   ```bash
   npm install
   ```
2. Authenticate Wrangler with your Cloudflare account (opens a browser):
   ```bash
   npx wrangler login
   ```

## Deploy

```bash
npm run deploy
```

This runs three steps for you:
1. `next build --webpack` — builds with **webpack** (OpenNext does not support
   Next.js 16's default Turbopack output).
2. `opennextjs-cloudflare build --skipNextBuild` — bundles the worker into
   `.open-next/worker.js`.
3. `opennextjs-cloudflare deploy` — uploads to Cloudflare.

On success Wrangler prints your live URL, e.g.
`https://brampton-hr-ai.<your-subdomain>.workers.dev`.

## Preview locally on the real runtime (optional)

```bash
npm run preview          # builds + serves the worker on http://localhost:8787
```

## Enabling live Claude responses (optional)

The HR Assistant works out of the box with grounded, cited fallback answers.
To use the real Anthropic Claude API, set the key as a Worker secret:

```bash
npx wrangler secret put ANTHROPIC_API_KEY
```

(`nodejs_compat` + the configured compatibility date expose it as
`process.env.ANTHROPIC_API_KEY` at runtime.)

## Custom domain

In the Cloudflare dashboard → Workers & Pages → your worker → **Settings →
Domains & Routes**, add a custom domain. Or add a `routes` entry to
`wrangler.jsonc`.

## Config files

- `wrangler.jsonc` — worker name, `nodejs_compat`, assets binding.
- `open-next.config.ts` — OpenNext adapter config (defaults).
- `next.config.ts` — `output: "standalone"` (required by OpenNext) + the dev
  bindings hook.

## Notes / troubleshooting

- **Build must use webpack.** This is wired into `npm run deploy`; don't run a
  plain Turbopack `next build` for the Cloudflare bundle.
- **`EPERM ... .open-next` on Windows:** a previous `npm run preview` left a
  `workerd` process holding the folder. Close it (or `Stop-Process -Name
  workerd -Force`) and retry.
- OpenNext prints a "not fully compatible with Windows" warning; the build still
  works. If you hit trouble, build from **WSL**.
