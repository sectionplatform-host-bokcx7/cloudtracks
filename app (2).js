(function () {
  "use strict";
  var D = window.DATA;
  var view = document.getElementById("view");
  var SAVE_KEY = "ct.saves.v1";
  var VERIFIED = "23 ديسمبر 2026";
  var saves = new Set();
  try { saves = new Set(JSON.parse(localStorage.getItem(SAVE_KEY) || "[]")); } catch (e) { saves = new Set(); }

  var ICON = {
    security: '<path d="M12 3l7 3v6c0 4.4-3 7.4-7 9-4-1.6-7-4.6-7-9V6z"/><path d="M9.5 12.2l1.8 1.8 3.4-3.6"/>',
    devsecops: '<path d="M4 7h6a3 3 0 0 1 3 3v4a3 3 0 0 0 3 3h4"/><circle cx="4" cy="7" r="2"/><circle cx="20" cy="17" r="2"/><path d="M15 4l2.5 2.5L20 4"/>',
    devops: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    architecture: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/><path d="M10.5 7h4a2 2 0 0 1 2 2v4"/>',
    aiml: '<path d="M12 3v3M12 18v3M4.2 7.5l2.6 1.5M17.2 15l2.6 1.5M4.2 16.5l2.6-1.5M17.2 9l2.6-1.5"/><circle cx="12" cy="12" r="3.4"/>',
    pentest: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2.5v3.2M12 18.3v3.2M2.5 12h3.2M18.3 12h3.2"/>',
    data: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>'
  };
  var BOOKMARK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1z"/></svg>';
  var BOOKMARK_FILL = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1z"/></svg>';
  var CHEV = '<svg class="chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6l-6 6 6 6"/></svg>';
  var EXT = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-3"/><path d="M14 4h6v6"/><path d="M20 4l-8.5 8.5"/></svg>';

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function cnt(num, one, many) { return num + " " + (num >= 3 && num <= 10 ? many : one); }
  function saveBtn(key) {
    var on = saves.has(key);
    return '<button class="save-btn' + (on ? " on" : "") + '" data-save="' + esc(key) + '" aria-pressed="' + on + '" aria-label="حفظ">' + (on ? BOOKMARK_FILL : BOOKMARK) + "</button>";
  }
  function statusPill(s) {
    var map = { open: "مفتوح", closing: "بيقفل قريب", closed: "مقفول" };
    return '<span class="pill ' + s + '">' + (map[s] || s) + "</span>";
  }
  function openVouchers() { return D.vouchers.filter(function (v) { return v.status !== "closed"; }); }

  /* ---------- home ---------- */
  function home() {
    var certs = D.tracks.reduce(function (a, t) { return a + t.certs.length; }, 0);
    var trains = D.tracks.reduce(function (a, t) { return a + t.trainings.length; }, 0);
    var strip = openVouchers().slice(0, 5).map(function (v) {
      return '<a class="vcard" href="#/vouchers">' +
        '<div>' + statusPill(v.status) + '</div>' +
        '<div class="vc-name">' + esc(v.name) + '</div>' +
        '<div class="vc-save">' + esc(v.saving) + '</div>' +
        '<div class="vc-prov">' + esc(v.provider) + '</div>' +
        '</a>';
    }).join("");

    var list = D.tracks.map(function (t) {
      return '<a class="track-card" href="#/track/' + t.id + '" style="--hue:' + t.hue + '">' +
        '<span class="glyph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICON[t.id] + '</svg></span>' +
        '<span class="tc-body">' +
          '<span class="tc-name">' + esc(t.name) + '</span>' +
          '<span class="tc-en">' + esc(t.en) + '</span>' +
          '<span class="tc-meta"><span>' + cnt(t.certs.length, "شهادة", "شهادات") + '</span><span>' + cnt(t.trainings.length, "تدريب", "تدريبات") + '</span></span>' +
        '</span>' + CHEV + '</a>';
    }).join("");

    return '<section class="hero">' +
        '<div class="kicker">CLOUD TRACKS</div>' +
        '<h1>كل مسارات الكلاود<br>في مكان واحد</h1>' +
        '<p class="lead">سبعة مسارات، الشهادات اللي بتفرق في كل واحد، التدريبات اللي بتوصلك، والفاوتشرز المفتوحة دلوقتي — كله متأكدين منه من المصدر الرسمي.</p>' +
        '<div class="stats"><span class="stat"><b>' + D.tracks.length + '</b> مسارات</span><span class="stat"><b>' + certs + '</b> شهادة</span><span class="stat"><b>' + trains + '</b> تدريب</span><span class="stat"><b>' + D.vouchers.length + '</b> برامج فاوتشر</span></div>' +
      '</section>' +
      '<section class="section">' +
        '<div class="section-head"><h2 class="section-title">فاوتشرز مفتوحة</h2><a class="section-link" href="#/vouchers">كل الفاوتشرز</a></div>' +
        '<div class="vstrip">' + strip + '</div>' +
      '</section>' +
      '<section class="section">' +
        '<div class="section-head"><h2 class="section-title">المسارات</h2></div>' +
        '<div class="track-list">' + list + '</div>' +
      '</section>' +
      '<div class="note"><b>كل حاجة هنا متحقق منها بتاريخ ' + VERIFIED + '.</b> الأسعار والمواعيد بتتغير — قبل ما تدفع أو تقدم، افتح الصفحة الرسمية من الزرار اللي جنب كل عنصر.</div>';
  }
  /* ---------- track ---------- */
  function trackView(id) {
    var t = null;
    for (var i = 0; i < D.tracks.length; i++) { if (D.tracks[i].id === id) t = D.tracks[i]; }
    if (!t) return '<div class="empty"><p class="empty-title">المسار مش موجود</p><p><a class="section-link" href="#/">رجوع للرئيسية</a></p></div>';

    var demand = t.demand.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("");

    var certs = t.certs.map(function (c, i) {
      var key = t.id + ":cert:" + i;
      return '<div class="step card" data-step="' + (i + 1) + '">' +
        '<div class="card-top"><div style="flex:1;min-width:0">' +
          '<div class="card-title">' + esc(c.name) + "</div>" +
          '<div class="card-sub">' + esc(c.provider) + (c.code ? " · " + esc(c.code) : "") + "</div>" +
        "</div>" + saveBtn(key) + "</div>" +
        '<div class="facts"><span class="fact">' + esc(c.level) + '</span><span class="fact"><b>' + esc(c.cost) + "</b></span></div>" +
        (c.note ? '<div class="card-note">' + esc(c.note) + "</div>" : "") +
        '<a class="card-link" href="' + esc(c.link) + '" target="_blank" rel="noopener">الصفحة الرسمية ' + EXT + "</a>" +
      "</div>";
    }).join("");

    var trains = t.trainings.map(function (x, i) {
      var key = t.id + ":train:" + i;
      return '<div class="card">' +
        '<div class="card-top"><div style="flex:1;min-width:0">' +
          '<div class="card-title">' + esc(x.title) + "</div>" +
          '<div class="card-sub">' + esc(x.provider) + " · " + esc(x.level) + "</div>" +
        "</div>" + saveBtn(key) + "</div>" +
        '<div class="facts"><span class="fact"><b>' + esc(x.cost) + "</b></span></div>" +
        (x.note ? '<div class="card-note">' + esc(x.note) + "</div>" : "") +
        '<a class="card-link" href="' + esc(x.link) + '" target="_blank" rel="noopener">افتح المصدر ' + EXT + "</a>" +
      "</div>";
    }).join("");

    var open = openVouchers();
    var vstrip = open.map(function (v) {
      return '<a class="vcard" href="#/vouchers">' +
        "<div>" + statusPill(v.status) + "</div>" +
        '<div class="vc-name">' + esc(v.name) + "</div>" +
        '<div class="vc-save">' + esc(v.saving) + "</div>" +
        '<div class="vc-prov">' + esc(v.provider) + "</div></a>";
    }).join("");

    return '<a class="back" href="#/"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6l-6 6 6 6"/></svg> كل المسارات</a>' +
      '<section class="track-hero" style="--hue:' + t.hue + '">' +
        '<span class="glyph th-glyph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICON[t.id] + "</svg></span>" +
        '<div class="th-en">' + esc(t.en) + "</div>" +
        "<h1>" + esc(t.name) + "</h1>" +
        "<p>" + esc(t.tagline) + "</p>" +
      "</section>" +
      '<section class="section"><div class="section-head"><h2 class="section-title">الشغل عايز إيه</h2></div>' +
        '<div class="card"><ul class="v-body" style="margin:0;padding-inline-start:18px">' + demand + "</ul></div></section>" +
      '<section class="section"><div class="section-head"><h2 class="section-title">ترتيب الشهادات</h2><span class="section-link" style="color:var(--dim)">' + t.certs.length + " شهادة</span></div>" +
        '<div class="path" style="--hue:' + t.hue + '">' + certs + "</div></section>" +
      '<section class="section"><div class="section-head"><h2 class="section-title">التدريبات</h2></div>' +
        '<div class="stack">' + trains + "</div></section>" +
      '<section class="section"><div class="section-head"><h2 class="section-title">فاوتشرز تنفعك</h2><a class="section-link" href="#/vouchers">الكل</a></div>' +
        '<div class="vstrip">' + vstrip + "</div></section>" +
      '<div class="note">متحقق منه بتاريخ ' + VERIFIED + ". الأسعار بتتغير، والصفحة الرسمية هي المرجع.</div>";
  }

  /* ---------- vouchers ---------- */
  var vFilter = "all";
  function vouchersView() {
    var items = D.vouchers.filter(function (v) { return vFilter === "all" ? true : v.status === vFilter; });
    var chips = [["all", "الكل"], ["open", "مفتوح"], ["closing", "بيقفل قريب"]].map(function (c) {
      return '<button class="chip' + (vFilter === c[0] ? " on" : "") + '" data-filter="' + c[0] + '">' + c[1] + "</button>";
    }).join("");

    var body = items.map(function (v) {
      var who = v.who.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("");
      var dl = v.deadline
        ? '<div class="v-deadline ' + (v.status === "closing" ? "warn" : "") + '">آخر ميعاد: <b>' + esc(v.deadline) + "</b></div>"
        : '<div class="v-deadline">مفتوح — مفيش ميعاد إغلاق معلن</div>';
      return '<article class="voucher">' +
        '<div class="v-head"><div><div class="v-name">' + esc(v.name) + '</div><div class="v-prov">' + esc(v.provider) + "</div></div>" + statusPill(v.status) + "</div>" +
        '<div class="v-save"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0l-7.2-7.2A2 2 0 0 1 3 12V5a2 2 0 0 1 2-2h7c.5 0 1 .2 1.4.6l7.2 7.2a2 2 0 0 1 0 2.6z"/><circle cx="7.5" cy="7.5" r="1.3"/></svg>' + esc(v.saving) + "</div>" +
        '<div class="v-body"><strong style="color:var(--text);font-weight:600">مين ينفع:</strong><ul>' + who + "</ul>" +
        (v.note ? '<div style="margin-top:8px">' + esc(v.note) + "</div>" : "") + "</div>" +
        '<div class="v-foot">' + dl +
        '<a class="v-link" href="' + esc(v.link) + '" target="_blank" rel="noopener">الصفحة الرسمية ' + EXT + "</a></div>" +
      "</article>";
    }).join("");

    return '<section class="hero" style="padding-top:6px">' +
        '<div class="kicker">VOUCHERS</div>' +
        '<h1>فاوتشرز وخصومات</h1>' +
        '<p class="lead">البرامج اللي بتقلل تكلفة الامتحان أو بتغطيها. كل واحدة بحالتها وميعادها، ومتحقق منها من الصفحة الرسمية.</p>' +
      "</section>" +
      '<div class="chips" style="margin-top:18px">' + chips + "</div>" +
      body +
      '<div class="note"><b>مصاريف الامتحانات للعلم:</b> AWS — 100 USD (Foundational) و150 USD (Associate) و300 USD (Professional/Specialty) · Google Cloud — 99 USD (Digital Leader) و200 USD (Professional) · Microsoft — حوالي 165 USD لامتحانات Associate وExpert. مفيش خصم رسمي على إعادة الامتحان: بتدفع السعر كامل وتستنى 14 يوم.</div>';
  }

  /* ---------- saved ---------- */
  function indexItems() {
    var map = {};
    D.tracks.forEach(function (t) {
      t.certs.forEach(function (c, i) { map[t.id + ":cert:" + i] = { title: c.name, sub: t.name + " · " + c.provider, href: "#/track/" + t.id, kind: "شهادة", hue: t.hue }; });
      t.trainings.forEach(function (x, i) { map[t.id + ":train:" + i] = { title: x.title, sub: t.name + " · " + x.provider, href: "#/track/" + t.id, kind: "تدريب", hue: t.hue }; });
    });
    D.vouchers.forEach(function (v) { map["v:" + v.id] = { title: v.name, sub: v.provider, href: "#/vouchers", kind: "فاوتشر", hue: "#ffb45c" }; });
    return map;
  }
  function savedView() {
    var map = indexItems();
    var keys = [];
    saves.forEach(function (k) { if (map[k]) keys.push(k); });
    if (!keys.length) {
      return '<section class="hero"><div class="kicker">SAVED</div><h1>المحفوظات</h1><p class="lead">أي شهادة أو تدريب أو فاوتشر بتحفظه بيظهر هنا، ويفضل محفوظ على تليفونك.</p></section>' +
        '<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1z"/></svg>' +
        '<p class="empty-title">لسه مفيش حاجة محفوظة</p><p>افتح أي مسار واضغط على علامة الحفظ جنب أي شهادة.</p></div>';
    }
    var rows = keys.map(function (k) {
      var it = map[k];
      return '<a class="sr-item" href="' + it.href + '">' +
        '<span class="sr-dot" style="background:' + it.hue + '"></span>' +
        '<span style="flex:1;min-width:0"><span class="sr-t">' + esc(it.title) + '</span><span class="sr-s">' + esc(it.kind) + " · " + esc(it.sub) + "</span></span>" +
        saveBtn(k) + "</a>";
    }).join("");
    return '<section class="hero"><div class="kicker">SAVED</div><h1>المحفوظات</h1><p class="lead">' + keys.length + " عنصر محفوظ على تليفونك.</p></section>" +
      '<div class="section" style="margin-top:20px">' + rows + "</div>";
  }

  /* ---------- search ---------- */
  function buildIndex() {
    var out = [];
    D.tracks.forEach(function (t) {
      out.push({ title: t.name, sub: t.en, href: "#/track/" + t.id, kind: "مسار", hue: t.hue });
      t.certs.forEach(function (c, i) { out.push({ title: c.name, sub: t.name + " · " + c.provider + " · " + c.cost, href: "#/track/" + t.id, kind: "شهادة", hue: t.hue }); });
      t.trainings.forEach(function (x, i) { out.push({ title: x.title, sub: t.name + " · " + x.provider, href: "#/track/" + t.id, kind: "تدريب", hue: t.hue }); });
    });
    D.vouchers.forEach(function (v) { out.push({ title: v.name, sub: v.provider + " · " + v.saving, href: "#/vouchers", kind: "فاوتشر", hue: "#ffb45c" }); });
    return out;
  }
  var INDEX = buildIndex();

  function runSearch(q) {
    var box = document.getElementById("search-results");
    q = (q || "").trim().toLowerCase();
    if (q.length < 2) { box.innerHTML = '<div class="empty" style="padding:40px 10px"><p>اكتب حرفين على الأقل — مثلًا: security، فاوتشر، Kubernetes.</p></div>'; return; }
    var hits = INDEX.filter(function (it) { return (it.title + " " + it.sub + " " + it.kind).toLowerCase().indexOf(q) > -1; }).slice(0, 30);
    if (!hits.length) { box.innerHTML = '<div class="empty" style="padding:40px 10px"><p>مفيش نتيجة لـ «' + esc(q) + '».</p></div>'; return; }
    box.innerHTML = '<div class="sr-group">' + hits.length + " نتيجة</div>" + hits.map(function (it) {
      return '<a class="sr-item" href="' + it.href + '" data-close-search>' +
        '<span class="sr-dot" style="background:' + it.hue + '"></span>' +
        '<span style="flex:1;min-width:0"><span class="sr-t">' + esc(it.title) + '</span><span class="sr-s">' + esc(it.kind) + " · " + esc(it.sub) + "</span></span></a>";
    }).join("");
  }

  /* ---------- router ---------- */
  function render() {
    var h = location.hash.replace(/^#\/?/, "");
    var parts = h.split("/");
    if (parts[0] === "track" && parts[1]) view.innerHTML = trackView(parts[1]);
    else if (parts[0] === "vouchers") view.innerHTML = vouchersView();
    else if (parts[0] === "saved") view.innerHTML = savedView();
    else view.innerHTML = home();

    var tab = parts[0] === "vouchers" ? "vouchers" : parts[0] === "saved" ? "saved" : "home";
    document.querySelectorAll(".tab").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-tab") === tab); });
    window.scrollTo(0, 0);
  }

  document.addEventListener("click", function (e) {
    var s = e.target.closest("[data-save]");
    if (s) {
      e.preventDefault(); e.stopPropagation();
      var k = s.getAttribute("data-save");
      if (saves.has(k)) saves.delete(k); else saves.add(k);
      try { localStorage.setItem(SAVE_KEY, JSON.stringify(Array.from(saves))); } catch (err) {}
      s.classList.toggle("on", saves.has(k));
      s.setAttribute("aria-pressed", saves.has(k));
      s.innerHTML = saves.has(k) ? BOOKMARK_FILL : BOOKMARK;
      return;
    }
    var f = e.target.closest("[data-filter]");
    if (f) { vFilter = f.getAttribute("data-filter"); view.innerHTML = vouchersView(); return; }
    var c = e.target.closest("[data-close-search]");
    if (c) { closeSearch(); }
  });

  window.addEventListener("hashchange", render);

  /* search overlay */
  var overlay = document.getElementById("search-overlay");
  var input = document.getElementById("search-input");
  function openSearch() { overlay.hidden = false; input.value = ""; runSearch(""); setTimeout(function () { input.focus(); }, 60); }
  function closeSearch() { overlay.hidden = true; }
  document.getElementById("search-btn").addEventListener("click", openSearch);
  document.getElementById("search-close").addEventListener("click", closeSearch);
  input.addEventListener("input", function () { runSearch(input.value); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSearch(); });

  /* install */
  var installBtn = document.getElementById("install-btn");
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; installBtn.hidden = false; });
  installBtn.addEventListener("click", function () {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () { deferred = null; installBtn.hidden = true; });
  });
  window.addEventListener("appinstalled", function () { installBtn.hidden = true; });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("./sw.js").catch(function () {}); });
  }

  render();
})();
