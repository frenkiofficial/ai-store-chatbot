// Built by @frenkiofficial — https://github.com/frenkiofficial
/* Luna Boutique — storefront + rule-based store assistant.
   No backend, no API calls, no API keys. All answers come from data.js. */
(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var money = function (n) { return "$" + n.toFixed(2); };
  var esc = function (s) {
    return String(s).replace(/[&<>\"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var timeNow = function () {
    var d = new Date(), h = d.getHours(), m = d.getMinutes(), ap = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    return h + ":" + (m < 10 ? "0" : "") + m + " " + ap;
  };
  var initials = function (name) {
    return name.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("");
  };
  var stockText = function (p) {
    if (p.stock === 0) return "Out of stock";
    if (p.stock <= 3) return "Only " + p.stock + " left";
    return p.stock + " in stock";
  };
  var stockClass = function (p) {
    if (p.stock === 0) return "stock-out";
    if (p.stock <= 3) return "stock-low";
    return "stock-in";
  };
  var productLine = function (p) {
    return p.name + " — " + money(p.price) + " · " + p.color + " · Sizes " +
      p.sizes.join(", ") + " · " + stockText(p);
  };

  /* ---------------- Bot brain (pure logic, no DOM) ---------------- */
  function findProducts(q) {
    var words = q.toLowerCase().replace(/[^a-z0-9 $]/g, " ").split(/\s+/).filter(Boolean);
    var sizeMatch = q.match(/\b(xs|s|m|l|xl|one size|size\s+\d+|\b[6-9]\b|10)\b/i);
    var size = sizeMatch ? sizeMatch[0].replace(/size\s+/i, "").toUpperCase() : null;
    var cap = null;
    var capMatch = q.match(/under\s*\$?\s*(\d+)|below\s*\$?\s*(\d+)|less than\s*\$?\s*(\d+)/i);
    if (capMatch) cap = parseFloat(capMatch[1] || capMatch[2] || capMatch[3]);
    var scored = LUNA_PRODUCTS.map(function (p) {
      var hay = (p.name + " " + p.category + " " + p.color + " " + p.tags.join(" ")).toLowerCase();
      var score = 0;
      words.forEach(function (w) {
        if (w.length < 3) return;
        if (hay.indexOf(w) !== -1) score += (w === "dress" || w === "skirt" || w === "top" || w === "jacket" || w === "shorts" || w === "scarf" || w === "sandals" || w === "blouse" || w === "trousers" || w === "pants" || w === "cardigan") ? 3 : 1;
      });
      return { p: p, score: score };
    }).filter(function (r) { return r.score > 0; });
    if (size) scored = scored.filter(function (r) { return r.p.sizes.indexOf(size) !== -1; });
    if (cap !== null) scored = scored.filter(function (r) { return r.p.price <= cap; });
    scored.sort(function (a, b) { return b.score - a.score || a.p.price - b.p.price; });
    return { list: scored.map(function (r) { return r.p; }), size: size, cap: cap };
  }

  function answerLuna(raw) {
    var q = (raw || "").trim();
    var lower = q.toLowerCase();
    if (!q) return "Could you type your question? For example: “Do you have a summer dress in size M?”";

    /* Order tracking */
    var orderNo = (q.match(/LB-\d{5}/i) || [""])[0].toUpperCase();
    if (/track|where is my order|order status|my order/i.test(lower) || orderNo) {
      if (!orderNo) return "Happy to check that! What is your order number? It looks like LB-12345 — you can also try the sample order LB-12345.";
      var o = LUNA_ORDERS[orderNo];
      if (!o) return "I couldn't find order " + orderNo + " in our demo records. Please double-check the number — sample orders you can try are LB-12345, LB-12346 and LB-12347. If it still doesn't show up, I can connect you with a human — just say “talk to a human”.";
      var lines = o.timeline.map(function (t) { return (t.done ? "✓ " : "○ ") + t.label + " — " + t.date; }).join("\n");
      return "Order " + orderNo + " (" + o.items.join("; ") + ", total " + money(o.total) + ")\nStatus: " + o.status + "\n" + lines + "\n\nAnything else I can help with?";
    }

    /* Returns & exchanges */
    if (/return|exchange|refund|send (it )?back/i.test(lower)) {
      return "Our return policy, in short:\n• You have " + LUNA_RETURNS.days + " days from delivery.\n• " + LUNA_RETURNS.condition + "\n• " + LUNA_RETURNS.label + "\n• " + LUNA_RETURNS.refund + "\n• " + LUNA_RETURNS.exchange + "\n• Note: " + LUNA_RETURNS.exceptions + "\n\nWant me to start a return? Tell me your order number and I'll connect you with a human to confirm it.";
    }

    /* Shipping */
    if (/ship|deliver|postage|how long|arrive|international/i.test(lower)) {
      var shipLines = LUNA_SHIPPING.map(function (z) {
        return "• " + z.zone + ": " + money(z.cost) + " — " + z.eta + " (" + z.note + ")";
      }).join("\n");
      return "Shipping from Austin, Texas:\n" + shipLines + "\n\nOrders over $" + LUNA_STORE.freeShippingOver + " ship free with US Standard. Want me to check delivery for a specific order? Share the order number.";
    }

    /* Human / contact / hours */
    if (/human|agent|person|real person|talk to|contact|email|phone|hours|open|when are you open/i.test(lower)) {
      return "Of course — a human can help with anything I'm unsure about.\n• Hours: " + LUNA_STORE.supportHours + "\n• Email: " + LUNA_STORE.supportEmail + "\n• This is a demo, so in the real store the chat would hand you over to the team. Want me to note down what you need help with?";
    }

    /* Promo / discount */
    if (/promo|discount|coupon|code|sale|offer/i.test(lower)) {
      return "Yes! Use code " + LUNA_PROMO.code + " for " + LUNA_PROMO.discount + ". " + LUNA_PROMO.terms;
    }

    /* Payment */
    if (/\b(pay|payment|card|paypal|klarna|apple pay|checkout)\b/i.test(lower)) {
      return "We accept: " + LUNA_PAYMENTS.join(", ") + ". Checkout is secure, and you can pay in 4 interest-free payments with Klarna. (This demo has no real checkout — no payment is taken.)";
    }

    /* Greetings / thanks / goodbye */
    if (/^(hi|hello|hey|good (morning|afternoon|evening))\b/.test(lower)) {
      return "Hi there! Welcome to Luna Boutique. I can help you find a piece, check stock and prices, explain shipping and returns, or track an order. What are you looking for today?";
    }
    if (/thank/.test(lower)) return "You're so welcome! Anything else I can help with — a size, a gift idea, or an order?";
    if (/^(bye|goodbye|that's all|no thanks)/.test(lower)) return "Thanks for visiting Luna Boutique! Have a lovely day — and remember, code WELCOME10 gets you 10% off your first order.";

    /* Product search / recommendation / price / stock */
    if (/dress|skirt|top|tee|blouse|jacket|trouser|pants|shorts|scarf|sandal|shoe|cardigan|knit|linen|silk|denim|summer|winter|evening|wedding|party|casual|work|gift|recommend|suggest|looking for|show me|under \$|cheap|cheapest|in stock|available|price|cost|size|how much/i.test(lower)) {
      var found = findProducts(q);
      var list = found.list;
      if (/cheapest/i.test(lower)) list = LUNA_PRODUCTS.slice().sort(function (a, b) { return a.price - b.price; }).slice(0, 3);
      if (list.length === 0) {
        var hint = found.size ? " in size " + found.size : "";
        var capHint = found.cap !== null ? " under $" + found.cap : "";
        return "I don't have a match for that" + hint + capHint + " in our 12-piece collection right now. We carry dresses, tops, bottoms, knitwear, outerwear, shoes and accessories — would you like me to show the closest options, or the full list? You can also try: “Show me dresses under $70”.";
      }
      var top = list.slice(0, 3).map(productLine).join("\n");
      var extra = list.length > 3 ? "\n\n…and " + (list.length - 3) + " more match — ask me to narrow it down by size or price." : "";
      var oos = list[0].stock === 0 ? "\n\nNote: the first one is currently out of stock — I can suggest a similar piece if you like." : "";
      return "Here you go:\n" + top + extra + oos;
    }

    /* Fallback — honest, with a way forward */
    return "I don't have a confident answer for that yet — I'd rather say so than guess. I can help with products and sizes, stock and prices, shipping, returns, promo codes, and order tracking (try LB-12345). Or say “talk to a human” and I'll connect you with the team.";
  }

  /* Expose the bot brain for automated testing (no DOM needed). */
  if (typeof globalThis !== "undefined") globalThis.LUNA_answer = answerLuna;

  /* ---------------- Storefront (needs a browser DOM) ---------------- */
  if (typeof document === "undefined" || !document.getElementById) return;

  var bag = [];
  var activeFilter = "All";
  var quickViewId = null;

  function renderFilters() {
    var cats = ["All"].concat(LUNA_PRODUCTS.map(function (p) { return p.category; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
    var bar = $("filterBar");
    bar.innerHTML = "";
    cats.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip-btn" + (c === activeFilter ? " active" : "");
      b.textContent = c;
      b.addEventListener("click", function () { activeFilter = c; renderFilters(); renderProducts(); });
      bar.appendChild(b);
    });
  }

  function renderProducts() {
    var grid = $("productGrid");
    grid.innerHTML = "";
    LUNA_PRODUCTS.filter(function (p) { return activeFilter === "All" || p.category === activeFilter; }).forEach(function (p) {
      var card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML =
        '<div class="product-tile" style="background:linear-gradient(135deg,' + p.grad[0] + ',' + p.grad[1] + ')"><span>' + esc(initials(p.name)) + '</span></div>' +
        '<div class="product-body"><p class="product-cat"></p><h3></h3><p class="product-blurb"></p>' +
        '<div class="product-foot"><span class="product-price"></span><span class="stock-pill ' + stockClass(p) + '"></span></div></div>';
      card.querySelector(".product-cat").textContent = p.category + " · " + p.color;
      card.querySelector("h3").textContent = p.name;
      card.querySelector(".product-blurb").textContent = p.blurb;
      card.querySelector(".product-price").textContent = money(p.price);
      card.querySelector(".stock-pill").textContent = stockText(p);
      card.addEventListener("click", function () { openQuickView(p.id); });
      grid.appendChild(card);
    });
  }

  function renderHelp() {
    var ship = $("shippingList");
    LUNA_SHIPPING.forEach(function (z) {
      var li = document.createElement("li");
      li.innerHTML = "<strong></strong> — <span></span>";
      li.querySelector("strong").textContent = z.zone + ": " + money(z.cost);
      li.querySelector("span").textContent = z.eta + ". " + z.note;
      ship.appendChild(li);
    });
    $("returnSummary").textContent = LUNA_RETURNS.days + "-day returns. " + LUNA_RETURNS.condition + " " + LUNA_RETURNS.label;
    var tryList = $("tryList");
    LUNA_SUGGESTIONS.forEach(function (s) {
      var li = document.createElement("li");
      li.textContent = "“" + s + "”";
      tryList.appendChild(li);
    });
  }

  /* Bag */
  function bagCount() { return bag.reduce(function (n, l) { return n + l.qty; }, 0); }
  function bagSubtotal() { return bag.reduce(function (n, l) { return n + l.qty * l.price; }, 0); }
  function renderBag() {
    $("bagCount").textContent = String(bagCount());
    $("bagTotal").textContent = money(bagSubtotal());
    var box = $("bagItems");
    box.innerHTML = "";
    if (bag.length === 0) {
      var p = document.createElement("p");
      p.className = "bag-empty";
      p.textContent = "Your bag is empty. Tap a product to add it.";
      box.appendChild(p);
    }
    bag.forEach(function (line, idx) {
      var row = document.createElement("div");
      row.className = "bag-line";
      row.innerHTML = "<span></span><span></span>";
      row.querySelector("span").textContent = line.name + " · " + line.size + " × " + line.qty;
      row.querySelectorAll("span")[1].textContent = money(line.price * line.qty);
      var rm = document.createElement("button");
      rm.type = "button";
      rm.textContent = "Remove";
      rm.addEventListener("click", function () { bag.splice(idx, 1); renderBag(); });
      row.appendChild(rm);
      box.appendChild(row);
    });
    $("bagSubtotal").textContent = money(bagSubtotal());
    var sub = bagSubtotal();
    $("shipNote").textContent = sub === 0 ? "" : (sub >= LUNA_STORE.freeShippingOver ? "You’ve unlocked free US Standard shipping." : "Add " + money(LUNA_STORE.freeShippingOver - sub) + " more for free US Standard shipping.");
    $("checkoutNote").textContent = "";
  }
  function openBag() { $("bagDrawer").classList.add("open"); $("bagDrawer").setAttribute("aria-hidden", "false"); $("drawerOverlay").hidden = false; }
  function closeBag() { $("bagDrawer").classList.remove("open"); $("bagDrawer").setAttribute("aria-hidden", "true"); $("drawerOverlay").hidden = true; }

  /* Quick view */
  function openQuickView(id) {
    var p = null;
    LUNA_PRODUCTS.forEach(function (x) { if (x.id === id) p = x; });
    if (!p) return;
    quickViewId = id;
    $("qvTile").style.background = "linear-gradient(135deg," + p.grad[0] + "," + p.grad[1] + ")";
    $("qvInitials").textContent = initials(p.name);
    $("qvName").textContent = p.name;
    $("qvMeta").textContent = p.category + " · " + p.color + " · " + p.id;
    $("qvBlurb").textContent = p.blurb;
    $("qvPrice").textContent = money(p.price);
    var sel = $("qvSize");
    sel.innerHTML = "";
    p.sizes.forEach(function (s) {
      var opt = document.createElement("option");
      opt.value = s; opt.textContent = s;
      sel.appendChild(opt);
    });
    $("qvStock").textContent = stockText(p) + (p.stock === 0 ? " — you can still ask Luna about similar pieces." : "");
    $("qvAddBtn").disabled = p.stock === 0;
    $("qvAddBtn").textContent = p.stock === 0 ? "Out of stock" : "Add to bag";
    $("qvAdded").textContent = "";
    var modal = $("quickView");
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
  }
  function closeQuickView() { var m = $("quickView"); m.hidden = true; m.setAttribute("aria-hidden", "true"); }

  /* Chat */
  function addMsg(text, who) {
    var log = $("chatLog");
    var div = document.createElement("div");
    div.className = "msg msg-" + who;
    var span = document.createElement("span");
    span.textContent = text;
    div.appendChild(span);
    var t = document.createElement("span");
    t.className = "msg-time";
    t.textContent = timeNow();
    div.appendChild(t);
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }
  function renderChips() {
    var row = $("chipRow");
    row.innerHTML = "";
    LUNA_SUGGESTIONS.forEach(function (s) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = s;
      b.addEventListener("click", function () { sendChat(s); });
      row.appendChild(b);
    });
  }
  function openChat() {
    var panel = $("chatPanel");
    panel.hidden = false;
    panel.setAttribute("aria-hidden", "false");
    if (!$("chatLog").children.length) {
      addMsg("Hi, I'm Luna, the Luna Boutique assistant. I can help you find a piece, check stock and prices, explain shipping and returns, or track an order (try LB-12345). What are you looking for?", "bot");
    }
    $("chatInput").focus();
  }
  function closeChat() { var p = $("chatPanel"); p.hidden = true; p.setAttribute("aria-hidden", "true"); }
  function sendChat(text) {
    var msg = (text || "").trim();
    if (!msg) return;
    addMsg(msg, "user");
    $("chatInput").value = "";
    var typing = document.createElement("div");
    typing.className = "msg msg-bot msg-typing";
    typing.textContent = "Luna is typing…";
    $("chatLog").appendChild(typing);
    $("chatLog").scrollTop = $("chatLog").scrollHeight;
    setTimeout(function () {
      typing.remove();
      addMsg(answerLuna(msg), "bot");
    }, 450);
  }

  /* Wire up */
  $("bagBtn").addEventListener("click", openBag);
  $("closeBagBtn").addEventListener("click", closeBag);
  $("drawerOverlay").addEventListener("click", closeBag);
  $("checkoutBtn").addEventListener("click", function () {
    $("checkoutNote").textContent = bag.length === 0 ? "Your bag is empty — add a product first." : "Demo checkout — no payment is taken and no order is placed. In the real store this would go to secure checkout.";
  });
  $("closeQvBtn").addEventListener("click", closeQuickView);
  $("quickView").addEventListener("click", function (e) { if (e.target === $("quickView")) closeQuickView(); });
  $("qvAddBtn").addEventListener("click", function () {
    var p = null;
    LUNA_PRODUCTS.forEach(function (x) { if (x.id === quickViewId) p = x; });
    if (!p || p.stock === 0) return;
    var size = $("qvSize").value;
    var found = null;
    bag.forEach(function (l) { if (l.id === p.id && l.size === size) found = l; });
    if (found) found.qty += 1; else bag.push({ id: p.id, name: p.name, size: size, price: p.price, qty: 1 });
    renderBag();
    $("qvAdded").textContent = "Added to your bag — " + p.name + " (" + size + ").";
  });
  $("chatFab").addEventListener("click", openChat);
  $("closeChatBtn").addEventListener("click", closeChat);
  $("askLunaBtn").addEventListener("click", openChat);
  $("chatForm").addEventListener("submit", function (e) { e.preventDefault(); sendChat($("chatInput").value); });
  $("copyDmBtn").addEventListener("click", function () {
    var text = $("dmText").textContent;
    var done = function () { $("copyDmState").textContent = "Copied!"; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { $("copyDmState").textContent = "Copy didn't work — please select the text manually."; });
    } else { $("copyDmState").textContent = "Copy didn't work — please select the text manually."; }
  });

  renderFilters();
  renderProducts();
  renderHelp();
  renderBag();
  renderChips();
})();
