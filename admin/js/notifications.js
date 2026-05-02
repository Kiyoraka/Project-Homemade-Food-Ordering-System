/* ============================================================
   Admin -- Notifications
   Bell dropdown render, mark-as-read, badge count.
   Depends on: data.js (NOTIFICATIONS array)
   ============================================================ */

let notifState = NOTIFICATIONS.slice();

function unreadCount() {
  return notifState.filter(n => !n.read).length;
}

function updateBadge() {
  const el = document.querySelector("[data-notif-count]");
  if (!el) return;
  const count = unreadCount();
  el.textContent = count;
  el.dataset.empty = count === 0 ? "true" : "false";
}

function iconForType(type) {
  switch (type) {
    case "new-order": return { glyph: "+", cls: "" };
    case "low-stock": return { glyph: "!", cls: "notif-item__icon--alert" };
    case "alert":     return { glyph: "!", cls: "notif-item__icon--alert" };
    case "success":   return { glyph: "&check;", cls: "notif-item__icon--success" };
    default:          return { glyph: "*", cls: "" };
  }
}

function renderNotifList() {
  const list = document.querySelector("[data-notif-list]");
  if (!list) return;

  if (notifState.length === 0) {
    list.innerHTML = `<div class="notif-empty">No notifications yet.</div>`;
    return;
  }

  list.innerHTML = notifState.map(n => {
    const icon = iconForType(n.type);
    return `
      <div class="notif-item ${n.read ? "" : "is-unread"}" data-notif-id="${n.id}">
        <div class="notif-item__icon ${icon.cls}">${icon.glyph}</div>
        <div class="notif-item__body">
          <div class="notif-item__text">${n.text}</div>
          <div class="notif-item__time">${n.time}</div>
        </div>
      </div>
    `;
  }).join("");

  // Mark item read on click
  list.querySelectorAll(".notif-item").forEach(el => {
    el.addEventListener("click", () => {
      const id = parseInt(el.dataset.notifId, 10);
      const n = notifState.find(x => x.id === id);
      if (n && !n.read) {
        n.read = true;
        renderNotifList();
        updateBadge();
      }
    });
  });
}

function markAllRead() {
  notifState.forEach(n => n.read = true);
  renderNotifList();
  updateBadge();
}

function toggleDropdown() {
  document.querySelector("[data-notif-dropdown]")?.classList.toggle("is-open");
}

function closeDropdown() {
  document.querySelector("[data-notif-dropdown]")?.classList.remove("is-open");
}

/* Init */
document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector("[data-notif-toggle]")) return;

  updateBadge();
  renderNotifList();

  document.querySelector("[data-notif-toggle]")?.addEventListener("click", e => {
    e.stopPropagation();
    toggleDropdown();
  });

  document.querySelector("[data-notif-mark-all]")?.addEventListener("click", e => {
    e.stopPropagation();
    markAllRead();
  });

  // Click outside closes
  document.addEventListener("click", e => {
    if (!e.target.closest(".notif-wrap")) closeDropdown();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeDropdown();
  });
});
