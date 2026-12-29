# calebmatsick.com

Personal website, blog, and links hub built with [SolidStart](https://start.solidjs.com/), [Tailwind CSS](https://tailwindcss.com/), and MDX, deployed on **Cloudflare Pages**.

---

## Multi-Project Cloudflare Architecture ($0/month)

To keep hosting at **$0/month** while isolating deployments, builds, and assets between your personal site and side projects like **Chartle**, run each project as its own Cloudflare project on its own subdomain:

| Project | Domain | Repository | Cloudflare Hosting |
| --- | --- | --- | --- |
| Personal Site & Blog | `calebmatsick.com` | This repo (`personal-website`) | Cloudflare Pages (Free) |
| Chartle | `chartle.calebmatsick.com` | Separate `chartle` repo | Cloudflare Pages or Workers Static Assets (Free) |

### Why Subdomains + Separate Projects?

- **$0/month on Cloudflare Free Tier**: Unlimited Cloudflare Pages sites and bandwidth, 500 builds/month, 100,000 Workers/Functions requests/day, and free Universal SSL covering `*.calebmatsick.com`.
- **Zero asset or route collisions**: Each app keeps `/` as its root path, so Vite/Nitro chunk paths (`/_build/assets/*`), `404` fallbacks, and `_routes.json` rules never collide.
- **Independent deploys**: Pushing a blog post never rebuilds or breaks Chartle, and vice versa.

---

## Deploying `calebmatsick.com` on Cloudflare Pages

1. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select this repository.
2. Configure the build settings:
   - **Framework preset**: `None` (or SolidStart)
   - **Build command**: `pnpm build`
   - **Build output directory**: `dist`
3. Add environment secrets under **Settings → Environment variables** (Production & Preview):
   - `RESEND_API_KEY` — Resend API key
   - `CONTACT_TO_EMAIL` — your private inbox address
   - `CONTACT_FROM_EMAIL` *(optional)* — defaults to `"Contact Form <contact@calebmatsick.com>"`
4. Under **Custom domains**, add `calebmatsick.com` (and optionally `www.calebmatsick.com`).

---

## Deploying Chartle (`chartle.calebmatsick.com`)

In your separate `chartle` repository:

1. Add a minimal `wrangler.json` (choose whichever fits your stack):

   **Option A — Cloudflare Pages** (if Chartle is a static SPA or full-stack framework):
   ```json
   {
     "name": "chartle",
     "compatibility_date": "2025-02-04",
     "pages_build_output_dir": "./dist"
   }
   ```

   **Option B — Cloudflare Workers with Static Assets** (great for Vite/static sites + optional API routes):
   ```json
   {
     "name": "chartle",
     "compatibility_date": "2025-02-04",
     "assets": {
       "directory": "./dist",
       "not_found_handling": "single-page-application"
     }
   }
   ```

2. Deploy it as a **separate** project in Cloudflare Dashboard (`name: "chartle"`).
3. In that project's **Custom domains** settings, add `chartle.calebmatsick.com`. Cloudflare automatically creates the proxied DNS CNAME and SSL certificate for `chartle.calebmatsick.com` without affecting `calebmatsick.com`.
4. Back in this repo, update the `chartle` entry in `src/data/projects.ts` (`status: "Live"` and `links: [{ label: "Play Chartle", url: "https://chartle.calebmatsick.com" }]`).

---

## Local Development

```bash
cp .env.example .env
pnpm install
pnpm dev
```

Preview the production Cloudflare Pages build locally:

```bash
pnpm build
npx wrangler pages dev dist/
```
