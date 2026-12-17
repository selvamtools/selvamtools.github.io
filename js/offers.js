// Selvam Tools - renders Today's Special Offer (data lives in js/offer-list.js)
(function () {
    var grid = document.getElementById("offer-grid");
    if (!grid) return;

    var WA = "918668029882";
    var offers = window.SELVAM_OFFERS || [];

    // Today's date (local) as YYYY-MM-DD
    var now = new Date();
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    var today = now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate());
    var offerDate = window.SELVAM_OFFER_DATE || today;
    var isToday = offerDate === today;


    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text) n.textContent = text;
        return n;
    }
    function rs(n) { return "\u20B9" + Number(n).toLocaleString("en-IN"); }

    if (!isToday || !offers.length) {
        var empty = el("div", "offer-empty");
        empty.appendChild(el("h3", "", "New offers coming soon"));
        empty.appendChild(el("p", "", "Call or WhatsApp us to know today\u2019s best prices on INGCO tools."));
        grid.appendChild(empty);
        return;
    }

    offers.forEach(function (p) {
        var card = el("article", "offer-card");
        var pct = p.price > p.offer ? Math.round((p.price - p.offer) / p.price * 100) : 0;
        if (pct > 0) card.appendChild(el("span", "offer-off", pct + "% OFF"));

        var imgBox = el("div", "offer-img");
        var img = el("img");
        img.src = p.img; img.alt = p.name; img.loading = "lazy";
        imgBox.appendChild(img);
        card.appendChild(imgBox);

        var body = el("div", "offer-body");
        body.appendChild(el("h3", "", p.name));
        if (p.model) body.appendChild(el("span", "offer-model", "Model: " + p.model));

        var row = el("div", "offer-price");
        row.appendChild(el("strong", "offer-now", rs(p.offer)));
        if (pct > 0) row.appendChild(el("s", "offer-was", rs(p.price)));
        body.appendChild(row);
        if (pct > 0) body.appendChild(el("p", "offer-save", "You save " + rs(p.price - p.offer)));

        var a = el("a", "btn btn-whatsapp offer-btn", "Get this offer");
        var msg = "Hello Selvam Tools, I want today's offer: " + p.name + (p.model ? " (Model: " + p.model + ")" : "") + " at " + rs(p.offer) + ".";
        a.href = p.link || ("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg));
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        body.appendChild(a);

        card.appendChild(body);
        grid.appendChild(card);
    });

    // ---- Floating sparks (decoration) ----
    // SPARKS
    var panel = document.querySelector("#offers .container");
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (panel && !calm) {
        var sp = el("div", "offer-sparks");
        sp.setAttribute("aria-hidden", "true");
        for (var i = 0; i < 18; i++) {
            var d = el("span", "spark");
            var size = 2 + Math.random() * 4;
            d.style.left = Math.round(Math.random() * 100) + "%";
            d.style.width = d.style.height = size + "px";
            d.style.animationDuration = (5 + Math.random() * 7) + "s";
            d.style.animationDelay = "-" + (Math.random() * 10) + "s";
            sp.appendChild(d);
        }
        panel.insertBefore(sp, panel.firstChild);
    }

    // ---- 3D tilt: cards lean towards the mouse (desktop only) ----
    // 3D TILT
    var canHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
    if (canHover && !calm) {
        grid.querySelectorAll(".offer-card").forEach(function (c) {
            c.addEventListener("mousemove", function (e) {
                var r = c.getBoundingClientRect();
                c.style.setProperty("--tx", ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
                c.style.setProperty("--ty", ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
            });
            c.addEventListener("mouseleave", function () {
                c.style.setProperty("--tx", 0);
                c.style.setProperty("--ty", 0);
            });
        });
    }

    // ---- Countdown to the end of today ----
    var timer = document.getElementById("offer-timer");
    function startTimer() {
        if (!timer || !isToday || !offers.length) return;
        var end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0).getTime();
        timer.hidden = false;
        timer.innerHTML = "";
        timer.appendChild(el("span", "t-label", "Offer ends in"));
        var parts = [["h", "HRS"], ["m", "MIN"], ["s", "SEC"]], nodes = {};
        parts.forEach(function (x) {
            var u = el("div", "t-unit");
            nodes[x[0]] = el("b", "", "00");
            u.appendChild(nodes[x[0]]);
            u.appendChild(el("small", "", x[1]));
            timer.appendChild(u);
        });
        function tick() {
            var left = Math.max(0, end - Date.now());
            if (left === 0) { location.reload(); return; }
            nodes.h.textContent = pad(Math.floor(left / 3600000));
            nodes.m.textContent = pad(Math.floor(left % 3600000 / 60000));
            nodes.s.textContent = pad(Math.floor(left % 60000 / 1000));
        }
        tick();
        setInterval(tick, 1000);
    }
    startTimer();
})();
