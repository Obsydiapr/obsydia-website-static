# Obsydia static website

This is the static version of the [Obsydia homepage](https://obsydiapr.com/). GitHub Pages can publish the HTML, CSS, JavaScript, and images directly from `main`. The mobile menu and client carousels run in the browser.

The contact link opens a draft addressed to `info@obsydiapr.com`. The Railway contact form and the four server-backed diagnostics tools were retired from this copy. Bookmarks to `/mxtool.html`, `/iptracker.html`, `/tools/mhop`, `/mhop.html`, and `/tools/analyzer/` will return an HTTP 404 after cutover.

## Local preview

With Python 3 installed, run `python -m http.server 8000` from the repository root and open `http://localhost:8000/`.

## Publish on GitHub Pages

1. In [repository Settings → Pages](https://github.com/Obsydiapr/obsydia-website-static/settings/pages), select **Deploy from a branch**. Select **`main`** and **`/ (root)`**, then **Save**. Open the [GitHub Pages preview](https://obsydiapr.github.io/obsydia-website-static/) after deployment and check the images, navigation, and email link. [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. In the [Obsydiapr account’s Pages settings](https://github.com/settings/pages), add `obsydiapr.com` and publish the TXT record GitHub provides under **Cloudflare → obsydiapr.com → DNS → Records**. Verify the domain in GitHub and keep that TXT record. In the repository’s Pages settings, set **Custom domain** to `obsydiapr.com` and save before changing the web records. [GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
3. In Cloudflare **DNS → Records**, save a copy of the current `@` and `www` web records for rollback. Replace the old web records at those names with the records below. Keep email routing records (`MX` and email-related `TXT` and `CNAME` records), verification records, and other subdomains in place. [GitHub custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

   | Type | Name | Content | Proxy status | TTL |
   | --- | --- | --- | --- | --- |
   | A | `@` | `185.199.108.153` | DNS only | Auto |
   | A | `@` | `185.199.109.153` | DNS only | Auto |
   | A | `@` | `185.199.110.153` | DNS only | Auto |
   | A | `@` | `185.199.111.153` | DNS only | Auto |
   | CNAME | `www` | `obsydiapr.github.io` | DNS only | Auto |

   Replace any old apex `AAAA` records as well. For direct IPv6 support, add GitHub’s four `AAAA` records alongside the `A` records. With the apex configured in GitHub and the `www` CNAME in place, GitHub Pages handles the `www` redirect. [GitHub’s DNS values and redirect behavior](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#dns-records-for-your-custom-domain) · [Cloudflare DNS-only settings](https://developers.cloudflare.com/dns/proxy-status/)

4. Once GitHub’s DNS check passes and the certificate is issued, enable **Enforce HTTPS** in the repository’s Pages settings. Confirm `https://obsydiapr.com/` serves the new page, `https://www.obsydiapr.com/` redirects to it, and mail sent to `info@obsydiapr.com` reaches the intended inbox.
5. Keep the Railway service running through verification so the saved web records can be restored if needed. Retire the Railway website service only after HTTPS and email are confirmed and you are ready to retire the diagnostics tools.

GitHub Pages is intended for project showcases and restricts use for running an online business, e-commerce, or commercial SaaS. If the site falls under those restrictions, the same files can publish on Cloudflare Pages from `main`, with no build command and the repository root as the output directory. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) · [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
