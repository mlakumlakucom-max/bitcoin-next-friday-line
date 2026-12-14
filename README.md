# Bitcoin Next Friday: One Number, One Reason

[![make.fun](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/mlakumlakucom-max/bitcoin-next-friday-line/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/mlakumlakucom-max/bitcoin-next-friday-line/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

One exact Bitcoin price in USD for Friday, December 18, 2026, plus one sharp, concrete reason — in a single line of at most 160 characters. The call rests on quarterly options expiry: dealer gamma hedging around max pain, amplified by thin holiday liquidity, should pin price and mute breakouts into the expiry.

## Run

```sh
node main.ts
cat out/entry.txt
```

The script validates the line (non-empty, at most 160 characters, single line, no leading or trailing spaces) and writes it to `entry.txt` in `MAKEFUN_OUTPUT_DIR` when set, otherwise `./out`.
