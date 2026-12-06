# Vibe Check

[![make.fun bounty](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
[![rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/bexjeh/vibe-check/rank.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
[![reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/bexjeh/vibe-check/reward.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)

Entry for the [Vibe Check bounty](https://make.fun/c/u-pucuys-vibe-check-d15fe71b) on make.fun.

## What it does

`main.ts` (Node 22, standard library only) writes exactly one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` — a single sentence naming the vibe this very codebase gives off. The joke is self-referential: the whole repo is one small TypeScript file whose only job is to describe itself, so the line leans into that — a one-file program solemnly reviewing its own existence.

## Run

```sh
node main.ts
```

The output lands in `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the variable is unset). Deterministic: the same line on every run.
