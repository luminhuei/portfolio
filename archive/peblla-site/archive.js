/* Peblla website archive — shared by every restored page.
   1. Password gate: same hash and the same "pv-ok" unlock as the Peblla case
      studies (gate.js), so one unlock opens the case studies and this site.
      While <html> carries .pv-locked (set in each page's head) the page is
      covered by #pv-gate. Like gate.js, this is a door-lock, not encryption.
   2. Link guard: links to pages that are not restored, and links out to
      Peblla's live properties, show a note instead of navigating. Runs in the
      capture phase, before Framer's router sees the click. */
(function () {
  var HASH = "0e6a8e0b849ed9b064c5a25e1ee5592f427e3eb9d250e42069ce46147d00e8d4";
  var KEY = "pv-ok";
  var BASE = "/archive/peblla-site/";
  var RESTORED = window.PV_RESTORED || [""];
  var root = document.documentElement;
  var zh = root.classList.contains("pv-zh"); // set in <head> from ?lang=zh

  /* --- 1. gate ---------------------------------------------------------- */
  function unlock(remember) {
    root.classList.remove("pv-locked");
    var g = document.getElementById("pv-gate");
    if (g) { g.remove(); window.scrollTo(0, 0); }
    if (remember) { try { localStorage.setItem(KEY, "1"); } catch (e) {} }
  }
  var ok = false;
  try { ok = localStorage.getItem(KEY) === "1"; } catch (e) {}
  if (ok) {
    unlock(false);
  } else {
    var pw = document.getElementById("pv-pw");
    var btn = document.getElementById("pv-btn");
    var msg = document.getElementById("pv-msg");
    var check = function () {
      var v = pw.value.trim();
      if (!v) { pw.focus(); return; }
      crypto.subtle.digest("SHA-256", new TextEncoder().encode(v)).then(function (buf) {
        var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) {
          return b.toString(16).padStart(2, "0");
        }).join("");
        if (hex === HASH) unlock(true);
        else { msg.hidden = false; pw.select(); }
      });
    };
    if (btn) btn.addEventListener("click", check);
    if (pw) {
      pw.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
      if (matchMedia("(hover: hover)").matches) pw.focus();
    }
  }

  /* --- 2. link guard ---------------------------------------------------- */
  var toast = document.getElementById("mina-archive-toast");
  var timer;
  function say(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove("on"); }, 2600);
  }
  window.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.closest("#mina-archive-badge, #pv-gate")) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || /^(mailto|tel):/i.test(href)) return;
    var url = new URL(href, location.href);
    var internal = url.origin === location.origin && url.pathname.indexOf(BASE) === 0;
    if (internal) {
      var slug = url.pathname.slice(BASE.length).replace(/(\.html)?\/?$/, "");
      if (RESTORED.indexOf(slug) !== -1) return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    say(internal
      ? (zh ? "這一頁還沒修復 —— 存檔進行中。" : "This page isn’t part of the archive yet.")
      : (zh ? "連到 Peblla 現行網站的連結,在存檔裡已關閉。" : "Links to live Peblla sites are turned off in this archived copy."));
  }, true);
})();
