/* ============================================================
   Mama Aminah's Kitchen -- Auto Route
   Watches viewport width and redirects between desktop/* and
   mobile-app/* sets so customers always land on the right view.

   Threshold: 768px (mobile-first breakpoint)
   - width <  768  -> mobile-app/*
   - width >= 768  -> desktop/*

   Escape: append ?preview=1 to any URL to disable auto-route for
   the current browser session (sets sessionStorage flag). Useful
   when reviewing the mobile-app mockup on a desktop browser.

   Admin pages do NOT load this script -- admin is desktop-only.
   ============================================================ */

(function () {
  var BREAKPOINT = 768;
  var STICK_KEY  = "dapurmama-route-stick";
  var DEBOUNCE   = 350;  // ms

  /* Map between paired pages across sets.
     Keys are normalized path tails (with leading /), values are the
     destination tail to redirect to when viewport crosses threshold. */
  var TO_MOBILE = {
    "/desktop/":              "mobile-app/home.html",
    "/desktop/index.html":    "mobile-app/home.html",
    "/desktop/about.html":    "mobile-app/profile.html",
    "/desktop/menu.html":     "mobile-app/menu.html",
    "/desktop/track.html":    "mobile-app/track.html"
  };

  var TO_DESKTOP = {
    "/mobile-app/":             "desktop/index.html",
    "/mobile-app/index.html":   "desktop/index.html",
    "/mobile-app/home.html":    "desktop/index.html",
    "/mobile-app/menu.html":    "desktop/menu.html",
    "/mobile-app/cart.html":    "desktop/menu.html",
    "/mobile-app/track.html":   "desktop/track.html",
    "/mobile-app/profile.html": "desktop/about.html"
  };

  /* Read current path, normalize to /<set>/<file> form */
  function currentPath() {
    var p = window.location.pathname;
    // Drop everything before /desktop/ or /mobile-app/
    var m = p.match(/\/(desktop|mobile-app)\/[^/?#]*$/);
    if (!m) return null;
    var tail = m[0];
    // If path ends in /desktop/ or /mobile-app/ (no file), keep trailing slash
    return tail;
  }

  /* Check if user has opted out of auto-routing for this session */
  function isStuck() {
    try {
      if (sessionStorage.getItem(STICK_KEY) === "1") return true;
    } catch (e) { /* sessionStorage may be unavailable */ }
    var qs = new URLSearchParams(window.location.search);
    if (qs.get("preview") === "1" || qs.get("stay") === "1") {
      try { sessionStorage.setItem(STICK_KEY, "1"); } catch (e) {}
      return true;
    }
    return false;
  }

  /* Compute the relative href from current page to destination */
  function relativeTo(currentTail, destTail) {
    // currentTail like "/desktop/menu.html", destTail like "mobile-app/menu.html"
    // We're inside currentTail's folder, so go up one then into dest
    return "../" + destTail;
  }

  /* Decide if we should redirect, and to where (relative href) */
  function decideRedirect() {
    if (isStuck()) return null;

    var path = currentPath();
    if (!path) return null;

    var w = window.innerWidth;
    var inDesktop = path.indexOf("/desktop/") === 0;
    var inMobile  = path.indexOf("/mobile-app/") === 0;

    if (w < BREAKPOINT && inDesktop) {
      var dest = TO_MOBILE[path] || "mobile-app/home.html";
      return relativeTo(path, dest);
    }
    if (w >= BREAKPOINT && inMobile) {
      var dest = TO_DESKTOP[path] || "desktop/index.html";
      return relativeTo(path, dest);
    }
    return null;
  }

  function go(href) {
    if (!href) return;
    window.location.replace(href);
  }

  /* Initial check on load */
  go(decideRedirect());

  /* Resize watcher with debounce so mid-drag resizes do not flicker */
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { go(decideRedirect()); }, DEBOUNCE);
  });
})();
