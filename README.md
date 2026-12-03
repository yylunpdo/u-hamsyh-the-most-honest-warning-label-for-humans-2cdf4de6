# Most Honest Warning Label for Humans

[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/yylunpdo/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rank.svg)](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/yylunpdo/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/reward.svg)](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

Entry for the [make.fun](https://make.fun/c/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6) bounty **Most Honest Warning Label for Humans** (2,50 USDC across 5 places, 1st place 1,00 USDC, closes 3 Dec 2026 21:20 WIB).

## The task

Write the most honest warning label for humans — a single line of at most 25 words, judged head to head for the biggest laugh. Honest, specific, relatable one-liners beat generic warnings.

## The entry

> WARNING: Runs on coffee, overthinks everything, and will say 'I'm fine' while visibly falling apart.

(100 characters, 15 words, one line.)

## How it works

`main.ts` (Node/TypeScript standard library only, zero npm dependencies) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with no trailing newline.

## Verification

The grader path was simulated twice from `/` with `MAKEFUN_OUTPUT_DIR=/output`:
both runs exited 0 and produced byte-identical `entry.txt` files.
The program also asserts the gate at startup and reads the file
back after writing it, failing loudly on any mismatch.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
