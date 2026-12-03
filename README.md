# DBO DevNotes

Public documentation frontend for `https://dbomg.github.io`.

## Architecture

- **This repository:** static public frontend, deployed through GitHub Pages.
- **FPS hosting:** PHP API, MySQL database and private administration panel.
- **Media:** small images/GIFs may be stored on FPS; larger video should use separate media storage.

GitHub Pages does not execute PHP. Do not upload PHP backend files, database credentials, private configuration, or admin code into this repository.

## Local preview

Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## API connection

Edit `assets/js/config.js` and set `apiBaseUrl` to the HTTPS URL of the FPS-hosted API.

The public feed expects:

`GET /posts.php`

Example response:

```json
{
  "data": [
    {
      "title": "Example update",
      "slug": "example-update",
      "excerpt": "A short summary.",
      "category_slug": "development",
      "category_name": "Development",
      "published_at": "2026-12-03"
    }
  ]
}
```

The API must allow CORS requests from `https://dbomg.github.io`.

## Deployment

1. Create the GitHub repository `dbomg/dbomg.github.io`.
2. Push this frontend to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
5. Wait for the Pages deployment to complete.

The FPS backend is deployed separately. Never place PHP source or secrets in the GitHub Pages repository.
