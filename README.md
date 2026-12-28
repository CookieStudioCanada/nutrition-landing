# Nutrition Landing Page

Marketing site for the **Nutrition** iOS app by Cookie Technologies Canada.

## Live site

**Firebase Hosting** (primary): **https://calories-c2314.web.app**

French: **https://calories-c2314.web.app/?lang=fr**

Pushes to `main` can auto-deploy when repo secrets are set (see [Deployment](#deployment)).

**GitHub Pages** (mirror):

**https://cookiestudiocanada.github.io/nutrition-landing/**

French: **https://cookiestudiocanada.github.io/nutrition-landing/?lang=fr**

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

### Firebase Hosting

1. Create or open a [Firebase](https://console.firebase.google.com/) project and enable **Hosting**.
2. In GitHub, add repository secrets (Settings → Secrets and variables → Actions):
   - `FIREBASE_PROJECT_ID` — your Firebase project ID (e.g. `…-c2314`).
   - `FIREBASE_SERVICE_ACCOUNT` — JSON from Firebase Console → Project settings → Service accounts → **Generate new private key** (role needs Firebase Hosting Admin).
3. Push to `main`. Workflow `.github/workflows/firebase-hosting.yml` deploys the site root to the `live` channel.

Manual deploy (after `firebase login` locally):

```bash
npx firebase-tools deploy --only hosting --project YOUR_PROJECT_ID
```

### GitHub Pages

Workflow `.github/workflows/pages.yml` deploys when changes are pushed to `main`. Ensure **Settings → Pages → Build and deployment** is set to **GitHub Actions**.
