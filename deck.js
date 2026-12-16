/* Slide-deck viewer — see deck.css. Markup: .deck > .deck-stage img.deck-main,
   .deck-count, [data-deck=prev|next|full] buttons, .deck-thumb buttons
   (data-src = full-size slide, data-title = label). */
(function () {
  document.querySelectorAll(".deck").forEach(initDeck);

  function initDeck(deck) {
    const stage = deck.querySelector(".deck-stage");
    const main = deck.querySelector(".deck-main");
    const count = deck.querySelector(".deck-count");
    const fsCount = deck.querySelector(".deck-fs-count");
    const strip = deck.querySelector(".deck-thumbs");
    const thumbs = [...deck.querySelectorAll(".deck-thumb")];
    const prevBtn = deck.querySelector('[data-deck="prev"]');
    const nextBtn = deck.querySelector('[data-deck="next"]');
    const fullBtn = deck.querySelector('[data-deck="full"]');
    const label = main.dataset.label || "Slide";
    const total = thumbs.length;
    const pad = (n) => String(n).padStart(2, "0");
    let index = 0;
    let token = 0;

    function show(i, focusThumb) {
      i = Math.max(0, Math.min(total - 1, i));
      index = i;
      const t = thumbs[i];
      const src = t.dataset.src;
      const title = t.dataset.title;
      const my = ++token;
      // Swap only once the next slide is decoded, so fast key presses never flash blank
      const pre = new Image();
      pre.src = src;
      const swap = () => {
        if (my !== token) return;
        main.src = src;
        main.alt = label + " " + (i + 1) + " / " + total + " — " + title;
      };
      if (pre.decode) pre.decode().then(swap, swap);
      else pre.onload = swap;

      count.innerHTML = "<b>" + pad(i + 1) + "</b> / " + total + " &middot; " + escapeHtml(title);
      if (fsCount) fsCount.textContent = i + 1 + " / " + total;
      thumbs.forEach((b, k) => b.setAttribute("aria-current", k === i ? "true" : "false"));
      prevBtn.disabled = i === 0;
      nextBtn.disabled = i === total - 1;

      // Keep the active thumbnail centred in the strip (without scrolling the page)
      const left = t.offsetLeft - strip.offsetLeft - (strip.clientWidth - t.clientWidth) / 2;
      strip.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      if (focusThumb) t.focus({ preventScroll: true });

      // Warm up the neighbours
      [i + 1, i - 1].forEach((k) => {
        if (k >= 0 && k < total) new Image().src = thumbs[k].dataset.src;
      });
    }

    function escapeHtml(s) {
      return s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    }

    prevBtn.addEventListener("click", () => show(index - 1));
    nextBtn.addEventListener("click", () => show(index + 1));
    thumbs.forEach((b, k) => b.addEventListener("click", () => show(k)));

    // Click the slide: left third goes back, the rest goes forward
    let swiped = false;
    stage.addEventListener("click", (e) => {
      if (swiped) { swiped = false; return; }
      const r = stage.getBoundingClientRect();
      show(e.clientX - r.left < r.width / 3 ? index - 1 : index + 1);
    });

    // Swipe on touch screens
    let x0 = null, y0 = null;
    stage.addEventListener("touchstart", (e) => {
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      const dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        swiped = true;
        setTimeout(() => { swiped = false; }, 400);
        show(dx < 0 ? index + 1 : index - 1);
      }
    });

    // Full screen (hidden where the browser can't do it, e.g. iPhone Safari)
    const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
    const canFull = stage.requestFullscreen || stage.webkitRequestFullscreen;
    if (!canFull) fullBtn.hidden = true;
    fullBtn.addEventListener("click", () => {
      if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else (stage.requestFullscreen || stage.webkitRequestFullscreen).call(stage);
    });

    // Arrow keys work while the slide is on screen (or full screen)
    const onScreen = () => {
      const r = stage.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const seen = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      return seen > Math.min(r.height, vh) * 0.35;
    };
    document.addEventListener("keydown", (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (!(fsEl() === stage || deck.contains(document.activeElement) || onScreen())) return;
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if (document.querySelector(".lightbox.open, .castores-viewer.on")) return;
      const k = e.key;
      const full = fsEl() === stage; // Page Up/Down and Space only take over in full screen
      if (k === "ArrowRight" || (full && (k === "PageDown" || k === " "))) {
        e.preventDefault(); show(index + 1, deck.contains(document.activeElement) && !fsEl());
      } else if (k === "ArrowLeft" || (full && k === "PageUp")) {
        e.preventDefault(); show(index - 1, deck.contains(document.activeElement) && !fsEl());
      } else if (k === "Home" && deck.contains(document.activeElement)) {
        e.preventDefault(); show(0, true);
      } else if (k === "End" && deck.contains(document.activeElement)) {
        e.preventDefault(); show(total - 1, true);
      }
    });

    show(0);
  }
})();
