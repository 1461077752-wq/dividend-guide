---
title: "Tokenized Stock Dividends: Not Paid in Cash"
primaryKeyword: "tokenized stock dividends"
description: "OKX and Binance tokenized-stock dividends are not cash. See how the multiplier, withholding, and a brokerage dividend differ."
pubDate: 2026-12-01
modDate: 2026-12-01
category: "Basics"
canonicalHub: "/topics/dividend-investing-basics/"
tags: ["tokenized stocks", "dividends", "OKX", "Binance", "withholding tax"]
image: "/images/articles/tokenized-stock-dividends.webp"
imageWidth: 1200
imageHeight: 675
author: "Henry Zhou"
dataAsOf: "2026-12-01"
searchIntent: "informational"
experienceType: "illustrative"
methodology: "Platform rules are taken from OKX Help and Binance's bStocks FAQ and Academy notes, accessed 2026-12-01. The only arithmetic example is the one OKX publishes. Tax treatment is described at the rule level and is not a personal tax result."
sources:
  - name: "OKX Help: Unified Tokenized Stocks"
    url: "https://www.okx.com/en-us/help/unified-tokenized-stocks"
    accessed: 2026-12-01
  - name: "OKX Help: Corporate Actions Handling Mechanism"
    url: "https://www.okx.com/en-us/help/corporate-actions-handling-mechanism"
    accessed: 2026-12-01
  - name: "OKX Learn: Unified Tokenized Stock Trading"
    url: "https://www.okx.com/en-us/learn/learn-about-tokenized-stock-trading"
    accessed: 2026-12-01
  - name: "Binance FAQ: bStocks"
    url: "https://www.binance.com/en/support/faq/detail/f0c03cd6509a4085b4cce1636f16be38"
    accessed: 2026-12-01
  - name: "IRS Publication 515, Withholding of Tax on Nonresident Aliens"
    url: "https://www.irs.gov/publications/p515"
    accessed: 2026-12-01
---

A tokenized stock on OKX or Binance can pass through the economic value of a company dividend. It does not pay that dividend into your account as cash, and holding the token does not make you a shareholder of the company.

That is the gap between a brokerage dividend and the dividend sections on OKX Help and Binance's bStocks pages. The company still declares a dividend. What changes is who holds the share, how the cash is reused, and what balance you see afterward.

## What a brokerage dividend does

If you hold the share in a brokerage account, you are the shareholder for that position. After the board declares a dividend, eligibility is set by the [ex-dividend date](/articles/ex-dividend-date/). On the pay date, the cash is credited to the account unless you have turned on a dividend reinvestment plan.

The cash is part of your return. It is not extra value created on the pay date. The share price is expected to adjust by about the dividend amount when the stock goes ex-dividend. For the company-side definition, see [what dividends are](/articles/what-are-dividends/).

## What OKX does with the dividend

OKX's Unified Tokenized Stock help, updated through September 2026 and again in the corporate-actions note checked on 2026-11-30, says the product gives price exposure to a stock or ETF. It does not represent ownership of the equity, and it does not carry voting rights unless a provider says so. OKX is the distributor and trading venue. The tokens are issued by third parties. The current provider named on the help page is xStocks (Backed Assets).

Dividends are not paid as cash. The provider reinvests the dividend and OKX increases your share-unit balance in proportion to the eligible holding. The increase matches the net amount the provider actually reinvests, after any withholding tax the provider applies. OKX states that it does not set or control that withholding rate.

OKX publishes the conversion as:

**Additional units = eligible holdings × (new multiplier ÷ old multiplier − 1)**

Its worked example uses 100 eligible units and a multiplier moving from 1.02 to 1.0251:

100 × (1.0251 ÷ 1.02 − 1) = 0.5 units

The balance becomes 100.5 units, subject to the platform's precision rules. Because the new multiplier already reflects any tax the issuer withheld, you do not subtract tax a second time from this result.

Two operating details matter more than the formula:

- Trading continues. Orders, positions, liquidations, and margin keep running. Deposits, withdrawals, and internal transfers of that asset pause briefly while balances are reset.
- Spot and perpetual products do not use the same dividend amount. OKX says the spot increase uses the net amount reinvested by the issuer. A perpetual contract's cash adjustment uses the gross per-share dividend. A perpetual position does not deliver the underlying shares.

OKX also notes that the stock's ex-dividend date, the issuer's pay date, and the time the platform credits the balance can differ. The credit is recorded as a dividend entry in account statements.

## What Binance bStocks does with the dividend

