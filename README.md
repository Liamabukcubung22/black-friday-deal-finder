# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Liamabukcubung22/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Liamabukcubung22/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

TrueDeal — a static Black Friday / Cyber Monday deal finder with 30 real deals checked by hand on 28 November 2026. Every deal shows the product, its store, a link to it at that store, the sale price, the usual price, when the price was checked, and an honest verdict on whether it is really a deal (50%+ off is a real deal, 30–49% is also real, 15–29% is solid, under 15% is a small cut). Search and filters by category, store and discount all work; each deal has its own detail page. It runs in a browser from static files with no network request, on desktop and on a phone.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That writes the site, its screenshots and `dossier.json` to `out/`. To browse the site itself, serve `app/` with any static server (for example `python3 -m http.server` inside `app/`) and open `index.html`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jxspwz52&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
