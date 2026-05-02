/* ============================================================
   Admin -- User Menu Dropdown
   Click avatar/name to open menu with Account / View site / Sign out.
   Sign out clears the admin session and redirects to public site.
   ============================================================ */

(function () {
  var SESSION_KEY = "dapurmama-admin-session";

  function toggleDropdown(e) {
    if (e) e.stopPropagation();
    document.querySelector("[data-user-menu-dropdown]")?.classList.toggle("is-open");
    // Close notif dropdown if both are wired on the same page
    document.querySelector("[data-notif-dropdown]")?.classList.remove("is-open");
  }

  function closeDropdown() {
    document.querySelector("[data-user-menu-dropdown]")?.classList.remove("is-open");
  }

  function signOut() {
    if (!confirm("Sign out of admin?")) return;
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ }
    if (typeof showToast === "function") {
      showToast("Signed out", "default");
    }
    setTimeout(function () {
      window.location.href = "../desktop/index.html";
    }, 500);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var toggleBtn = document.querySelector("[data-user-menu-toggle]");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", toggleDropdown);

    document.querySelector("[data-user-menu-logout]")?.addEventListener("click", function (e) {
      e.stopPropagation();
      signOut();
    });

    // Click outside closes
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".user-menu")) closeDropdown();
    });

    // ESC closes
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDropdown();
    });
  });
})();
