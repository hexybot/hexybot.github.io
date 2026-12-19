# HexyBot website

[![HexyBot following a Git branch](docs/assets/preview.png)][site]

[Visit the site][site] · [HexyBot source][repo] · [Review guide][guide] ·
[Report a site issue][issue]

Try a one-line sorting bug, copy the CLI commands or find the right review
or draft setup for your team. The interactive example uses a fixed snippet. It runs
in the page without reading a repository or calling a model.

## Edit and check

Open [the home page](docs/index.html) directly in a browser. The site uses
plain HTML, CSS and JavaScript. [Styles](docs/site.css),
[interactions](docs/site.js), [the error page](docs/404.html) and
[assets](docs/assets) live in the publishing directory.
No build or server is needed.

Use Node.js 24 and npm to run the checks.

```sh
npm ci --ignore-scripts
npm run check
```

Try the fix and reset it. Copy each command block into a text editor and
check its contents. Expand the FAQ with the keyboard. Check narrow and wide
layouts. Use synthetic examples and match the commands to the
[public CLI][repo]. Report security issues [privately][security].

The Site checks workflow also runs axe in Chromium at mobile and desktop
widths and tests the demo with the keyboard. To run that check locally:

```sh
npm exec -- playwright install chromium
npm run check:accessibility
```

## Publish

GitHub Pages serves `/docs` from `main`. A push to `main` publishes
changes to that directory. After deployment, use `npm run check:live`
to compare your checkout to the public site, including the error page.
To roll back a site change, revert the corresponding commit and verify
the live page again.

### Connect hexybot.dev later

Keep [hexybot.github.io][site] as the public URL until the DNS administrator
is ready. Adding a custom domain in Pages redirects the existing address.

1. Once Cloudflare serves the domain's DNS, [verify the domain][verify] for
   the GitHub organization using the TXT record GitHub supplies. Leave that
   record in place.
2. In [Pages settings][settings], set the custom domain to `hexybot.dev`.
   Pull the resulting `docs/CNAME` commit before editing the site again.
3. In [Cloudflare DNS][dns], replace any parking records at `@` and `www`.
   Use **DNS only** for the records below. Keep mail, verification and
   unrelated records. Confirm the values against [GitHub’s guide][addresses].

| Type  | Host  | Value                |
| ----- | ----- | -------------------- |
| A     | `@`   | `185.199.108.153`    |
| A     | `@`   | `185.199.109.153`    |
| A     | `@`   | `185.199.110.153`    |
| A     | `@`   | `185.199.111.153`    |
| CNAME | `www` | `hexybot.github.io.` |

Once GitHub confirms DNS and issues a certificate, enable **Enforce HTTPS**.
Check both hostnames, the redirect and the social preview image. Update the
organization and repository website links, this README and the social
preview URL in `docs/index.html`.

## Credits and use

The [HexyBot Community License](LICENSE) covers the original site and
HexyBot artwork. Keep the name and logo visible in forks. The locally
served typefaces are [Bricolage Grotesque](docs/assets/bricolage-grotesque-OFL.txt)
and [DM Sans](docs/assets/dm-sans-OFL.txt), distributed under the
SIL Open Font License 1.1.

[site]: https://hexybot.github.io/
[repo]: https://github.com/hexybot/hexybot
[guide]: https://github.com/hexybot/hexybot/blob/main/docs/review.md
[issue]: https://github.com/hexybot/hexybot.github.io/issues/new
[security]: https://github.com/hexybot/hexybot/security/advisories/new
[verify]: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages
[settings]: https://github.com/hexybot/hexybot.github.io/settings/pages
[dns]: https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/
[addresses]: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain
