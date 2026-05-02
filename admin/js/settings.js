/* ============================================================
   Admin -- Settings
   Form save handlers, confirmation toasts, localStorage persistence.
   Depends on: data.js (SETTINGS)
   ============================================================ */

const SETTINGS_STORAGE_KEY = "dapurmama-settings-v1";
const ALL_DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

let settingsState = loadSettings();

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return JSON.parse(JSON.stringify(SETTINGS)); // deep clone of defaults
}

function persistSettings() {
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settingsState));
}

/* ============================================================
   ADMIN SETTINGS PAGE
   ============================================================ */
function hydrateAdminSettings() {
  const formAccount = document.querySelector("[data-form-account]");
  if (formAccount) {
    formAccount.elements.username.value = settingsState.admin.username;
    formAccount.elements.email.value = settingsState.admin.email;
    formAccount.elements.phone.value = settingsState.admin.phone;
  }

  renderStaffList();
}

function saveAccount(e) {
  e.preventDefault();
  const f = e.target;
  settingsState.admin.username = f.elements.username.value;
  settingsState.admin.email = f.elements.email.value;
  settingsState.admin.phone = f.elements.phone.value;
  persistSettings();
  showAdminToast("Account profile saved", "success");
}

function savePassword(e) {
  e.preventDefault();
  const f = e.target;
  const cur = f.elements.current.value;
  const next = f.elements.next.value;
  const confirm = f.elements.confirm.value;
  if (!cur || !next) {
    showAdminToast("Fill in all fields", "alert");
    return;
  }
  if (next !== confirm) {
    showAdminToast("Passwords do not match", "alert");
    return;
  }
  if (next.length < 6) {
    showAdminToast("Password must be at least 6 characters", "alert");
    return;
  }
  f.reset();
  showAdminToast("Password changed (mock)", "success");
}

function renderStaffList() {
  const list = document.querySelector("[data-staff-list]");
  if (!list) return;
  list.innerHTML = settingsState.admin.staff.map(s => `
    <li>
      <span><strong>${s.name}</strong><span class="staff-role">${s.role}</span></span>
      <button class="btn btn--text btn--sm" onclick="removeStaff('${s.id}')">Remove</button>
    </li>
  `).join("");
}

function addStaff() {
  const name = prompt("Staff name?");
  if (!name) return;
  const role = prompt("Role (e.g. delivery, kitchen)?", "delivery") || "staff";
  const id = "s" + String(Date.now()).slice(-3);
  settingsState.admin.staff.push({ id, name: name.trim(), role: role.trim() });
  persistSettings();
  renderStaffList();
  showAdminToast(`${name} added to staff`, "success");
}

function removeStaff(id) {
  const s = settingsState.admin.staff.find(x => x.id === id);
  if (!s) return;
  if (!confirm(`Remove ${s.name} from staff?`)) return;
  settingsState.admin.staff = settingsState.admin.staff.filter(x => x.id !== id);
  persistSettings();
  renderStaffList();
  showAdminToast(`${s.name} removed`, "default");
}

/* ============================================================
   SITE SETTINGS PAGE
   ============================================================ */
function hydrateSiteSettings() {
  const formBio = document.querySelector("[data-form-bio]");
  if (formBio) {
    formBio.elements.tagline.value = settingsState.site.tagline;
    formBio.elements.bio.value = settingsState.site.bio;
  }

  const formHours = document.querySelector("[data-form-hours]");
  if (formHours) {
    formHours.elements.open.value = settingsState.site.hours.open;
    formHours.elements.close.value = settingsState.site.hours.close;
  }

  renderDayPills();
  renderZoneList();
  renderPrefList();
}

function saveBio(e) {
  e.preventDefault();
  const f = e.target;
  settingsState.site.tagline = f.elements.tagline.value;
  settingsState.site.bio = f.elements.bio.value;
  persistSettings();
  showAdminToast("Site bio saved", "success");
}

function saveHours(e) {
  e.preventDefault();
  const f = e.target;
  settingsState.site.hours.open = f.elements.open.value;
  settingsState.site.hours.close = f.elements.close.value;
  persistSettings();
  showAdminToast("Hours saved", "success");
}

function renderDayPills() {
  const target = document.querySelector("[data-day-pills]");
  if (!target) return;
  target.innerHTML = ALL_DAYS.map(d => {
    const on = settingsState.site.hours.days.includes(d);
    return `<button class="day-pill ${on ? "is-on" : ""}" onclick="toggleDay('${d}')">${d[0]}</button>`;
  }).join("");
}

function toggleDay(d) {
  const arr = settingsState.site.hours.days;
  if (arr.includes(d)) {
    settingsState.site.hours.days = arr.filter(x => x !== d);
  } else {
    arr.push(d);
  }
  persistSettings();
  renderDayPills();
}

function renderZoneList() {
  const list = document.querySelector("[data-zone-list]");
  if (!list) return;
  list.innerHTML = settingsState.site.deliveryZones.map(z => `
    <li>
      <span>${z}</span>
      <button class="btn btn--text btn--sm" onclick="removeZone('${z}')">Remove</button>
    </li>
  `).join("");
}

function addZone() {
  const name = prompt("Delivery zone name?");
  if (!name) return;
  if (settingsState.site.deliveryZones.includes(name.trim())) {
    showAdminToast("Zone already exists", "alert");
    return;
  }
  settingsState.site.deliveryZones.push(name.trim());
  persistSettings();
  renderZoneList();
  showAdminToast(`${name} added to zones`, "success");
}

function removeZone(name) {
  if (!confirm(`Remove ${name} from delivery zones?`)) return;
  settingsState.site.deliveryZones = settingsState.site.deliveryZones.filter(z => z !== name);
  persistSettings();
  renderZoneList();
  showAdminToast(`${name} removed`, "default");
}

function renderPrefList() {
  const target = document.querySelector("[data-pref-list]");
  if (!target) return;
  const prefs = [
    { key: "newOrder",        label: "New order alerts" },
    { key: "lowStock",        label: "Low stock alerts" },
    { key: "customerMessage", label: "Customer message notifications" },
    { key: "dailySummary",    label: "Daily summary email" }
  ];
  target.innerHTML = prefs.map(p => `
    <li>
      <label class="toggle">
        <input type="checkbox" ${settingsState.site.notifications[p.key] ? "checked" : ""}
               onchange="togglePref('${p.key}')">
        <span class="toggle__track"></span>
      </label>
      <span>${p.label}</span>
    </li>
  `).join("");
}

function togglePref(key) {
  settingsState.site.notifications[key] = !settingsState.site.notifications[key];
  persistSettings();
}

/* ---- Toast (settings page provides own fallback) ---- */
function showAdminToast(message, variant = "default") {
  if (typeof showToast === "function") return showToast(message, variant);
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
  if (document.querySelector("[data-form-account]")) {
    hydrateAdminSettings();
    document.querySelector("[data-form-account]").addEventListener("submit", saveAccount);
    document.querySelector("[data-form-password]")?.addEventListener("submit", savePassword);
    document.querySelector("[data-staff-add]")?.addEventListener("click", addStaff);
  }

  if (document.querySelector("[data-form-bio]")) {
    hydrateSiteSettings();
    document.querySelector("[data-form-bio]").addEventListener("submit", saveBio);
    document.querySelector("[data-form-hours]")?.addEventListener("submit", saveHours);
    document.querySelector("[data-zone-add]")?.addEventListener("click", addZone);
  }
});
