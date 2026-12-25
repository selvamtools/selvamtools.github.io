/* SELVAM TOOLS - TODAY'S SPECIAL OFFER
   21 products | 7 sets x 3 products
   Original price = Dealer Price (including GST) from container stock list.
   Offer price = "selling price per" from the supplied Excel.
   Discount and savings are calculated automatically.
*/
(function () {
  "use strict";

  var SWITCH_TIME = "10:00";
  var SHIFT = 2;
  var WHATSAPP = "918668029882";

  var PRODUCTS = [
    // SET 1 — first three combo kits
    {
      name: "Cordless Combo Kit – Impact Drill & Wrench",
      model: "CKLI20286",
      img: "images/products/combo-ckli20286.webp",
      price: 10300, offer: 7999,
      link: "https://wa.me/p/29755829854041840/918668029882"
    },
    {
      name: "Cordless Combo Kit – Grinder & Impact Drill",
      model: "CKLI2025610",
      img: "images/products/combo-ckli2025610.webp",
      price: 13300, offer: 9999,
      link: "https://wa.me/p/29406031402388791/918668029882"
    },
    {
      name: "Cordless 2 Pcs Combo Kit",
      model: "COSLI23056",
      img: "images/products/combo-cosli23056.webp",
      price: 8500, offer: 6500,
      link: "https://wa.me/p/29189844667305048/918668029882"
    },

    // Remaining 18 products
    {
      name: "Compact Brushless Cordless Impact Drill",
      model: "CIDLI20558",
      img: "images/products/offer-cidli20558.webp",
      price: 6800, offer: 5499,
      link: "https://wa.me/p/29587702607528905/918668029882"
    },
    {
      name: "Compact Brushless Cordless Impact Drill",
      model: "CIDLI20668",
      img: "images/products/offer-cidli20668.webp",
      price: 8100, offer: 6299,
      link: "https://wa.me/p/29809034852034639/918668029882"
    },
    {
      name: "Cordless Impact Wrench – 550 Nm",
      model: "CIWLI2055",
      img: "images/products/offer-ciwli2055.webp",
      price: 11700, offer: 8999,
      link: "https://wa.me/p/40327685226879256/918668029882"
    },
    {
      name: "Cordless Impact Wrench – 650 Nm",
      model: "CIWLI2065",
      img: "images/products/offer-ciwli2065.webp",
      price: 13000, offer: 9999,
      link: "https://wa.me/p/29725345587102295/918668029882"
    },
    {
      name: "2 Pcs Cordless Combo Kit – Blower + Vacuum",
      model: "COSLI240999",
      img: "images/products/offer-cosli240999.webp",
      price: 8300, offer: 6499
    },
    {
      name: "Cordless Pressure Washer",
      model: "CPWLI20382",
      img: "images/products/offer-cpwli20382.webp",
      price: 5070, offer: 4149
    },
    {
      name: "Cordless Vacuum Cleaner",
      model: "CVLI201582",
      img: "images/products/offer-cvli201582.webp",
      price: 6800, offer: 5299,
      link: "https://wa.me/p/29600996796179445/918668029882"
    },

    // {
    //   name: "13-in-1 Ratchet Screwdriver Set",
    //   model: "AKISD1208",
    //   img: "images/products/offer-akisd1208.webp",
    //   price: 340, offer: 294
    // },
    // {
    //   name: "6 Pcs Screwdriver Set",
    //   model: "HKSD0628",
    //   img: "images/products/offer-hksd0628.webp",
    //   price: 415, offer: 359,
    //   link: "https://wa.me/p/40451460507835522/918668029882"
    // },
    // {
    //   name: "24 Pcs Screwdriver Set",
    //   model: "HKSDB0248",
    //   img: "images/products/offer-hksdb0248.webp",
    //   price: 520, offer: 449,
    //   link: "https://wa.me/p/30465010726433296/918668029882"
    // },
    // {
    //   name: "37 Pcs Precision Screwdriver Set",
    //   model: "HKSDB0378",
    //   img: "images/products/offer-hksdb0378.webp",
    //   price: 635, offer: 549,
    //   link: "https://wa.me/p/40806678962311714/918668029882"
    // },
    // {
    //   name: "55 Pcs Screwdriver Bits Set",
    //   model: "HKSDB0558",
    //   img: "images/products/offer-hksdb0558.webp",
    //   price: 1000, offer: 864,
    //   link: "https://wa.me/p/29972090845731594/918668029882"
    // },
    // {
    //   name: "6 Pcs Ratchet Spanner Set",
    //   model: "HKSPAR1062",
    //   img: "images/products/offer-hkspar1062.webp",
    //   price: 1300, offer: 1123,
    //   link: "https://wa.me/p/29537161822620072/918668029882"
    // },
    // {
    //   name: "12 Pcs 1/4-inch Socket Set",
    //   model: "HKTS14122",
    //   img: "images/products/offer-hkts14122.webp",
    //   price: 830, offer: 717,
    //   link: "https://wa.me/p/29047518298264332/918668029882"
    // },
    // {
    //   name: "26 Pcs 1/2-inch Drive Socket Set",
    //   model: "HKTS12266",
    //   img: "images/products/offer-hkts12266.webp",
    //   price: 4580, offer: 3957,
    //   link: "https://wa.me/p/29299096276378529/918668029882"
    // },
    // {
    //   name: "46 Pcs 1/4-inch Socket Set",
    //   model: "HKTS14462",
    //   img: "images/products/offer-hkts14462.webp",
    //   price: 2100, offer: 1814,
    //   link: "https://wa.me/p/41076819205266750/918668029882"
    // },
    // {
    //   name: "3 Pcs Multi-Function Pliers Set",
    //   model: "HKMPS2831",
    //   img: "images/products/offer-hkmps2831.webp",
    //   price: 1440, offer: 1244,
    //   link: "https://wa.me/p/30661281790128753/918668029882"
    // },
    // {
    //   name: "148 Pcs Tools Set",
    //   model: "HKTHP41482",
    //   img: "images/products/offer-hkthp41482.webp",
    //   price: 4100, offer: 3542,
    //   link: "https://wa.me/p/29973712092233252/918668029882"
    // }
  ];

  // Seven daily sets, exactly three products in each set.
  var SETS = [];
  for (var i = 0; i < PRODUCTS.length; i += 3) {
    SETS.push(PRODUCTS.slice(i, i + 3));
  }

  var DAY = 86400000, IST_OFFSET = 19800000;
  var parts = SWITCH_TIME.split(":");
  var SWITCH_MS = ((+parts[0] || 0) * 60 + (+parts[1] || 0)) * 60000;
  var section = document.getElementById("offers");
  var grid = document.getElementById("offer-grid");
  var timerBox = document.getElementById("offer-timer");
  var prev = document.querySelector(".offer-prev");
  var next = document.querySelector(".offer-next");
  if (!section || !grid) return;

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var shownUntil = 0, timerEls = null;

  function block(now) { return Math.floor((now + IST_OFFSET - SWITCH_MS) / DAY); }
  function setIndex(now) {
    var n = SETS.length;
    return (((block(now) + SHIFT) % n) + n) % n;
  }
  function nextSwitch(now) { return (block(now) + 1) * DAY + SWITCH_MS - IST_OFFSET; }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }
  function money(value) {
    return "₹" + Number(value).toLocaleString("en-IN", { maximumFractionDigits: 0 });
  }
  function enquiryLink(product) {
    var message = "Hello Selvam Tools, I am interested in " +
      product.name + " (Model: " + product.model + "). Please share availability.";
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message);
  }

  function card(product) {
    var c = el("article", "offer-card");
    var discount = product.price > product.offer
      ? Math.round((1 - product.offer / product.price) * 100) : 0;

    if (discount > 0) c.appendChild(el("span", "offer-off", discount + "% OFF"));

    var box = el("div", "offer-img");
    var img = el("img");
    img.src = product.img;
    img.alt = product.name + " - " + product.model;
    img.loading = "lazy";
    img.onerror = function () {
      var fallback = el("div", "offer-noimg", product.model);
      if (img.parentNode) img.parentNode.replaceChild(fallback, img);
    };
    box.appendChild(img);
    c.appendChild(box);

    var body = el("div", "offer-body");
    body.appendChild(el("h3", "", product.name));
    body.appendChild(el("div", "offer-model", "Model: " + product.model));

    var priceRow = el("div", "offer-price");
    priceRow.appendChild(el("strong", "offer-now", money(product.offer)));
    priceRow.appendChild(el("s", "offer-was", money(product.price)));
    body.appendChild(priceRow);

    body.appendChild(el("div", "offer-save",
      "You save " + money(product.price - product.offer)));

    var a = el("a", "btn btn-whatsapp offer-btn", "Get this offer");
    a.href = product.link || enquiryLink(product);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    body.appendChild(a);

    c.appendChild(body);

    c.addEventListener("mousemove", function (event) {
      var rect = c.getBoundingClientRect();
      c.style.setProperty("--tx", ((event.clientX - rect.left) / rect.width - 0.5) * 2);
      c.style.setProperty("--ty", ((event.clientY - rect.top) / rect.height - 0.5) * 2);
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
  function slide(direction) {
    var first = grid.querySelector(".offer-card");
    if (!first) return;
    var gap = parseFloat(getComputedStyle(grid).columnGap) || 16;
    grid.scrollBy({
      left: direction * (first.offsetWidth + gap),
      behavior: reduceMotion ? "auto" : "smooth"
    });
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
      var unitBox = el("div", "t-unit");
      var value = el("b", "", "00");
      unitBox.appendChild(value);
      unitBox.appendChild(el("small", "", unit));
      timerBox.appendChild(unitBox);
      timerEls.push(value);
    });
    timerBox.hidden = false;
  }
  function tick() {
    var now = Date.now();
    if (now >= shownUntil) { render(); return; }
    if (!timerEls) return;
    var seconds = Math.floor((shownUntil - now) / 1000);
    var values = [
      Math.floor(seconds / 3600),
      Math.floor((seconds % 3600) / 60),
      seconds % 60
    ];
    for (var j = 0; j < 3; j++) {
      timerEls[j].textContent = (values[j] < 10 ? "0" : "") + values[j];
    }
  }
  function render() {
    var now = Date.now();
    grid.innerHTML = "";
    var list = SETS.length ? SETS[setIndex(now)] : [];
    shownUntil = SETS.length ? nextSwitch(now) : Infinity;

    if (!list.length) {
      var empty = el("div", "offer-empty");
      empty.appendChild(el("h3", "", "New offers coming soon"));
      empty.appendChild(el("p", "", "Call or WhatsApp us to ask about today's products."));
      grid.appendChild(empty);
      if (timerBox) timerBox.hidden = true;
      if (prev && next) prev.hidden = next.hidden = true;
      return;
    }

    list.forEach(function (product) { grid.appendChild(card(product)); });
    grid.scrollLeft = 0;
    buildTimer();
    tick();
    updateArrows();
  }

  if (!reduceMotion) {
    var host = section.querySelector(".container");
    if (host && !host.querySelector(".offer-sparks")) {
      var sparks = el("div", "offer-sparks");
      sparks.setAttribute("aria-hidden", "true");
      for (var k = 0; k < 14; k++) {
        var spark = el("span", "spark");
        var size = 3 + Math.random() * 4;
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
  window.setInterval(tick, 1000);
})();
