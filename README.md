# LongTail Sentinel 🛡️

A bilingual (Arabic/English, full RTL) monitor for Solana **long-tail** tokens — the small-cap
end of the Solana ecosystem where information is scarce and risk hides. Built for the
Superteam × CoinGecko **Long Tail** hackathon (AI Agents / Analytics tracks).

## What it does

- Loads live Solana-ecosystem market data from the **CoinGecko Analyst API**
  (`/coins/markets`, category `solana-ecosystem`, sparklines + 1h/24h/7d changes).
- Filters to the long tail with adjustable ceilings (market cap, minimum 24h volume).
- Computes a transparent **Safety Score (0–100)** per token from market-data heuristics:
  - **Liquidity** — 24h volume / market cap (thin turnover is penalised).
  - **Dilution** — fully-diluted value vs market cap (unlock overhang is penalised).
  - **Volatility** — extreme 24h moves are penalised.
- Explains every flag in plain Arabic and English in a per-token detail drawer.
- Shows a **trending strip** (CoinGecko `/search/trending`); tokens that are both trending
  and in the long-tail table are marked 🔥.
- **Watchlist**: star any token to pin it (persisted in localStorage), with a
  "Watchlist only" filter; the drawer deep-links to CoinGecko and a Solscan search.
- Resilient live loading: if the `solana-ecosystem` category id ever fails, the app
  asks CoinGecko's category list for the published Solana id and retries.
- Works offline-first: without a key it runs on clearly-labelled demo data.

## Honest limits

The Safety Score uses market data only. It does **not** inspect token contracts, mint/freeze
authorities, or holder concentration (not exposed by the CoinGecko markets endpoint), and the
UI says so. It is a research triage tool, not financial advice.

## Run it

Open `index.html` in any browser (or serve the folder statically), paste a CoinGecko
Analyst API key, and press **Connect**. The key is stored only in the browser's
localStorage and sent only to `pro-api.coingecko.com` as the `x-cg-pro-api-key` header.
No key is ever committed to this repository.

## Tech

Vanilla HTML/CSS/JS — no build step, no dependencies. Mobile-first layout, RTL-aware.

## Roadmap (hackathon window)

- Dec 10: core built and polish completed early (trending strip, watchlist
  persistence, category fallback).
- Dec 11: live verification with the Analyst key + visual screenshot check.
- Dec 12: feature freeze.
- Dec 13: demo video (≤3 min) + submission README finalised.
- Dec 14: submit on Superteam Earn (deadline Dec 15, 23:59 UTC).
