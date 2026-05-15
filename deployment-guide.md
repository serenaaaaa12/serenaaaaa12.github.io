# Deployment Guide

Use this guide after the website content is approved.

## Step 1: Create the GitHub Pages Repository

1. Sign in to GitHub.
2. Create a new public repository named:

   `yourusername.github.io`

3. Upload these files to the repository root:

   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
   - `report-template.md`

4. Open:

   `https://yourusername.github.io`

If the website loads there, Part 1 of the project is complete.

## Step 2: Buy or Choose a Domain

Examples:

- `travelalbania.site`
- `explorealbania.xyz`
- `visit-albania.online`
- `albaniajourney.tech`

Use a registrar such as Cloudflare Registrar, Namecheap, or another provider your team prefers.

## Step 3: Add the Custom Domain in GitHub

1. Open the repository on GitHub.
2. Go to **Settings**.
3. Go to **Pages**.
4. Under **Custom domain**, type your domain, for example:

   `www.yourdomain.com`

5. Click **Save**.

GitHub may add a `CNAME` file automatically.

## Step 4: Configure DNS Records

For a root/apex domain like `yourdomain.com`, add these `A` records:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

For `www.yourdomain.com`, add:

| Type | Name | Value |
| --- | --- | --- |
| CNAME | www | yourusername.github.io |

Optional IPv6 records:

| Type | Name | Value |
| --- | --- | --- |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |

DNS updates can take up to 24 hours.

## Step 5: Enable HTTPS

1. Go back to **Settings > Pages** in GitHub.
2. Wait until GitHub finishes checking the domain.
3. Enable **Enforce HTTPS**.
4. Open the website and confirm that the browser shows `https://`.

## Step 6: Take Screenshots for the Report

Capture:

- Website homepage
- GitHub repository
- GitHub Pages settings with custom domain
- DNS records page
- Browser address bar showing HTTPS

## Step 7: Final Submission

Submit:

- Live website URL
- Custom domain URL
- 1-2 page report
- Be ready for the 5-minute demo

## Official References

- GitHub Pages: https://pages.github.com/
- GitHub custom domain records: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- Cloudflare TLD guide: https://www.cloudflare.com/learning/dns/top-level-domain/
- Let's Encrypt: https://letsencrypt.org/
