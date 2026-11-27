// Filtering and sorting for the deal list. Pure functions: no DOM, no network.
// A deal: { id, title, store, category, price, was, url, checked, source, signal, note }.
// signal is one of: "new-low", "strong", "routine", "inflated".

const SIGNAL_RANK = { "new-low": 0, strong: 1, routine: 2, inflated: 3 };

export function discountOf(d) {
  if (!d.was || d.was <= 0) return 0;
  return Math.round((1 - d.price / d.was) * 100);
}

export function applyFilters(deals, f) {
  const q = (f.query || "").trim().toLowerCase();
  let out = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (f.category && d.category !== f.category) return false;
    if (f.store && d.store !== f.store) return false;
    if (f.minDiscount && discountOf(d) < f.minDiscount) return false;
    if (f.signal && d.signal !== f.signal) return false;
    return true;
  });
  const by = f.sort || "best";
  out = out.slice();
  if (by === "best") {
    out.sort((a, b) => SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal] || discountOf(b) - discountOf(a) || a.price - b.price);
  } else if (by === "discount") {
    out.sort((a, b) => discountOf(b) - discountOf(a) || a.price - b.price);
  } else if (by === "price-low") {
    out.sort((a, b) => a.price - b.price);
  } else if (by === "price-high") {
    out.sort((a, b) => b.price - a.price);
  }
  return out;
}

export function categories(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function stores(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function counts(deals) {
  const c = { total: deals.length, newLow: 0, strong: 0 };
  for (const d of deals) {
    if (d.signal === "new-low") c.newLow++;
    if (d.signal === "strong") c.strong++;
  }
  return c;
}
