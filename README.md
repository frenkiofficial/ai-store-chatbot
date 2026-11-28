<!-- Built by @frenkiofficial — https://github.com/frenkiofficial -->
# Luna Boutique — AI Store Chatbot Demo

A demo online fashion store for women, with **Luna**, a rule-based AI store
assistant that answers shoppers in the chat widget. Built as a portfolio demo
for **Aqua Ter** (AI Engineer services for online stores).

**Live demo:** https://frenkiofficial.github.io/ai-store-chatbot/

> All content is fictional sample data for demonstration only. Luna Boutique
> is not a real store, the products and orders do not exist, and no payment
> is ever taken.

## What you can try

Open the live demo and click the pink **Luna** button (bottom right), or tap
one of the suggested questions. Try these:

| Try asking Luna | What she does |
|---|---|
| `Do you have a summer dress in size M?` | Recommends matching dresses with prices, sizes and stock |
| `Show me dresses under $70` | Filters the 12-piece collection by category and price |
| `How much is shipping to the US?` | Lists US Standard / Express / Overnight / International rates |
| `Track my order LB-12345` | Shows the status and timeline of sample order LB-12345 (also try LB-12346 and LB-12347) |
| `What is your return policy?` | Explains the 30-day returns and free size exchanges |
| `Do you have a promo code?` | Gives the `WELCOME10` first-order code |
| `Talk to a human` | Gives support hours and the support email |
| `What is the cheapest item?` | Lists the three lowest-priced pieces |

The store itself is fully clickable too: filter by category, open a product
to pick a size, add items to the bag, and watch the free-shipping progress
toward $75. Checkout is a demo — no payment is taken.

## How Luna works

- **Rule-based, local data only.** Luna matches keywords, product names,
  categories, sizes and prices against `data.js`. There is no backend, no
  paid API, and no API key — nothing leaves your browser.
- **Honest when she doesn't know.** If a question has no confident answer,
  Luna says so plainly and offers to connect you with a human, instead of
  guessing.
- **Sample orders:** `LB-12345` (delivered), `LB-12346` (shipped),
  `LB-12347` (processing). Any other number gets a clear “not found” reply.

## Run it locally

```bash
# Any static server works, for example:
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` in a browser — everything runs client-side.

## Files

| File | What it is |
|---|---|
| `index.html` | Storefront, bag drawer, quick-view modal, chat widget |
| `styles.css` | All styling (responsive, mobile-friendly) |
| `data.js` | Store data: 12 products, shipping, returns, sample orders |
| `app.js` | Storefront logic + Luna's rule-based answers (`LUNA_answer`) |
| `README.md` | This file |

## Want this for your store?

This demo was built by Aqua Ter. If you run an online store and want a
chatbot like Luna — trained on *your* products, policies and order data —
send a message with your store link and roughly how many support messages
you get per week. Pricing is agreed after the scope is clear; there is no
fixed price upfront.

Built by [@frenkiofficial](https://github.com/frenkiofficial)
