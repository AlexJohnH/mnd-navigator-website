# MND Navigator UK website

The static promotional website for **MND Navigator UK**, an independent iOS app in development to help people affected by motor neurone disease find their way through UK support.

## Current status

- The app is in early development and is **not yet available on the App Store**.
- The feature cards describe planned functionality, not released app features.
- The beta-interest section only prepares a message for the visitor to copy. It does not submit or store anything.
- The site is an independent project and is not medical advice or an official service of a charity, healthcare provider, or government organisation.

## Project files

```text
dist/index.html              # Homepage
dist/main.js                 # Copy-message button and manual copy fallback
dist/privacy.html            # App and website privacy policy
dist/analytics.js            # Browser preference and conditional Cloudflare Web Analytics
dist/site.css                # Shared website styles
dist/mnd-navigator-logo.png  # Site and app mark
.github/workflows/deploy.yml # GitHub Pages deployment workflow
README.md
```

## Preview locally

Open `dist/index.html` directly in a browser, or serve the repository with a static server such as VS Code Live Server. No installation or build step is required.

Edit the HTML, CSS or JavaScript in `dist` and preview again. Keep `main.js` and `mnd-navigator-logo.png` beside the HTML files because they use relative paths.

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. It validates the required static files and publishes the contents of `dist` to GitHub Pages.
