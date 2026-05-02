/* ============================================================
   Desktop -- Order Track
   Reads order from localStorage (saved by cart.js checkout) or
   shows mock #1042 as a permanent demo. Renders status timeline.
   Depends on: data.js (getMenuItem, formatPrice)
   ============================================================ */

const TIMELINE_STEPS = [
  { id: "received",  label: "Received",   icon: "1" },
  { id: "cooking",   label: "Cooking",    icon: "2" },
  { id: "ready",     label: "Ready",      icon: "3" },
  { id: "out",       label: "Out for delivery", icon: "4" },
  { id: "delivered", label: "Delivered",  icon: "5" }
];

/* ---------- Demo orders (permanent fallbacks) ---------- */
const DEMO_ORDERS = {
  1042: {
    id: 1042,
    customer: { name: "Aishah K.", phone: "+60 12-345 6789", address: "12A Jln Maarof, Bangsar" },
    items: [
      { menuId: "m01", qty: 2 },
      { menuId: "m05", qty: 2 }
    ],
    subtotal: 26.00,
    deliveryFee: 5.00,
    total: 31.00,
    status: "cooking",
    statusTimes: { received: "10:14", cooking: "10:22" },
    createdAt: "2026-05-02T10:14:00+08:00",
    notes: "Less spicy please"
  }
};

/* ---------- Lookup ---------- */
function findOrder(orderId) {
  // Try localStorage first (real customer order from checkout)
  const fromLocal = localStorage.getItem(`dapurmama-order-${orderId}`);
  if (fromLocal) {
    try { return JSON.parse(fromLocal); } catch (e) { /* fall through */ }
  }
  // Try demo orders
  return DEMO_ORDERS[orderId] ?? null;
}

/* ---------- Rendering ---------- */
function renderTimeline(order) {
  const target = document.querySelector("[data-timeline]");
  if (!target) return;

  const currentIndex = TIMELINE_STEPS.findIndex(s => s.id === order.status);
  target.innerHTML = TIMELINE_STEPS.map((step, i) => {
    const stateClass = i < currentIndex
      ? "is-done"
      : i === currentIndex
        ? "is-current"
        : "";
    const time = order.statusTimes?.[step.id] ?? "--";
    return `
      <div class="timeline__step ${stateClass}">
        <div class="timeline__dot">${i < currentIndex ? "&check;" : step.icon}</div>
        <div class="timeline__label">${step.label}</div>
        <div class="timeline__time">${time}</div>
      </div>
    `;
  }).join("");
}

function renderOrderSummary(order) {
  const target = document.querySelector("[data-order-summary]");
  if (!target) return;

  const lineRows = order.items.map(line => {
    const item = getMenuItem(line.menuId);
    if (!item) return "";
    const lineTotal = item.price * line.qty;
    return `
      <div class="order-summary__row">
        <span>${item.name} <span class="text-muted">x${line.qty}</span></span>
        <span>${formatPrice(lineTotal)}</span>
      </div>
    `;
  }).join("");

  target.innerHTML = `
    ${lineRows}
    <div class="order-summary__row">
      <span>Subtotal</span>
      <span>${formatPrice(order.subtotal)}</span>
    </div>
    <div class="order-summary__row">
      <span>Delivery</span>
      <span>${formatPrice(order.deliveryFee)}</span>
    </div>
    <div class="order-summary__row">
      <span>Total</span>
      <span>${formatPrice(order.total)}</span>
    </div>
    ${order.notes ? `<p class="text-muted" style="margin-top:16px;font-size:14px">
      <strong>Notes:</strong> ${order.notes}
    </p>` : ""}
  `;
}

function showOrder(order) {
  document.querySelector("[data-track-empty]")?.classList.add("hidden");
  document.querySelector("[data-track-result]")?.classList.remove("hidden");
  renderTimeline(order);
  renderOrderSummary(order);
}

function showEmpty(message = "Enter your order ID to track its status.") {
  document.querySelector("[data-track-empty]")?.classList.remove("hidden");
  document.querySelector("[data-track-result]")?.classList.add("hidden");
  const empty = document.querySelector("[data-track-empty-msg]");
  if (empty) empty.textContent = message;
}

function trackOrder(orderId) {
  if (!orderId) {
    showEmpty("Please enter an order ID.");
    return;
  }
  const order = findOrder(parseInt(orderId, 10));
  if (!order) {
    showEmpty(`No order found with ID #${orderId}. Try the demo ID 1042.`);
    return;
  }
  showOrder(order);
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector("[data-track-form]")) return;

  // Pre-fill from query string (?id=1042)
  const qsId = new URLSearchParams(window.location.search).get("id");
  if (qsId) {
    const input = document.querySelector("[data-track-input]");
    if (input) input.value = qsId;
    trackOrder(qsId);
  } else {
    showEmpty();
  }

  document.querySelector("[data-track-form]").addEventListener("submit", e => {
    e.preventDefault();
    const id = document.querySelector("[data-track-input]")?.value?.trim();
    trackOrder(id);
  });
});
