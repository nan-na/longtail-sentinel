# LongTail Sentinel 🛡️

A bilingual (Arabic/English, full RTL) monitor for Solana **long-tail** tokens — the small-cap
end of the Solana ecosystem where information is scarce and risk hides. Built for the
Superteam × CoinGecko **Long Tail** hackathon (AI Agents / Analytics tracks).

**Live demo:** https://nan-na.github.io/longtail-sentinel/ (runs on clearly-labelled demo
data without a key; paste a CoinGecko Analyst key for live data)
**Demo video:** https://x.com/mo_ha_mma_d/status/2132177784478818695 (58s narrated walkthrough)
**Repo:** https://github.com/nan-na/longtail-sentinel

## How the CoinGecko API is used

CoinGecko data is the core of the product, not an add-on:

- `GET /coins/markets` (category `solana-ecosystem`, sparklines, 1h/24h/7d price change,
  market cap, FDV, 24h volume) loads the live Solana token universe the app triages.
- The **Safety Score** is computed from those CoinGecko fields: liquidity
  (24h volume / market cap), dilution (FDV vs market cap), and volatility (24h move).
- `GET /search/trending` powers the trending strip; tokens that are both trending and in
  the long-tail table are marked 🔥.
- If the `solana-ecosystem` category id ever fails, the app reads CoinGecko's category
  list, finds the published Solana id, and retries.
- All market data shown is attributed to CoinGecko in the UI ("Powered by CoinGecko API").

## How it uses Solana

The app works on Solana onchain-ecosystem market data: it monitors Solana-ecosystem
tokens specifically, triages the small-cap long tail of that ecosystem, and deep-links
each token to its CoinGecko page and a Solscan search for onchain follow-up.

## Built during the hackathon

The whole project was built inside the hackathon window (Dec 1–15, 2026): core dashboard
and Safety Score on Dec 10, live verification with the Analyst key on Dec 11, feature
freeze on Dec 12, demo video and submission packaging on Dec 12–13. Nothing here is a
pre-existing product; there was no earlier version.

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
- Dec 12: feature freeze; demo video built (58s, English narration + burned captions,
  from the Dec 11 live-verification screenshots).
- Dec 13: submission packaging (this README, .env.example, live demo link, X post).
- Dec 14: submit on Superteam Earn (deadline Dec 15, 23:59 UTC).
