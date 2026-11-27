// filters.js — one job: turn the deal list plus a filter state into the
// deals a shopper actually sees, in the order they asked for.

export function discountOf(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savingOf(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function emptyFilters() {
  return { q: "", category: "All", store: "All", minDiscount: 0, sort: "discount" };
}

export function applyFilters(deals, f) {
  const needle = f.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (f.category !== "All" && d.category !== f.category) return false;
    if (f.store !== "All" && d.store !== f.store) return false;
    if (discountOf(d) < f.minDiscount) return false;
    if (needle) {
      const hay = `${d.name} ${d.brand} ${d.category} ${d.store}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
  const by = {
    discount: (a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a),
    saving: (a, b) => savingOf(b) - savingOf(a),
    priceLow: (a, b) => a.sale - b.sale,
    priceHigh: (a, b) => b.sale - a.sale,
    // New lows first, then the biggest discount within each group.
    newest: (a, b) =>
      (a.signal === "new-low" ? 0 : 1) - (b.signal === "new-low" ? 0 : 1) ||
      discountOf(b) - discountOf(a),
  };
  out = out.slice().sort(by[f.sort] || by.discount);
  return out;
}

export function summaryStats(deals) {
  const total = deals.length;
  const discounts = deals.map(discountOf);
  const avg = total ? Math.round(discounts.reduce((a, b) => a + b, 0) / total) : 0;
  const saved = deals.reduce((a, d) => a + savingOf(d), 0);
  const lows = deals.filter((d) => d.signal === "new-low").length;
  return { total, avg, saved: Math.round(saved), lows };
}
