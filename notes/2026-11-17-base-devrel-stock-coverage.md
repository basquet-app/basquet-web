# Why only 27 of Coinbase's stock tokens are buyable in Basquet

Basquet lets people buy baskets of Coinbase's tokenized stocks on Base. Coinbase lists 377 stock tokens on Base, and we can offer 27 of them. Every trade goes through an Aerodrome pool, so a stock has to pass two checks before we let anyone buy it.

## The two checks

1. **The pool is deep enough.** The stock needs an Aerodrome USDC pool holding at least $1,000. Buying $100 and selling it straight back must keep at least $97.
2. **We can confirm the pool's price.** The pool price must be within 15% of a reference price that is no more than 4 days old. Without a reference, we check the pool against the real share price and review the stock by hand.

## Where the 377 drop out

| Step | Tokens left | What stops the rest |
|---|---|---|
| Coinbase stock tokens on Base | 377 | — |
| An Aerodrome pool with at least $1,000 of USDC | 44 | About 330 tokens have no pool or almost no liquidity |
| Price can be confirmed, and passes the $100 check | 27 | No reference price, and some pools are too thin |

- **Reference prices are rare.** Only 12 of the 377 tokens have a `nav_price` in the token list API. For the rest, we can't confirm the price on our own.
- **Example of the risk:** HOOD's pool sat at $77.97 while the stock closed at $72.06. HOOD has no reference price to catch that, so we switched it off.
- **Pools that exist but fail:** SE, SONY and WDC lose 5–22% on a $100 round trip. BRK.B's pool returns no quote at all.
- **Price history is limited.** Base's tokenized-stocks guide lists Chainlink feeds for only 10 tokens: AAPL, AMZN, GOOGL, META, MSFT, MSTR, NVDA, SNDK, SPCX and TSLA. Those feeds start in August 2026. So most baskets can't show a one-year chart.
- **Some big names have no token on Base:** TSM, ASML, SPOT, COIN, MA and NEE.

## What would help

1. **Reference prices for every token.** A `nav_price` in the token list, or a public price endpoint, for all tokens. This would unlock many already-pooled stocks straight away.
2. **More Chainlink feeds,** or any official daily price history for the tokens, so charts can show real past performance.
3. **Liquidity.** Is there a market-maker or incentive programme for Aerodrome pools? Or is there a supported route with deeper liquidity, such as an RFQ or Coinbase's own swap, that apps should use instead?
4. **Plans for TSM, ASML, SPOT, COIN, MA and NEE on Base.**

Numbers checked on Nov 17 2026 against the Coinbase token list API, Aerodrome on Base mainnet and Basquet's price checks.
