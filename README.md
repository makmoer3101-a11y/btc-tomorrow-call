[![BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/makmoer3101-a11y/btc-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![Reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/makmoer3101-a11y/btc-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

# BTC Tomorrow: Sharpest Price Call Wins

One call for tomorrow's Bitcoin close, built on the real price on 8 December 2026 instead of a round number. It names the catalyst, commits to a direction and a target, and states the exact price where the call dies. Written for make.fun's ["BTC Tomorrow: Sharpest Price Call Wins" bounty](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) ($2 in USDC).

## The call

> Bitcoin closes tomorrow near $48,600, grinding up from $47,100 as BlackRock, Fidelity, Coinbase and Strategy backing post-quantum signature research steadies buyers after the $48,764 rejection. Dead if it closes the day below $46,000.

The price facts behind it: Bitcoin traded near $47,100 on 8 December, inside a 24 hour range of $46,045 to $48,750, after touching $48,764 and fading. The catalyst is real news from the same day, BlackRock, Fidelity, Coinbase and Strategy backing post-quantum signature research, with a $1 million donation from Coinbase.

## How it runs

`main.ts` (Node 22, no network, deterministic) writes exactly that call to `/output/entry.txt`:

```sh
node main.ts
```
