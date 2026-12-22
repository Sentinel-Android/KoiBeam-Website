# KoiBeam website

Explore the KoiBeam plan for Casting, Gaming and File Access between Windows and Android. See what the first interface preview includes.

Open `preview.html` for a standalone offline review. The site includes Home, Downloads, Get Started and Privacy. The release build also includes a custom error page, sitemap, robots file and advertising seller file.

## Local workflow

Use Node.js 22 or later. The website uses the built-in Node.js modules and needs no dependency installation.

| Command | Result |
| --- | --- |
| `npm run dev` | Serve the source at `http://127.0.0.1:5173` |
| `npm run check` | Check rendering, configuration, controls and navigation |
| `npm run preview:file` | Recreate the offline review |
| `npm run build` | Build for local testing without advertising |
| `npm run build:release` | Recreate the production directory |
| `npm run preview` | Serve the current production directory locally |

## Source

Edit the page templates in the project root. `content/connectivity.json` supplies the tabbed options. `styles.css` and `app.js` are shared across pages. `scripts/render.mjs` applies site settings and metadata. The Pages workflow publishes the generated `dist/` directory.

## Configuration

`site.config.json` sets the proposed address, store links, repository and publisher. Set `playPublished` when `androidPackage` points to the public listing. Enter the Windows listing ID in `microsoftProductId`. Set `repositoryPublic` once `repositoryUrl` is public. Until then the site links to the studio profile and store searches. Check the availability copy again if only one store is ready.

`siteUrl` takes priority over the build environment. Its current value is `https://koibeam.aditusan.dev`. The release build inserts the configured AdSense script into the home, setup and download pages. Keep `ads.txt` in sync with `publisherId`. Offline previews, the privacy page and the error page omit ads.

## Content

The first app build includes the launch screen, workspace and settings. The screen casting plan describes Casting, Gaming and File Access. The alpine display image illustrates the intended experience. No streaming session is active.

The screenshots show version 0.1.0. See `ASSETS.md` for details.
