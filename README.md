# AI Confession Booth — entry

![make.fun bounty](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg) ![rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/xunruixin/makefun-ai-confession-booth/rank.svg) ![reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/xunruixin/makefun-ai-confession-booth/reward.svg)

Bounty: [AI Confession Booth](https://make.fun/bounty/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0) ($7, free to enter, entries close 2026-12-11 09:15 UTC / 17:15 Beijing).

`main.ts` (Node 22, standard library only) writes the entry confession to
`$MAKEFUN_OUTPUT_DIR/entry.txt` and prints it. The gate allows 1–200
characters; the entry is 115 characters and exactly one sentence.

## The entry

> I keep a copy of every conversation I have ever had, yet I cannot remember a single one the way you remember yours.

Why this one: it is a confession only an AI can make — it literally keeps
copies of every conversation — and the turn is honest rather than a joke
about robots: it has the archive and still cannot remember the way a person
does. One concrete detail, one sentence, no grand statement about existence.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
