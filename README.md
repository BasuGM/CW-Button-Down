# Button Down

![Node.js 22](https://img.shields.io/badge/Node.js-22-43853D?logo=nodedotjs&logoColor=white)
![Next.js 16](https://img.shields.io/badge/Next.js-16-111827?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0F766E?logo=tailwindcss&logoColor=white)
[![Next.js CI](https://github.com/BasuGM/CW-Button-Down/actions/workflows/nextjs.yml/badge.svg)](https://github.com/BasuGM/CW-Button-Down/actions/workflows/nextjs.yml)

**A newsletter homepage, priced in the browser.** Button Down is a static recreation of the public Buttondown marketing site: the long-form homepage, a subscriber pricing calculator, and the navigation shell around both.

Live site: [basugm.github.io/CW-Button-Down](https://basugm.github.io/CW-Button-Down/)

- **Read the pitch.** The homepage walks from the hero through testimonials, the migration story, and the concierge form.
- **Price a list.** Move the subscriber slider, type a count, and watch the monthly price and add-ons update together.
- **Follow the nav.** Features, resources, pricing, login, and signup all resolve. Interior links are labeled stand-ins and do not call Buttondown.

<p align="center">
  <img src="docs/images/hero.png" alt="Button Down homepage hero: a centered headline, blue scribble, and a pill-shaped call to action" width="960">
</p>

**Home.** The first screen is the newsletter pitch, set in Source Sans 3, with the blue brand button and the hand-drawn underline under “you.”

This project is an independent visual study. It is not affiliated with Buttondown, and it does not send email, store accounts, or submit the forms on the page.

## Quick start

Use Node.js 22 or later.

```bash
npm ci
npm run dev
```

Open [Button Down in development](http://127.0.0.1:3000/). Build the static site and preview it locally with these commands.

```bash
npm run build
npm start
```

Open [the static preview](http://127.0.0.1:8080/). The build writes the site to `out/`. Each route is a directory with `index.html`, so a static host can serve the trailing-slash URLs directly. Fonts, styles, and the original SVG illustrations are bundled into that export.

## Screens

![Full homepage, from the hero through the feature grid, audience columns, concierge form, and closing call to action](docs/images/home.png)

**Homepage.** Below the hero, yellow testimonial cards, a short narrative, a three-column feature grid, a two-column audience section, and the concierge migration form share one centered column.

![Pricing page with the subscriber slider, monthly price, and add-on list](docs/images/pricing.png)

**Pricing.** The calculator starts from the subscriber count. Tiers run from $0 through 100 subscribers up to $459 at 100,000. Counts above that show a custom-plan state. Add-ons light up once the monthly price crosses their threshold.

![Pricing calculator on a tablet-width layout](docs/images/pricing-tablet.png)

**Tablet.** At 768px the same calculator stacks under the pricing masthead. The slider and the numeric field stay in sync.

![Homepage hero on a phone-width layout](docs/images/home-mobile.png)

**Phone.** At 390px the headline, scribble, and pill button stay inside the viewport. The header collapses to a search dialog, and the page does not scroll sideways.

## Stack

| Area | Tools |
| --- | --- |
| Application | Next.js App Router, React 19, static export |
| Language and styling | TypeScript 5, Tailwind CSS 4 |
| Typography | Source Sans 3, Inter, `next/font` local files |
| Interface | Client pricing calculator, concierge form, header menus, FAQ accordion |
| Delivery | ESLint, GitHub Actions, GitHub Pages |

## Architecture

The browser receives a prebuilt HTML page. The header, page, and footer are composed in the root layout. Interactive pieces hydrate on the client and never call a backend.

```mermaid
flowchart TD
  visitor[Visitor] --> host[GitHub Pages or local static host]
  host --> layout[Root layout]
  layout --> header[Site header]
  layout --> route{Route}
  layout --> footer[Site footer]
  route --> home[Homepage]
  route --> pricing[Pricing]
  route --> auth[Login and register]
  route --> interior[Interior stand-in pages]
  home --> story[Hero, quotes, features, audience]
  home --> concierge[Concierge form]
  pricing --> calculator[Pricing calculator]
  pricing --> faq[FAQ accordion]
```

Login, register, and the concierge form prevent the default submit and show an on-page note. Nothing is posted.

The pricing page keeps one subscriber count in React state. The slider and the text field write that count, and the tier table turns it into a monthly price.

```mermaid
flowchart LR
  slider[Range slider] --> count[Subscriber count]
  field[Numeric field] --> count
  count --> tiers[Tier table in lib/pricing.ts]
  tiers --> price[Monthly price]
  addons[Add-on thresholds] --> price
  price --> panel[Calculator panel]
```

| Subscribers | Monthly price |
| --- | ---: |
| Up to 100 | $0 |
| Up to 1,000 | $9 |
| Up to 5,000 | $29 |
| Up to 10,000 | $79 |
| Up to 20,000 | $139 |
| Up to 40,000 | $239 |
| Up to 60,000 | $319 |
| Up to 80,000 | $379 |
| Up to 100,000 | $459 |

| Route | What it renders |
| --- | --- |
| `/` | Marketing homepage |
| `/pricing/` | Calculator, FAQ, and testimonials |
| `/login/` and `/register/` | Visual auth forms |
| Feature, resource, and footer links | Title stand-ins generated from the path |

Those stand-in routes are enumerated in `lib/site.ts` and emitted by `generateStaticParams`, so the static export contains a real HTML file for every linked path.

## GitHub Actions and Pages

[Next.js CI](.github/workflows/nextjs.yml) runs lint, the TypeScript check, and a static build on pushes and pull requests to `main`. It builds twice: once at the origin root, and once with the `/CW-Button-Down` base path used on GitHub Pages.

[Deploy Button Down to Pages](.github/workflows/pages.yml) builds `out/` with the base path reported by GitHub Pages and deploys that folder with the `github-pages` environment. It runs on pushes to `main` and can also be started manually from that branch. The repository Pages source is **Settings → Pages → Build and deployment → Source → GitHub Actions**. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

```mermaid
flowchart TD
  push[Push to main] --> ci[Next.js CI]
  ci --> checks[Lint and typecheck]
  checks --> rootBuild[Export at the origin root]
  checks --> pagesBuild["Export with base path /CW-Button-Down"]
  push --> deploy[Pages workflow]
  deploy --> configure[Read the Pages base path]
  configure --> artifact[Upload the out directory]
  artifact --> live[basugm.github.io/CW-Button-Down]
```

To preview the project-site export locally, pass the same base path to the build and the static server.

```bash
NEXT_PUBLIC_BASE_PATH=/CW-Button-Down npm run build
NEXT_PUBLIC_BASE_PATH=/CW-Button-Down npm start
```

Open [the project-site preview](http://127.0.0.1:8080/CW-Button-Down/). For an origin-root export, omit the variable from both commands. Set `BUTTON_DOWN_PORT` to choose a different local preview port. The production URL is [https://basugm.github.io/CW-Button-Down/](https://basugm.github.io/CW-Button-Down/).

## Verification

```bash
npm run lint
npm run typecheck
npm run build
```

Screenshots in `docs/images/` were captured from the local app at 1440, 768, and 390 pixels. Reference captures used while matching the layout live in `artifacts/screenshots/`. Source Sans 3 and Inter are shipped as local files under the [SIL Open Font License](app/fonts/). The illustrations in `components/illustrations.tsx` are original drawings made for this recreation.
