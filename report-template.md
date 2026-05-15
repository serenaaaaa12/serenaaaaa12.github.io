# Explore Albania Website Report

## Live Website URL

Add your final website URL here:

`https://yourusername.github.io`

Custom domain, if used:

`https://yourdomain.example`

## Project Overview

My project is a travel and destination website called **Explore Albania**. The purpose of the website is to introduce visitors to Albania's beaches, UNESCO towns, mountains, food, and sample travel routes.

## Tools and Templates Used

- HTML
- CSS
- JavaScript
- GitHub Pages
- Wikimedia Commons images
- Optional: Cloudflare or another domain registrar for the custom domain

## DNS Configuration

Add a screenshot of your DNS records here.

Example records for an apex domain, such as `example.com`, and a `www` subdomain:

| Type | Name | Value | Purpose |
| --- | --- | --- | --- |
| A | @ | 185.199.108.153 | Points the root domain to GitHub Pages |
| A | @ | 185.199.109.153 | Points the root domain to GitHub Pages |
| A | @ | 185.199.110.153 | Points the root domain to GitHub Pages |
| A | @ | 185.199.111.153 | Points the root domain to GitHub Pages |
| CNAME | www | yourusername.github.io | Points the `www` subdomain to GitHub Pages |

Optional IPv6 records:

| Type | Name | Value |
| --- | --- | --- |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |

## HTTPS / SSL Certificate

After adding the custom domain in GitHub Pages settings, I enabled **Enforce HTTPS**. GitHub Pages automatically issued a Let's Encrypt certificate for the domain.

## Challenges and Solutions

Challenge:

Solution:

Challenge:

Solution:

## Demo Notes

During the 5-minute demo, show:

1. The live website and its main sections.
2. The GitHub repository files.
3. The DNS records in the registrar or Cloudflare dashboard.
4. The HTTPS lock icon and certificate information in the browser.

## References

- GitHub Pages: https://pages.github.com/
- GitHub custom domain documentation: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- Cloudflare TLD guide: https://www.cloudflare.com/learning/dns/top-level-domain/
- Let's Encrypt: https://letsencrypt.org/
