<p align="center">
  <a href="https://www.watchlog.dev"><img src="images/banner.png" alt="Watch Price History API by Watchlog" width="100%"></a>
</p>

# Watch Price History API

[![Get API key](https://img.shields.io/badge/Watchlog-Get%20an%20API%20key-111827)](https://www.watchlog.dev/signup) [![API docs](https://img.shields.io/badge/Docs-API%20reference-0EA5E9)](https://www.watchlog.dev/docs) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Watchlog Watch Price History API** returns every price Watchlog read for a watch reference number or listing over a period, oldest first, with the lowest, highest and average of those prices.

- **Price History of Any Watch** — Every price Watchlog read for a reference or listing id in a currency over the period, whoever tracks it, oldest first, with the lowest, highest and average of those prices.
- **Price History of a Tracked Watch** — The product's latest state and every price read of the period, oldest first.

Use it for watch price charts, "is this a good price?" checks, valuations and market research on luxury watches.

| Endpoint | Request | Cost |
|---|---|---|
| [Price History of Any Watch](#price-history-of-any-watch) | `GET /history` | Free |
| [Price History of a Tracked Watch](#price-history-of-a-tracked-watch) | `GET /products/{id}` | No credit |

## Table of contents

- [How it works](#how-it-works)
- [Price History of Any Watch](#price-history-of-any-watch)
- [Price History of a Tracked Watch](#price-history-of-a-tracked-watch)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Use cases](#use-cases)
- [Why Watchlog?](#why-watchlog)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related repositories](#related-repositories)
- [Support](#support)

## How it works

1. **[Create a Watchlog account](https://www.watchlog.dev/signup)** and copy your API key from [your account](https://www.watchlog.dev/app#api).
2. **Call `https://www.watchlog.dev/api/v1`** with the header `Authorization: Bearer YOUR_API_KEY`.
3. **Use the result** in your app, or let Watchlog email you when a price moves.

```bash
export WATCHLOG_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

## Price History of Any Watch

Every price Watchlog read for a reference or listing id in a currency over the period, whoever tracks it, oldest first, with the lowest, highest and average of those prices. A model with filters (126610LN:used:europe) has its own history, apart from the whole market's (126610LN). A history of more than 5000 points is thinned evenly, keeping its first and last point. No credit is used and nothing is read from the watch market, so a reference or listing id nobody tracked yet has an empty history; limited to 600 reads per hour. The free plan reads the last 30 days: history_limited says when the period asked for was cut.

`GET https://www.watchlog.dev/api/v1/history` · **Free** · [API reference](https://www.watchlog.dev/docs)

### Request parameters

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `watch_id` | query | string | ✅ | watch reference number (126610LN), optionally narrowed to a condition and sellers' region (126610LN:used:europe), or listing id (id49860660) |
| `marketplace` | query | string (`com`, `eu`, `co.uk`) | — | Currency of the prices: com (USD), eu (EUR), co.uk (GBP) |
| `days` | query | integer | — | History period in days. The free plan reads the last 30: history_days says which period was returned. |

### Python example

```python
import os

import requests

API_KEY = os.environ["WATCHLOG_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.get(
    "https://www.watchlog.dev/api/v1/history",
    headers=HEADERS,
    params={
        "watch_id": "126610LN",
        "marketplace": "com",
        "days": "90",
    },
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type PriceHistoryOfAnyWatch = {
  watch_id?: string;
  marketplace?: string;
  currency?: string;
  lowest_price?: number;
  highest_price?: number;
  average_price?: number;
  history_days?: number;
  history_limited?: boolean;
  history?: {
    price?: number;
    in_stock?: boolean;
    coupon?: string;
    seller?: string;
    checked_at?: string;
  }[];
};

const headers = { Authorization: `Bearer ${process.env.WATCHLOG_API_KEY!}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "watch_id": "126610LN",
  "marketplace": "com",
  "days": "90",
});

const response = await fetch(`https://www.watchlog.dev/api/v1/history?${params}`, { headers });
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as PriceHistoryOfAnyWatch;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "watch_id": "126610LN",
  "marketplace": "com",
  "currency": "USD",
  "lowest_price": 13900,
  "highest_price": 14950,
  "average_price": 14316.67,
  "history_days": 90,
  "history_limited": false,
  "history": [
    {
      "price": 14950,
      "in_stock": true,
      "coupon": null,
      "seller": "example",
      "checked_at": "2026-10-01T09:30:35.002Z"
    },
    {
      "price": 13900,
      "in_stock": true,
      "coupon": null,
      "seller": "example",
      "checked_at": "2026-10-24T08:00:10.913Z"
    }
  ]
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `watch_id` | string | watch reference number (126610LN), optionally narrowed to a condition and sellers' region (126610LN:used:europe), or listing id (id49860660) |
| `marketplace` | string | Currency: com (USD), eu (EUR), co.uk (GBP) |
| `currency` | string | ISO 4217 code of the prices: the marketplace's, or a listing's seller's |
| `lowest_price` | number | Lowest price of the period |
| `highest_price` | number | Highest price of the period |
| `average_price` | number | Average of the period's prices |
| `history_days` | integer | Days the history covers |
| `history_limited` | boolean | true when the period asked for was cut to the free plan's 30 days |
| `history[]` | object[] |  |
| `history[].price` | number | null when there was no offer |
| `history[].in_stock` | boolean | Whether it was in stock |
| `history[].coupon` | string | Coupon shown, if any |
| `history[].seller` | string | Country code of the seller (US, DE, UK…): of the cheapest matching listing for a model, of the listing's seller for a listing |
| `history[].checked_at` | string | When the watch market was read |

## Price History of a Tracked Watch

The product's latest state and every price read of the period, oldest first. The history covers every read of this reference on this marketplace, including those made before you added it, so a product added today can come with months of prices; created_at says when you added it. A history of more than 5000 points is thinned evenly, keeping its first and last point. The free plan reads the last 30 days: history_limited says when the period asked for was cut.

`GET https://www.watchlog.dev/api/v1/products/{id}` · **No credit** · [API reference](https://www.watchlog.dev/docs)

### Request parameters

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `id` | path | string | ✅ | product_id returned when the product was added |
| `days` | query | integer | — | History period in days. The free plan reads the last 30: history_days says which period was returned. |

### Python example

```python
import os

import requests

API_KEY = os.environ["WATCHLOG_API_KEY"]
HEADERS = {"Authorization": f"Bearer {API_KEY}"}

response = requests.get(
    "https://www.watchlog.dev/api/v1/products/8f0b3c7e-2a4d-4e51-9c1a-6d2f1b9e7a30",
    headers=HEADERS,
    params={
        "days": "90",
    },
    timeout=120,
)
response.raise_for_status()

data = response.json()
print(data)
```

### TypeScript example

```typescript
type PriceHistoryOfATrackedWatch = {
  product_id?: string;
  watch_id?: string;
  marketplace?: string;
  url?: string;
  title?: string;
  image?: string;
  brand?: string;
  currency?: string;
  price?: number;
  first_price?: number;
  lowest_price?: number;
  highest_price?: number;
  in_stock?: boolean;
  stock?: string;
  coupon?: string;
  seller?: string;
  best_sellers_rank?: string;
  target_price?: number;
  alert_on_drop?: boolean;
  alerts_paused?: boolean;
  interval_minutes?: number;
  status?: string;
  pause_reason?: string;
  last_error?: string;
  found_on?: string[];
  [key: string]: unknown;
};

const headers = { Authorization: `Bearer ${process.env.WATCHLOG_API_KEY!}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "days": "90",
});

const response = await fetch(`https://www.watchlog.dev/api/v1/products/8f0b3c7e-2a4d-4e51-9c1a-6d2f1b9e7a30?${params}`, { headers });
if (!response.ok) throw new Error(`HTTP ${response.status}: ${await response.text()}`);

const data = (await response.json()) as PriceHistoryOfATrackedWatch;
console.log(data);
```

### Output example

Example response from the API reference, abridged.

```json
{
  "product_id": "8f0b3c7e-2a4d-4e51-9c1a-6d2f1b9e7a30",
  "watch_id": "126610LN",
  "marketplace": "com",
  "url": "https://www.watchlog.dev/go/126610LN",
  "title": "Rolex Submariner Date 126610LN",
  "image": "https://www.watchlog.dev/api/images/0123456789abcdef0123456789abcdef.jpg",
  "brand": "Rolex",
  "currency": "USD",
  "price": 14100,
  "first_price": 14950,
  "lowest_price": 13900,
  "highest_price": 14950,
  "in_stock": true,
  "stock": "42 listings",
  "coupon": null,
  "seller": "example",
  "best_sellers_rank": null,
  "target_price": 13500,
  "alert_on_drop": true,
  "alerts_paused": false,
  "interval_minutes": 1440,
  "status": "active",
  "pause_reason": null,
  "last_error": null,
  "found_on": []
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `product_id` | string | Id of this watchlist entry |
| `watch_id` | string | A watch model's reference number (126610LN), optionally followed by a condition (:new, :used) and where its sellers are (:europe, :north-america, :asia-pacific, |
| `marketplace` | string | Currency: com (USD), eu (EUR), co.uk (GBP) |
| `url` | string | Link to the watch's listings (a model) or to the listing |
| `title` | string | null until the first check |
| `image` | string | Main product image |
| `brand` | string | Watch brand |
| `currency` | string | ISO code, e.g. USD, EUR, GBP. A listing keeps its seller's currency |
| `price` | number | Latest price: a model's lowest asking price among the listings matching its filters, or the listing's; null when none has a price |
| `first_price` | number | Price at the first check. It starts over, like lowest_price and highest_price, if the price's currency changes. A price the store converted to another currency  |
| `lowest_price` | number | Lowest price seen |
| `highest_price` | number | Highest price seen |
| `in_stock` | boolean | null until the first check |
| `stock` | string | How many listings match a model ("42 listings"), or "For sale" / "Sold" for a listing |
| `coupon` | string | Always null: listings have no coupons |
| `seller` | string | Country code of the seller (US, DE, UK…): of the cheapest matching listing for a model, of the listing's seller for a listing |
| `best_sellers_rank` | string | Always null for watches |
| `target_price` | number | Alert threshold |
| `alert_on_drop` | boolean | Email when the price drops or the product is back on the market (on the free plan, for the first 5 products with an alert) |
| `alerts_paused` | boolean | true when the product has an alert set (alert_on_drop or target_price) but no email goes: past the free plan's 5 products with an alert. A plan or a credit pack |
| `interval_minutes` | integer | Minutes between two checks |
| `status` | string | Paused products aren't checked |
| `pause_reason` | string | Who paused it: user (you, resumed with paused: false) or team (our team: only we resume it, write to us; paused: false answers paused_by_team). null while activ |
| `last_error` | string | Why the last check didn't go through, if it didn't |
| `found_on` | string[] | Always empty: there is no other marketplace to find it on |

## Code examples in other languages

Ready-to-run examples live in [`examples/`](examples); each reads your key from `WATCHLOG_API_KEY`.

| Language | `watch-history` | `tracked-history` |
|---|---|---|
| cURL (Bash) | [watch_history.sh](examples/curl/watch_history.sh) | [tracked_history.sh](examples/curl/tracked_history.sh) |
| PHP | [watch_history.php](examples/php/watch_history.php) | [tracked_history.php](examples/php/tracked_history.php) |
| C# | [WatchHistory.cs](examples/csharp/WatchHistory.cs) | [TrackedHistory.cs](examples/csharp/TrackedHistory.cs) |
| Go | [watch_history.go](examples/go/watch_history.go) | [tracked_history.go](examples/go/tracked_history.go) |
| Java | [WatchHistoryExample.java](examples/java/WatchHistoryExample.java) | [TrackedHistoryExample.java](examples/java/TrackedHistoryExample.java) |
| Ruby | [watch_history.rb](examples/ruby/watch_history.rb) | [tracked_history.rb](examples/ruby/tracked_history.rb) |
| Node.js | [watch_history.mjs](examples/nodejs/watch_history.mjs) | [tracked_history.mjs](examples/nodejs/tracked_history.mjs) |

## Use cases

- **Price charts** — Plot a reference's market price over time in your app.
- **Valuations** — Compare an offer with the lowest and average price of the period.
- **Market research** — Study how new and pre-owned prices move, region by region.

## Why Watchlog?

- **Track a model or a single listing** — a reference number is priced at the lowest asking price across the market; a listing at its own asking price until it's sold.
- **Compare like with like** — narrow a reference to new or pre-owned watches and to the sellers' region or country (`126610LN:used:europe`), each with its own price history.
- **Price history for any reference** — read every price Watchlog has seen, free and without tracking the watch.
- **Alerts by email** — price drops, target prices and watches back on the market.
- **Pay for what you check** — each price check costs 1 credit (about 30 credits a month for a watch checked daily) and failed checks are refunded. Free for 50 products.
- **Use it your way** — the same API key works with the REST API, the MCP server and the Chrome extension.
- **Copy-paste examples** — Python and TypeScript in each README, 7 more languages in `examples/`.

## FAQ

### How do I authenticate?

[Create a Watchlog account](https://www.watchlog.dev/signup), copy your API key from [your account](https://www.watchlog.dev/app#api) and send it as `Authorization: Bearer YOUR_API_KEY` with every request to `https://www.watchlog.dev/api/v1`. Keys start with `wlg_`.

### How much does it cost?

`GET /history`: Free, `GET /products/{id}`: No credit. Watchlog is free for 50 products; a product checked daily uses about 30 credits a month and failed checks are refunded. See [Watchlog pricing](https://www.watchlog.dev/pricing).

### Why is the history of my reference empty?

`GET /history` reads nothing from the market, so a reference nobody tracked yet has an empty history. Track it to start collecting prices.

### Do filtered references have their own history?

Yes. `126610LN:used:europe` has its own history, apart from the whole market's `126610LN`.

### Is there a limit?

`GET /history` is free and limited to 600 reads per hour. The free plan reads the last 30 days. A history of more than 5000 points is thinned evenly, keeping its first and last point.

### Which currencies are supported?

`marketplace` picks the currency of the prices: `com` (USD), `eu` (EUR) or `co.uk` (GBP).

### What can I track?

A watch model by its reference number (`126610LN`, `5711/1A-010`), optionally narrowed to a condition and the sellers' region (`126610LN:used:europe`), or one listing by its id (`id49860660`) or its link. Find both with `GET /search`.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Watchlog from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@watchlogdev/sdk`](https://www.npmjs.com/package/@watchlogdev/sdk) | `npm install @watchlogdev/sdk` |
| Python | [`watchlogdev`](https://pypi.org/project/watchlogdev/) | `pip install watchlogdev` |
| Go | [`watchlog-go`](https://pkg.go.dev/github.com/watchlogdev/watchlog-go) | `go get github.com/watchlogdev/watchlog-go` |
| .NET | [`Watchlog`](https://www.nuget.org/packages/Watchlog) | `dotnet add package Watchlog` |
| Ruby | [`watchlogdev`](https://rubygems.org/gems/watchlogdev) | `gem install watchlogdev` |
| PHP | [`watchlogdev/sdk`](https://packagist.org/packages/watchlogdev/sdk) | `composer require watchlogdev/sdk` |
| Java | [`watchlog-java`](https://github.com/watchlogdev/watchlog-java) | build from source, see its README |
| CLI | [`@watchlogdev/cli`](https://www.npmjs.com/package/@watchlogdev/cli) | `npm install -g @watchlogdev/cli` |
| MCP server | [`@watchlogdev/mcp`](https://www.npmjs.com/package/@watchlogdev/mcp) | `npx -y @watchlogdev/mcp` |

## Related repositories

- [Watch Price Tracker API](https://github.com/watchlogdev/watch-price-tracker-api)
- [Watch Price Alerts API](https://github.com/watchlogdev/watch-price-alerts-api)
- [Watch Search API](https://github.com/watchlogdev/watch-search-api)
- [All Watchlog repositories](https://github.com/watchlogdev)

## Support

- 📚 Read the [API reference](https://www.watchlog.dev/docs).
- ✉️ Write to [contact@watchlog.dev](mailto:contact@watchlog.dev).
- 🔑 [Get your API key](https://www.watchlog.dev/signup).

---

<p align="center">
  <a href="https://www.watchlog.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Watchlog" height="28">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.watchlog.dev">Watchlog</a>. Examples are released under the MIT license.</sub>
</p>
