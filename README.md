<p align="center">
  <img src="https://raw.githubusercontent.com/TauJamesMarake/mas-auto/main/assets/logo/android-chrome-512x512.png" alt="MAS Auto Logo" width="128">
  <br><br>
  <img alt="Stars" src="https://img.shields.io/github/stars/TauJamesMarake/mas-auto?style=social&logo=github">
  <img alt="Forks" src="https://img.shields.io/github/forks/TauJamesMarake/mas-auto?style=social&logo=github">
  <img alt="License" src="https://img.shields.io/badge/License-All%20Rights%20Reserved-black?style=flat">
  <img alt="Tech Stack" src="https://img.shields.io/badge/Tech-HTML%20CSS%20JS%20PHP%20MySQL-%23C8102E?style=flat&logo=html5">
</p>

# 🚗 MAS Auto — Ride With Confidence

Professional automotive workshop website for MAS Auto, Polokwane, South Africa.

---

## 📋 Overview

| | |
|---|---|
| **Business** | MAS Auto |
| **Location** | Polokwane Space Park, 22 Doloriet Street, Ladanna |
| **Phone** | 060 756 0744 |
| **Hours** | Mon–Fri 08:00–17:30 · Sat 08:00–13:00 |
| **Stack** | HTML · CSS · Vanilla JS · PHP · MySQL |
| **Hosting** | HostAfrica (Apache, shared hosting) |
| **Email** | PHPMailer + Resend SMTP |

---

## 📚 Table of Contents
- [Overview](#📋-overview)
- [Quick Start](#🚀-quick-start)
- [Features](#✨-features)
- [Project Structure](#📁-project-structure)
- [Security Measures](#🔒-security-measures)
- [Deployment](#🚀-deployment)
- [Design Tokens](#🎨-design-tokens)
- [Demo](#👀-demo)
- [License](#📄-license)

## 🚀 Quick Start
**Local preview:** Just open `index.html` in your browser (static assets work, forms need server).

**Full stack:**
1. Install XAMPP/WAMP.
2. Import `api/schema.sql` to MySQL.
3. Copy `.env.example` → `.env` with your DB/SMTP creds.
4. `composer install` in root.
5. Start Apache/MySQL, visit `localhost/index.html`.

## ✨ Features
- ✅ Responsive mobile-first design.
- 🔐 Secure API endpoints (rate limiting, honeypot, validation).
- 🖼️ Filterable gallery + lightbox.
- ⚡ Smooth JS animations (counters, reveals, nav).
- 📧 PHPMailer + Resend for reliable emails.
- 🔍 SEO optimized (sitemap, robots.txt, Open Graph).
- 📱 PWA ready (manifest, favicons).

---

## 📁 Project Structure

```
mas-auto/                          ← Git repo root
│
├── .gitignore                     ← Excludes .env, vendor/, logs
├── .env.example                   ← Credential template (commit this, not .env)
├── .htaccess                      ← HTTPS redirect, security headers, Gzip, caching
├── robots.txt                     ← Search engine crawl rules
├── sitemap.xml                    ← SEO sitemap
├── README.md
│
├── index.html                     ← Homepage
│
├── pages/
│   ├── about.html                 ← Workshop story, team, brand logos
│   ├── services.html              ← All 6 services with scroll anchors
│   ├── gallery.html               ← Filterable image grid + lightbox
│   └── contact.html               ← Contact form + booking form + map
│
├── css/
│   ├── global.css                 ← CSS variables, navbar, footer, animations
│   ├── home.css                   ← Hero, counter, marquee, service cards
│   ├── about.css                  ← Story, pillars, stats, team
│   ├── services.css               ← Service detail layout, nav strip
│   ├── gallery.css                ← Filter, grid, lightbox
│   └── contact.css                ← Contact strip, forms, map, booking
│
├── js/
│   ├── global.js                  ← Hamburger nav, scroll-shrink, scroll-reveal, toast
│   ├── gallery.js                 ← Filter logic, lightbox, keyboard nav
│   └── contact.js                 ← Form validation, POST to PHP, WhatsApp fallback
│
├── assets/
│   ├── logo/
│   │   ├── mas-logo.svg           ← Primary logo (SVG)
│   │   ├── mas-logo-dark.png      ← For light backgrounds
│   │   └── favicon.ico            ← Browser tab icon
│   └── images/
│       ├── hero-bg.jpg            ← Homepage hero background
│       ├── og-image.jpg           ← Social share preview (1200×630px)
│       ├── workshop/              ← Gallery: workshop shots
│       ├── engine/                ← Gallery: engine work
│       ├── audio/                 ← Gallery: sound system installs
│       └── team/                  ← About page: staff photos
│
└── api/
    ├── .htaccess                  ← Blocks direct access to db.php, mailer.php, schema.sql
    ├── db.php                     ← MySQL connection via .env (singleton)
    ├── mailer.php                 ← PHPMailer + Resend SMTP (3 email functions)
    ├── booking.php                ← POST endpoint: CORS, rate limit, honeypot, whitelist
    ├── contact.php                ← POST endpoint: CORS, rate limit, spam filter
    └── schema.sql                 ← Run once in phpMyAdmin to create tables
```

> **Note:** `.env` and `vendor/` live **above** `public_html` on the server — they are never committed to Git and never web-accessible.

---

## 🔒 Security Measures

| Layer | Implementation |
|---|---|
| Credentials | `.env` above web root, loaded via `vlucas/phpdotenv` |
| CORS | Locked to `SITE_URL` domain only — no wildcard |
| Rate limiting | 5 bookings / 10 messages per IP per hour (MySQL-based) |
| Honeypot | Hidden `website` field — bots fill it, real users don't |
| Input validation | Server-side: length limits, regex, date checks, email validation |
| Service whitelist | Only the 7 defined services are accepted |
| Spam filter | Keyword filter + URL count limit on contact messages |
| SQL injection | Prepared statements throughout — no string concatenation |
| File access | `.htaccess` blocks `db.php`, `mailer.php`, `schema.sql` from browser |
| HTTPS | Root `.htaccess` forces 301 redirect on all HTTP traffic |
| Security headers | `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` |

---

## 🚀 Deployment

### First-time setup on HostAfrica

```bash
# 1. SSH into server or use cPanel Terminal
# 2. Navigate above public_html
cd ~

# 3. Create .env from example
cp public_html/.env.example .env
nano .env   # fill in real credentials

# 4. Install Composer dependencies
cd ~/public_html
composer require vlucas/phpdotenv phpmailer/phpmailer

# 5. Run schema.sql
# cPanel → phpMyAdmin → select database → SQL tab → paste schema.sql → Go
```

### Pushing updates

```bash
git add .
git commit -m "Your message"
git push origin main
# Then pull on server: git pull origin main
```

### What NEVER goes to GitHub
- `.env` (real credentials)
- `vendor/` (Composer packages — regenerated with `composer install`)

---

## 🎨 Design Tokens

| Token | Value |
|---|---|
| Primary red | `#C8102E` |
| Background | `#080808` |
| Card | `#141414` |
| Silver | `#B0B0B0` |
| Heading font | Barlow Condensed |
| Body font | Exo 2 |

## 👀 Demo
![MAS Auto Demo](https://raw.githubusercontent.com/TauJamesMarake/mas-auto/main/assets/images/og-image.jpg)

**Live Preview:** [GitHub Pages](https://taujamesmarake.github.io/mas-auto/) *(or your Vercel/Netlify deploy)*

---

## 📄 License

All rights reserved. © 2024 MAS Auto  
Developed by Tau J. Marake