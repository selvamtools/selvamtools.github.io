
/* ==========================================================================
   SELVAM TOOLS - TODAY'S SPECIAL OFFER
   Updated: 02 January 2027
   ========================================================================== */

(function () {
    "use strict";

    var SWITCH_TIME = "10:00";
    var SHIFT = 3;
    var WHATSAPP = "918668029882";

    var P = {
        wrenches3: {
            name: "Cordless Combo Kit – 3 Impact Wrenches",
            model: "COSLI260788",
            desc: "20V combo kit · 3 impact wrenches · batteries · charger · carry case",
            price: 29000,
            offer: 21500,
            img: "images/products/combo-cosli260788.webp",
            link: "https://wa.me/p/29877904838501997/918668029882"
        },

        drillWrench: {
            name: "Cordless Combo Kit – Impact Drill & Wrench",
            model: "CKLI20286",
            desc: "20V impact drill + impact wrench · batteries · charger · accessories · carry case",
            price: 10300,
            offer: 7999,
            img: "images/products/combo-ckli20286.webp",
            link: "https://wa.me/p/29755829854041840/918668029882"
        },

        grinderDrill: {
            name: "Cordless Combo Kit – Grinder & Impact Drill",
            model: "CKLI2025610",
            desc: "20V angle grinder + impact drill · batteries · charger · carry case",
            price: 13300,
            offer: 10299,
            img: "images/products/combo-ckli2025610.webp",
            link: "https://wa.me/p/29406031402388791/918668029882"
        },

        wrenchLamp: {
            name: "Cordless 2 Pcs Combo Kit",
            model: "COSLI23056",
            desc: "20V cordless combo · impact wrench and work lamp · batteries and charger",
            price: 8500,
            offer: 6299,
            img: "images/products/combo-cosli23056.webp",
            link: "https://wa.me/p/29189844667305048/918668029882"
        },

        rotaryHammer: {
            name: "Cordless Rotary Hammer",
            model: "CRHLI202689",
            desc: "SDS-plus chuck system · cordless rotary hammer kit",
            price: 14800,
            offer: 11499,
            img: "images/products/crhli202689.png",
            link: "https://wa.me/p/28961097963591713/918668029882"
        },

        angleGrinder: {
            name: "Cordless Angle Grinder",
            model: "CAGLI2120232",
            desc: "Anti-vibration handle · cordless angle grinder kit",
            price: 11300,
            offer: 8999,
            img: "images/products/cagli2120232.png",
            link: "https://wa.me/p/29227044120250606/918668029882"
        },

        driveRatchet: {
            name: "Cordless Drive Ratchet",
            model: "CDRLI20652",
            desc: "Cordless drive ratchet kit",
            price: 8800,
            offer: 6999,
            img: "images/products/cdrli20652.png",
            link: "https://wa.me/p/30129577673294423/918668029882"
        },

        impactDriver: {
            name: "Cordless Impact Driver",
            model: "CIRLI2028",
            desc: "Cordless impact driver kit",
            price: 9350,
            offer: 6499,
            img: "images/products/cirli2028.png",
            link: "https://wa.me/p/29458177383801097/918668029882"
        },

        impactWrench45: {
            name: "Cordless Impact Wrench",
            model: "CIWLI2045",
            desc: "Cordless impact wrench kit",
            price: 8000,
            offer: 6499,
            img: "images/products/ciwli2045.png",
            link: "https://wa.me/p/29313971248244979/918668029882"
        },

        impactWrench55: {
            name: "Cordless Impact Wrench 550 Nm",
            model: "CIWLI2055",
            desc: "Integrated LED work light · cordless impact wrench",
            price: 11700,
            offer: 8999,
            img: "images/products/ciwli2055.png",
            link: "https://wa.me/p/40327685226879256/918668029882"
        },

        impactWrench65: {
            name: "Cordless Impact Wrench 650 Nm",
            model: "CIWLI2065",
            desc: "Cordless impact wrench kit",
            price: 13000,
            offer: 9999,
            img: "images/products/ciwli2065.png",
            link: "https://wa.me/p/29725345587102295/918668029882"
        },

        impactDrill1: {
            name: "Compact Brushless Cordless Impact Drill",
            model: "CIDLI20558",
            desc: "Compact brushless cordless impact drill kit",
            price: 6800,
            offer: 5499,
            img: "images/products/cidli20558.png",
            link: "https://wa.me/p/29587702607528905/918668029882"
        },

        impactDrill2: {
            name: "Compact Brushless Cordless Impact Drill",
            model: "CIDLI20668",
            desc: "Compact brushless cordless impact drill kit",
            price: 8100,
            offer: 6299,
            img: "images/products/cidli20668.png",
            link: "https://wa.me/p/29809034852034639/918668029882"
        },

        comboBlower: {
            name: "2 Pcs Cordless Combo Kit",
            model: "COSLI240999",
            desc: "Cordless combo kit · max air volume 2.7 m³/min",
            price: 8300,
            offer: 6499,
            img: "images/products/cosli240999.png",
            link: "https://wa.me/p/30098624256410040/918668029882"
        },

        vacuum: {
            name: "Cordless Vacuum Cleaner",
            model: "CVLI201582",
            desc: "Cordless vacuum cleaner kit",
            price: 6800,
            offer: 5499,
            img: "images/products/cvli201582.png",
            link: "https://wa.me/p/29600996796179445/918668029882"
        },

        washer: {
            name: "Cordless Pressure Washer",
            model: "CPWLI20382",
            desc: "Includes 6 m water inlet hose with quick connector",
            price: 5070,
            offer: 4099,
            img: "images/products/cpwli20382.png",
            link: "https://wa.me/p/30028197086869446/918668029882"
        },

        drywallSander: {
            name: "Drywall Sander",
            model: "DWS10508",
            desc: "Drywall sander kit",
            price: 7250,
            offer: 5799,
            img: "images/products/dws10508.png",
            link: "https://wa.me/p/40504058859240553/918668029882"
        },

        rotarySander: {
            name: "Rotary Sander",
            model: "RS3216",
            desc: "Velcro base · rotary sander kit",
            price: 4580,
            offer: 3799,
            img: "images/products/rs3216.jpg",
            link: "https://wa.me/p/29286862510936257/918668029882"
        },

        circularSaw: {
            name: "Cordless Circular Saw",
            model: "CSLI18513",
            desc: "Cordless circular saw · adjustable cutting depth",
            price: 11450,
            offer: 8999,
            img: "images/products/csli18513.png",
            link: "https://wa.me/p/29289093090718633/918668029882"
        },

        tileVibrator: {
            name: "Cordless Tile Vibration Machine",
            model: "CTVLI20018",
            desc: "Cordless tile vibration machine set",
            price: 6200,
            offer: 4999,
            img: "images/products/ctvli20018.png",
            link: "https://wa.me/p/29467634919536362/918668029882"
        },

        concreteVibrator: {
            name: "Cordless Concrete Vibrator",
            model: "CCVLI2025021",
            desc: "Cordless concrete vibrator kit",
            price: 7400,
            offer: 5999,
            img: "images/products/ccvli2025021.png",
            link: "https://wa.me/p/29288618040779643/918668029882"
        }
    };

    /* Seven sets - three products per set */
    var SETS = [
        [P.wrenches3, P.drillWrench, P.grinderDrill],
        [P.wrenchLamp, P.rotaryHammer, P.angleGrinder],
        [P.driveRatchet, P.impactDriver, P.impactWrench45],
        [P.impactWrench55, P.impactWrench65, P.impactDrill1],
        [P.impactDrill2, P.comboBlower, P.vacuum],
        [P.washer, P.drywallSander, P.rotarySander],
        [P.circularSaw, P.tileVibrator, P.concreteVibrator]
    ];

    var DAY = 86400000;
    var IST_OFFSET = 19800000;
    var sw = SWITCH_TIME.split(":");
    var SWITCH_MS = ((+sw[0] || 0) * 60 + (+sw[1] || 0)) * 60000;

    var section = document.getElementById("offers");
    var grid = document.getElementById("offer-grid");
    var timerBox = document.getElementById("offer-timer");
    var prev = document.querySelector(".offer-prev");
    var next = document.querySelector(".offer-next");

    if (!section || !grid) return;

    var reduceMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var shownUntil = 0;
    var timerEls = null;

    function block(now) {
        return Math.floor((now + IST_OFFSET - SWITCH_MS) / DAY);
    }

    function setIndex(now) {
        var n = SETS.length;
        return (((block(now) + SHIFT) % n) + n) % n;
    }

    function nextSwitch(now) {
        return (block(now) + 1) * DAY + SWITCH_MS - IST_OFFSET;
    }

    function money(n) {
        return "₹" + Number(n).toLocaleString("en-IN");
    }

    function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text) e.textContent = text;
        return e;
    }

    function waLink(p) {
        return "https://wa.me/" + WHATSAPP;
    }

    function card(p) {
        var c = el("article", "offer-card");
        var hasPrice = p.price && p.offer && p.price > p.offer;

        if (hasPrice) {
            c.appendChild(
                el("span", "offer-off",
                    Math.round((1 - p.offer / p.price) * 100) + "% OFF")
            );
        }

        var box = el("div", "offer-img");
        var img = el("img");

        img.src = p.img;
        img.alt = p.name;
        img.loading = "lazy";

        img.onerror = function () {
            var d = el("div", "offer-noimg", p.model || p.name);
            box.replaceChild(d, img);
        };

        box.appendChild(img);
        c.appendChild(box);

        var b = el("div", "offer-body");

        b.appendChild(el("h3", "", p.name));

        if (p.model) {
            b.appendChild(el("div", "offer-model", "Model: " + p.model));
        }

        if (hasPrice) {
            var pr = el("div", "offer-price");

            pr.appendChild(el("strong", "offer-now", money(p.offer)));
            pr.appendChild(el("s", "offer-was", money(p.price)));

            b.appendChild(pr);

            b.appendChild(
                el("div", "offer-save",
                    "You save " + money(p.price - p.offer))
            );
        }

        var a = el("a", "btn btn-whatsapp offer-btn", "Get this offer");

        a.href = p.link || waLink(p);
        a.target = "_blank";
        a.rel = "noopener noreferrer";

        b.appendChild(a);
        c.appendChild(b);

        c.addEventListener("mousemove", function (e) {
            var r = c.getBoundingClientRect();

            c.style.setProperty(
                "--tx",
                ((e.clientX - r.left) / r.width - 0.5) * 2
            );

            c.style.setProperty(
                "--ty",
                ((e.clientY - r.top) / r.height - 0.5) * 2
            );
        });

        c.addEventListener("mouseleave", function () {
            c.style.setProperty("--tx", 0);
            c.style.setProperty("--ty", 0);
        });

        return c;
    }

    function updateArrows() {
        if (!prev || !next) return;

        var max = grid.scrollWidth - grid.clientWidth;
        var scrollable = max > 4;

        prev.hidden = next.hidden = !scrollable;
        prev.disabled = grid.scrollLeft <= 2;
        next.disabled = grid.scrollLeft >= max - 2;
    }

    function slide(dir) {
        var first = grid.querySelector(".offer-card");
        if (!first) return;

        var gap = parseFloat(getComputedStyle(grid).columnGap) || 16;
        var step = first.offsetWidth + gap;

        grid.scrollBy({
            left: dir * step,
            behavior: reduceMotion ? "auto" : "smooth"
        });
    }

    if (prev && next) {
        prev.addEventListener("click", function () {
            slide(-1);
        });

        next.addEventListener("click", function () {
            slide(1);
        });
    }

    grid.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);

    function buildTimer() {
        timerBox.innerHTML = "";

        timerBox.appendChild(el("span", "t-label", "Offer ends in"));

        timerEls = [];

        ["HRS", "MIN", "SEC"].forEach(function (u) {
            var box = el("div", "t-unit");
            var b = el("b", "", "00");

            box.appendChild(b);
            box.appendChild(el("small", "", u));
            timerBox.appendChild(box);

            timerEls.push(b);
        });

        timerBox.hidden = false;
    }

    function tick() {
        var now = Date.now();

        if (now >= shownUntil) {
            render();
            return;
        }

        if (!timerEls) return;

        var s = Math.floor((shownUntil - now) / 1000);

        var v = [
            Math.floor(s / 3600),
            Math.floor((s % 3600) / 60),
            s % 60
        ];

        for (var i = 0; i < 3; i++) {
            timerEls[i].textContent =
                (v[i] < 10 ? "0" : "") + v[i];
        }
    }

    function render() {
        var now = Date.now();

        grid.innerHTML = "";

        var list = SETS.length ? SETS[setIndex(now)] : [];

        shownUntil = SETS.length ? nextSwitch(now) : Infinity;

        if (!list || !list.length) {
            var e = el("div", "offer-empty");

            e.appendChild(el("h3", "", "New offers coming soon"));

            e.appendChild(
                el("p", "",
                    "Call or WhatsApp us to ask about today's best prices.")
            );

            grid.appendChild(e);

            timerBox.hidden = true;

            if (prev) prev.hidden = next.hidden = true;

            return;
        }

        list.forEach(function (p) {
            grid.appendChild(card(p));
        });

        grid.scrollLeft = 0;

        buildTimer();
        tick();
        updateArrows();
    }

    if (!reduceMotion) {
        var host = section.querySelector(".container");

        if (host) {
            var sp = el("div", "offer-sparks");

            sp.setAttribute("aria-hidden", "true");

            for (var i = 0; i < 14; i++) {
                var s = el("span", "spark");
                var size = 3 + Math.random() * 4;

                s.style.left = (Math.random() * 100) + "%";
                s.style.width = s.style.height = size + "px";
                s.style.animationDuration = (6 + Math.random() * 6) + "s";
                s.style.animationDelay = (-Math.random() * 9) + "s";

                sp.appendChild(s);
            }

            host.insertBefore(sp, host.firstChild);
        }
    }

    render();
    setInterval(tick, 1000);

})();
