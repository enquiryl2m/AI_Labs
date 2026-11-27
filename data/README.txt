Keep this folder's `.htaccess` file: it prevents files in this directory from
being opened directly from the web.

The Node.js `/api/news` endpoint stores its cached headlines here. The
newsletter endpoint uses `../ailabs-private/subscribers.csv` when writable
and falls back to this protected folder. Set `NEWSLETTER_DATA_DIR` in the
backend environment to choose a different private storage directory.
