// app.js — one job: wire the page together. It owns the filter state,
// reads it from the URL hash so a view can be linked and screenshotted,
// renders the list or a deal detail, and keeps the controls in sync.

import { DEALS, CATEGORIES, STORES, CHECKED_ON } from "./deals.js";
import { applyFilters, emptyFilters, summaryStats, discountOf } from "./filters.js";
import { dealListHtml, dealDetailHtml } from "./render.js";

const root = document.getElementById("app");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const storeBox = document.getElementById("store");
const discountBox = document.getElementById("min-discount");
const sortBox = document.getElementById("sort");
const countLine = document.getElementById("count-line");
const statsBar = document.getElementById("stats");

function readHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query || "");
  const f = emptyFilters();
  f.q = params.get("q") || "";
  f.category = params.get("cat") || "All";
  f.store = params.get("store") || "All";
  f.minDiscount = Number(params.get("min") || 0);
  f.sort = params.get("sort") || "discount";
  return { path, f };
}

function writeHash(path, f) {
  const params = new URLSearchParams();
  if (f.q) params.set("q", f.q);
  if (f.category !== "All") params.set("cat", f.category);
  if (f.store !== "All") params.set("store", f.store);
  if (f.minDiscount) params.set("min", String(f.minDiscount));
  if (f.sort !== "discount") params.set("sort", f.sort);
  const query = params.toString();
  location.hash = "#/" + path + (query ? "?" + query : "");
}

function fillSelects() {
  for (const c of CATEGORIES) {
    const o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    categoryBox.appendChild(o);
  }
  for (const s of STORES) {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    storeBox.appendChild(o);
  }
}

function renderStats() {
  const s = summaryStats(DEALS);
  statsBar.innerHTML =
    `<span><strong>${s.total}</strong> deals checked</span>` +
    `<span><strong>${s.avg}%</strong> average discount</span>` +
    `<span><strong>$${s.saved.toLocaleString("en-US")}</strong> total savings if you bought one of each</span>` +
    `<span><strong>${s.lows}</strong> new lows</span>` +
    `<span>All prices checked ${CHECKED_ON}</span>`;
}

function render() {
  const { path, f } = readHash();
  // Keep the controls showing the state the URL names, so a linked or
  // bookmarked view (search, filter, sort) always looks the way it reads.
  searchBox.value = f.q;
  categoryBox.value = f.category;
  storeBox.value = f.store;
  discountBox.value = String(f.minDiscount);
  sortBox.value = f.sort;
  const match = path.match(/^deal\/([\w-]+)$/);
  if (match) {
    const deal = DEALS.find((d) => d.id === match[1]);
    if (deal) {
      root.innerHTML = dealDetailHtml(deal);
      countLine.textContent = `${deal.name} · ${deal.store} · -${discountOf(deal)}%`;
      document.title = `${deal.name} — DealHound`;
      window.scrollTo(0, 0);
      return;
    }
  }
  const shown = applyFilters(DEALS, f);
  root.innerHTML = dealListHtml(shown);
  countLine.textContent = `Showing ${shown.length} of ${DEALS.length} deals` +
    (f.q ? ` for “${f.q}”` : "") +
    (f.category !== "All" ? ` · ${f.category}` : "") +
    (f.store !== "All" ? ` · ${f.store}` : "") +
    (f.minDiscount ? ` · at least ${f.minDiscount}% off` : "");
  document.title = "DealHound — Black Friday 2026 deal finder";
}

function currentFilters() {
  return {
    q: searchBox.value,
    category: categoryBox.value,
    store: storeBox.value,
    minDiscount: Number(discountBox.value),
    sort: sortBox.value,
  };
}

searchBox.addEventListener("input", () => writeHash("", currentFilters()));
categoryBox.addEventListener("change", () => writeHash("", currentFilters()));
storeBox.addEventListener("change", () => writeHash("", currentFilters()));
discountBox.addEventListener("change", () => writeHash("", currentFilters()));
sortBox.addEventListener("change", () => writeHash("", currentFilters()));
window.addEventListener("hashchange", render);

fillSelects();
renderStats();
render();
