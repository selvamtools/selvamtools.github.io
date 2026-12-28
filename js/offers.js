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

    /* ---------------- 2. YOUR OFFERS ---------------- */
    var P = {
        wrenches3: { name: "Cordless Combo Kit – 3 Impact Wrenches", model: "COSLI260788", desc: "20V combo kit · 3 impact wrenches · batteries · charger · carry case", price: 29000, offer: 20900.24, img: "images/products/combo-cosli260788.webp", link: "https://wa.me/p/29877904838501997/918668029882" },
        drillWrench: { name: "Cordless Combo Kit – Impact Drill & Wrench", model: "CKLI20286", desc: "20V impact drill + impact wrench · batteries · charger · accessories · carry case", price: 10300, offer: 8899.2, img: "images/products/combo-ckli20286.webp", link: "https://wa.me/p/29755829854041840/918668029882" },
        grinderDrill: { name: "Cordless Combo Kit – Grinder & Impact Drill", model: "CKLI2025610", desc: "20V angle grinder + impact drill · batteries · charger · carry case", price: 13300, offer: 11491.2, img: "images/products/combo-ckli2025610.webp", link: "https://wa.me/p/29406031402388791/918668029882" },
        wrenchLamp: { name: "Cordless 2 Pcs Combo Kit", model: "COSLI23056", desc: "20V cordless combo · impact wrench and work lamp · batteries and charger", price: 8500, offer: 6900.3, img: "images/products/combo-cosli23056.webp", link: "https://wa.me/p/29189844667305048/918668029882" },
        rotaryHammer: { name: "Cordless Rotary Hammer", model: "CRHLI202689", desc: "SDS-plus chuck system · cordless rotary hammer kit", price: 14800, offer: 12787.2, img: "images/products/crhli202689.png" },
        angleGrinder: { name: "Cordless Angle Grinder", model: "CAGLI2120232", desc: "Anti-vibration handle · cordless angle grinder kit", price: 11300, offer: 9763.2, img: "images/products/cagli2120232.png" },
        driveRatchet: { name: "Cordless Drive Ratchet", model: "CDRLI20652", desc: "Cordless drive ratchet kit", price: 8800, offer: 7603.2, img: "images/products/cdrli20652.png" },
        impactDriver: { name: "Cordless Impact Driver", model: "CIRLI2028", desc: "Cordless impact driver kit", price: 9350, offer: 8078.4, img: "images/products/cirli2028.png" },
        impactWrench45: { name: "Cordless Impact Wrench", model: "CIWLI2045", desc: "Cordless impact wrench kit", price: 8000, offer: 6912.0, img: "images/products/ciwli2045.png" },
        impactWrench55: { name: "Cordless Impact Wrench 550 Nm", model: "CIWLI2055", desc: "Integrated LED work light · cordless impact wrench", price: 11700, offer: 10108.79, img: "images/products/ciwli2055.png" },
        impactWrench65: { name: "Cordless Impact Wrench 650 Nm", model: "CIWLI2065", desc: "Cordless impact wrench kit", price: 13000, offer: 11232.0, img: "images/products/ciwli2065.png" },
        impactDrill1: { name: "Compact Brushless Cordless Impact Drill", model: "CIDLI20558", desc: "Compact brushless cordless impact drill kit", price: 6800, offer: 5875.19, img: "images/products/cidli20558.png" },
        impactDrill2: { name: "Compact Brushless Cordless Impact Drill", model: "CIDLI20668", desc: "Compact brushless cordless impact drill kit", price: 8100, offer: 6998.39, img: "images/products/cidli20668.png" },
        comboBlower: { name: "2 Pcs Cordless Combo Kit", model: "COSLI240999", desc: "Cordless combo kit · max air volume 2.7 m³/min", price: 8300, offer: 7171.2, img: "images/products/cosli240999.png" },
        vacuum: { name: "Cordless Vacuum Cleaner", model: "CVLI201582", desc: "Cordless vacuum cleaner kit", price: 6800, offer: 5875.2, img: "images/products/cvli201582.png" },
        washer: { name: "Cordless Pressure Washer", model: "CPWLI20382", desc: "Includes 6 m water inlet hose with quick connector", price: 5070, offer: 4380.48, img: "images/products/cpwli20382.png" },
        drywallSander: { name: "Drywall Sander", model: "DWS10508", desc: "Drywall sander kit", price: 7250, offer: 6264.0, img: "images/products/dws10508.png" },
        rotarySander: { name: "Rotary Sander", model: "RS3216", desc: "Velcro base · rotary sander kit", price: 4580, offer: 3957.12, img: "images/products/rs3216.png" },
        circularSaw: { name: "Cordless Circular Saw", model: "CSLI18513", desc: "Cordless circular saw · adjustable cutting depth", price: 11450, offer: 9892.8, img: "images/products/csli18513.png" },
        tileVibrator: { name: "Cordless Tile Vibration Machine", model: "CTVLI20018", desc: "Cordless tile vibration machine set", price: 6200, offer: 5356.8, img: "images/products/ctvli20018.png" },
        concreteVibrator: { name: "Cordless Concrete Vibrator", model: "CCVLI2025021", desc: "Cordless concrete vibrator kit", price: 7400, offer: 6393.6, img: "images/products/ccvli2025021.png" },
    };

    /* Seven sets, three unique products in each set. */
    var SETS = [
        [P.wrenches3, P.drillWrench, P.grinderDrill], // Set 1
        [P.wrenchLamp, P.rotaryHammer, P.angleGrinder], // Set 2
        [P.driveRatchet, P.impactDriver, P.impactWrench45], // Set 3
        [P.impactWrench55, P.impactWrench65, P.impactDrill1], // Set 4
        [P.impactDrill2, P.comboBlower, P.vacuum], // Set 5
        [P.washer, P.drywallSander, P.rotarySander], // Set 6
        [P.circularSaw, P.tileVibrator, P.concreteVibrator] // Set 7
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
