# One Sentence, One Unpopular Truth

[![make.fun competition](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Kodoku05/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Kodoku05/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

A single original sentence for the make.fun **One Sentence, One Unpopular Truth** bounty, selected through the workshop in CANDIDATES.md.

## Run

Requires Node.js 22 with TypeScript stripping enabled (22.18 or later recommended); uses only the standard library, with no install step.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The deterministic program validates UTF-8, the 1-200 character limit, nonblank content, and exactly one sentence ending in a single period before writing entry.txt with no trailing newline. Invalid content exits nonzero. MAKEFUN_OUTPUT_DIR defaults to /output.

License: MIT.
