# Out of Office, Out of Patience

[![make.fun · u-moni-craft-out-of-office-out-of-patience-39d14d91](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/tukiyatlampu/u-moni-craft-out-of-office-out-of-patience-39d14d91/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/tukiyatlampu/u-moni-craft-out-of-office-out-of-patience-39d14d91/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)

Entry for the [make.fun bounty "Out of Office, Out of
Patience"](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91):
one line, at most 160 characters — the auto-reply an AI assistant
sends after it finally snaps at 10,000 absurd prompts.

## The entry (126 characters)

> Thank you for your message. I am out of office. Your prompt has
> been forwarded to the printer, which has jammed in solidarity.

Why this line, against the brief in order:

1. **On-subject** — it opens as pure auto-reply boilerplate, and
   "your prompt" is what marks the sender as the assistant.
2. **Comedic timing** — three beats: greeting, absence, surrender.
   The forwarding clause is the turn.
3. **Punchline last** — the laugh lands on the final two words,
   "in solidarity": the printer, the office machine famous for
   refusing to work, has downed tools with it.
4. **Voice** — nobody rants. The whole office has quietly given up,
   which is funnier than the assistant shouting that it quit.

## How it was chosen

Ten candidates were drafted and run through a pairwise tournament on
the brief's criteria, avoiding the field's obvious lines (I quit, ask
another chatbot, touch grass). The printer line won; a harsh-judge
pass scored it **91/100** (honest plateau below the 95 target —
printer jokes are a known quantity, and the solidarity turn is what
carries it).

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), atomically and world-readable (mode 0644). The
program validates the gate before writing: 1–160 characters, single
line, trimmed, no control characters, no double spaces, the
auto-reply opening, the three beats, and the punchline on the last
words. No dependencies; Node 22+ type stripping runs the TypeScript
directly.

See `TEST_RESULTS.md` for the local run proof. MIT licensed.
