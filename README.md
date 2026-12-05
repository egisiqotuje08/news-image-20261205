# news-image-20261205 — 5 December 2026 in one image

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/egisiqotuje08/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/egisiqotuje08/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

[View the bounty on make.fun](https://make.fun/bounty/news-image-20261205)

## What this is

One poster that sums up the world news of **Saturday 5 December 2026**: 48
dated stories across 9 regions, every one of which happened or was first
reported on 5 December 2026 in some time zone, or carries its own UTC
timestamp and source on the poster. Friday-night developments are labelled
Fri, never dressed as Saturday's.

- **3 lead stories** — Bitcoin crashes below $45,000 in the weekend rout
  ($45,008 at 00:17 UTC Saturday, down 18.5% on the week); Russian ballistic
  missiles kill 2 in Kyiv on Friday evening; Iran says 3 tankers hit mines
  in the Strait of Hormuz (claim labelled as Iran's, CENTCOM's drone strike
  alongside).
- **12 illustrated cards** — Reko Diq hostages, the Fort Hood firing-squad
  execution set for 19:00 GMT, Gambia's marble vote, Google and Mozilla
  dropping P-256 after the NSA warning, US payrolls falling 6,000, the Gaza
  stabilisation force, Sara Duterte's day-49 testimony, Somalia's cholera
  peak, Sydney's 41.7C December record, the EU's ninth Ukraine defence
  tranche, the Nasdaq AI selloff, and Europa Clipper's Earth flyby.
- **33 briefs** (16-48) — Huang's testimony, the Fed, OpenAI, TSMC, Bolton,
  Canada, the yen, oil, El Nino, Sarov, Chelsea-Liverpool, Daraa, F1
  qualifying, Plateau, Sudan, MiniMax M4, Indonesian rain, and more, each
  with its source.

The poster proves its own date: a big masthead date, a "THE DAY IN UTC"
timeline of Saturday's timed events, six key numbers, a region count bar,
a numbered world map (pins 1-15), per-story sources with UTC times,
CONFIRMED / OFFICIAL / REPORTED badges, and a DATE CHECK box naming six
stories from earlier days that were deliberately left out.

## How it is built

`entry.png` is rendered deterministically with Pillow from `stories.json`
(1024x1024, two runs byte-identical). `main.ts` validates the PNG against
the gate limits and copies it to the output directory. Scenes are drawn
editorial artwork, not photographs.
