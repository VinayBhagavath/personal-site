# Personal Site

A minimal personal portfolio built with Next.js 14, Tailwind CSS, and shadcn/ui.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customize

Edit `src/config.tsx` to update your name, bio, location, social links, work experience, projects, and blogs.

## Publish to GitHub & deploy on GitHub Pages

### 1. Create a GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `personal-site` (or any name — your URL will be `https://<username>.github.io/<repo-name>/`)
3. Do **not** initialize with a README (you already have one)
4. Click **Create repository**

### 2. Push your code

From this folder in your terminal:

```bash
cd /Users/vinayb/Repos/personal-site

git init
git add .
git commit -m "Initial commit: personal site"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/personal-site.git
git push -u origin main
```

Replace `<YOUR_USERNAME>` with your GitHub username (e.g. `VinayBhagavath`).

### 3. Enable GitHub Pages

1. On GitHub, open your repo → **Settings** → **Pages**
2. Under **Build and deployment** → **Source**, choose **GitHub Actions**
3. Push to `main` (or run the workflow manually under **Actions** → **Deploy to GitHub Pages** → **Run workflow**)

After the workflow finishes (~1–2 min), your site will be live at:

**https://\<username\>.github.io/personal-site/**

### 4. Update your site URL in config

In `src/config.tsx`, set `siteUrl` to your GitHub Pages URL:

```ts
siteUrl: 'https://vinaybhagavath.github.io/personal-site',
```

Commit and push again to redeploy.

### Optional: root domain site (`username.github.io`)

If you create a repo named **exactly** `yourusername.github.io`, the site is served at `https://yourusername.github.io/` (no `/personal-site` path). The deploy workflow handles this automatically.

### Local dev vs production

- `npm run dev` — normal local URLs (no base path)
- `BASE_PATH=/personal-site npm run build` — matches GitHub Pages output in the `out/` folder
