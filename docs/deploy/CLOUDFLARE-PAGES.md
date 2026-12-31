# Deploying DEEDZ to Cloudflare Pages

The web app (`apps/web`) is a Next.js static export (`output: 'export'` in
`next.config.ts`, `images.unoptimized: true`). There is no server runtime:
every route prerenders to `apps/web/out` and Cloudflare Pages serves the
files directly. Fonts, the GLB model, the Draco decoder and all images are
self-hosted, so the export needs no external requests.

## Cloudflare Pages project configuration

| Setting | Value |
| --- | --- |
| Repository | `Pooreffects/deedz` |
| Root directory | repository root (`/`) |
| Build command | `pnpm install --frozen-lockfile && pnpm --filter @deedz/web build` |
| Build output directory | `apps/web/out` |
| Production branch | `main` |
| Environment variables | `NODE_VERSION=26.15.0`, `PNPM_VERSION=10.29.2` |

Notes:

- The build command runs from the monorepo root so pnpm resolves the
  workspace; the filtered build runs `next build` in `apps/web`, which emits
  the static export to `apps/web/out` (`out/` is gitignored).
- `NODE_VERSION` matches the Node major used in CI (26); `PNPM_VERSION`
  matches the `packageManager` field in the root `package.json`. If the
  Cloudflare build image does not offer Node 26.15.0, use the closest
  available Node 26.x (Next.js 16.5 requires Node ≥ 20.9).

## Preview and production deployments

- **Production:** pushes/merges to `main` deploy automatically.
- **PR previews:** opening or updating a pull request against `main`
  produces a unique preview deployment URL for the branch. Previews are
  generated from the same build command and output directory.
- Direct navigation, reloads and the branded 404 work because the export
  contains one HTML file per route plus `404.html`, which Pages serves with
  a real HTTP 404 for unmatched paths.

## First deployment (manual)

1. In the Cloudflare dashboard, create a Pages project and connect the
   `Pooreffects/deedz` repository.
2. Enter the configuration from the table above (root directory, build
   command, output directory, environment variables) and save.
3. Trigger the first deployment (automatic on connect, or **Create
   deployment**). Confirm `/`, `/about`, `/services` and `/playground`
   load, the creature scene renders on `/about`, and an unknown URL shows
   the branded 404 with HTTP 404.
4. No secrets or tokens are required for the build itself; do not add any
   to this document or the repository.

## Rollback

In the Pages project → **Deployments**, select the previous successful
production deployment and choose **Rollback**. Pages re-points production
to that deployment immediately; no rebuild is needed. (For a code-level
revert instead, revert the offending merge on `main` and push — a new
production deployment is built from the reverted tree.)

## Custom domain (future)

Once the DEEDZ domain is purchased: in the Pages project → **Custom
domains**, attach the domain (and `www` if desired). If DNS is also on
Cloudflare, the required CNAME/TXT records are created automatically;
otherwise add the CNAME target Pages provides at your registrar and wait
for the certificate to provision. After attaching a domain, set
`metadataBase` (and canonical/Open Graph URLs) in `apps/web/src/app/layout.tsx`
so absolute URLs resolve correctly — this is intentionally deferred until
the domain exists.
