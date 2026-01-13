# LoveStat - GitHub Deployment Guide

Complete guide for deploying LoveStat to GitHub Pages with CI/CD.

---

## Prerequisites

- Git installed ✅
- GitHub account
- Repository initialized ✅
- CI/CD workflow created ✅

---

## Step 1: Create GitHub Repository

1. Go to **https://github.com/new**
2. Fill in the details:
   - **Repository name**: `lovestat`
   - **Description**: Love compatibility calculator built with Angular 21 and Tailwind CSS
   - **Visibility**: Public
   - ⚠️ Do NOT check any boxes (README, .gitignore, license)
3. Click **Create repository**

---

## Step 2: Push Code to GitHub

Open terminal in `lovestat-client` folder and run:

```bash
# Add remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/lovestat.git

# Rename branch to main
git branch -M main

# Push code
git push -u origin main
```

---

## Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (in left sidebar)
3. Under **Build and deployment**:
   - **Source**: Select **GitHub Actions**
4. The workflow will run automatically

---

## Step 4: Verify Deployment

1. Go to **Actions** tab in your repository
2. Watch the "Deploy to GitHub Pages" workflow
3. Once complete (green checkmark), your site is live!

**Your site URL**: `https://YOUR_USERNAME.github.io/lovestat/`

---

## Workflow File Reference

The CI/CD pipeline is defined in `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build -- --base-href /${{ github.event.repository.name }}/
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist/lovestat-client/browser

  deploy:
    runs-on: ubuntu-latest
    needs: build
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
```

---

## What Happens on Each Push

```mermaid
flowchart LR
    A[Push to main] --> B[GitHub Actions]
    B --> C[Install deps]
    C --> D[Build Angular]
    D --> E[Deploy to Pages]
    E --> F[Site Live!]
```

1. **Trigger**: Push to `main` branch
2. **Build**: Install dependencies & build Angular app
3. **Deploy**: Upload to GitHub Pages
4. **Live**: Site automatically updated

---

## Troubleshooting

### Workflow Fails
- Check the Actions tab for error logs
- Ensure `node_modules` is in `.gitignore`
- Verify `npm ci` can install all dependencies

### 404 Error on Site
- Wait a few minutes for deployment
- Check Settings → Pages for the correct URL
- Ensure "GitHub Actions" is selected as source

### Routing Issues
- The `base-href` is automatically set to `/<repo-name>/`
- Refresh may cause 404 - this is normal for SPAs
- A 404.html can be added for better SPA handling

---

## Project Structure

```
lovestat-client/
├── .github/
│   └── workflows/
│       └── deploy.yml      # CI/CD pipeline
├── .gitignore              # Git ignore rules
├── doc/
│   ├── PRD.md              # Product requirements
│   └── DEPLOYMENT.md       # This file
├── src/
│   ├── app/                # Angular components
│   └── tailwind.css        # Tailwind styles
├── angular.json            # Angular config
└── package.json            # Dependencies
```

---

## Quick Reference

| Action | Command |
|--------|---------|
| Run locally | `ng serve` |
| Build prod | `ng build` |
| Push changes | `git add . && git commit -m "msg" && git push` |
| Check deploy | GitHub → Actions tab |

---

*Created: January 14, 2026*
