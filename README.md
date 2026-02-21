# 75 Hard Tracker (PWA)

Mobile-first Progressive Web App to track daily 75 Hard tasks. Works offline; data stays in your browser (localStorage). Add to home screen on iOS/Android for app-like access.

## Features

- **Today**: Default tasks (2 workouts, 1 gal water, diet, read 10 pages, progress photo) + add custom goals for today / this week / rest of challenge
- **Progress photo**: Camera or gallery, stored locally, tap to view full size
- **Calendar**: Minimal month view with tick marks (✓ = all done, ◦ = some progress)
- **Day counter**: Optional “Day X of 75” when you set a challenge start date
- **Offline**: No server; one-time load, then works without internet

## Run locally

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

**Step-by-step:** see **[DEPLOY.md](./DEPLOY.md)** for creating the repo, pushing code, enabling Pages, and adding the app to your home screen.

The project is set up for a repo named `75_hard`; the site will be at `https://<username>.github.io/75_hard/`. Pushing to `main` triggers an automatic build and deploy.

---

- **GitHub Pages (repo site)** _(already configured)_  
  If the site URL is `https://<user>.github.io/75_hard/`, set in `vite.config.ts`:

  ```ts
  base: '/75_hard/',
  ```

  Then enable GitHub Pages for this repo (Settings → Pages → source: main branch, folder: root or `dist` if you deploy the built folder via a separate branch/action).

- **GitHub Pages (user site)**  
  If the site is `https://<user>.github.io/`, keep `base: './'` and deploy the contents of `dist` to the root.

After deploy, open the site on your phone and use “Add to Home Screen” (iOS Safari: Share → Add to Home Screen) to install the PWA.

## Tech

- Vite + React + TypeScript
- Tailwind CSS (pastel maroon/sage theme)
- vite-plugin-pwa (service worker, manifest)
