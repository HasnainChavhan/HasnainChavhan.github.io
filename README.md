# Hasnain Chavhan — Engineering portfolio

Static, responsive portfolio and interactive demo lab. No build step or hosted backend required.

- [Portfolio](https://hasnainchavhan.github.io/)
- [Project directory](https://hasnainchavhan.github.io/#projects)
- [Demo lab](https://hasnainchavhan.github.io/lab.html)

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000. Use modern browsers. JavaScript is required for project filters and demos.

## Test

```bash
node tests.js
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

- [LeadForge research workspace](https://hasnainchavhan.github.io/apps/leadforge/): deployed static build from the `leadforge-ai` repository. Unlike the lab's sample filter, it supports importing validated JSON and exporting the selected records.
