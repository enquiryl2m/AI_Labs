# AI Labs

A responsive React and TypeScript website built with Vite. Contact enquiries
are handled by the Express API in `backend/` and delivered through the Resend
REST API over HTTPS. The API does not store submissions in a database.

## Local development

Install the frontend dependencies and the backend dependencies, then run both
servers:

```sh
npm ci
npm --prefix backend install
npm run dev
```

The API listens on port 3001 for local development and the Vite server proxies
`/api` requests to it. Copy `backend/.env.example` to `backend/.env`, then set
`RESEND_API_KEY` and `CONTACT_TO` before testing successful email delivery. Build and
lint the frontend with:

```sh
npm run build
npm run lint
```

## Resend and environment configuration

Set these variables in `backend/.env` locally and in the cPanel Node.js
application environment in production:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Secret API key from Resend |
| `RESEND_FROM` | Sender identity; defaults to `AI Labs Website <onboarding@resend.dev>` |
| `CONTACT_TO` | Address that receives enquiries |
| `CORS_ORIGIN` | Comma-separated exact allowed website origins |

For production, configure `RESEND_FROM` with a sender on a domain verified in
Resend. Never put the Resend API key in frontend variables or the website
document root. The frontend uses the Vite `/api` proxy during local development.
Production builds default to `https://api.ai-labs.technology`; set
`VITE_API_BASE_URL` before building only when overriding that API origin.

## GoDaddy cPanel deployment

1. In cPanel, open **Setup Node.js App** and create an application using a
   supported Node.js version (Node.js 20 or newer), **Production** mode, and
   the application root set to the uploaded `backend` directory.
2. Set the startup file to `server.js`. Use the Node.js version and application
   URL/path assigned by cPanel; the app listens on `process.env.PORT`.
3. Upload the contents of `backend/` to the application root. Keep `.env` out
   of the public website document root.
4. Add the environment variables from `backend/.env.example` in the cPanel
   application's environment-variable section. Set `CORS_ORIGIN` to
   `https://ai-labs.technology` (plus any other exact website origin you use),
   and provide `RESEND_API_KEY`, `CONTACT_TO`, and a Resend-verified `RESEND_FROM`.
5. In cPanel, click **Run NPM Install** for the Node.js application, or open
   its virtual environment terminal and run `npm install` in the application
   root.
6. Make the API reachable at `https://api.ai-labs.technology` and set
   `CORS_ORIGIN` to the exact website origin. This project’s production build
   uses that API subdomain by default. A same-origin setup requires explicit
   `/api` routing from the website host to the Node application.
7. Build the React site with `npm run build` and deploy the contents of `dist/`
   to the website document root. For a same-origin setup, route `/api` to the
   Node application using the hosting configuration available for the account.
8. Click **Restart** in **Setup Node.js App** after changing files or
   environment variables.

Do not assume the API has a fixed public port. cPanel supplies the port through
`process.env.PORT`. If your cPanel plan cannot route the website's `/api` path
to the Node application, use the API subdomain above.

## Verify after deployment

Check that the application is running:

```sh
curl -i https://YOUR_API_HOST/api/health
```

An empty submission should return HTTP 400:

```sh
curl -i -X POST https://YOUR_API_HOST/api/submit-form \
  -H "Content-Type: application/json" \
  -d "{}"
```

Then submit an enquiry through the live form and confirm the success message
and email at `CONTACT_TO`. Check the browser network panel for a `201` response.
Email delivery failures return an error instead of reporting success. The API
validates the existing form fields, checks the honeypot, limits requests to
10 KB, and rate-limits submissions to five per client IP per 15 minutes.
