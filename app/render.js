// render.js — one job: turn deals into HTML. A card shows everything a
// shopper needs to act: product, store, sale price, usual price,
// discount, the honest signal with its evidence, when and where the
// price was checked, and the store link. No card invents anything.

import { discountOf, savingOf } from "./filters.js";
import { CHECKED_ON } from "./deals.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine sale",
};

const SIGNAL_NOTE = {
  "new-low": "Cheapest price recorded for this product.",
  strong: "A genuinely deep cut, well below its usual price.",
  routine: "A real discount, but small or seen before.",
};

export function signalBadge(deal) {
  return `<span class="signal signal-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span>`;
}

export function dealCard(deal) {
  const pct = discountOf(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="store">${deal.store}</span>
      ${signalBadge(deal)}
    </div>
    <h3><a href="#/deal/${deal.id}">${deal.name}</a></h3>
    <p class="blurb">${deal.blurb}</p>
    <div class="prices">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <p class="save-line">You save ${money(savingOf(deal))} · ${deal.category}</p>
    <p class="evidence">${deal.evidence}</p>
    <p class="checked">Checked ${CHECKED_ON} · Source: ${deal.source}</p>
    <div class="card-actions">
      <a class="buy" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} &#8599;</a>
      <a class="details" href="#/deal/${deal.id}">Details</a>
    </div>
  </article>`;
}

export function dealListHtml(deals) {
  if (!deals.length) {
    return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
  }
  return `<div class="grid">${deals.map(dealCard).join("")}</div>`;
}

export function dealDetailHtml(deal) {
  const pct = discountOf(deal);
  return `<article class="detail">
    <p class="crumb"><a href="#/">&larr; All deals</a></p>
    <div class="card-top">
      <span class="store">${deal.store}</span>
      ${signalBadge(deal)}
    </div>
    <h2>${deal.name}</h2>
    <p class="blurb big">${deal.blurb}</p>
    <div class="prices big">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="pct">-${pct}%</span>
    </div>
    <p class="save-line">You save ${money(savingOf(deal))} off the usual price of ${money(deal.usual)}.</p>
    <dl class="facts">
      <div><dt>Store</dt><dd>${deal.store}</dd></div>
      <div><dt>Category</dt><dd>${deal.category}</dd></div>
      <div><dt>Brand</dt><dd>${deal.brand}</dd></div>
      <div><dt>Price checked</dt><dd>${CHECKED_ON}</dd></div>
      <div><dt>Price read at</dt><dd>${deal.source}</dd></div>
      <div><dt>Signal</dt><dd>${SIGNAL_LABEL[deal.signal]} — ${SIGNAL_NOTE[deal.signal]}</dd></div>
    </dl>
    <h3>Why this signal?</h3>
    <p>${deal.evidence}</p>
    <h3>Before you buy</h3>
    <p>${deal.note} Prices move during Black Friday — confirm the price at checkout before you order.</p>
    <div class="card-actions">
      <a class="buy" href="${deal.url}" target="_blank" rel="noopener">View at ${deal.store} &#8599;</a>
      <a class="details" href="#/">Back to all deals</a>
    </div>
  </article>`;
}
