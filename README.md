# Tax Helper

A free, source-backed guide to Indian income tax. Static site built with Next.js.

**Live:** https://shirkerohit.github.io/tax-helper/

## What it does

Interactive guides rather than a reference dump:

| Route | Purpose |
| --- | --- |
| `/` | Personalised tax sheet - answer questions, get a worked-out estimate |
| `/understand` | 7-step storyline introducing how your tax is actually computed |
| `/regime` | New vs old regime comparison and payoff |
| `/documents` | Form 16, AIS, TIS, Form 26AS - where they come from and how to read them |
| `/reconcile` | Checks to run before filing, and why numbers differ |
| `/itr` | Wizard that narrows down which ITR form applies |
| `/prepare` | Pre-filing checklist with saved progress |
| `/rules` | Plain-language tax rules and terms |
| `/my-situation` | Situation-specific guidance |
| `/sources` | Every source used, with the date each was checked |

## Tax data

All tax figures live in `src/data/tax-years/<year>/`. Each fact carries a
`verifiedOn` date and a link to its official source; `knowledgeRevisionOn` in
`src/lib/site.ts` derives the site-wide "last refreshed" date from those, so the
displayed date cannot drift from the data it describes.

**Treat every figure as needing confirmation for your own year.** Tax rules
change with each Finance Act, and this site is an educational guide, not tax
advice. Verify against the Income Tax Department portal before filing.

## Development

```bash
npm install
npm run dev            # http://localhost:3000
```

## Checks

```bash
npm run lint             # eslint
npm test                 # tax engine unit tests
npm run validate-content # content model constraints
npm run validate-links   # internal link integrity
npm run build            # static export to out/
```

Run all of these before publishing.

## Deploy

GitHub Pages via `.github/workflows/deploy.yml`, triggered on push to `main`.

The build requires `NEXT_PUBLIC_SITE_URL`. It is baked into `robots.txt`,
`sitemap.xml` and every canonical/OG URL at build time, so the static export
cannot fall back to localhost - the build fails instead. The workflow sets it:

```yaml
NEXT_PUBLIC_SITE_URL: https://shirkerohit.github.io/tax-helper
```

`next.config.ts` sets `basePath: /tax-helper` to match the GitHub Pages project
path. If you move this to a root domain, remove `basePath` and `assetPrefix`
alongside changing the URL above.

### Local production preview

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:8080 npm run build
npx http-server out -p 8080
```

## Not tax advice

For educational purposes only. Not professional tax advice. Consult a qualified
tax professional.
