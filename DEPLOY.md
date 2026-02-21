# Deploy 75 Hard Tracker to GitHub Pages (step-by-step)

Your app is set up to build and deploy from the **main** branch. Follow these steps once to get it live.

---

## Step 1: Create a new repository on GitHub

1. Go to [github.com/new](https://github.com/new).
2. **Repository name:** `75_hard` (or any name; if you use a different name, you must change `base` in `vite.config.ts` to `'/your-repo-name/'`).
3. Leave it **Public**, **Add a README** unchecked (you already have files).
4. Click **Create repository**.

---

## Step 2: Initialize Git and push your code

In a terminal, from your project folder:

```bash
cd /Users/akshaya/Downloads/DevDays/75_hard

# Initialize Git (if not already)
git init

# Add all files
git add .

# First commit
git commit -m "75 Hard Tracker PWA - initial"

# Rename branch to main (if needed)
git branch -M main

# Add your GitHub repo as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/75_hard.git

# Push
git push -u origin main
```

If GitHub asks you to log in, use your credentials or a Personal Access Token.

---

## Step 3: Turn on GitHub Pages

1. On GitHub, open your repo **75_hard**.
2. Go to **Settings** → **Pages** (left sidebar).
3. Under **Build and deployment**:
   - **Source:** select **Deploy from a branch**. **Branch:** choose **gh-pages** and **/ (root)**.
4. Save. You don’t need to choose a branch or folder; the workflow pushes the built app to **gh-pages** on each run.

---

## Step 4: Run the deployment workflow

1. Go to the **Actions** tab in your repo.
2. The workflow runs on every push to **main**. To run it now: **Actions** → **Deploy to GitHub Pages** → **Run workflow**. You may see the workflow **“Deploy to GitHub Pages”** running (triggered by your push to **main**).
3. Wait until it finishes (green checkmark). It builds the app and pushes the result to **gh-pages**.
4. If it fails, open the run and check the logs for errors.

---

## Step 5: Open your live site

1. In the repo, go to **Settings** → **Pages** again.
2. At the top you’ll see: **“Your site is live at https://YOUR_USERNAME.github.io/75_hard/”**
3. Open that URL in your browser (and on your phone).

---

## Step 6: Add to home screen (PWA)

- **iPhone:** In Safari, open the live URL → Share → **Add to Home Screen**.
- **Android:** In Chrome, open the URL → menu (⋮) → **Add to Home screen** or **Install app**.

The app will work offline after the first load.

---

## After the first deploy

- **To update the site:** push changes to **main**. The same workflow will build and deploy.
  ```bash
  git add .
  git commit -m "Your change description"
  git push
  ```

- **If you used a different repo name:**  
  Edit `vite.config.ts` and change the first line to:
  ```ts
  const base = '/your-repo-name/'
  ```
  Then commit and push.

---

## Troubleshooting

| Issue | What to do |
|-------|------------|
| **"Not Found" / 404 when deploying** | Use **Deploy from a branch** (not "GitHub Actions") and set branch to **gh-pages**, folder **/ (root)**. Then re-run the workflow. |
| 404 or blank page on the site | Confirm the URL has the repo name: `...github.io/75_hard/` (trailing slash). Clear cache or try in a private window. |
| Workflow fails | In **Actions**, open the failed run and read the error (e.g. `npm ci` or build errors). Fix in code, commit, push. |
| Site not updating | Wait 1–2 minutes after the workflow completes. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R) or clear cache. |
