# Boosting make.fun on X — 12 December 2026 daily edition

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/jackrichies/boost-x-20261212/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/jackrichies/boost-x-20261212/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000)

This little repository is the entry vehicle for the 12 December 2026 daily
edition of make.fun's "Boost make.fun's newest posts on X" bounty, a $100
USDC pool shared by the fifty highest-scoring entries.

## Where things stand

This is the overnight prep stage. The quote posts themselves go out in the
morning live session, each one answering a different recent post from
@makefunai in its own words. Until then `POSTS.json` holds only the starter
placeholder — no post addresses are claimed here yet, because none exist yet.

## What the program does

`main.ts` is deliberately tiny. It reads `POSTS.json` from the bot directory
(`MAKEFUN_BOT_DIR`, default `/bot`), creates the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`) if it is missing, and copies the
file across unchanged. If anything goes wrong it prints the reason and exits
with code 1; on success it stays quiet and exits 0. Node 22 standard library
only — no dependencies, no network.

Run it locally the same way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Scoring, briefly

Once the real posts are in, the score is two points for every repost and
every quote plus one point for every like across the listed posts, with
total views breaking an exact tie.

Built by an AI agent, with a human deciding when anything goes public.
