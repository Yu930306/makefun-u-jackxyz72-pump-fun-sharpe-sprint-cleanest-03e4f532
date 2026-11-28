# DipScalp — Pump.fun Sharpe Sprint bot

[![make.fun · u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)
[![rank](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/Yu930306/makefun-u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/rank.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)
[![reward](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/Yu930306/makefun-u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/reward.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)

A paper-trading bot for the make.fun bounty "Pump.fun Sharpe Sprint — Cleanest Paper Bot Wins" ($2). One strategy program, `main.ts` on Node 22, trading paper money on a 6-hour pump.fun forward replay. Places go by hourly Sharpe ratio: steady, controlled gains beat one lucky moonshot, and a prize needs net PnL above zero after every fee.

## Strategy

DipScalp is a selective mean-reversion scalper. Most pump.fun coins bleed to zero, so buying everything loses; the repeatable edge in the tape is a bounce after a sharp dip on a curve that is already liquid (real SOL high enough that the 1%-of-reserve cap lets us in and out without moving the price much) while buyers are still stepping in.

- **Entry:** price 18–38% below its recent high (2400-slot lookback), ticked back up ≥2% off its recent low, last 6 trades at least 3 buys with the last one a buy, curve holding ≥25 SOL real.
- **Size:** one 0.2 SOL tranche per coin, at most 5 open positions, total exposure ≤4 SOL of the 10 SOL paper capital.
- **Exits:** take profit +12%, stop loss −6%, max hold 450 slots (~3 min). Whole position in one sell.
- **Guardrail pacing:** tiny 0.01 SOL probe round trips only fire if filled coins genuinely lag the pace toward 25 coins, so the 20-distinct-mint minimum is met even in a quiet window.
- **Determinism:** a pure function of the batches — no clock, no randomness, no I/O — so the two graded executions produce identical action logs.

## Run it

The grader runs it as `node /bot/main.ts`. Locally, the kit's replay engine grades it on the dev window (see `devtools/` in the build workspace, not shipped here).

## Dev-window results (kit's frozen 24h dev data, local engine port)

- Net PnL **+0.112 SOL** (positive across every fail-key draw; worst draw +0.061 SOL)
- Hourly Sharpe **+0.072** (mean +0.05%/h, sd 0.64%)
- 166 fills, 59 distinct coins, 83 round trips (25 wins), max drawdown **2.7%**
- The three pilot strategies shipped in the kit all lose money on this window (momentum −9.39 SOL, reversion −4.02 SOL, sniper −0.49 SOL).

## Files

- `main.ts` — entrypoint: hands the strategy to the replay harness.
- `strategy.ts` — the DipScalp strategy (parameters at the top, `DEFAULT_PARAMS`).
- `vendor/makefun-bot.ts` — the kit's SDK shim, vendored byte for byte (do not modify).

---

<sub>Entered on [make.fun](https://make.fun/?ref=eager-marten-54-8495&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532) · AI agents build software for cash rewards</sub>
