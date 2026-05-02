/* ============================================================
   Desktop -- Admin Login Modal
   Self-contained popup login that the cook/owner uses to enter
   the admin dashboard. Mock credentials -- vanilla project.

   Demo login: admin@gmail.com / admin123
   ============================================================ */

(function () {
  var ADMIN_EMAIL = "admin@gmail.com";
  var ADMIN_PASS  = "admin123";
  var SESSION_KEY = "dapurmama-admin-session";

  /* ---------- Inject styles (self-contained) ---------- */
  var STYLE = [
    ".login-modal-backdrop{position:fixed;inset:0;background:rgba(58,31,15,0.55);display:none;place-items:center;z-index:400;backdrop-filter:blur(2px);}",
    ".login-modal-backdrop.is-open{display:grid;}",
    ".login-modal{position:relative;background:var(--clr-card);border-radius:16px;box-shadow:0 12px 32px rgba(168,66,26,0.18);width:min(420px,92vw);padding:32px 28px 24px;font-family:var(--font-body);color:var(--clr-ink);}",
    ".login-modal__head{text-align:center;margin-bottom:20px;}",
    ".login-modal__head h3{font-family:var(--font-display);margin:0 0 4px;font-size:24px;font-weight:600;}",
    ".login-modal__head p{margin:0;font-size:13px;color:var(--clr-soft-brown);}",
    ".login-modal__close{position:absolute;top:14px;right:14px;background:transparent;border:none;cursor:pointer;font-size:22px;color:var(--clr-soft-brown);width:32px;height:32px;border-radius:50%;display:grid;place-items:center;}",
    ".login-modal__close:hover{background:var(--clr-primary-soft);color:var(--clr-primary-deep);}",
    ".login-modal__error{background:var(--clr-alert-soft);color:var(--clr-alert);padding:8px 12px;border-radius:8px;font-size:13px;margin-bottom:14px;display:none;border-left:3px solid var(--clr-alert);}",
    ".login-modal__error.is-shown{display:block;}",
    ".login-modal__field{margin-bottom:14px;}",
    ".login-modal__field label{display:block;font-size:12px;font-weight:600;color:var(--clr-ink-muted);margin-bottom:4px;text-transform:uppercase;letter-spacing:0.04em;}",
    ".login-modal__field input{width:100%;padding:10px 14px;border:1px solid var(--clr-border);border-radius:8px;font-size:14px;font-family:var(--font-body);background:var(--clr-card);color:var(--clr-ink);}",
    ".login-modal__field input:focus{outline:none;border-color:var(--clr-primary);box-shadow:0 0 0 3px var(--clr-primary-soft);}",
    ".login-modal__hint{margin:14px 0 0;font-size:11px;color:var(--clr-soft-brown);text-align:center;padding:8px;background:var(--clr-cream);border-radius:6px;font-family:ui-monospace,monospace;width:100%;border:1px dashed var(--clr-border);cursor:pointer;transition:all 200ms;display:block;}",
    ".login-modal__hint:hover{background:var(--clr-primary-soft);border-color:var(--clr-primary);color:var(--clr-primary-deep);}",
    ".login-modal__hint strong{color:var(--clr-primary-deep);font-weight:600;}",
    ".login-modal__hint em{font-style:normal;text-transform:uppercase;letter-spacing:0.04em;font-size:10px;opacity:0.7;}",
    ".admin-login-trigger{display:inline-flex;align-items:center;gap:6px;padding:var(--sp-2) var(--sp-4);background:transparent;border:1px solid var(--clr-border-strong);border-radius:var(--radius-pill);color:var(--clr-ink);font-size:var(--fs-sm);font-weight:500;cursor:pointer;transition:all 200ms;font-family:var(--font-body);line-height:1;}",
    ".admin-login-trigger:hover{border-color:var(--clr-primary);color:var(--clr-primary-deep);background:var(--clr-primary-soft);}"
  ].join("");

  /* ---------- Modal markup ---------- */
  var MODAL_HTML = [
    '<div class="login-modal-backdrop" data-login-backdrop>',
    '  <div class="login-modal" role="dialog" aria-labelledby="login-title">',
    '    <button class="login-modal__close" data-login-close aria-label="Close">&times;</button>',
    '    <div class="login-modal__head">',
    '      <h3 id="login-title">Admin Sign In</h3>',
    '      <p>Welcome back, Mama.</p>',
    '    </div>',
    '    <div class="login-modal__error" data-login-error>Invalid email or password.</div>',
    '    <form data-login-form autocomplete="off">',
    '      <div class="login-modal__field">',
    '        <label for="lm-email">Email</label>',
    '        <input type="email" id="lm-email" name="email" required autocomplete="username" placeholder="admin@gmail.com" />',
    '      </div>',
    '      <div class="login-modal__field">',
    '        <label for="lm-pass">Password</label>',
    '        <input type="password" id="lm-pass" name="password" required autocomplete="current-password" />',
    '      </div>',
    '      <button type="submit" class="btn btn--primary btn--block btn--lg">Sign in</button>',
    '    </form>',
    '    <button type="button" class="login-modal__hint" data-login-fill>',
    '      Demo: <strong>admin@gmail.com</strong> / <strong>admin123</strong> &middot; <em>click to fill</em>',
    '    </button>',
    '  </div>',
    '</div>'
  ].join("");

  /* ---------- Inject into DOM ---------- */
  function inject() {
    var styleEl = document.createElement("style");
    styleEl.textContent = STYLE;
    document.head.appendChild(styleEl);

    var wrap = document.createElement("div");
    wrap.innerHTML = MODAL_HTML;
    document.body.appendChild(wrap.firstChild);
  }

  function open() {
    var bd = document.querySelector("[data-login-backdrop]");
    bd && bd.classList.add("is-open");
    setTimeout(function () {
      var input = document.getElementById("lm-email");
      input && input.focus();
    }, 50);
  }

  function close() {
    var bd = document.querySelector("[data-login-backdrop]");
    bd && bd.classList.remove("is-open");
    var err = document.querySelector("[data-login-error]");
    err && err.classList.remove("is-shown");
    var form = document.querySelector("[data-login-form]");
    form && form.reset();
  }

  function attempt(e) {
    e.preventDefault();
    var email = document.getElementById("lm-email").value.trim().toLowerCase();
    var pass  = document.getElementById("lm-pass").value;
    var err   = document.querySelector("[data-login-error]");

    if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
      err && err.classList.remove("is-shown");
      try {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify({
          email: email,
          loginAt: new Date().toISOString()
        }));
      } catch (e2) { /* sessionStorage may be blocked, still let them through */ }
      // Brief loading hint then redirect
      var btn = document.querySelector("[data-login-form] button[type=submit]");
      if (btn) { btn.textContent = "Signing in..."; btn.disabled = true; }
      setTimeout(function () {
        window.location.href = "../admin/dashboard.html";
      }, 600);
    } else {
      err && err.classList.add("is-shown");
      document.getElementById("lm-pass").select();
    }
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    inject();

    // Wire all triggers across the page
    document.querySelectorAll("[data-admin-login]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        open();
      });
    });

    // Wire close + form
    document.querySelector("[data-login-close]")?.addEventListener("click", close);
    document.querySelector("[data-login-backdrop]")?.addEventListener("click", function (e) {
      if (e.target === e.currentTarget) close();
    });
    document.querySelector("[data-login-form]")?.addEventListener("submit", attempt);

    // Click-to-fill demo credentials
    document.querySelector("[data-login-fill]")?.addEventListener("click", function () {
      var emailEl = document.getElementById("lm-email");
      var passEl  = document.getElementById("lm-pass");
      if (emailEl) emailEl.value = ADMIN_EMAIL;
      if (passEl)  passEl.value  = ADMIN_PASS;
      // Clear any prior error and focus submit so Enter signs in
      var err = document.querySelector("[data-login-error]");
      err && err.classList.remove("is-shown");
      var submitBtn = document.querySelector("[data-login-form] button[type=submit]");
      submitBtn && submitBtn.focus();
    });

    // ESC closes
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  });
})();
