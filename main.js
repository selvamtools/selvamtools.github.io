// Selvam Tools - renders the product cards on the category pages
(function () {
    var grid = document.getElementById("product-grid");
    if (!grid || !window.SELVAM_PRODUCTS) return;

    var list = window.SELVAM_PRODUCTS[document.body.getAttribute("data-category")] || [];
    var icon = '<svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + window.SELVAM_WA_PATH + '"/></svg>';

    function waLink(text) {
        return "https://wa.me/" + window.SELVAM_WA + "?text=" + encodeURIComponent(text);
    }

    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text) n.textContent = text;
        return n;
    }

    // href (optional): a direct WhatsApp catalogue product link. If missing, opens a chat with the message.
    function waButton(text, href) {
        var a = el("a", "btn btn-whatsapp");
        a.href = href || waLink(text);
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = icon + " WhatsApp Enquiry";
        return a;
    }

    list.forEach(function (p) {
        var card = el("article", "product-card");
        var imgBox = el("div", "product-img");
        var img = el("img");
        img.src = p.img; img.alt = p.alt || p.name; img.loading = "lazy";
        imgBox.appendChild(img);

        var body = el("div", "product-body");
        body.appendChild(el("h3", "", p.name));
        if (p.model) body.appendChild(el("span", "product-model", "Model: " + p.model));
        body.appendChild(el("p", "", p.desc || "Genuine INGCO product. Message us for available models, specifications and price."));

        var msg = "Hello Selvam Tools, I would like to enquire about: " + p.name + (p.model ? " (Model: " + p.model + ")" : "") + ".";
        body.appendChild(waButton(msg, p.link));

        card.appendChild(imgBox);
        card.appendChild(body);
        grid.appendChild(card);
    });

    // Closing card: covers products that are not listed yet
    var more = el("article", "product-card product-more");
    var mb = el("div", "product-body");
    mb.appendChild(el("h3", "", "Looking for a specific model?"));
    mb.appendChild(el("p", "", "More INGCO products are available in store. Tell us what you need and we will confirm stock and price."));
    mb.appendChild(waButton("Hello Selvam Tools, I am looking for an INGCO product. Can you help?"));
    more.appendChild(mb);
    grid.appendChild(more);
})();
