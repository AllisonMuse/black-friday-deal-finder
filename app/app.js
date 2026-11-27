// PriceHound front end: search, filters, sorting and rendering.
// Reads the deal list from deals.js and nothing else. All state lives in
// this module; the page's controls update it and re-render the grid.

import { DEALS, CATEGORIES, STORES, CHECKED_DATE, VERDICT_LABELS, discountPercent, dollarsSaved, money } from "./deals.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("category-chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort-order");
const heroRow = document.getElementById("hero-deals");

const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  sort: "discount"
};

function verdictBadge(deal) {
  const label = VERDICT_LABELS[deal.verdict];
  return `<span class="badge badge-${deal.verdict}">${label}</span>`;
}

function dealCard(deal) {
  const pct = discountPercent(deal);
  const saved = dollarsSaved(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">${verdictBadge(deal)}<span class="store-chip">${deal.store}</span></div>
    <h3 class="card-name">${deal.name}</h3>
    <div class="card-category">${deal.category}</div>
    <div class="card-prices">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="pct">−${pct}%</span>
    </div>
    <div class="card-save">You save ${money(saved)}</div>
    <p class="card-evidence">${deal.evidence}</p>
    <div class="card-meta">Checked ${CHECKED_DATE} · ${deal.source}</div>
    <a class="card-link" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} ↗</a>
  </article>`;
}

function applyFilters(list) {
  const q = state.query.trim().toLowerCase();
  return list.filter((deal) => {
    if (q && !(deal.name + " " + deal.category + " " + deal.store).toLowerCase().includes(q)) return false;
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPercent(deal) < state.minDiscount) return false;
    return true;
  });
}

function applySort(list) {
  const sorted = [...list];
  if (state.sort === "discount") sorted.sort((a, b) => discountPercent(b) - discountPercent(a));
  else if (state.sort === "saved") sorted.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
  else if (state.sort === "price-low") sorted.sort((a, b) => a.sale - b.sale);
  else if (state.sort === "price-high") sorted.sort((a, b) => b.sale - a.sale);
  else if (state.sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
  return sorted;
}

function renderHero() {
  const top = [...DEALS].sort((a, b) => discountPercent(b) - discountPercent(a)).slice(0, 6);
  heroRow.innerHTML = top.map((deal) => {
    const pct = discountPercent(deal);
    return `<a class="hero-card" href="${deal.link}" target="_blank" rel="noopener">
      <span class="hero-pct">−${pct}%</span>
      <span class="hero-name">${deal.name}</span>
      <span class="hero-price">${money(deal.sale)} <s>${money(deal.usual)}</s> · ${deal.store}</span>
    </a>`;
  }).join("");
}

function renderGrid() {
  const filtered = applySort(applyFilters(DEALS));
  if (filtered.length === 0) {
    grid.innerHTML = `<p class="empty">No deals match. Clear the search or lower the discount filter.</p>`;
  } else {
    grid.innerHTML = filtered.map(dealCard).join("");
  }
  const parts = [];
  parts.push(`${filtered.length} of ${DEALS.length} deals`);
  if (state.category !== "All") parts.push(state.category);
  if (state.store !== "All") parts.push(state.store);
  if (state.minDiscount > 0) parts.push(`${state.minDiscount}% off or more`);
  if (state.query.trim()) parts.push(`matching “${state.query.trim()}”`);
  countLine.textContent = parts.join(" · ");
}

function renderCategoryChips() {
  const all = ["All", ...CATEGORIES];
  categoryRow.innerHTML = all.map((cat) =>
    `<button type="button" class="chip${cat === state.category ? " active" : ""}" data-category="${cat}">${cat}</button>`
  ).join("");
  categoryRow.querySelectorAll(".chip").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      renderCategoryChips();
      renderGrid();
      syncUrl();
    });
  });
}

function fillStoreOptions() {
  storeSelect.innerHTML = `<option value="All">All stores</option>` +
    STORES.map((store) => `<option value="${store}">${store}</option>`).join("");
}

function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  if (q) { state.query = q; searchBox.value = q; }
  const category = params.get("category");
  if (category && (category === "All" || CATEGORIES.includes(category))) state.category = category;
  const store = params.get("store");
  if (store && (store === "All" || STORES.includes(store))) state.store = store;
  const min = Number(params.get("min"));
  if ([0, 20, 30, 50].includes(min)) state.minDiscount = min;
  const sort = params.get("sort");
  if (["discount", "saved", "price-low", "price-high", "name"].includes(sort)) state.sort = sort;
}

function syncUrl() {
  const params = new URLSearchParams();
  if (state.query.trim()) params.set("q", state.query.trim());
  if (state.category !== "All") params.set("category", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.minDiscount > 0) params.set("min", String(state.minDiscount));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const query = params.toString();
  history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
}

searchBox.addEventListener("input", () => {
  state.query = searchBox.value;
  renderGrid();
  syncUrl();
});

storeSelect.addEventListener("change", () => {
  state.store = storeSelect.value;
  renderGrid();
  syncUrl();
});

discountSelect.addEventListener("change", () => {
  state.minDiscount = Number(discountSelect.value);
  renderGrid();
  syncUrl();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderGrid();
  syncUrl();
});

readUrlParams();
fillStoreOptions();
storeSelect.value = state.store;
discountSelect.value = String(state.minDiscount);
sortSelect.value = state.sort;
renderCategoryChips();
renderHero();
renderGrid();
