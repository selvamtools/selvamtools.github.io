/* ======================================================================
   SELVAM TOOLS - TODAY'S SPECIAL OFFER
   21 products arranged into 7 sets of 3.
   Set 1 starts with three cordless combo/kit products.
   Prices below are suggested website offer prices (estimates), not
   confirmed supplier prices. Edit the `offer` values whenever required.
   ====================================================================== */
(function () {
    "use strict";

    var SWITCH_TIME = "10:00"; // India time (IST)
    var SHIFT = 2;
    var WHATSAPP = "918668029882";

    // Suggested offer prices in INR. Product images must exist at these paths.
    var P = {
        // SET 1 — three combo/kit products
        ckli20286: { name: "Cordless Combo Kit – Impact Drill & Wrench", model: "CKLI20286", img: "images/products/combo-ckli20286.webp", offer: 8499 },
        ckli2025610: { name: "Cordless Combo Kit – Grinder & Impact Drill", model: "CKLI2025610", img: "images/products/combo-ckli2025610.webp", offer: 10999 },
        cosli23056: { name: "Cordless 2 Pcs Combo Kit", model: "COSLI23056", img: "images/products/combo-cosli23056.webp", offer: 6999 },

        // Remaining products from the selected list
        cdli20558: { name: "Compact Brushless Cordless Impact Drill", model: "CDLI20558", img: "images/products/offer-cidli20558.webp", offer: 5499 },
        cdli20668: { name: "Compact Brushless Cordless Impact Drill", model: "CDLI20668", img: "images/products/offer-cidli20668.webp", offer: 6499 },
        ciwli2055: { name: "Cordless Impact Wrench – 550 Nm", model: "CIWLI2055", img: "images/products/offer-ciwli2055.webp", offer: 5999 },
        ciwli2065: { name: "Cordless Impact Wrench – 650 Nm", model: "CIWLI2065", img: "images/products/offer-ciwli2065.webp", offer: 6999 },
        costi240999: { name: "2 Pcs Cordless Combo – Blower + Vacuum", model: "COSLI240999", img: "images/products/offer-cosli240999.webp", offer: 6999 },
        cvli201582: { name: "Cordless Vacuum Cleaner Kit", model: "CVLI201582", img: "images/products/offer-cvli201582.webp", offer: 4499 },
        cpwli20382: { name: "Cordless Pressure Washer Kit", model: "CPWLI20382", img: "images/products/offer-cpwli20382.webp", offer: 7999 },
        akisd1208: { name: "13-in-1 Ratchet Screwdriver Set", model: "AKISD1208", img: "images/products/offer-akisd1208.webp", offer: 249 },
        hksd0628: { name: "6 Pcs Screwdriver Set", model: "HKSD0628", img: "images/products/offer-hksd0628.webp", offer: 299 },
        hksdb0248: { name: "24 Pcs Screwdriver Set", model: "HKSDB0248", img: "images/products/offer-hksdb0248.webp", offer: 399 },
        hksdb0378: { name: "37 Pcs Precision Screwdriver Set", model: "HKSDB0378", img: "images/products/offer-hksdb0378.webp", offer: 499 },
        hksdb0558: { name: "55 Pcs Screwdriver Set", model: "HKSDB0558", img: "images/products/offer-hksdb0558.webp", offer: 799 },
        hkspar1062: { name: "6 Pcs Ratchet Spanner Set", model: "HKSPAR1062", img: "images/products/offer-hkspar1062.webp", offer: 999 },
        hkts14122: { name: "12 Pcs 1/4-inch Socket Set", model: "HKTS14122", img: "images/products/offer-hkts14122.webp", offer: 599 },
        hkts12266: { name: "26 Pcs 1/2-inch Drive Socket Set", model: "HKTS12266", img: "images/products/offer-hkts12266.webp", offer: 3299 },
        hkts14462: { name: "46 Pcs 1/4-inch Socket Set", model: "HKTS14462", img: "images/products/offer-hkts14462.webp", offer: 1499 },
        hkmps2831: { name: "3 Pcs Multi-Function Pliers Set", model: "HKMPS2831", img: "images/products/offer-hkmps2831.webp", offer: 999 },
        hkthp41482: { name: "148 Pcs Tools Set", model: "HKTHP41482", img: "images/products/offer-hkthp41482.webp", offer: 3599 }
    };

    // Exactly 21 products: 7 sets × 3 products.
    var SETS = [
        [P.ckli20286, P.ckli2025610, P.cosli23056],
        [P.cdli20558, P.cdli20668, P.ciwli2055],
        [P.ciwli2065, P.costi240999, P.cvli201582],
        [P.cpwli20382, P.akisd1208, P.hksd0628],
        [P.hksdb0248, P.hksdb0378, P.hksdb0558],
        [P.hkspar1062, P.hkts14122, P.hkts12266],
        [P.hkts14462, P.hkmps2831, P.hkthp41482]
    ];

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
    function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text !== undefined && text !== null) e.textContent = text;
        return e;
    }

    function waLink(p) {
        var message = "Hello Selvam Tools, I am interested in " + p.name + " (" + p.model + "). Please confirm the offer price and availability.";
        return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message);
    }

    function card(p) {
        var c = el("article", "offer-card");
        var box = el("div", "offer-img");
        var img = el("img");
        img.src = p.img; img.alt = p.name; img.loading = "lazy";
        img.onerror = function () {
            var fallback = el("div", "offer-noimg", p.model || p.name);
            if (img.parentNode) img.parentNode.replaceChild(fallback, img);
        };
        box.appendChild(img); c.appendChild(box);

        var body = el("div", "offer-body");
        body.appendChild(el("h3", "", p.name));
        if (p.model) body.appendChild(el("div", "offer-model", "Model: " + p.model));

        var price = el("div", "offer-price");
        price.appendChild(el("span", "offer-price-label", "Suggested Offer Price"));
        price.appendChild(el("strong", "offer-now", "₹" + Number(p.offer).toLocaleString("en-IN")));
        body.appendChild(price);

        body.appendChild(el("p", "offer-description", "Offer price is indicative. Contact us to confirm availability."));
        var a = el("a", "btn btn-whatsapp offer-btn", "Get this offer");
        a.href = p.link || waLink(p);
        a.target = "_blank"; a.rel = "noopener noreferrer";
        body.appendChild(a); c.appendChild(body);

        c.addEventListener("mousemove", function (e) {
            var r = c.getBoundingClientRect();
            c.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5) * 2);
            c.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5) * 2);
        });
        c.addEventListener("mouseleave", function () {
            c.style.setProperty("--tx", 0); c.style.setProperty("--ty", 0);
        });
        return c;
    }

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
        grid.scrollBy({ left: dir * (first.offsetWidth + gap), behavior: reduceMotion ? "auto" : "smooth" });
    }
    if (prev && next) {
        prev.addEventListener("click", function () { slide(-1); });
        next.addEventListener("click", function () { slide(1); });
    }
    grid.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);

    function buildTimer() {
        if (!timerBox) return;
        timerBox.innerHTML = "";
        timerBox.appendChild(el("span", "t-label", "Offer ends in"));
        timerEls = [];
        ["HRS", "MIN", "SEC"].forEach(function (unit) {
            var box = el("div", "t-unit"), value = el("b", "", "00");
            box.appendChild(value); box.appendChild(el("small", "", unit));
            timerBox.appendChild(box); timerEls.push(value);
        });
        timerBox.hidden = false;
    }
    function tick() {
        var now = Date.now();
        if (now >= shownUntil) { render(); return; }
        if (!timerEls) return;
        var seconds = Math.floor((shownUntil - now) / 1000);
        var values = [Math.floor(seconds / 3600), Math.floor(seconds % 3600 / 60), seconds % 60];
        for (var i = 0; i < 3; i++) timerEls[i].textContent = (values[i] < 10 ? "0" : "") + values[i];
    }
    function render() {
        var now = Date.now();
        grid.innerHTML = "";
        var list = SETS.length ? SETS[setIndex(now)] : [];
        shownUntil = SETS.length ? nextSwitch(now) : Infinity;
        if (!list || !list.length) {
            var empty = el("div", "offer-empty");
            empty.appendChild(el("h3", "", "New offers coming soon"));
            empty.appendChild(el("p", "", "Call or WhatsApp us to ask about today's products."));
            grid.appendChild(empty);
            if (timerBox) timerBox.hidden = true;
            if (prev && next) prev.hidden = next.hidden = true;
            return;
        }
        list.forEach(function (p) { grid.appendChild(card(p)); });
        grid.scrollLeft = 0;
        buildTimer(); tick(); updateArrows();
    }

    if (!reduceMotion) {
        var host = section.querySelector(".container");
        if (host) {
            var sparks = el("div", "offer-sparks");
            sparks.setAttribute("aria-hidden", "true");
            for (var i = 0; i < 14; i++) {
                var spark = el("span", "spark"), size = 3 + Math.random() * 4;
                spark.style.left = (Math.random() * 100) + "%";
                spark.style.width = spark.style.height = size + "px";
                spark.style.animationDuration = (6 + Math.random() * 6) + "s";
                spark.style.animationDelay = (-Math.random() * 9) + "s";
                sparks.appendChild(spark);
            }
            host.insertBefore(sparks, host.firstChild);
        }
    }

    render();
    setInterval(tick, 1000);
})();