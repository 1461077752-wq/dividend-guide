---
title: "Ex-Dividend Date: Who Receives the Payout"
primaryKeyword: "ex dividend date"
description: "The ex-dividend date decides who gets a US dividend. See how it lines up with the record date after T+1, and how tokenized stocks use a snapshot."
pubDate: 2026-12-01
modDate: 2026-12-01
category: "Basics"
canonicalHub: "/topics/dividend-investing-basics/"
tags: ["ex-dividend date", "record date", "dividends", "settlement"]
image: "/images/articles/ex-dividend-date.webp"
imageWidth: 1200
imageHeight: 675
author: "Henry Zhou"
dataAsOf: "2026-12-01"
searchIntent: "informational"
experienceType: "illustrative"
methodology: "Entitlement language follows Investor.gov and the SEC's ex-dividend bulletin. The T+1 same-day record-date convention is the regular-way US practice after the May 2024 settlement change, cross-checked against Binance's bStocks FAQ description of traditional markets. Dates for a specific fund still come from that fund's issuer."
sources:
  - name: "Investor.gov: Ex-dividend dates"
    url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/ex-dividend-dates"
    accessed: 2026-12-01
  - name: "SEC investor bulletin: Ex-dividend dates"
    url: "https://www.sec.gov/resources-for-investors/investor-alerts-bulletins/investor-bulletins/ex-dividend-dates-when-are-you-entitled-stock-cash-dividend"
    accessed: 2026-12-01
  - name: "Binance FAQ: bStocks, ex-dividend date section"
    url: "https://www.binance.com/en/support/faq/detail/f0c03cd6509a4085b4cce1636f16be38"
    accessed: 2026-12-01
---

The ex-dividend date is the day a US stock or ETF starts trading without the right to the dividend that was just declared. Buy before that date, on a regular-way trade, and you are entitled to the dividend. Buy on the ex-dividend date or after it, and the seller keeps that payment.

OKX and Binance explain the same cutoff in their tokenized-stock dividend notes, because their readers are used to airdrop snapshots. The cutoff has a name in the stock market. It is the ex-dividend date, and it is not the day the cash arrives.

## The four dates, in the order they matter

| Date | What happens | What it does not mean |
|---|---|---|
| Declaration date | The board announces the amount and the schedule | The dividend is not yours yet |
| Ex-dividend date | New buyers no longer get this payment | It is not the payday |
| Record date | The company or fund checks the register | Buying on the record date is often already too late |
| Payment date | Cash is sent to holders who qualified | A late deposit at a broker is not a new ex-date |

Investor.gov's definition is the one to keep: once the stock is trading ex-dividend, a purchase does not include the pending dividend. The SEC's investor bulletin walks through the same entitlement with settlement in mind. Older versions of that bulletin describe the ex-date as the business day before the record date. That matched T+2 settlement. US markets moved to T+1 settlement on 2024-05-28. For a regular-way trade, the ex-dividend date and the record date now usually fall on the same day. Binance's bStocks FAQ states that current market convention in the same words.

You still need to own the shares before the ex-dividend date. "Same day" does not mean "buy anytime on the ex-date."

Special settlement, options exercises, and some foreign listings can use a different gap between the two dates. If the issuer prints both dates, use those printed dates rather than a one-day rule of thumb.

## A cash example with invented inputs

Assume a company declares $0.50 a share, with an ex-dividend date and record date of Wednesday, and a payment date the following week. The price the day before is $40. These numbers are assumptions, not a quote.

| Holder | Trade | This dividend |
|---|---|---|
| A | Bought Tuesday, still holds Wednesday morning | Entitled to $0.50 a share |
| B | Bought Wednesday, the ex-date | Not entitled |
| C | Bought Tuesday and sold Wednesday | Entitled. Selling on the ex-date does not give the dividend back |

On Wednesday the share price is expected to open lower by about the dividend, near $39.50 before any other news. The $0.50 did not appear from outside the company. It left the company's assets and, for holder A, will show up as cash on the payment date. Holder B paid a price that no longer includes that cash.

Taxes, commissions, and the overnight move are outside this table. A dividend cut or a cancelled declaration makes the whole table void. Boards can change a dividend until it is paid.

## Where people mis-time it

The payment date feels like the deadline because that is when cash shows up. It is the last step, not the eligibility step. By the payment date the register was closed days earlier.

A high [dividend yield](/articles/dividend-yield/) the morning of the ex-date is often the price drop, not a new larger dividend. Yield uses the annual dividend divided by the current price. A one-day price gap changes the yield without the company paying more.

Exchange-traded funds use the same four words. The amount and the next ex-date are whatever the fund has published. The [ETF dividend calendar](/data/dividend-calendar/) stores those issuer dates for seven funds and leaves the amount blank when the issuer has not declared it. A page about one fund, such as the [JEPQ dividend date](/articles/jepq-dividend-date/) note, is the place for that fund's calendar. This page is only the rule those calendars rely on.

## Tokenized stocks borrow the cutoff and change the payday

On a tokenized stock, the ex-date is still the snapshot that decides who is included. Binance tells bStocks holders to be in the position before the ex-date. OKX tells holders that the platform credit can land on a different clock from the stock's ex-date and the issuer's pay date.

What does not carry over is the cash. Both products reinvest the net dividend and adjust a multiplier instead of depositing dollars. That mechanism, and the withholding that happens before the reinvestment, is covered in [tokenized stock dividends](/articles/tokenized-stock-dividends/).

## FAQ

### If I buy on the ex-dividend date, do I get the dividend?

No, not on a regular-way US purchase. The dividend stays with the seller. You need to have bought before the ex-dividend date.

### Are the ex-dividend date and the record date the same day?

For most regular-way US trades after the 2024 move to T+1, yes. They were usually one business day apart when stocks settled in two days. Check the dates the company or fund actually published.

### Does the share price fall by the dividend amount?

It is expected to adjust by about that amount, all else equal. Other news the same morning can hide the adjustment. The dividend is a transfer, which is why [what dividends are](/articles/what-are-dividends/) treats the cash and the price together.

### Does selling on the ex-dividend date forfeit the dividend?

No. If you bought before the ex-dividend date, selling on or after that date leaves the dividend with you. You do not have to hold through the payment date to keep a dividend you already qualified for.
