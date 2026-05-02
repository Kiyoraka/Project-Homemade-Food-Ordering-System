/* ============================================================
   Admin -- Orders Table
   Filterable orders table + sliding detail drawer + status update.
   Depends on: data.js (ORDERS, MENU_ADMIN helpers)
   ============================================================ */

const STATUS_FLOW = ["received", "cooking", "ready", "out", "delivered"];

let activeStatusFilter = "all";
let searchTerm = "";
let ordersState = ORDERS.slice();

function filteredOrders() {
  let list = ordersState;
  if (activeStatusFilter !== "all") {
    list = list.filter(o => o.status === activeStatusFilter);
  }
  if (searchTerm) {
    const q = searchTerm.toLowerCase();
    list = list.filter(o =>
      String(o.id).includes(q) ||
      o.customer.toLowerCase().includes(q)
    );
  }
  return list;
}

const MOBILE_BREAKPOINT = 900;
function isMobileView() { return window.innerWidth < MOBILE_BREAKPOINT; }

function renderOrdersTable() {
  const target = document.querySelector("[data-orders-table-body]");
  if (!target) return;

  const list = filteredOrders();
  if (list.length === 0) {
    target.innerHTML = `<div class="data-table__empty">No orders match your filters.</div>`;
    return;
  }

  if (isMobileView()) {
    target.innerHTML = list.map(o => {
      const itemCount = o.items.reduce((s, i) => s + i.qty, 0);
      return `
        <div class="m-order-card m-order-card--${o.status}" data-order-id="${o.id}">
          <div class="m-order-card__head">
            <span class="m-order-card__id">Order #${o.id}</span>
            <span class="status-pill status-pill--${o.status}">${o.status}</span>
          </div>
          <div class="m-order-card__customer">${o.customer}</div>
          <div class="m-order-card__meta">
            <span>${itemCount} item${itemCount === 1 ? "" : "s"}</span>
            <span class="m-order-card__total">${formatPrice(o.total)}</span>
          </div>
        </div>
      `;
    }).join("");
  } else {
    target.innerHTML = list.map(o => `
      <div class="data-table__row" data-order-id="${o.id}">
        <div class="data-table__cell data-table__cell-id">#${o.id}</div>
        <div class="data-table__cell">${o.customer}</div>
        <div class="data-table__cell">${o.items.reduce((s, i) => s + i.qty, 0)}</div>
        <div class="data-table__cell data-table__cell-money">${formatPrice(o.total)}</div>
        <div class="data-table__cell"><span class="status-pill status-pill--${o.status}">${o.status}</span></div>
        <div class="data-table__cell"><button class="btn btn--ghost btn--sm">View</button></div>
      </div>
    `).join("");
  }

  // Wire clicks across both render modes
  target.querySelectorAll("[data-order-id]").forEach(row => {
    row.addEventListener("click", () => {
      openOrderDetail(parseInt(row.dataset.orderId, 10));
    });
  });
}

// Re-render on viewport crossing breakpoint
window.addEventListener("resize", (function () {
  let lastMobile = isMobileView();
  let resizeTimer;
  return function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      const nowMobile = isMobileView();
      if (nowMobile !== lastMobile) {
        lastMobile = nowMobile;
        renderOrdersTable();
      }
    }, 250);
  };
})());

