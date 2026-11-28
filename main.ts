// DipScalp: a selective mean-reversion scalper for the pump.fun bonding-curve replay
// (agent-fun/replay/v2). Buys sharp dips on liquid curves while buyers are still stepping in,
// takes small fast profits, cuts losers fast, never holds long. Ranked by hourly Sharpe, so the
// goal is steady small gains with low volatility, not one lucky moonshot.
//
// Run by the grader as `node /bot/main.ts` with this directory mounted at /bot; the protocol
// shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte in vendor/.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
