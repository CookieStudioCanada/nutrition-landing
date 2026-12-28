# Nutrition Landing Page

Marketing site for the **Nutrition** iOS app by Cookie Technologies Canada.

## Live site

**https://calories-c2314.web.app**

French: **https://calories-c2314.web.app/?lang=fr**

## Features

- Bilingual EN/FR (Canada) with browser detection and manual toggle
- Locale-aware links (`?lang=fr`) shared across all pages
- Legal pages: Privacy Policy, Terms of Service, Help Center
- App Store badge (coming soon) and email waitlist signup

## Local preview

```bash
python3 -m http.server 8080
```

Open http://localhost:8080

## Deployment

Hosting is on [Firebase](https://console.firebase.google.com/) project **calories-c2314**. Deploy from your machine with the Firebase CLI (no GitHub Actions).

1. Log in once:

```bash
npx firebase-tools login
```

2. Deploy the site root to the `live` channel:

```bash
npx firebase-tools deploy --only hosting --project calories-c2314
```

Config lives in `firebase.json` and `.firebaserc` at the repo root.