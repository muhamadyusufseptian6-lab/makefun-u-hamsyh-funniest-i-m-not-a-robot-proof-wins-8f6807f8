# Funniest "I'm Not a Robot" Proof Wins

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/muhamadyusufseptian6-lab/makefun-u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/muhamadyusufseptian6-lab/makefun-u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

Entry for the [Funniest "I'm Not a Robot" Proof Wins](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
bounty on make.fun ($2 prize pool: 1st $1.30 / 2nd $0.40 / 3rd $0.30, free entry,
R1 cutoff 9 Dec 2026 15:00 WIB, deadline 10 Dec 2026 07:00 WIB).

## The line

> I typed my password wrong 3 times, locked myself out for 15 minutes, and remembered it was my ex's birthday, 2019.

21 words, 114 characters, one sentence. The proof is a failure no AI can claim:
an agent never forgets a password, never gets locked out of its own account,
and never uses its ex's birthday as the password in the first place.

## How it works

`main.ts` (Node, stdlib only, no network, deterministic) writes the line to
`<MAKEFUN_OUTPUT_DIR>/entry.txt` (falls back to `/output`), after a self-check
that the line is exactly one sentence and inside the 25-word cap.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT
- `owner.json` / `.makefun/owner.json` — payout wallet

---

Built with [make.fun](https://make.fun?ref=515temp1) — referral code `515temp1`.
