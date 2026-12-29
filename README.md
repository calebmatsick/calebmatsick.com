# calebmatsick.com

Personal site, blog, and links hub built with SolidStart, Tailwind CSS, and MDX.

## Architecture
- **Blog**: MDX posts in `src/routes/(personal-site)/blog/*.mdx`, indexed at build time by a Vite plugin in `app.config.ts` into `src/data/posts.json`.
- **Projects & media**: Managed in `src/data/projects.ts` and surfaced on Home and `/links`.
- **Contact API**: `src/routes/api/contact.ts` validates submissions and sends email via Resend's REST API.

## Design Decisions
- **Minimal dependencies**: Inline SVG icons and native `fetch` instead of icon/email SDKs.
- **Cohesive dark theme**: Forest green (`#2d5a3d`), warm beige (`#e0d3c5`), frosted-stone cards, and `Lora` / `Inter` / `JetBrains Mono`.
- **No duplicate pages**: `/links` is the single hub for socials and side projects; `/contact` is a private inbox form (honeypot + timing check, email kept strictly in server env vars).

## Deployment
- **Cloudflare Pages (Git-connected, $0/mo)**: Builds automatically on push via `pnpm build` → `dist/`. Runtime versions (`NODE_VERSION=26`, `PNPM_VERSION=9.15.9`) are pinned in `wrangler.json`, `.node-version`, and `package.json`.
- **Secrets** (never committed to `wrangler.json`): Set via `npx wrangler pages secret put <KEY> --project-name=personal-website` for `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and optional `CONTACT_FROM_EMAIL`.
- **Side projects**: Deployed as separate Cloudflare projects on subdomains (e.g. `chartle.calebmatsick.com`) to stay free and avoid route, asset, or deploy conflicts.

## Local Dev
```bash
cp .env.example .env
pnpm install
pnpm dev
```