Binance's bStocks FAQ, updated 2026-11-30, describes the same economic idea with a different display. Dividends are not a separate cash payout. If the issuer receives a cash dividend on the underlying security, the issuer generally expects to reinvest the net amount — after withholding taxes, fees, costs, and other deductions — into more of the same security, and to reflect that through a multiplier.

What you see:

| Item | What changes |
|---|---|
| Raw token balance | Stays the same |
| Displayed balance | Rises, because the multiplier rose |
| On-chain transfer | None. There is no incoming token transfer the way a staking reward would appear |
| Your action | None, if you already held before the ex-date |

Binance's own eligibility line matches a regular-way stock: buy before the ex-date and you are included; buy on or after the ex-date and that cycle is not yours. The FAQ calls the record date the snapshot. The multiplier updates after that snapshot.

The same FAQ says a withholding tax is applied to all dividends before reinvestment, that this is standard US-source withholding for non-US persons, and that the rate does not change with the holder's country of residence. Binance Academy and the bStocks launch notes described the rate then in force as 30%. That "currently" is the platform's wording. This page does not treat 30% as a permanent statutory result for every reader.

bStocks holders do not receive voting rights in the company. Binance says the tax, timing, and economic result can differ from holding the share directly. "Generally expects" is the issuer's plan, not a right you can enforce as a registered shareholder.

## The three ways to receive the same company dividend

| | Brokerage share | OKX Unified Tokenized Stock | Binance bStocks |
|---|---|---|---|
| What you hold | The share | Price exposure, token issued by a third party | A token that tracks the share; you are not the shareholder |
| Dividend form | Cash, unless you opted into reinvestment | More share-units, from the net amount reinvested | A higher displayed balance; raw token count unchanged |
| Who sets withholding | The broker, using your tax form | The issuer or custodian, not OKX | Applied before reinvestment; Binance says it does not vary by country of residence |
| Voting | Yes, for shares you hold | No, unless a provider explicitly says otherwise | No |
| During the event | The account stays open; cash arrives on the pay date | Trading stays open; deposits and withdrawals pause briefly | Spot trading stays open; deposits, withdrawals, and conversion can pause |

A company that does not pay a dividend does not produce one of these credits. Tokenization does not invent a dividend. NVIDIA is a useful check: the company does pay a cash dividend, and both platforms have had to say how that cash is reflected. The amount and dates still come from NVIDIA, which we track separately in the [NVIDIA dividend](/articles/nvidia-dividend/) note.

## Withholding, without turning it into tax advice

IRS Publication 515 describes a 30% withholding rate on US-source income such as dividends paid to a foreign person, unless a tax treaty or a code exception reduces it. A treaty rate is not automatic. Someone has to apply it.

OKX says the issuer deducts whatever tax applies and that OKX does not set the rate. Binance says its bStocks withholding is the US-source rate for non-US persons and is the same regardless of where the holder lives. Those are product rules. They are not a determination of the tax you owe in the country where you file. Return of capital can be treated differently from a dividend: OKX's own STRC note says a distribution classified as return of capital was reinvested without US dividend withholding. That is one distribution's classification, not a rule for every preferred stock or every token.

## What this page will not tell you

It will not tell you to move a dividend stock from a brokerage account onto an exchange. Product access depends on the country, the account, and the issuer schedule, and both platforms say the documents can change. A multiplier increase is a reinvestment of value that already belonged to the position. It is not a yield you can compare with a [dividend yield](/articles/dividend-yield/) on a cash-paying share until you know the price, the tax withheld, and the fees taken out first.

For listed US funds that do pay cash on a published calendar, use the [ETF dividend calendar](/data/dividend-calendar/). Those figures are issuer distributions, not exchange multiplier updates.

## FAQ

### Do tokenized stocks pay dividends?

They can reflect a dividend the underlying company declares. On the OKX and Binance products checked for this page, that reflection is more units or a higher displayed balance, not a cash deposit.

### Is the extra balance profit?

No. It is the net dividend, reinvested. The position's price exposure still moves with the stock, and the stock's own price typically adjusts on the ex-dividend date.

### Can I use the OKX formula on a Binance balance?

No. OKX's formula converts its share-unit balance with the issuer multiplier it publishes. Binance describes a multiplier on the token's displayed balance and says the raw token count does not change. Use each platform's account record for that event.

### Does a 30% withholding rate apply to every reader?

No. Thirty percent is the IRS statutory rate for US-source dividends paid to a foreign person when no treaty reduction is applied, and it is the rate Binance's launch materials called "current" for bStocks. Your filing country, a treaty claim, and the character of the distribution can change the result. This page is not tax advice.
