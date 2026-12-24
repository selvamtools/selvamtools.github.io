// Selvam Tools - renders all product cards on category pages
(function () {
  var grid = document.getElementById("product-grid");
  if (!grid || !window.SELVAM_PRODUCTS) return;
  var category = document.body.getAttribute("data-category");
  var list = window.SELVAM_PRODUCTS[category] || [];
  var icon = '<svg class="btn-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + window.SELVAM_WA_PATH + '"/></svg>';
  function el(tag, cls, value) { var n=document.createElement(tag); if(cls)n.className=cls; if(value)n.textContent=value; return n; }
  function waLink(message) { return "https://wa.me/" + window.SELVAM_WA + "?text=" + encodeURIComponent(message); }
  var cards = [];
  list.forEach(function (p) {
    var card=el("article","product-card");
    card.setAttribute("data-product-name", (p.name || "").toLowerCase());
    card.setAttribute("data-product-model", (p.model || "").toLowerCase());
    var imgBox=el("div","product-img");
    if (p.img) {
      var img=el("img"); img.src=p.img; img.alt=p.alt||p.name; img.loading="lazy";
      img.onerror=function(){ var fallback=el("div","product-image-fallback",p.model||p.name); imgBox.replaceChildren(fallback); };
      imgBox.appendChild(img);
    } else { imgBox.appendChild(el("div","product-image-fallback",p.model||p.name)); }
    var body=el("div","product-body"); body.appendChild(el("h3","",p.name));
    body.appendChild(el("span","product-model","Model: "+p.model));
    body.appendChild(el("p","",p.desc||"Genuine INGCO product."));
    var msg="Hello Selvam Tools, I would like to enquire about: "+p.name+" (Model: "+p.model+").";
    var a=el("a","btn btn-whatsapp"); a.href=p.link||waLink(msg); a.target="_blank"; a.rel="noopener noreferrer"; a.innerHTML=icon+" WhatsApp Enquiry"; body.appendChild(a);
    card.appendChild(imgBox); card.appendChild(body); grid.appendChild(card);
    cards.push({ product:p, element:card });
  });

  // Category-specific product search with live suggestions and quick-search chips.
  var searchWrap=el("section","product-search-wrap");
  var categoryNames = {
    cordless: "Cordless Tools", "cordless-tools": "Cordless Tools",
    power: "Power Tools", "power-tools": "Power Tools",
    hand: "Hand Tools & Toolkits", "hand-tools": "Hand Tools & Toolkits"
  };
  var categoryName = categoryNames[String(category || "").toLowerCase()] || "INGCO Products";
  var searchId="category-product-search";

  var searchShell=el("div","product-search-shell");
  var leftIcon=el("span","product-search-icon product-search-icon-left");
  leftIcon.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg>';
  var search=el("input","product-search");
  search.type="search"; search.id=searchId;
  search.placeholder="Search by product name or model number...";
  search.autocomplete="off";
  search.setAttribute("aria-label","Search " + categoryName + " by product name or model code");
  var searchButton=el("button","product-search-submit");
  searchButton.type="button";
  searchButton.setAttribute("aria-label","Search products");
  searchButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg>';
  searchShell.appendChild(leftIcon); searchShell.appendChild(search); searchShell.appendChild(searchButton);

  var quickRow=el("div","product-search-quick-row");
  quickRow.appendChild(el("span","product-search-quick-label","Popular searches:"));
  var quickTerms=[];
  ["Angle Grinder","Electric Drill","Blower","Air Compressor","Impact Wrench","Screwdriver","Pliers","Socket Set"].forEach(function(term){
    var found=list.some(function(p){return ((p.name||"")+" "+(p.model||"")).toLowerCase().indexOf(term.toLowerCase())!==-1;});
    if(found && quickTerms.length<4) quickTerms.push(term);
  });
  if(!quickTerms.length){
    list.slice(0,4).forEach(function(p){if(p.name && quickTerms.indexOf(p.name)===-1)quickTerms.push(p.name);});
  }
  var suggestions=el("div","product-search-suggestions");
  suggestions.setAttribute("role","listbox");
  quickTerms.forEach(function(term){
    var chip=el("button","product-search-chip",term); chip.type="button";
    chip.addEventListener("click",function(){search.value=term;runSearch(term);search.focus();});
    quickRow.appendChild(chip);
  });
  searchWrap.appendChild(searchShell);
  if(quickTerms.length) searchWrap.appendChild(quickRow);
  searchWrap.appendChild(suggestions);

  var count=el("p","product-count",list.length+" Products Available");
  grid.parentNode.insertBefore(searchWrap,grid);
  grid.parentNode.insertBefore(count,grid);

  var selectedItem = null;
  function clearSelection(){
    cards.forEach(function(entry){
      entry.element.classList.remove("search-highlight");
      entry.element.hidden = false;
    });
    selectedItem = null;
  }
  function closeSuggestions(){suggestions.classList.remove("is-open"); suggestions.replaceChildren();}
  function getMatches(value){
    var q=String(value||"").trim().toLowerCase();
    if(!q) return [];
    return cards.filter(function(item){
      return (item.product.name||"").toLowerCase().indexOf(q)!==-1 ||
             (item.product.model||"").toLowerCase().indexOf(q)!==-1;
    });
  }
  function filterProducts(value){
    var q=String(value||"").trim();
    if(!q){
      clearSelection();
      count.textContent=list.length+" Products Available";
      closeSuggestions();
      return [];
    }
    var matches=getMatches(q);
    cards.forEach(function(entry){
      entry.element.hidden = matches.indexOf(entry) === -1;
      entry.element.classList.remove("search-highlight");
    });
    selectedItem=null;
    count.textContent=matches.length+" Matching Product"+(matches.length===1?"":"s");
    return matches;
  }
  function showSelectedProduct(item){
    closeSuggestions();
    search.value=item.product.name+" ("+item.product.model+")";
    cards.forEach(function(entry){
      entry.element.hidden = entry !== item;
      entry.element.classList.remove("search-highlight");
    });
    selectedItem=item;
    item.element.classList.add("search-highlight");
    count.textContent="1 Product Selected";
    // Scroll the exact matching card into view, below the sticky search panel.
    var stickyOffset=150;
    var top=item.element.getBoundingClientRect().top + window.pageYOffset - stickyOffset;
    window.scrollTo({top:Math.max(0,top),behavior:"smooth"});
  }
  function runSearch(value){
    var q=String(value||"").trim();
    if(!q){
      filterProducts("");
      return;
    }
    var matches=filterProducts(q);
    suggestions.replaceChildren();
    if(!matches.length){
      suggestions.appendChild(el("div","product-search-empty","No matching products found in this category."));
    } else matches.slice(0,10).forEach(function(item){
      var option=el("button","product-search-suggestion"); option.type="button"; option.setAttribute("role","option");
      option.appendChild(el("strong","",item.product.name));
      option.appendChild(el("small","","Model: "+item.product.model));
      option.addEventListener("click",function(){showSelectedProduct(item);});
      suggestions.appendChild(option);
    });
    suggestions.classList.add("is-open");
  }
  function submitSearch(){
    var q=search.value.trim();
    if(!q) return;
    var matches=getMatches(q);
    if(matches.length) showSelectedProduct(matches[0]);
    else runSearch(q);
  }
  search.addEventListener("input",function(){
    selectedItem=null;
    runSearch(search.value);
  });
  searchButton.addEventListener("click",submitSearch);
  search.addEventListener("keydown",function(event){
    if(event.key==="Escape"){
      closeSuggestions();
      search.blur();
    }
    if(event.key==="Enter"){
      event.preventDefault();
      var first=suggestions.querySelector(".product-search-suggestion");
      if(first) first.click();
      else submitSearch();
    }
  });
  document.addEventListener("click",function(event){if(!searchWrap.contains(event.target))closeSuggestions();});
})();
