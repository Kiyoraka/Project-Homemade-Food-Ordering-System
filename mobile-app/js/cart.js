/* ============================================================
   Mobile-app -- Cart
   Independent localStorage cart for the mobile-app set.
   Per the three-separate-sets rule, this DOES NOT share state
   with desktop's cart -- different localStorage key.
   Depends on: data.js (MENU, getMenuItem, formatPrice, COOK)
   ============================================================ */

const M_CART_KEY = "dapurmama-mcart-v1";

function mLoad() {
  try {
    const raw = localStorage.getItem(M_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
}

function mSave(c) {
  localStorage.setItem(M_CART_KEY, JSON.stringify(c));
  mUpdateBadge();
}

function mAdd(menuId, qty = 1) {
  const c = mLoad();
  const found = c.find(l => l.menuId === menuId);
  if (found) found.qty += qty;
  else c.push({ menuId, qty });
  mSave(c);
  mShowToast("Added to cart", "success");
}

function mUpdateQty(menuId, qty) {
  const c = mLoad();
  const l = c.find(x => x.menuId === menuId);
  if (!l) return;
  if (qty <= 0) {
    mSave(c.filter(x => x.menuId !== menuId));
  } else {
    l.qty = qty;
    mSave(c);
  }
  mRenderCartList();
}

function mClear() {
  localStorage.removeItem(M_CART_KEY);
  mUpdateBadge();
}

function mCount() { return mLoad().reduce((s, l) => s + l.qty, 0); }

function mSubtotal() {
  return mLoad().reduce((s, l) => {
    const item = getMenuItem(l.menuId);
    return item ? s + item.price * l.qty : s;
  }, 0);
}

function mUpdateBadge() {
  const tabBadge = document.querySelector('[data-tab="cart"] .bottom-tab__icon');
  if (tabBadge && mCount() > 0) {
    // Add small dot/badge as separate span if not present
    let dot = tabBadge.querySelector(".tab-dot");
    if (!dot) {
      dot = document.createElement("span");
      dot.className = "tab-dot";
      dot.style.cssText = "position:absolute;width:8px;height:8px;background:var(--clr-alert);border-radius:50%;top:6px;right:calc(50% - 12px);";
      const tabLink = document.querySelector('[data-tab="cart"]');
      tabLink && (tabLink.style.position = "relative");
      tabLink && tabLink.appendChild(dot);
    }
  } else {
    document.querySelectorAll(".tab-dot").forEach(d => d.remove());
  }
}

function mRenderCartList() {
  const target = document.querySelector("[data-mcart-list]");
  if (!target) return;

  const cart = mLoad();
  if (cart.length === 0) {
    target.innerHTML = `
      <div style="padding:48px 24px;text-align:center;color:var(--clr-soft-brown)">
        <p>Your cart is empty.</p>
        <p style="font-size:12px;margin-top:8px">Tap <a href="menu.html">Menu</a> to add a dish.</p>
      </div>`;
    document.querySelector("[data-mcart-total-row]")?.classList.add("hidden");
    return;
  }

  document.querySelector("[data-mcart-total-row]")?.classList.remove("hidden");

  target.innerHTML = cart.map(line => {
    const item = getMenuItem(line.menuId);
    if (!item) return "";
    return `
      <div class="m-cart-line">
        <div>
          <div class="m-cart-line__name">${item.name}</div>
          <div class="m-cart-line__sub">${formatPrice(item.price)} each</div>
          <div class="m-stepper">
            <button onclick="mUpdateQty('${item.id}', ${line.qty - 1})">-</button>
            <span class="m-stepper__val">${line.qty}</span>
            <button onclick="mUpdateQty('${item.id}', ${line.qty + 1})">+</button>
          </div>
        </div>
        <div class="m-cart-line__price">${formatPrice(item.price * line.qty)}</div>
      </div>
    `;
  }).join("");

  // Update totals
  const subtotal = mSubtotal();
  const fee = COOK?.deliveryFee ?? 5;
  document.querySelector("[data-mcart-subtotal]") && (document.querySelector("[data-mcart-subtotal]").textContent = formatPrice(subtotal));
  document.querySelector("[data-mcart-fee]") && (document.querySelector("[data-mcart-fee]").textContent = formatPrice(fee));
  document.querySelector("[data-mcart-total]") && (document.querySelector("[data-mcart-total]").textContent = formatPrice(subtotal + fee));
}

function mCheckout() {
  if (mLoad().length === 0) {
    mShowToast("Cart is empty", "alert");
    return;
  }
  mClear();
  mShowToast("Order placed! Tracking #" + Math.floor(1000 + Math.random() * 9000), "success");
  setTimeout(() => { window.location.href = "track.html"; }, 1500);
}

function mShowToast(msg, variant = "default") {
  let t = document.querySelector(".m-toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "m-toast";
    t.style.cssText = "position:absolute;bottom:80px;left:16px;right:16px;background:var(--clr-ink);color:var(--clr-cream);padding:10px 16px;border-radius:8px;font-size:13px;text-align:center;z-index:1000;opacity:0;transform:translateY(20px);transition:all 200ms;";
    document.querySelector(".phone-frame")?.appendChild(t);
  }
  if (variant === "success") t.style.background = "var(--clr-success)";
  else if (variant === "alert") t.style.background = "var(--clr-alert)";
  else t.style.background = "var(--clr-ink)";
  t.textContent = msg;
  setTimeout(() => { t.style.opacity = "1"; t.style.transform = "translateY(0)"; }, 10);
  clearTimeout(t._h);
  t._h = setTimeout(() => { t.style.opacity = "0"; t.style.transform = "translateY(20px)"; }, 2000);
}

document.addEventListener("DOMContentLoaded", () => {
  mUpdateBadge();
  mRenderCartList();

  document.querySelector("[data-mcart-checkout]")?.addEventListener("click", mCheckout);
});
