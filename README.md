# MND Navigator UK — website

The static promotional website for MND Navigator UK. The site HTML and logo are exported unchanged from the currently published site. No npm install, build step, API keys, or server runtime is required.

## Local development

Open `dist/index.html` in a browser, or serve it from VS Code using Live Server. Edit the HTML, inline CSS or JavaScript in that file. The logo is in `dist/mnd-navigator-logo.png`.

## Create the GitHub repository

Create an empty **public** repository named `mnd-navigator-website`. Extract this ZIP and open the extracted folder in VS Code. Include hidden files (especially `.github/workflows/deploy.yml`). In the terminal:

```sh
git init -b main
git add .
git commit -m "Initial MND Navigator UK website"
git remote add origin https://github.com/YOUR_USERNAME/mnd-navigator-website.git
git push -u origin main
```

Replace YOUR_USERNAME with your actual GitHub username. Authenticate using GitHub's normal login flow. The ZIP intentionally excludes ChatGPT hosting metadata, Git history and credentials.

## Enable manual deployments

1. In the repository, open **Settings > Pages**.
2. Under Build and deployment, choose **GitHub Actions** as Source.
3. Open **Actions > Deploy MND Navigator website > Run workflow**. Select `main`.
4. Wait for the workflow to succeed. Open the GitHub Pages URL shown in the workflow or Pages settings and test the site.
5. For future changes, commit and push to main, then run the workflow again. Pushing changes alone does not deploy.

The pipeline is based on GitHub's static Pages workflow and only publishes the contents of `dist`. No repository secrets or paid GitHub plan are required for this public website. The environment can be restricted to the main branch using GitHub environment settings.

## Migrate mndnavigator.co.uk after testing

Do not change the live domain's DNS until the GitHub Pages preview works. Keep the ChatGPT-hosted site available for rollback.

1. In your GitHub **profile** settings > Pages, add and verify `mndnavigator.co.uk` using the TXT record GitHub supplies. Keep the verification record.
2. In your repository's **Settings > Pages**, enter `mndnavigator.co.uk` as the custom domain. The setting, not a CNAME file, is authoritative for this Actions-based deployment.
3. In GoDaddy DNS, save a copy of existing records. Replace the current site's two root A records (162.159.143.30 and 172.66.3.26) with these four GitHub Pages A records:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |

   Avoid extra root A/AAAA/ALIAS/ANAME records pointing to other services. Keep unrelated MX, nameserver and email records. If desired, configure www as a CNAME pointing to YOUR_USERNAME.github.io (no repository path), replacing any existing conflicting www record.
4. Wait for DNS and GitHub's certificate provisioning to complete. Enable **Enforce HTTPS** in repository Pages settings once available.
5. Test the website at https://mndnavigator.co.uk, including the logo, page anchors and copy message button, then retire the old site's custom-domain attachment if no longer needed. Some interruption is possible during DNS propagation/certificate provisioning. Roll back by restoring the original A records while the old site is still hosted, if needed.

The existing beta interest section only copies a message. It does not submit data or operate a mailing list.

Official docs:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
