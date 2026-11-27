// TrueDeal: hash routes, live search and filters. No network: deals live in data.js.
//
//   #/            the list, with search, filters and sorting
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { deal, list, missing, rows } from "./views.js";
import { applyFilters } from "./filters.js";

const app = document.getElementById("app");

const state = { query: "", category: "", store: "", minDiscount: 0, sort: "best" };

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | TrueDeal`;
    app.innerHTML = found ? deal(found) : missing();
  } else {
    document.title = "TrueDeal — Black Friday deals, checked";
    const shown = applyFilters(deals, state);
    app.innerHTML = list(deals, shown, state);
    const form = app.querySelector("#controls");
    const update = () => {
      const data = new FormData(form);
      state.query = data.get("query") || "";
      state.category = data.get("category") || "";
      state.store = data.get("store") || "";
      state.minDiscount = Number(data.get("minDiscount") || 0);
      state.sort = data.get("sort") || "best";
      const next = applyFilters(deals, state);
      app.querySelector("#deals").innerHTML = rows(next);
      app.querySelector("#count").textContent = `${next.length} of ${deals.length} deals`;
    };
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    form.addEventListener("submit", (e) => e.preventDefault());
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
