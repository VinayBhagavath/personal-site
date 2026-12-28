# Vinayak Bhagavath

One-page personal site built with Next.js and exported to GitHub Pages.
Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000).

## Editing

- [Site data](src/config.tsx) holds links, work history, and projects. Put images in `public/images` and use `withBasePath` for local URLs.
- [Introduction](src/components/header.tsx) and [homepage](src/app/page.tsx) contain the personal copy.
- [Recently watched](src/components/films.tsx) reads a snapshot of the public Letterboxd diary. Run `node scripts/update-films.mjs` to refresh the six covers locally. Pages refreshes them on deployment and daily at 12:27 UTC. A failed scheduled refresh leaves the previous deployment online. Code pushes can fall back to the checked-in snapshot.
- The footer uses three transparent AVIF sizes of an original San Francisco Bay panorama. Keep its natural aspect ratio and center the skyline on narrow screens.
- The headings use a Latin subset of Newsreader at weight 500, distributed under the [SIL Open Font License](src/fonts/OFL.txt). Body copy uses the system font.
- [Styles](src/app/globals.css) control the layout, colors, and typography.

## Deployment

Pushes to main run the [Pages workflow](.github/workflows/deploy.yml). It reads the site's URL and base path from GitHub Pages and publishes the static export in `out/`.

- `BASE_PATH=/personal-site npm run build` builds for the [project URL](https://vinaybhagavath.github.io/personal-site/).
- `SITE_URL=https://example.me npm run build` simulates a custom domain with the site at its root.

To switch domains, [verify ownership](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), add the domain in [Pages settings](https://github.com/VinayBhagavath/personal-site/settings/pages), then [configure DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Rerun the workflow after the URL changes. Enable HTTPS when GitHub makes it available.

The small hover map uses geographic data from [OpenFreeMap](https://openfreemap.org/), [OpenMapTiles](https://openmaptiles.org/), and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
