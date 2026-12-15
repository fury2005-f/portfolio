# Deploying Zenith to bharths.in (Hostinger)

This is a **static site** (Vite + React). The build output in `dist/` is plain
HTML/CSS/JS/assets — no Node server needed. Hostinger shared hosting serves it directly.

> I can't push to your Hostinger account from here (no access to your login).
> Everything below is a copy-paste checklist, and `zenith-dist.zip` is the ready-to-upload build.

---

## What you upload

`zenith-dist.zip` = the contents of `dist/` (including `.htaccess`).
It must be extracted so that `index.html` sits at the **root of your domain's folder**,
i.e. `public_html/index.html`, not `public_html/dist/index.html`.

---

## Option A — hPanel File Manager (no extra tools)

1. Hostinger **hPanel → Websites → bharths.in → File Manager**.
2. Open `public_html/`. If it has leftover files (default `index.html`, etc.), select all and delete.
3. **Upload** `zenith-dist.zip` into `public_html/`.
4. Right-click the zip → **Extract** → extract into the current folder (`public_html`).
5. Delete `zenith-dist.zip` afterwards.
6. Confirm `public_html/index.html`, `public_html/assets/`, `public_html/.htaccess` exist.
   - If File Manager hides dotfiles, enable "Show hidden files" (gear icon) and check `.htaccess` is there.
     If it's missing, upload `dist/.htaccess` manually.
7. Visit **https://bharths.in** (hard-refresh / try incognito to dodge cache).

## Option B — FTP (FileZilla)

1. hPanel → **Files → FTP Accounts**, note host / username / set password.
2. Connect in FileZilla, go to `public_html/`, clear it.
3. Upload **the contents of the local `dist/` folder** (not the folder itself) — all files + `.htaccess`.
4. Visit https://bharths.in.

## Option C — Git auto-deploy (hPanel → Advanced → GIT)

Only works if you push this repo to GitHub/GitLab first, and your plan supports it.
Hostinger clones the repo but **does not run `npm build`** on shared hosting, so you'd
commit the built `dist/` too, or use a small build step. Option A is simpler for now.

---

## SSL / HTTPS

- hPanel → **Security → SSL** → install the free certificate for `bharths.in` if not already active.
- The included `.htaccess` force-redirects http → https once the cert is live.
  (If you open the site before SSL is issued, you'll get a warning — that's expected until the cert installs.)

## DNS

- If the domain and the hosting plan are in the **same** Hostinger account and the plan is
  already linked to `bharths.in` (hPanel shows it under "Websites"), DNS is already correct.
- If not: hPanel → **Domains → bharths.in → DNS / Nameservers** → point nameservers to
  `ns1.dns-parking.com` / `ns2.dns-parking.com`, then attach the domain to the hosting plan.
  Propagation can take up to a few hours.

---

## The contact form (EmailJS) — currently inactive

`src/sections/Contact.jsx` sends mail via EmailJS using build-time env vars that are **not set**,
so in this build the form UI works but submitting does nothing useful.

To enable it:
1. Create a free account at https://emailjs.com, add an email service + a template.
2. In the project root, copy `.env.example` to `.env` and fill in:
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxx
   ```
3. `npm run build` again, and re-upload `dist/`.

Until then, people can still reach you via the GitHub / LinkedIn / Gmail links in the footer
and the "Copy Email Address" button.

---

## Rebuilding later

```bash
npm install      # first time only
npm run build    # regenerates dist/
```
Then re-upload `dist/` (Option A/B). The JS/CSS filenames are content-hashed, so browsers
pick up changes automatically; `index.html` is served with no-cache by the `.htaccess`.
