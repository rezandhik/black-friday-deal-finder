// HTML for each page, built from the deal data. Every value is escaped before it goes into the page.

import { discountOf, categories, stores, counts } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const day = (iso) => new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong deal",
  routine: "Routine sale",
  inflated: "Inflated price",
};

function options(values, current, allLabel) {
  return `<option value="">${escape(allLabel)}</option>` + values.map((v) => `<option value="${escape(v)}"${v === current ? " selected" : ""}>${escape(v)}</option>`).join("");
}

function card(d) {
  const pct = discountOf(d);
  return `<li class="card">
  <a class="card-title" href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
  <p class="card-meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="card-price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="off">${pct}% off</span></p>
  <p><span class="signal signal-${d.signal}">${escape(SIGNAL_LABEL[d.signal] || d.signal)}</span></p>
  <p class="card-check">Checked ${day(d.checked)}</p>
</li>`;
}

export function rows(shown) {
  if (shown.length === 0) return '<li class="empty">No deal matches. Try clearing a filter.</li>';
  return shown.map(card).join("");
}

export function list(deals, shown, f) {
  const c = counts(deals);
  return `<h1>Black Friday deals</h1>
<p class="lede">${c.total} deals checked on 27 November 2026 — ${c.newLow} at a new low, ${c.strong} strong deals. Best deals first.</p>
<form class="controls" id="controls">
  <label>Search <input type="search" name="query" value="${escape(f.query || "")}" placeholder="Product, store or category"></label>
  <label>Category <select name="category">${options(categories(deals), f.category, "All categories")}</select></label>
  <label>Store <select name="store">${options(stores(deals), f.store, "All stores")}</select></label>
  <label>Discount <select name="minDiscount">
    <option value="">Any discount</option>
    <option value="20"${f.minDiscount === 20 ? " selected" : ""}>20% off or more</option>
    <option value="40"${f.minDiscount === 40 ? " selected" : ""}>40% off or more</option>
    <option value="50"${f.minDiscount === 50 ? " selected" : ""}>50% off or more</option>
  </select></label>
  <label>Sort <select name="sort">
    <option value="best"${f.sort === "best" ? " selected" : ""}>Best deals first</option>
    <option value="discount"${f.sort === "discount" ? " selected" : ""}>Biggest discount</option>
    <option value="price-low"${f.sort === "price-low" ? " selected" : ""}>Lowest price</option>
    <option value="price-high"${f.sort === "price-high" ? " selected" : ""}>Highest price</option>
  </select></label>
</form>
<p class="count" id="count">${shown.length} of ${deals.length} deals</p>
<ul class="deals" id="deals">${rows(shown)}</ul>`;
}

export function deal(d) {
  const pct = discountOf(d);
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(d.title)}</h1>
<p><span class="signal signal-${d.signal}">${escape(SIGNAL_LABEL[d.signal] || d.signal)}</span></p>
<p class="verdict">${escape(d.note || "")}</p>
<dl>
  <dt>Store</dt><dd>${escape(d.store)}</dd>
  <dt>Category</dt><dd>${escape(d.category)}</dd>
  <dt>Price</dt><dd>${usd(d.price)}, usually ${usd(d.was)} (${pct}% off)</dd>
  <dt>Checked</dt><dd>${day(d.checked)}</dd>
  <dt>Read in</dt><dd>${escape(d.source)}</dd>
</dl>
<p><a class="buy" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} &rarr;</a></p>
<p class="fine">The store link opens the store's page for this product, or the store's search for it. Prices change — the price on the store page is the one that counts.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
