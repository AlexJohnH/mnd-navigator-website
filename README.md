# MND Navigator UK website

The static promotional website for **MND Navigator UK**, an independent iOS app in development to help people affected by motor neurone disease find their way through UK support.

## Current status

- The app is in early development and is **not yet available on the App Store**.
- The feature cards describe planned functionality, not released app features.
- The beta-interest section only prepares a message for the visitor to copy. It does not submit or store anything.
- The site is an independent project and is not medical advice or an official service of a charity, healthcare provider, or government organisation.

## Project files

```text
dist/index.html              # Homepage and copy-message button
dist/privacy.html            # App privacy policy
dist/site.css                # Shared website styles
dist/mnd-navigator-logo.png  # Site and app mark
.github/workflows/deploy.yml # GitHub Pages deployment workflow
README.md
```

## Preview locally

Open `dist/index.html` directly in a browser, or serve the repository with a static server such as VS Code Live Server. No installation or build step is required.

To make changes, edit `dist/index.html`, `dist/privacy.html` or `dist/site.css` and preview it again. Keep `mnd-navigator-logo.png` beside the HTML file because the page references it with a relative path.

## Deployment

The repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. It validates the required static files and publishes the contents of `dist` to GitHub Pages.
