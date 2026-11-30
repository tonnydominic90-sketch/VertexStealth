# Accounts, admin panel and direct download: setup

## 1. Direct download (managed from the admin page)
The Download button links straight to the installer on GitHub, so the download just starts. The link built into the site is
`https://github.com/tonnydominic90-sketch/VertexStealth-Release/releases/download/0.2.1/VertexStealth-Setup-0.2.1.exe`.

For every new release you do NOT need to redeploy the website:
1. Run `supabase/site-admin.sql` (or `sql/07-site-settings.sql`) once.
2. Publish the new release on GitHub with the installer attached (`npm run release:github` in the app).
3. Open the admin panel > **Releases** > **Detect latest from GitHub** (or paste the link), check the version, then **Save and publish**.
The server checks that GitHub really has the file before saving. The site picks up the new link within about a minute.
Only links inside `tonnydominic90-sketch/VertexStealth-Release` ending in `.exe` are accepted.

## 2. Website sign-in (same accounts as the app)
1. In `site.config.json` set `supabase.anonKey` to your project's **anon** key (it is public; the desktop app already contains it), or set `SUPABASE_ANON_KEY` in Vercel.
2. Supabase > Authentication > URL Configuration > **Redirect URLs**: add
   `https://www.vertexstealth.top/login`, `https://www.vertexstealth.top/account`.
3. Pages: `/login`, `/signup`, `/forgot`, `/account`. Password reset and email-confirmation links return to the site.
4. Sign-ups made on the website do not carry a device id. If your database trigger refuses sign-ups without one, the page shows the database's message; tell me and I will adjust.

## 3. Admin panel (private address)
Only accounts with `profiles.is_admin = true` can open it (your admin account already has this). Everything runs through `/api/admin`, which checks the caller's login and admin flag on the server and uses the service role key, which never reaches the browser.

1. Supabase > SQL Editor: run `supabase/site-admin.sql` (new tables only; no existing table is changed).
2. Vercel > Settings > Environment Variables: add everything in `.env.example`. Redeploy.
3. Email (Brevo): see `SETUP-EMAIL-GOOGLE.md` (verify your sender, create an API key, set `BREVO_API_KEY` and `EMAIL_FROM`).
4. Open the admin panel > **Setup check** and fix anything marked with a cross. If a profile column name differs from your schema, edit `api/_lib/schema-map.json`.

### What the panel does
- **Overview:** users, new accounts, active users, plan counts, page views, top pages/referrers/devices.
- **Users:** search and filter; Suspend (temporary or until lifted; blocks sign-in everywhere), Ban (permanent; also flags the account and its devices), Make/Remove admin, Upgrade (monthly, yearly, custom days, remove plan). Every action is written to the audit log. You cannot act on your own account, and you cannot suspend or ban another admin without demoting them first.
- **Locations:** country of website visitors and of users. Only the country/region/city from Vercel's edge is stored, never the IP address.
- **Communication:** 12 templates (welcome, trial ending, trial ended, pricing change, maintenance, security, terms update, support follow-up, product update, new feature, re-engagement, blank). Send to all users, a segment, or hand-picked users; test send to yourself; type SEND to confirm. Banned, suspended and unconfirmed accounts are skipped. "Product news" emails carry an unsubscribe link and skip anyone who unsubscribed; "service" emails (security, billing, legal, maintenance) do not.

### Locations for app users (optional)
The website records a location when someone signs in on the site. To also learn where app users are, the app can call once on launch (main process):

    fetch('https://www.vertexstealth.top/api/track', {method:'POST', headers:{'Content-Type':'application/json', Authorization:'Bearer ' + session.access_token}, body: JSON.stringify({event:'app_launch', version: app.getVersion(), path:'/app'})}).catch(()=>{});

## 4. Before you go live
- The Privacy Policy does not yet mention website analytics (country-level page views), the admin email centre or unsubscribe records. Add a short paragraph and bump `LEGAL_VERSION`.
- Send "product news" only to people who would expect it; service notices (price changes need 30 days' notice, terms changes 14 days under your Terms) are fine for everyone.
- Keep `SUPABASE_SERVICE_ROLE_KEY` and `BREVO_API_KEY` only in Vercel. If either leaks, rotate it immediately.
- Run `node scripts/test-api.js` after changing anything in `/api`.

## Rate limiting and analytics origins

1. In the Supabase SQL editor, run `supabase/rate-limits.sql` once. Until you do, rate limiting is skipped (nobody is blocked).
2. Limits: `/api/admin` allows 120 requests per minute per visitor, `/api/unsub` allows 20 per minute. Past that the API answers 429 with a `Retry-After` header. Visitors are counted by a salted hash of their address, never the address itself.
3. Optional Vercel environment variable `RATE_LIMIT_SALT` (any long random text). If it is not set, `UNSUB_SECRET` or the service key is used.
4. `/api/track` now accepts browser requests only from your own site (`SITE_URL`, with and without `www`), the desktop app window, and requests with no Origin header. To allow another site, such as a Vercel preview URL, set `TRACK_ALLOWED_ORIGINS` to a comma separated list, for example `https://my-preview.vercel.app`.

## Private admin address and admin sign-in
- The admin panel is no longer at `/admin` (that address now shows the normal 404 page). Its private address is `adminPath` in `site.config.json` (currently `/vx-c9644dbbde18`). To change it, edit `adminPath` and the `source` of the admin header in `vercel.json`, or set the `ADMIN_PATH` environment variable in Vercel (same value for build and runtime), then redeploy. Use letters, numbers, hyphens and underscores only.
- Admins never need to type the address. When an admin signs in, the site detects it (profile `is_admin` plus a server check in `/api/admin`, action `me`) and shows **Open the admin panel** or **Stay on the website**. An **Admin** link also appears in the menu on every page, and an **Admin panel** button on the account page. Other visitors never see the address.
- A hidden address only reduces noise. The real protection is that every `/api/admin` call checks the admin flag on the server.
