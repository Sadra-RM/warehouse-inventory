/* Admin login gate for adding, editing and deleting inventory.
   NOTE: this is a client-side gate (see README note). It stops casual use
   of the admin buttons, but it is not server-grade security. */
(function () {
  "use strict";

  // To change the login, ask for a new SALT/HASH pair (hash = SHA-256 of
  // "SALT:username:password"). The password itself is never stored here.
  var ADMIN_USER = "SadraRM";
  var SALT = "d5a0e05a61bc0b4a";
  var HASH = "5d9f4daaffc8915311b4a5d76988f31d796dc95c487dbbe53095a9b11aa03cd1";

  var SESSION_KEY = "admin-session";
  var SESSION_MS = 2 * 60 * 60 * 1000; // 2 hours
  var failures = 0;
  var lockedUntil = 0;

  // ----- SHA-256 (crypto.subtle when available, small fallback otherwise) -----
  function sha256Fallback(str) {
    var bytes = unescape(encodeURIComponent(str)), i, j;
    var K = [], H = [], p = 0, isP = {};
    function r(v, n) { return (v >>> n) | (v << (32 - n)); }
    for (var c = 2; p < 64; c++) if (!isP[c]) {
      for (i = c * c; i < 313; i += c) isP[i] = c;
      H[p] = (Math.pow(c, .5) * 4294967296) | 0;
      K[p++] = (Math.pow(c, 1 / 3) * 4294967296) | 0;
    }
    H = H.slice(0, 8);
    var words = [], len = bytes.length * 8;
    for (i = 0; i < bytes.length; i++) words[i >> 2] |= bytes.charCodeAt(i) << (24 - (i % 4) * 8);
    words[len >> 5] |= 0x80 << (24 - len % 32);
    words[(((len + 64) >> 9) << 4) + 15] = len;
    for (j = 0; j < words.length;) {
      var w = words.slice(j, j += 16), old = H.slice(0);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2], a = H[0], e = H[4];
        var t1 = H[7] + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & H[5]) ^ (~e & H[6])) + K[i] +
          (w[i] = i < 16 ? w[i] | 0 : (w[i - 16] + (r(w15, 7) ^ r(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (r(w2, 17) ^ r(w2, 19) ^ (w2 >>> 10))) | 0);
        var t2 = (r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & H[1]) ^ (a & H[2]) ^ (H[1] & H[2]));
        H = [(t1 + t2) | 0].concat(H);
        H[4] = (H[4] + t1) | 0;
        H.pop();
      }
      for (i = 0; i < 8; i++) H[i] = (H[i] + old[i]) | 0;
    }
    return H.map(function (x) { return ("00000000" + (x >>> 0).toString(16)).slice(-8); }).join("");
  }

  function sha256(text) {
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
        return Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return ("0" + b.toString(16)).slice(-2);
        }).join("");
      });
    }
    return Promise.resolve(sha256Fallback(text));
  }

  // ----- Session -----
  function isAdmin() {
    try {
      var until = parseInt(sessionStorage.getItem(SESSION_KEY), 10);
      return !!until && until > Date.now();
    } catch (e) { return false; }
  }
  function setSession(on) {
    try {
      if (on) sessionStorage.setItem(SESSION_KEY, String(Date.now() + SESSION_MS));
      else sessionStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  // ----- UI -----
  var dialog, form, errorBox, pending = null;

  function updateUi() {
    var admin = isAdmin();
    document.documentElement.setAttribute("data-admin", admin ? "true" : "false");
    var loginItem = document.getElementById("adminLoginBtn");
    var logoutItem = document.getElementById("adminLogoutBtn");
    var label = document.getElementById("adminRoleLabel");
    var top = document.getElementById("topSignBtn");
    if (top) top.textContent = admin ? "Sign out" : "Sign in";
    if (loginItem) loginItem.hidden = admin;
    if (logoutItem) logoutItem.hidden = !admin;
    if (label) label.textContent = admin ? "Administrator" : "Viewer (read only)";
  }

  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.hidden = false;
  }

  function openLogin(callback) {
    pending = callback || null;
    form.reset();
    errorBox.hidden = true;
    UI.openDialog(dialog);
    setTimeout(function () { form.elements.username.focus(); }, 50);
  }

  function onSubmit(event) {
    event.preventDefault();
    var now = Date.now();
    if (now < lockedUntil) {
      showError("Too many attempts. Try again in " + Math.ceil((lockedUntil - now) / 1000) + " seconds.");
      return;
    }
    var user = form.elements.username.value.trim();
    var pass = form.elements.password.value;
    sha256(SALT + ":" + user + ":" + pass).then(function (hash) {
      if (user === ADMIN_USER && hash === HASH) {
        failures = 0;
        setSession(true);
        updateUi();
        var cb = pending; pending = null;
        UI.closeDialog(dialog);
        UI.toast("Signed in as administrator");
        if (cb) cb();
      } else {
        failures++;
        if (failures >= 5) {
          lockedUntil = Date.now() + 30000;
          failures = 0;
          showError("Too many attempts. Wait 30 seconds and try again.");
        } else {
          showError("Wrong username or password.");
        }
        form.elements.password.value = "";
        form.elements.password.focus();
      }
    });
  }

  function logout() {
    setSession(false);
    updateUi();
    UI.toast("Signed out");
  }

  // Returns true if already admin (caller continues itself). Otherwise shows
  // the login dialog, returns false, and runs callback after a good login.
  function requireAdmin(callback) {
    if (isAdmin()) return true;
    openLogin(callback);
    return false;
  }

  // Safety net: even if some code path forgets the gate, changes are refused.
  ["add", "update", "remove", "reset"].forEach(function (name) {
    var original = window.Inventory && window.Inventory[name];
    if (typeof original !== "function") return;
    window.Inventory[name] = function () {
      if (!isAdmin()) {
        if (window.UI) UI.toast("Administrator login required");
        return null;
      }
      return original.apply(this, arguments);
    };
  });

  document.addEventListener("DOMContentLoaded", function () {
    dialog = document.getElementById("loginDialog");
    form = document.getElementById("loginForm");
    errorBox = document.getElementById("loginError");
    form.addEventListener("submit", onSubmit);
    dialog.addEventListener("close", function () { pending = null; });
    function closeProfile() {
      var panel = document.getElementById("profilePanel");
      if (panel) panel.hidden = true;
    }
    // Bound directly: the profile popover stops clicks from bubbling to document.
    function bind(id, handler) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("click", handler);
    }
    bind("adminLoginBtn", function () { closeProfile(); openLogin(null); });
    bind("adminLogoutBtn", function () { closeProfile(); logout(); });
    bind("topSignBtn", function () {
      if (isAdmin()) logout(); else openLogin(null);
    });

    var pw = document.getElementById("loginPassword");
    var toggle = document.getElementById("pwToggle");
    toggle.addEventListener("click", function () {
      var show = pw.type === "password";
      pw.type = show ? "text" : "password";
      toggle.setAttribute("aria-pressed", show ? "true" : "false");
      toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
      toggle.title = show ? "Hide password" : "Show password";
      toggle.querySelector(".pw-eye").hidden = show;
      toggle.querySelector(".pw-eye-off").hidden = !show;
      pw.focus();
    });
    dialog.addEventListener("close", function () {
      pw.type = "password";
      toggle.setAttribute("aria-pressed", "false");
      toggle.querySelector(".pw-eye").hidden = false;
      toggle.querySelector(".pw-eye-off").hidden = true;
    });
    updateUi();
  });

  window.Auth = { isAdmin: isAdmin, require: requireAdmin, logout: logout };
})();
