# HexyBot website

[![HexyBot, a little robot bee following a Git branch](docs/assets/preview.png)](https://hexybot.github.io/)

[Visit the site](https://hexybot.github.io/) · [HexyBot source](https://github.com/hexybot/hexybot) · [Review guide](https://github.com/hexybot/hexybot/blob/main/docs/review.md) · [Report a site issue](https://github.com/hexybot/hexybot.github.io/issues/new)

The [HexyBot](https://github.com/hexybot) organization site shows how a single staged line can sort numbers in the wrong order. Visitors can try the fix, copy the CLI commands and find the setup guide for their team. The example runs in the page with a fixed snippet. It never reads a repository or calls a model.

## Edit and check

Open [the home page](docs/index.html) directly in a browser. The site uses plain HTML, CSS and JavaScript. [Styles](docs/site.css), [interactions](docs/site.js), [the error page](docs/404.html) and [assets](docs/assets) all live in the publishing directory. No build or server is needed.

Use Node.js 24 and npm to run the checks.

```sh
npm ci --ignore-scripts
npm run check
```

Try the fix and reset it. Copy each command block into a text editor and check its contents. Expand the FAQ with the keyboard. Check narrow and wide layouts. Keep examples synthetic and match the commands to the [public CLI](https://github.com/hexybot/hexybot). Report security issues [privately](https://github.com/hexybot/hexybot/security/advisories/new).

## Publish

GitHub Pages serves `/docs` from `main`. Changes to that directory publish after a push to `main`. The [Pages settings](https://github.com/hexybot/hexybot.github.io/settings/pages) show the current domain. To roll back a site change, revert the corresponding commit and check the live page after deployment.

### Connect hexybot.dev

1. [Verify the domain for the organization](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) using the TXT record GitHub supplies. Leave that record in place.
2. When the DNS administrator is ready, set the custom domain to `hexybot.dev` in Pages settings. Pull the resulting `docs/CNAME` commit before editing the site again.
3. In [Namecheap Advanced DNS](https://ap.www.namecheap.com/domains/domaincontrolpanel/hexybot.dev/advancedns), replace only the parking or redirect records at `@` and `www` with the records below. Keep mail, verification and unrelated records. Check the values against [GitHub’s current addresses](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain).

| Type  | Host  | Value                |
| ----- | ----- | -------------------- |
| A     | `@`   | `185.199.108.153`    |
| A     | `@`   | `185.199.109.153`    |
| A     | `@`   | `185.199.110.153`    |
| A     | `@`   | `185.199.111.153`    |
| CNAME | `www` | `hexybot.github.io.` |

Once GitHub confirms DNS and issues a certificate, enable **Enforce HTTPS**. Check both hostnames, the redirect, the social preview image and a missing page. Update the repository homepage and social preview URL to the working custom domain.

## Credits and use

The [HexyBot Community License](LICENSE) covers the original site and HexyBot artwork. Keep the name and logo visible in forks. The locally served typefaces are [Bricolage Grotesque](docs/assets/bricolage-grotesque-OFL.txt) and [DM Sans](docs/assets/dm-sans-OFL.txt), distributed under the SIL Open Font License 1.1.
