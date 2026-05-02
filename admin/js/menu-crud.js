/* ============================================================
   Admin -- Menu CRUD
   Add/edit/toggle/delete menu items with modal form.
   Depends on: data.js (MENU_ADMIN, formatPrice)
   ============================================================ */

let menuState = MENU_ADMIN.slice();
let editingId = null;

function isMobileMenuView() { return window.innerWidth < 900; }

function renderMenuTable() {
  const target = document.querySelector("[data-menu-table-body]");
  if (!target) return;

  if (menuState.length === 0) {
    target.innerHTML = `<div class="data-table__empty">No menu items yet. Click + Add Item.</div>`;
    return;
  }

  if (isMobileMenuView()) {
    target.innerHTML = menuState.map(item => `
      <div class="m-menu-card ${item.available ? "" : "is-sold-out"}">
        <div class="m-menu-card__media" style="background-image:url('${item.image}')"></div>
        <div class="m-menu-card__body">
          <div class="m-menu-card__head">
            <span class="m-menu-card__name">${item.name}</span>
            <span class="m-menu-card__price">${formatPrice(item.price)}</span>
          </div>
          <div class="m-menu-card__meta">
            <span style="text-transform:capitalize">${item.category} &middot; ${item.stock} in stock</span>
            <label class="toggle" onclick="event.stopPropagation()">
              <input type="checkbox" ${item.available ? "checked" : ""}
                     onchange="toggleAvailable('${item.id}')">
              <span class="toggle__track"></span>
            </label>
          </div>
          <div class="m-menu-card__actions">
            <button class="btn btn--ghost btn--sm" onclick="openEditModal('${item.id}')">Edit</button>
            <button class="btn btn--text btn--sm" onclick="deleteItem('${item.id}')">Delete</button>
          </div>
        </div>
      </div>
    `).join("");
  } else {
    target.innerHTML = menuState.map(item => `
      <div class="data-table__row">
        <div class="data-table__cell"><div class="menu-cell-img" style="background-image:url('${item.image}');background-size:cover;background-position:center"></div></div>
        <div class="data-table__cell">
          <strong>${item.name}</strong>
          <div class="text-muted" style="font-size:11px">
            ${item.tags.map(t => `<span class="tag-chip">${t}</span>`).join("")}
          </div>
        </div>
        <div class="data-table__cell" style="text-transform:capitalize">${item.category}</div>
        <div class="data-table__cell data-table__cell-money">${formatPrice(item.price)}</div>
        <div class="data-table__cell">${item.stock}</div>
        <div class="data-table__cell">
          <label class="toggle">
            <input type="checkbox" ${item.available ? "checked" : ""}
                   onchange="toggleAvailable('${item.id}')">
            <span class="toggle__track"></span>
          </label>
        </div>
        <div class="data-table__cell menu-cell-actions">
          <button class="btn btn--ghost btn--sm" onclick="openEditModal('${item.id}')">Edit</button>
          <button class="btn btn--text btn--sm" onclick="deleteItem('${item.id}')">Delete</button>
        </div>
      </div>
    `).join("");
  }
}

// Re-render on viewport crossing breakpoint
window.addEventListener("resize", (function () {
  let lastMobile = isMobileMenuView();
  let resizeTimer;
  return function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      const nowMobile = isMobileMenuView();
      if (nowMobile !== lastMobile) {
        lastMobile = nowMobile;
        renderMenuTable();
      }
    }, 250);
  };
})());

function toggleAvailable(id) {
  const item = menuState.find(i => i.id === id);
  if (!item) return;
  item.available = !item.available;
  renderMenuTable();
  showToast(`${item.name} ${item.available ? "enabled" : "disabled"}`, item.available ? "success" : "default");
}

function deleteItem(id) {
  const item = menuState.find(i => i.id === id);
  if (!item) return;
  if (!confirm(`Delete "${item.name}"? This cannot be undone.`)) return;
  menuState = menuState.filter(i => i.id !== id);
  renderMenuTable();
  showToast(`${item.name} deleted`, "alert");
}

function openAddModal() {
  editingId = null;
  fillForm({
    id: "",
    name: "",
    category: "mains",
    price: 0,
    stock: 0,
    available: true,
    tags: []
  });
  document.querySelector("[data-menu-modal-title]").textContent = "Add Menu Item";
  openModal();
}

function openEditModal(id) {
  const item = menuState.find(i => i.id === id);
  if (!item) return;
  editingId = id;
  fillForm(item);
  document.querySelector("[data-menu-modal-title]").textContent = `Edit ${item.name}`;
  openModal();
}

function fillForm(item) {
  const form = document.querySelector("[data-menu-form]");
  if (!form) return;
  form.elements.name.value = item.name;
  form.elements.category.value = item.category;
  form.elements.price.value = item.price;
  form.elements.stock.value = item.stock;
  form.elements.available.checked = !!item.available;
  form.elements.tags.value = item.tags.join(", ");
}

function readForm() {
  const form = document.querySelector("[data-menu-form]");
  return {
    name: form.elements.name.value.trim(),
    category: form.elements.category.value,
    price: parseFloat(form.elements.price.value) || 0,
    stock: parseInt(form.elements.stock.value, 10) || 0,
    available: !!form.elements.available.checked,
    tags: form.elements.tags.value.split(",").map(t => t.trim()).filter(Boolean)
  };
}

function saveMenuItem(e) {
  e.preventDefault();
  const data = readForm();
  if (!data.name) {
    showToast("Name is required", "alert");
    return;
  }

  if (editingId) {
    const item = menuState.find(i => i.id === editingId);
    Object.assign(item, data);
    showToast(`${data.name} updated`, "success");
  } else {
    const newId = "m" + String(Date.now()).slice(-3);
    menuState.push({ id: newId, ...data });
    showToast(`${data.name} added to menu`, "success");
  }

  renderMenuTable();
  closeModal();
}

function openModal() {
  document.querySelector("[data-menu-modal-backdrop]")?.classList.add("is-open");
}

function closeModal() {
  document.querySelector("[data-menu-modal-backdrop]")?.classList.remove("is-open");
  editingId = null;
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector("[data-menu-table-body]")) return;

  renderMenuTable();

  document.querySelector("[data-menu-add]")?.addEventListener("click", openAddModal);
  document.querySelector("[data-menu-form]")?.addEventListener("submit", saveMenuItem);
  document.querySelector("[data-menu-modal-close]")?.addEventListener("click", closeModal);
  document.querySelector("[data-menu-modal-backdrop]")?.addEventListener("click", e => {
    if (e.target.dataset.menuModalBackdrop !== undefined) closeModal();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });
});

/* showToast is provided by orders-table.js or settings.js when those load.
   Define a fallback if menu page is loaded standalone. */
if (typeof showToast === "undefined") {
  window.showToast = function(msg) { console.log("[toast]", msg); };
}
