# Deploying AI Labs to GoDaddy cPanel

The site is a static React/Vite build. Its Express API serves the RSS news feed
and newsletter subscriptions. The PHP news and subscription handlers are not
used.

## 1. Prepare the domains

Use the main domain for the website and an API subdomain such as
`api.ai-labs.technology` for Node. In cPanel, point the API subdomain to the
Node application and enable HTTPS for both domains. GoDaddy plans differ; if
**Setup Node.js App** is unavailable, contact GoDaddy about Node.js support for
the hosting plan.

## 2. Build and upload the website

On your computer, open PowerShell in the project directory and run:

```powershell
npm install
npm run build
```

Upload the **contents** of `dist/` to the main domain's document root (usually
`public_html/`), including `.htaccess`, `assets/`, and `brand/`. Do not upload
the `dist/` directory itself as a nested folder.

The production build uses `https://api.ai-labs.technology` by default. If your
API has a different URL, set it before building and upload the new `dist/`:

```powershell
$env:VITE_API_BASE_URL = "https://your-api-domain.example"
npm run build
Remove-Item Env:VITE_API_BASE_URL
```

## 3. Upload the Node application and its data files

Create this layout under your cPanel home directory, outside `public_html`:

```text
/home/CPANEL_USER/
  ai-labs/
    data/
      .htaccess
    backend/
      server.js
      package.json
      package-lock.json
      data/
        starterNews.json
      config/
      controllers/
      middleware/
      routes/
      services/
  ailabs-private/
```

Upload [backend-node-deploy-v3.zip](./backend-node-deploy-v3.zip) to
`/home/CPANEL_USER/ai-labs/backend/` using cPanel File Manager, then extract it
in that same directory. The archive has `server.js` at its root, so after
extraction it should be at
`/home/CPANEL_USER/ai-labs/backend/server.js`—not in a nested `backend/`
folder. It includes the routes, services, dependencies manifest, and
`data/starterNews.json`; it excludes `node_modules` and `.env`.

Also upload `data/.htaccess` to
`/home/CPANEL_USER/ai-labs/data/`. The Node news service reads its starter
headlines from the backend directory and writes its refresh cache into
`data/`; it does not depend on a root-level `news.json` being uploaded.

Create `ailabs-private/` for newsletter sign-ups. Ensure the Node application
user can write to it; permissions of `750` are a reasonable starting point.
Keep this directory outside `public_html`. Do not upload `node_modules/` or a
local `.env` file.

## 4. Configure the Node.js application

In **Setup Node.js App**, create an application with:

- **Node.js version:** 20 or newer
- **Application mode:** Production
- **Application root:** `ai-labs/backend`
- **Application URL:** the API subdomain
- **Application startup file:** `server.js`

Run **NPM Install** from the application page (or run `npm install` in its
virtual-environment terminal). Let cPanel provide the application port; do not
set a fixed public port.

Add these application environment variables in cPanel. Replace
`CPANEL_USER` with your cPanel account name:

| Variable | Value |
| --- | --- |
| `CORS_ORIGIN` | `https://ai-labs.technology,https://www.ai-labs.technology` |
| `CONTACT_TO` | Mailbox for website enquiries and subscription notifications |
| `RESEND_API_KEY` | Secret API key from Resend |
| `RESEND_FROM` | A sender address verified with Resend |
| `NEWSLETTER_DATA_DIR` | `/home/CPANEL_USER/ailabs-private` |
| `NEWS_CACHE_FILE` | `/home/CPANEL_USER/ai-labs/data/news-cache.json` |

Set `CORS_ORIGIN` to the exact website origins, with no trailing slash. Keep
the Resend key only in the Node application's environment variables, never in
Vite variables or under `public_html`.

## 5. Restart and verify

Restart the application in **Setup Node.js App** after uploading backend files
or changing environment variables. Check these URLs:

- `https://api.ai-labs.technology/api/health` — should return
  `{"status":"ok"}`.
- `https://api.ai-labs.technology/api/news` — should return JSON headlines.
- `https://api.ai-labs.technology/api/news?debug=1` — shows the latest feed
  status and number of stories.

The Node service refreshes the configured RSS feeds hourly and keeps the last
available headlines if feeds are temporarily unavailable. The website checks
the API every 30 minutes. Review the Node application logs if the debug
endpoint reports feed failures.

Submit the newsletter form on the live site to verify subscriptions. New
sign-ups are saved to `subscribers.csv` in the private directory and trigger
an admin notification through Resend. Duplicate addresses are not added
again. This stores subscribers and sends a notification; it does not send
newsletter campaigns. Connect a mailing-list provider separately if you want
automated campaign delivery.

## Troubleshooting

- **Application does not start:** confirm the application root contains
  `server.js` and `package.json`, run NPM Install, use Node 20+, and inspect
  the cPanel application logs.
- **Website cannot reach the API:** verify DNS and HTTPS for the API subdomain,
  the cPanel application URL, and `CORS_ORIGIN`. If you change the API URL,
  rebuild and re-upload `dist/`.
- **News does not change immediately:** the API refreshes hourly and filters
  old or unrelated stories. Check `/api/news?debug=1` and the Node logs.
- **`/api/health` works but `/api/news` returns 404:** extract the deployment
  ZIP into the configured application root, confirm `server.js` is directly
  in that directory and `routes/newsRoutes.js` exists, then run NPM Install
  and restart the Node application.
- **Opening `/api/subscribe` in a browser shows an error:** browsers send GET
  requests when opening a URL. Newsletter sign-ups require POST; test by
  submitting the website form instead.
- **News cache cannot be written:** confirm the parent directory of
  `NEWS_CACHE_FILE` exists and is writable by the Node application user.
- **Subscription is saved but no notification arrives:** check `CONTACT_TO`,
  `RESEND_API_KEY`, and `RESEND_FROM`, and verify the sender domain with Resend.
- **Sign-ups cannot be saved:** confirm `NEWSLETTER_DATA_DIR` exists and is
  writable by the Node application user. If it is unavailable, the API tries
  the   private `ailabs-private/` directory, the backend's `data/newsletter/`
  directory, and then the protected `ai-labs/data/` directory. Confirm at
  least one location is writable and restart the app.




