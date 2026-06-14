# Deployment Guide — South Point Academy

This guide walks you through deploying the website to production. **Vercel** is
recommended (it's made by the Next.js team and has a generous free tier), but
any Node.js host works.

---

## Prerequisites

- A **Supabase** project with `supabase/schema.sql` already run (see `README.md`).
- Your three Supabase keys + your production site URL.
- The code pushed to a Git provider (GitHub / GitLab / Bitbucket).

---

## Option A — Deploy to Vercel (recommended)

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: South Point Academy website"
git branch -M main
git remote add origin https://github.com/<you>/south-point-academy.git
git push -u origin main
```

### 2. Import the project

1. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
2. Framework preset is auto-detected as **Next.js**. Leave build settings default
   (`npm run build`).

### 3. Add environment variables

In the Vercel import screen (or **Project → Settings → Environment Variables**),
add the following for the **Production** (and Preview) environments:

| Name | Value |
| ---- | ----- |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://YOUR-PROJECT.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | your service-role key (keep secret) |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` |

### 4. Deploy

Click **Deploy**. Vercel builds and hosts the site. Every push to `main`
re-deploys automatically.

### 5. Custom domain

**Project → Settings → Domains** → add your domain and follow the DNS
instructions. After it resolves, update `NEXT_PUBLIC_SITE_URL` to match and
redeploy so SEO/sitemap/OG URLs are correct.

---

## Option B — Self-host (VPS / Node server)

```bash
# On the server (Node 18.18+ recommended)
git clone <repo> && cd "South Point Academy"
npm ci
cp .env.example .env.local   # fill in values
npm run build
npm run start                # listens on port 3000
```

Run behind a reverse proxy (Nginx/Caddy) for HTTPS, and use a process manager
such as **pm2** to keep it alive:

```bash
npm i -g pm2
pm2 start "npm run start" --name spa-website
pm2 save
```

---

## Post-deployment checklist

- [ ] Visit the live site — pages load with your Supabase data.
- [ ] Sign in at `/admin/login` with the admin user you created in Supabase.
- [ ] Submit a test admission + contact message → confirm they appear in the dashboard.
- [ ] Upload a gallery image in the dashboard → confirm it appears on `/gallery`
      (requires the `media` storage bucket from `schema.sql`).
- [ ] Check `https://your-domain.com/sitemap.xml` and `/robots.txt`.
- [ ] Run [PageSpeed Insights](https://pagespeed.web.dev/) on the home page.
- [ ] Update `src/lib/constants.ts` with real phone, email, address, social links
      and map coordinates.

---

## Supabase Storage note

The `media` bucket is created by `schema.sql` and is **public-read**. Admin
uploads use the authenticated session and are restricted by storage RLS
policies. `next.config.mjs` already allows `*.supabase.co` image hosts.

---

## Troubleshooting

| Symptom | Fix |
| ------- | --- |
| Admin login says "backend not configured" | Env vars missing — add them and redeploy. |
| Images don't load | Confirm the host is allowed in `next.config.mjs` `images.remotePatterns`. |
| Uploads fail | Ensure `schema.sql` ran (creates the `media` bucket + storage policies). |
| Data not saving | Verify RLS policies from `schema.sql` were applied and you're signed in. |
| OG image not updating on socials | Social platforms cache — use their debuggers to re-scrape. |
