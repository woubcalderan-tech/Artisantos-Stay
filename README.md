# Artisantos Stay

A bilingual direct-booking website prototype for Las Olas Grand 2010 in Rosarito, Baja California, Mexico.

## Local preview

From the repository root, run the preview server with Node.js.

~~~sh
node dev/preview.mjs 4185
~~~

Open [the root preview](http://127.0.0.1:4185/) or [the subdirectory preview](http://127.0.0.1:4185/artisantos-preview/). If the server is already running on port 4185, use the existing URLs. The site requires no dependency installation, build step, or backend.

## Architecture

- [website/](website/) contains the static homepage and seven dedicated routes. Each route has its own index.html. Shared CSS, navigation and translations live in website/assets/. The stay-core.js script supports the language switch, sample availability and prices, and demonstration interactions.
- [dev/](dev/) contains the local preview server, shared header/footer sync utility, and footer markup snippet. The sync utility writes to the dedicated pages when run.
- The private repository includes runtime images and source photo masters. The [B7.1 evaluation manifest](docs/evaluation-runtime-inventory.json) lists the 112 files for the static evaluation package. Paths are relative to website/. The manifest records byte counts and SHA-256 hashes of the frozen files. Preserve the directory paths and AVIF/WebP MIME types when packaging. Google Fonts supplies the two external font dependencies.

## Development status

The B7.1 homepage is frozen for evaluation. Dedicated routes remain available, with redesigns on hold until the homepage review. Rates, availability, and guest reviews are sample content. Checkout, contact, and review interactions operate in the browser without accepting payments, creating reservations, or sending messages.