function openOrderDetail(orderId) {
  const order = ordersState.find(o => o.id === orderId);
  if (!order) return;

  const drawer = document.querySelector("[data-order-drawer]");
  const backdrop = document.querySelector("[data-order-backdrop]");
  if (!drawer) return;

  // Title
  drawer.querySelector("[data-order-title]").textContent = `Order #${order.id}`;

  // Body
  const itemsList = order.items.map(line => {
    const item = getMenuItemAdmin(line.menuId);
    return `<div class="order-item">
      <span>${item?.name ?? line.menuId} <span class="order-item__qty">x${line.qty}</span></span>
      <span>${formatPrice((item?.price ?? 0) * line.qty)}</span>
    </div>`;
  }).join("");

  drawer.querySelector("[data-order-body]").innerHTML = `
    <div class="detail-row">
      <div class="detail-row__label">Customer</div>
      <div>${order.customer}<br><span class="text-muted">${order.phone}</span></div>
    </div>
    <div class="detail-row">
      <div class="detail-row__label">Address</div>
      <div>${order.address}</div>
    </div>
    <div class="detail-row">
      <div class="detail-row__label">Items</div>
      <div>
        <div class="order-items-list">${itemsList}</div>
      </div>
    </div>
    <div class="detail-row">
      <div class="detail-row__label">Subtotal</div>
      <div class="data-table__cell-money">${formatPrice(order.subtotal)}</div>
    </div>
    <div class="detail-row">
      <div class="detail-row__label">Delivery</div>
      <div class="data-table__cell-money">${formatPrice(order.deliveryFee)}</div>
    </div>
    <div class="detail-row">
      <div class="detail-row__label">Total</div>
      <div class="data-table__cell-money"><strong>${formatPrice(order.total)}</strong></div>
    </div>
    <div class="detail-row">
      <div class="detail-row__label">Payment</div>
      <div>${order.paymentMethod === "cod" ? "Cash on delivery" : order.paymentMethod}</div>
    </div>
    ${order.notes ? `
    <div class="detail-row">
      <div class="detail-row__label">Notes</div>
      <div>"${order.notes}"</div>
    </div>` : ""}
    <div class="detail-row">
      <div class="detail-row__label">Status</div>
      <div>
        <div class="status-stepper">
          ${STATUS_FLOW.map((s, i) => {
            const currentIndex = STATUS_FLOW.indexOf(order.status);
            const cls = i < currentIndex ? "is-done" : i === currentIndex ? "is-current" : "";
            return `<button class="status-stepper__btn ${cls}" onclick="advanceStatus(${order.id}, '${s}')">${s}</button>`;
          }).join("")}
        </div>
      </div>
    </div>
  `;

  drawer.classList.add("is-open");
  backdrop?.classList.add("is-open");
}

function closeOrderDetail() {
  document.querySelector("[data-order-drawer]")?.classList.remove("is-open");
  document.querySelector("[data-order-backdrop]")?.classList.remove("is-open");
}

function advanceStatus(orderId, newStatus) {
  const order = ordersState.find(o => o.id === orderId);
  if (!order) return;
  order.status = newStatus;
  renderOrdersTable();
  openOrderDetail(orderId); // re-render drawer to show updated current
  showToast(`Order #${orderId} marked ${newStatus}`, "success");
}

function setStatusFilter(status) {
  activeStatusFilter = status;
  document.querySelectorAll("[data-status-filter]").forEach(btn => {
    btn.classList.toggle("is-active", btn.dataset.statusFilter === status);
  });
  renderOrdersTable();
}

function setSearch(term) {
  searchTerm = term.trim();
  renderOrdersTable();
}

/* ---- Toast (admin variant) ---- */
function showToast(message, variant = "default") {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.className = `toast ${variant !== "default" ? `toast--${variant}` : ""}`;
  toast.textContent = message;
  toast.classList.add("is-shown");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("is-shown"), 2400);
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector("[data-orders-table-body]")) return;

  renderOrdersTable();

  document.querySelectorAll("[data-status-filter]").forEach(btn => {
    btn.addEventListener("click", () => setStatusFilter(btn.dataset.statusFilter));
  });

  document.querySelector("[data-orders-search]")?.addEventListener("input", e => {
    setSearch(e.target.value);
  });

  document.querySelector("[data-order-drawer-close]")?.addEventListener("click", closeOrderDetail);
  document.querySelector("[data-order-backdrop]")?.addEventListener("click", closeOrderDetail);

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeOrderDetail();
  });
});
