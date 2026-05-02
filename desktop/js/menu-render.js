/* ============================================================
   Desktop -- Menu Renderer
   Renders menu cards/rows from MENU array with category filter.
   Depends on: data.js (MENU, CATEGORIES, getMenuByCategory, formatPrice)
              cart.js (addToCart)
   ============================================================ */

let activeCategory = "all";
let activeFilters = new Set();

/* ---------- Card view (used on landing for Today's Specials) ---------- */
function renderDishCards(targetSelector, items, opts = {}) {
  const target = document.querySelector(targetSelector);
  if (!target) return;
  const limit = opts.limit ?? items.length;

  target.innerHTML = items.slice(0, limit).map(item => {
    const soldOutClass = item.available ? "" : " is-sold-out";
    const badge = item.badge
      ? `<span class="dish-card__badge">${item.badge}</span>`
      : "";
    return `
      <article class="dish-card${soldOutClass}">
        <div class="dish-card__media" style="background-image:url('${item.image}')">${badge}</div>
        <div class="dish-card__body">
          <h3 class="dish-card__name">${item.name}</h3>
          <p class="dish-card__desc">${item.description}</p>
          <div class="dish-card__footer">
            <span class="dish-card__price">${formatPrice(item.price)}</span>
            <button class="btn btn--primary btn--sm"
                    onclick="addToCart('${item.id}')"
                    ${item.available ? "" : "disabled"}>
              ${item.available ? "+ Add" : "Sold out"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* ---------- Row view (used on menu page) ---------- */
function renderMenuRows(targetSelector, items) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  if (items.length === 0) {
    target.innerHTML = `
      <p class="text-muted" style="text-align:center;padding:48px">
        No dishes match your filters today.
      </p>`;
    return;
  }

  target.innerHTML = items.map(item => {
    const soldOut = !item.available;
    return `
      <article class="menu-row" ${soldOut ? 'aria-disabled="true"' : ""}>
        <div class="menu-row__media" style="background-image:url('${item.image}')"></div>
        <div>
          <h3 class="menu-row__name">${item.name}</h3>
          <p class="menu-row__desc">${item.description}</p>
          ${item.tags?.length ? `<div class="filter-chips" style="margin-top:8px">
            ${item.tags.map(t => `<span class="filter-chip">${t}</span>`).join("")}
          </div>` : ""}
        </div>
        <div class="menu-row__action">
          <span class="menu-row__price">${formatPrice(item.price)}</span>
          <button class="btn ${soldOut ? "btn--ghost" : "btn--primary"} btn--sm"
                  onclick="addToCart('${item.id}')"
                  ${soldOut ? "disabled" : ""}>
            ${soldOut ? "Sold out" : "+ Add"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

/* ---------- Category sidebar (menu page) ---------- */
function renderCategorySidebar(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  target.innerHTML = CATEGORIES.map(cat => `
    <li>
      <button onclick="setCategory('${cat.id}')"
              class="${cat.id === activeCategory ? "is-active" : ""}"
              data-category="${cat.id}">
        ${cat.label}
      </button>
    </li>
  `).join("");
}

function setCategory(categoryId) {
  activeCategory = categoryId;
  document.querySelectorAll("[data-category]").forEach(btn => {
    btn.classList.toggle("is-active", btn.dataset.category === categoryId);
  });
  refreshMenuPage();
}

function toggleFilter(tag) {
  if (activeFilters.has(tag)) {
    activeFilters.delete(tag);
  } else {
    activeFilters.add(tag);
  }
  document.querySelectorAll("[data-filter]").forEach(btn => {
    btn.classList.toggle("is-active", activeFilters.has(btn.dataset.filter));
  });
  refreshMenuPage();
}

function refreshMenuPage() {
  let items = getMenuByCategory(activeCategory);
  if (activeFilters.size > 0) {
    items = items.filter(item =>
      [...activeFilters].every(f => item.tags?.includes(f))
    );
  }
  renderMenuRows("[data-menu-list]", items);
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // Landing-page specials
  if (document.querySelector("[data-specials-grid]")) {
    const todaysPicks = MENU.filter(i => i.available).slice(0, 4);
    renderDishCards("[data-specials-grid]", todaysPicks);
  }

  // Menu-page sidebar + list
  if (document.querySelector("[data-menu-list]")) {
    renderCategorySidebar("[data-categories]");
    refreshMenuPage();

    document.querySelectorAll("[data-filter]").forEach(btn => {
      btn.addEventListener("click", () => toggleFilter(btn.dataset.filter));
    });
  }
});
