# GitHub Pages Deployment Guide

Your project is now ready for deployment to GitHub Pages! Follow these steps:

## Option 1: Automatic Deployment (Recommended)

### Step 1: Push your code to GitHub
```bash
# If you haven't initialized git yet:
git init
git add .
git commit -m "Initial commit"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to GitHub Pages
```bash
npm run deploy
```

This will automatically:
- Build your project
- Create a `gh-pages` branch
- Push the built files to that branch

### Step 3: Enable GitHub Pages
1. Go to your GitHub repository
2. Click on **Settings**
3. Scroll down to **Pages** section (in the left sidebar)
4. Under **Source**, select **Branch: gh-pages** and **/ (root)**
5. Click **Save**
6. Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## Option 2: Using GitHub Actions (CI/CD)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

permissions:
  contents: write

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

Then:
1. Push this file to your repository
2. Every push to `main` will automatically deploy your site
3. Enable GitHub Pages as described in Option 1, Step 3

## Troubleshooting

### If your assets don't load:
- Make sure GitHub Pages is pointing to the `gh-pages` branch
- Wait a few minutes for GitHub to process the deployment
- Check the repository settings to confirm the correct branch is selected

### If you want to use a custom domain:
1. Add a `CNAME` file to your `public` folder with your domain name
2. Configure your DNS settings according to GitHub's documentation
3. Enable custom domain in GitHub Pages settings

## Local Preview
To preview the production build locally:
```bash
npm run preview
```

## Rebuild and Redeploy
Anytime you make changes:
```bash
npm run deploy
```
This command automatically rebuilds and deploys in one step.
