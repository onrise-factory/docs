# ONRISE Factory Docs

Fumadocs site exported as static assets.

## Local development

```sh
pnpm install
pnpm dev
```

## Build

```sh
pnpm run build
```

The result is in `out/`. Run `pnpm run typecheck` and `pnpm run lint` for checks.

## Content

Edit `content/docs/*.mdx`. `content/docs/meta.json` controls sidebar order. `index.mdx` maps to `/docs`; `getting-started.mdx` maps to `/docs/getting-started`.

## One-time Cloudflare setup

In the Cloudflare dashboard, open **Workers & Pages** and import `onrise-factory/docs` via **Workers Builds**. Set the Worker name to `docs` to match `wrangler.jsonc`. Set the build command to `pnpm run build`; the Worker serves `./out` as static assets. Optionally attach a custom domain such as a `docs.` subdomain.
PR builds deploy previews via `wrangler preview`, which requires the `previews` block in `wrangler.jsonc`.
