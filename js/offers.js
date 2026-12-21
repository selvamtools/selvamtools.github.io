/* ==========================================================================
   Selvam Tools - TODAY'S SPECIAL OFFER   (this is the ONLY offer file)

   How it works
   - Your offers are in "2. YOUR OFFERS" below. Each set is one group of products.
   - The website shows Set 1 for 24 hours, then Set 2 for 24 hours, then the next
     set ... and after the last set it goes back to Set 1, again and again.
   - No dates anywhere. Only hours are counted.
   - Everyone sees the same set at the same time (India time).
   ========================================================================== */
(function () {
    "use strict";

    /* ---------------- 1. SETTINGS ---------------- */
    var SWITCH_TIME = "10:00";   // time of day the offers change (24-hour clock, India time)
    var SHIFT = 3;       // wrong set showing? change this number (0 to 6) until the one you want shows
    var WHATSAPP = "918668029882";

    /* ---------------- 2. YOUR OFFERS ----------------
       STEP 1 - the products. Each product is written ONCE here. Fields:
         name   : product name                          (needed)
         model  : model number                          (optional)
         desc   : one short line about what is in the box (optional)
         img    : photo path, e.g. "images/products/combo-xxxx.webp" (needed)
         price  : normal price in rupees, e.g. 29000    (optional)
         offer  : offer price in rupees, e.g. 26500     (optional)
                  -> add BOTH price and offer to show the discount, "You save" and % OFF.
         link   : WhatsApp catalogue link of the product (optional)
       To change a price, change it here ONCE - it changes in every set. */
    var P = {
        wrenches3: { name: "Cordless Combo Kit \u2013 3 Impact Wrenches", model: "COSLI260788", price: 29000, offer: 20900.24, img: "images/products/combo-cosli260788.webp", link: "https://wa.me/p/29877904838501997/918668029882" },
        drillWrench: { name: "Cordless Combo Kit \u2013 Impact Drill & Wrench", model: "CKLI20286", price: 10300, offer: 8899, img: "images/products/combo-ckli20286.webp", link: "https://wa.me/p/29755829854041840/918668029882" },
        grinderDrill: { name: "Cordless Combo Kit \u2013 Grinder & Impact Drill", model: "CKLI2025610", price: 13300, offer: 11491, img: "images/products/combo-ckli2025610.webp", link: "https://wa.me/p/29406031402388791/918668029882" },
        wrenchLamp: { name: "Cordless 2 pcs Combo Kit", model: "COSLI23056", price: 8500, offer: 6912, img: "images/products/combo-cosli23056.webp", link: "https://wa.me/p/29189844667305048/918668029882" }
    };

    /* STEP 2 - the sets. Each set is a list of the products shown for 24 hours.
       Set 1 shows for 24 hours, then Set 2, ... Set 7, then back to Set 1.
       To add a product: add it to P above, then put P.yourName inside a set.
       To add a set: add one more line at the END of the list. */
    var SETS = [

        /* ===== SET 1 : cordless combo kits (packed in carrying case) ===== */
        [
            { name: "Cordless Combo Kit \u2013 3 Impact Wrenches", model: "COSLI260788", price: 29000, offer: 20900.24, img: "images/products/combo-cosli260788.webp", link: "https://wa.me/p/29877904838501997/918668029882" },
            { name: "Cordless Combo Kit \u2013 Impact Drill & Wrench", model: "CKLI20286", price: 10300, offer: 8899, img: "images/products/combo-ckli20286.webp", link: "https://wa.me/p/29755829854041840/918668029882" },
            { name: "Cordless Combo Kit \u2013 Grinder & Impact Drill", model: "CKLI2025610", price: 13300, offer: 11491, img: "images/products/combo-ckli2025610.webp", link: "https://wa.me/p/29406031402388791/918668029882" },
            { name: "Cordless 2 pcs Combo Kit", model: "COSLI23056", price: 8500, offer: 6912, img: "images/products/combo-cosli23056.webp", link: "https://wa.me/p/29189844667305048/918668029882" }
        ],

        /* ===== SET 2 : combo kit + tool sets (packed in carrying case) ===== */
        [
            { name: "Cordless Combo Kit \u2013 Drill & Laser Distance", model: "CKLI20686", desc: "20V impact drill + 85 m laser distance detector \u00B7 2\u00D72.0Ah \u00B7 charger \u00B7 carry case", img: "images/products/combo-ckli20686.webp" },
            { name: "148 Pcs Tools Set with Cordless Drill", model: "HKTHP41482", desc: "148-piece hand tool set with 12V cordless drill \u00B7 carry case", img: "images/products/combo-hkthp41482.webp", link: "https://wa.me/p/29973712092233252/918668029882" },
            { name: "166 Pcs Tools Set with Cordless Drill", model: "HKTHP41662", desc: "166-piece hand tool set with 20V cordless impact drill \u00B7 carry case", img: "images/products/combo-hkthp41662.webp" }
        ]
    ];

    /* ==================== CODE (no need to edit below) ==================== */
    var DAY = 86400000, IST_OFFSET = 19800000;
    var sw = SWITCH_TIME.split(":");
    var SWITCH_MS = ((+sw[0] || 0) * 60 + (+sw[1] || 0)) * 60000;

    var section = document.getElementById("offers");
    var grid = document.getElementById("offer-grid");
    var timerBox = document.getElementById("offer-timer");
    var prev = document.querySelector(".offer-prev");
    var next = document.querySelector(".offer-next");
    if (!section || !grid) return;

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var shownUntil = 0, timerEls = null;

    function block(now) { return Math.floor((now + IST_OFFSET - SWITCH_MS) / DAY); }
    function setIndex(now) { var n = SETS.length; return (((block(now) + SHIFT) % n) + n) % n; }
    function nextSwitch(now) { return (block(now) + 1) * DAY + SWITCH_MS - IST_OFFSET; }

    function money(n) { return "\u20b9" + Number(n).toLocaleString("en-IN"); }
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

    function waLink(p) {
        return "https://wa.me/" + WHATSAPP;
    }

    function card(p) {
        var c = el("article", "offer-card");
        var hasPrice = p.price && p.offer && p.price > p.offer;
        if (hasPrice) c.appendChild(el("span", "offer-off", Math.round((1 - p.offer / p.price) * 100) + "% OFF"));

        var box = el("div", "offer-img");
        var img = el("img"); img.src = p.img; img.alt = p.name; img.loading = "lazy";
        img.onerror = function () { var d = el("div", "offer-noimg", p.model || p.name); box.replaceChild(d, img); };
        box.appendChild(img); c.appendChild(box);

        var b = el("div", "offer-body");
        b.appendChild(el("h3", "", p.name));
        if (p.model) b.appendChild(el("div", "offer-model", "Model: " + p.model));
        if (hasPrice) {
            var pr = el("div", "offer-price");
            pr.appendChild(el("strong", "offer-now", money(p.offer)));
            pr.appendChild(el("s", "offer-was", money(p.price)));
            b.appendChild(pr);
            b.appendChild(el("div", "offer-save", "You save " + money(p.price - p.offer)));
        }
        var a = el("a", "btn btn-whatsapp offer-btn", "Get this offer");
        // Use the exact WhatsApp catalogue product link when one is supplied.
        // Fallback opens WhatsApp without a pre-filled message or price.
        a.href = p.link || waLink(p); a.target = "_blank"; a.rel = "noopener noreferrer";
        b.appendChild(a); c.appendChild(b);

        /* 3D tilt (mouse only) */
        c.addEventListener("mousemove", function (e) {
            var r = c.getBoundingClientRect();
            c.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5) * 2);
            c.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5) * 2);
        });
        c.addEventListener("mouseleave", function () { c.style.setProperty("--tx", 0); c.style.setProperty("--ty", 0); });
        return c;
    }

    /* ----- slider arrows ----- */
    function updateArrows() {
        if (!prev || !next) return;
        var max = grid.scrollWidth - grid.clientWidth, scrollable = max > 4;
        prev.hidden = next.hidden = !scrollable;
        prev.disabled = grid.scrollLeft <= 2;
        next.disabled = grid.scrollLeft >= max - 2;
    }
    function slide(dir) {
        var first = grid.querySelector(".offer-card"); if (!first) return;
        var gap = parseFloat(getComputedStyle(grid).columnGap) || 16;
        var step = first.offsetWidth + gap;
        // Move exactly one product per arrow click; keep the other cards in the row.
        grid.scrollBy({ left: dir * step, behavior: reduceMotion ? "auto" : "smooth" });
    }
    if (prev && next) {
        prev.addEventListener("click", function () { slide(-1); });
        next.addEventListener("click", function () { slide(1); });
    }
    grid.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);

    /* ----- countdown ----- */
    function buildTimer() {
        timerBox.innerHTML = "";
        timerBox.appendChild(el("span", "t-label", "Offer ends in"));
        timerEls = [];
        ["HRS", "MIN", "SEC"].forEach(function (u) {
            var box = el("div", "t-unit"), b = el("b", "", "00");
            box.appendChild(b); box.appendChild(el("small", "", u));
            timerBox.appendChild(box); timerEls.push(b);
        });
        timerBox.hidden = false;
    }
    function tick() {
        var now = Date.now();
        if (now >= shownUntil) { render(); return; }
        if (!timerEls) return;
        var s = Math.floor((shownUntil - now) / 1000);
        var v = [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60];
        for (var i = 0; i < 3; i++) timerEls[i].textContent = (v[i] < 10 ? "0" : "") + v[i];
    }

    /* ----- show the right set ----- */
    function render() {
        var now = Date.now();
        grid.innerHTML = "";
        var list = SETS.length ? SETS[setIndex(now)] : [];
        shownUntil = SETS.length ? nextSwitch(now) : Infinity;
        if (!list || !list.length) {
            var e = el("div", "offer-empty");
            e.appendChild(el("h3", "", "New offers coming soon"));
            e.appendChild(el("p", "", "Call or WhatsApp us to ask about today's best prices."));
            grid.appendChild(e);
            timerBox.hidden = true; if (prev) prev.hidden = next.hidden = true;
            return;
        }
        list.forEach(function (p) { grid.appendChild(card(p)); });
        grid.scrollLeft = 0;
        buildTimer(); tick(); updateArrows();
    }

    /* ----- floating sparks (decoration) ----- */
    if (!reduceMotion) {
        var host = section.querySelector(".container"), sp = el("div", "offer-sparks");
        sp.setAttribute("aria-hidden", "true");
        for (var i = 0; i < 14; i++) {
            var s = el("span", "spark"), size = 3 + Math.random() * 4;
            s.style.left = (Math.random() * 100) + "%"; s.style.width = s.style.height = size + "px";
            s.style.animationDuration = (6 + Math.random() * 6) + "s"; s.style.animationDelay = (-Math.random() * 9) + "s";
            sp.appendChild(s);
        }
        host.insertBefore(sp, host.firstChild);
    }

    render();
    setInterval(tick, 1000);
})();
