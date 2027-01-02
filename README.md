# Mo Hasnen Chavhan — Engineering portfolio

Project directory with browser workspaces, public datasets and links to hosted services. No build step or hosted backend required.

- [Portfolio](https://hasnainchavhan.github.io/)
- [Open MHC Tools](https://hasnainchavhan.github.io/tools/) · [Portfolio projects](https://hasnainchavhan.github.io/#projects)
- [Demo lab](https://hasnainchavhan.github.io/lab.html)

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000. Use modern browsers. JavaScript is required for project filters and demos.

## Test

```bash
node tests.js
node --test scripts/core.test.mjs
node --check script.js
node --check lab.js
```

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Project directory, contribution links, contact |
| `lab.html` | Interactive local-first concept demos |
| `style.css` | Responsive, keyboard-friendly styling |
| `script.js` | Project search and filters |
| `lab.js` | Demo algorithms and UI bindings |
| `tests.js` | Dependency-free assertions |

## Deployment and scope

Configure GitHub Pages for the repository's default branch and root folder. The static site links to all public original project repositories. Demos are labeled as separate local browser implementations, simulations or synthetic examples, not verified hosted Python services. Browser speech synthesis depends on installed voices; some speech engines may use their vendor's service. Never paste sensitive text.

No upstream fork is presented as original work; PR links are direct upstream evidence. No unverifiable production uptime, rankings, or model metrics are advertised.

## Published applications

Open the [project directory](https://hasnainchavhan.github.io/#projects) or [explore retail data](https://hasnainchavhan.github.io/tools/codelens-bi/). The Browser tools filter shows workflows implemented here. See the [deployment map](docs/DEPLOYMENT_STATUS.md) for source attribution, file formats, service boundaries and operating limits.

[Browser tests](scripts/journeys.py) use Chrome and Playwright. Run the site on port 8040 to repeat them locally. The [workflow](.github/workflows/workspaces.yml) includes dependencies. The homepage compares gross UK store sales across all markets, using the UCI monthly aggregates validated by tests.js.

## Public app directory

Use [MHC Tools](https://hasnainchavhan.github.io/tools/) to find a tool, mark favorites or reopen saved reports without an account. All 18 browser workspaces have direct paths under /tools/. Catalyst IDE runs on its own domain. Legacy query links still open the corresponding app.

The service worker stores public app assets and published reference datasets. Live feeds, private reports and file uploads are outside this cache. Reports are saved in IndexedDB only on request and are readable by anyone using the same browser profile. Exports remain the user's responsibility. See [operating limits](docs/DEPLOYMENT_STATUS.md).

After changing scripts/product.html, scripts/worker.template or tools/catalog.js, run node scripts/generate-apps.mjs from the repository root. Commit the generated HTML and worker alongside the change. Run node scripts/generate-apps.mjs --check to catch drift. The browser tests include offline startup, report deletion and isolation between profiles.
