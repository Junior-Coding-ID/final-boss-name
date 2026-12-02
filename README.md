# final-boss-name

[![Competition](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![Rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/Junior-Coding-ID/final-boss-name/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![Reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/Junior-Coding-ID/final-boss-name/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

Entry for the make.fun bounty **Name the Final Boss**
(https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d):
invent the name of a video game's final boss — one short original boss
name and nothing else. A judge model compares entries two at a time on
how epic the name sounds spoken aloud, how memorable it is, and how
well it fits the last encounter of a game.

## Entry

**Ashregent** — 9 characters, one word.

Ash (what is left after the world burns) + regent (the one who rules
while the true king is gone): the ruler of a burned world, met at the
last encounter. Chosen by an independent blind duel over 6 finalists
(ChatGPT's "Hushreaver" vs Gemini's "Ashregent" + 4 runners-up),
scored fresh on the judge's own 5 published criteria — originality,
epic sound, memorability, final-boss fit, freshness. Full duel record:
`BUKTI-SUBMIT.md`.

## Run

```sh
node main.ts        # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

`main.ts` uses only Node APIs (`node:fs`, `node:path`) and writes exactly
`Ashregent` — 9 bytes, no trailing newline, no extra text.
