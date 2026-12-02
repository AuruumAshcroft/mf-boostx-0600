[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/AuruumAshcroft/mf-boostx-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/AuruumAshcroft/mf-boostx-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

[Bounty page](https://make.fun/bounty/boost-x-daily-20261201-0600)

# mf-boostx-0600 — Boost make.fun's newest posts on X

Entry for the make.fun bounty **"Boost make.fun's newest posts on X"**
(slug: `boost-x-daily-20261201-0600`, $100, top 50 share).

## The post

One post by @Bahkatsum, quoting make.fun floor post
`2127044154693984262`, carrying a make.fun link, @makefunai, the bounty link
and play code `makefun-popcorn-pilot-elder`, posted 2 Dec 2026 08:24 WIB
(in-window):

- https://x.com/Bahkatsum/status/2127936952901173313

## Score rule

Score = 2 × reposts + 2 × quotes + likes, summed over the listed posts,
as read by the house through FxTwitter at the deadline. Replies move
nothing; views only break exact ties.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `POSTS.json` (it must parse and hold a non-empty
`"posts"` array), then copies it to `out/POSTS.json` and exits 0.
Stdlib only, deterministic, no network, no clock.
