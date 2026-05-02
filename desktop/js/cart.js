/* ============================================================
   Desktop -- Cart
   localStorage-backed cart state, drawer toggle, line totals.
   Depends on: data.js (MENU, getMenuItem, formatPrice)
   ============================================================ */

const CART_STORAGE_KEY = "dapurmama-cart-v1";

/* ---------- State ---------- */
function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartCount();
}

function getCart() {
  return loadCart();
}

function clearCart() {
  localStorage.removeItem(CART_STORAGE_KEY);
  updateCartCount();
  renderCartDrawer();
}

/* ---------- Operations ---------- */
function addToCart(menuId, qty = 1) {
  const cart = loadCart();
  const existing = cart.find(line => line.menuId === menuId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ menuId, qty });
  }
  saveCart(cart);
  renderCartDrawer();
  showToast(`Added to cart`, "success");
}

function updateQty(menuId, qty) {
  const cart = loadCart();
  const line = cart.find(l => l.menuId === menuId);
  if (!line) return;
  if (qty <= 0) {
    removeFromCart(menuId);
    return;
  }
  line.qty = qty;
  saveCart(cart);
  renderCartDrawer();
}

function removeFromCart(menuId) {
  const cart = loadCart().filter(l => l.menuId !== menuId);
  saveCart(cart);
  renderCartDrawer();
}

function cartCount() {
  return loadCart().reduce((sum, l) => sum + l.qty, 0);
}

function cartSubtotal() {
  return loadCart().reduce((sum, line) => {
    const item = getMenuItem(line.menuId);
    return item ? sum + (item.price * line.qty) : sum;
  }, 0);
}

/* ---------- DOM ---------- */
function updateCartCount() {
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = cartCount();
  });
}

function openCartDrawer() {
  document.querySelector(".cart-drawer")?.classList.add("is-open");
  document.querySelector(".cart-drawer-backdrop")?.classList.add("is-open");
  renderCartDrawer();
}

function closeCartDrawer() {
  document.querySelector(".cart-drawer")?.classList.remove("is-open");
  document.querySelector(".cart-drawer-backdrop")?.classList.remove("is-open");
}

function renderCartDrawer() {
  const body = document.querySelector("[data-cart-body]");
  const totalEl = document.querySelector("[data-cart-total]");
  if (!body) return;

  const cart = loadCart();
  if (cart.length === 0) {
    body.innerHTML = `<div class="cart-empty">
      <p>Your cart is empty.</p>
      <p class="text-muted">Add a dish to get started.</p>
    </div>`;
    if (totalEl) totalEl.textContent = formatPrice(0);
    return;
  }

  body.innerHTML = cart.map(line => {
    const item = getMenuItem(line.menuId);
    if (!item) return "";
    const lineTotal = item.price * line.qty;
    return `
      <div class="cart-line">
        <div class="cart-line__thumb"></div>
        <div>
          <div class="cart-line__name">${item.name}</div>
          <div class="cart-line__price">${formatPrice(item.price)} each</div>
          <div class="qty-stepper" style="margin-top:8px">
            <button class="qty-stepper__btn" onclick="updateQty('${item.id}', ${line.qty - 1})" aria-label="Decrease">-</button>
            <span class="qty-stepper__value">${line.qty}</span>
            <button class="qty-stepper__btn" onclick="updateQty('${item.id}', ${line.qty + 1})" aria-label="Increase">+</button>
          </div>
        </div>
        <div class="cart-line__line-total">${formatPrice(lineTotal)}</div>
      </div>
    `;
  }).join("");

  if (totalEl) totalEl.textContent = formatPrice(cartSubtotal());
}

/* ---------- Toast ---------- */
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
  toast._t = setTimeout(() => toast.classList.remove("is-shown"), 2200);
}

/* ---------- Checkout ---------- */
function checkout() {
  const cart = loadCart();
  if (cart.length === 0) {
    showToast("Cart is empty", "alert");
    return;
  }
  const orderId = Math.floor(1000 + Math.random() * 9000);
  const subtotal = cartSubtotal();
  const total = subtotal + (COOK?.deliveryFee ?? 5);

  // Save mock order to localStorage so track page can find it
  const order = {
    id: orderId,
    items: cart.slice(),
    subtotal,
    deliveryFee: COOK?.deliveryFee ?? 5,
    total,
    status: "received",
    createdAt: new Date().toISOString()
  };
  localStorage.setItem(`dapurmama-order-${orderId}`, JSON.stringify(order));

  clearCart();
  closeCartDrawer();
  showToast(`Order #${orderId} received! Track on the Track page.`, "success");

  // Navigate to track with order id pre-filled
  setTimeout(() => {
    window.location.href = `track.html?id=${orderId}`;
  }, 1200);
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  // Wire cart trigger buttons
  document.querySelectorAll("[data-cart-open]").forEach(btn => {
    btn.addEventListener("click", openCartDrawer);
  });
  document.querySelectorAll("[data-cart-close]").forEach(btn => {
    btn.addEventListener("click", closeCartDrawer);
  });
  document.querySelectorAll("[data-cart-checkout]").forEach(btn => {
    btn.addEventListener("click", checkout);
  });

  // Backdrop click closes
  document.querySelector(".cart-drawer-backdrop")?.addEventListener("click", closeCartDrawer);

  // ESC key closes
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeCartDrawer();
  });

  renderCartDrawer();
});
