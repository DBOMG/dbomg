# DBO DevNotes — public frontend

This is the redesigned static frontend for `https://dbomg.github.io`.

## Design
A compact editorial documentation layout inspired by the supplied CoboDex reference: narrow icon rail, central article feed, right-side section navigation, restrained charcoal palette and muted gold accent.

## Architecture
- GitHub Pages: static public website only.
- FPS hosting: PHP API, MySQL, admin panel and authentication.
- Large video: separate media storage/CDN; do not commit video files to this repository.

GitHub Pages cannot execute PHP. Never place backend PHP, database credentials, or admin secrets in this repository.

## Configure API
Edit `assets/js/config.js` and set `apiBaseUrl` to the deployed HTTPS API base URL. The frontend expects:
- `GET /posts.php` -> `{ "data": [ ...published posts... ] }`
- `GET /post.php?slug=...` -> `{ "data": { ...post..., "content_html": "..." } }`

The API must allow CORS from `https://dbomg.github.io`.

## Publish
Create the repository `dbomg/dbomg.github.io`, push these files to the repository root on `main`, then enable GitHub Pages from `main` / root in Settings → Pages.
