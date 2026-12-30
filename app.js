/* زراعولوجي — interactions */
(function () {
  "use strict";
  var D = window.ZEAR || { crops: [], archive: [], services: [] };

  /* ---------- icons ---------- */
  var ICONS = {
    wheat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 21V9"/><path d="M12 9c0-2 1.2-3.4 3-3.8C15 7.4 14 9 12 9z"/><path d="M12 9c0-2-1.2-3.4-3-3.8C9 7.4 10 9 12 9z"/><path d="M12 13c0-2 1.2-3.4 3-3.8C15 11.4 14 13 12 13z"/><path d="M12 13c0-2-1.2-3.4-3-3.8C9 11.4 10 13 12 13z"/><path d="M12 17c0-2 1.2-3.4 3-3.8C15 15.4 14 17 12 17z"/><path d="M12 17c0-2-1.2-3.4-3-3.8C9 15.4 10 17 12 17z"/></svg>',
    potato: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7.5 5.5c3.6-1.8 8.2-.6 9.9 3 1.6 3.5.1 7.9-3.4 9.6-3.5 1.7-7.7.3-9.4-3.2-1.6-3.4-.5-7.6 2.9-9.4z"/><circle cx="10" cy="10" r=".9"/><circle cx="14" cy="13" r=".9"/><circle cx="11.5" cy="15" r=".8"/></svg>',
    garlic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3c1 2 1 3 .3 4"/><path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-2.6 1.6-4.6 3.6-5.9.7-.5 1-1.3 1-2.1h3.8c0 .8.3 1.6 1 2.1 2 1.3 3.6 3.3 3.6 5.9 0 3.6-2.6 6.2-6.5 6.2z"/><path d="M12 8.5v12"/></svg>',
    onion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 21c-3.6 0-6.2-2.9-6.2-6.6S8.4 5 12 5s6.2 5.7 6.2 9.4S15.6 21 12 21z"/><path d="M12 5V2.5"/><path d="M9.5 6.5 8 3.5"/><path d="M14.5 6.5 16 3.5"/><path d="M12 9.5c-1.4 2-1.4 4.5 0 7"/></svg>',
    clover: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 13c-2.4 0-4.3-1.6-4.3-3.8 0-2.1 1.7-3.7 3.9-3.7 1.5 0 2.6.8 3.2 1.8"/><path d="M12 13c2.4 0 4.3-1.6 4.3-3.8 0-2.1-1.7-3.7-3.9-3.7"/><path d="M12 13c0 2.4-1.4 4.2-3.4 4.6"/><path d="M12 13c0 2.4 1.4 4.2 3.4 4.6"/><path d="M12 13v8"/></svg>',
    field: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 18h18"/><path d="M5 18c0-4 2.4-7 7-7s7 3 7 7"/><path d="M12 11V6"/><path d="M9 7c0-2 1.4-3 3-3s3 1 3 3"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20c0-8 5-14 16-15 0 10-5 15-12 15H4z"/><path d="M4 20c3-4 7-7 12-9"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3 0-1.4.7-2.1 1-2.4.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2 1.3 2.3 1.4.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.3.1.2.1.6-.1 1.2z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 4 5.2 2 2 0 0 1 6 3z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.5l.5-3H13v-2c0-.6.4-1 1-1z"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14v.01M14 20v.01M20 20v.01"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 6l-6 6 6 6"/></svg>'
  };
  function icon(name) { return ICONS[name] || ICONS.leaf; }

  /* ---------- header / nav ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.getAttribute("data-open") === "true";
      nav.setAttribute("data-open", open ? "false" : "true");
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.setAttribute("data-open", "false"); }
    });
  }

  /* ---------- reveal (runs after every render) ---------- */
  function initReveal() {
    var reveals = document.querySelectorAll("[data-reveal]:not(.is-in)");
    if ("IntersectionObserver" in window && reveals.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
      reveals.forEach(function (el, i) {
        if (!el.style.transitionDelay) el.style.transitionDelay = Math.min(i * 35, 200) + "ms";
        io.observe(el);
      });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-in"); });
    }
  }

  /* ---------- render: services ---------- */
  var servicesWrap = document.getElementById("servicesGrid");
  if (servicesWrap && D.services) {
    servicesWrap.innerHTML = D.services.map(function (s) {
      return '<article class="card" data-reveal><div class="card__icon">' + icon(s.icon) + '</div><h3>' + s.title + '</h3><p>' + s.text + '</p></article>';
    }).join("");
  }

  /* ---------- render: crops (grouped, grows over time) ---------- */
  var cropWrap = document.getElementById("cropsGrid");
  if (cropWrap && D.crops) {
    var GROUP_ORDER = ["حبوب", "خضار", "أعلاف", "محاصيل صناعية", "بقوليات", "أشجار مثمرة"];
    function cropCard(c) {
      return '<a class="crop-card' + (c.pending ? ' crop-card--soon' : '') + '" data-reveal href="crop.html?c=' + encodeURIComponent(c.code) + '">' +
        '<span class="crop-card__head"><span class="crop-card__code">' + c.code + '</span><h3>' + c.name + '</h3>' +
        (c.pending ? '<span class="crop-card__soon">المحتوى قريبًا</span>' : '') + '</span>' +
        '<p>' + c.tagline + '</p>' +
        '<span class="crop-card__go">' + (c.pending ? 'صفحة المحصول' : 'افتح صفحة المحصول') + ' ' + icon("arrow") + '</span></a>';
    }
    var groups = GROUP_ORDER.slice();
    D.crops.forEach(function (c) { if (c.group && groups.indexOf(c.group) === -1) groups.push(c.group); });
    cropWrap.innerHTML = groups.map(function (g) {
      var items = D.crops.filter(function (c) { return (c.group || "محاصيل") === g; });
      if (!items.length) return "";
      return '<div class="crop-group"><h3 class="crop-group__title">' + g + '<span>' + items.length + '</span></h3>' +
        '<div class="crop-grid">' + items.map(cropCard).join("") + '</div></div>';
    }).join("");
  }

  /* ---------- render: latest info ---------- */
  function infoCard(item) {
    return '<article class="info-card">' +
      '<div class="info-card__top"><span class="code-chip">' + item.code + '</span>' +
      (item.fresh ? '<span class="badge-new">جديد</span>' : '') +
      '<span class="code-chip" style="background:transparent">' + item.cat + '</span></div>' +
      '<h3>' + item.title + '</h3><p>' + item.summary + '</p>' +
      (item.points && item.points.length ? '<ul>' + item.points.map(function (p) { return '<li>' + p + '</li>'; }).join("") + '</ul>' : '') +
      '</article>';
  }
  var latestWrap = document.getElementById("latestGrid");
  if (latestWrap && D.archive) {
    latestWrap.innerHTML = D.archive.slice(0, 3).map(infoCard).join("");
  }

  /* ---------- render: archive with filters ---------- */
  var archiveWrap = document.getElementById("archiveList");
  var filterWrap = document.getElementById("archiveFilters");
  if (archiveWrap && D.archive) {
    var present = [];
    D.archive.forEach(function (i) { if (i.code !== "ALL" && present.indexOf(i.code) === -1) present.push(i.code); });
    var codes = ["الكل"].concat(present).concat(["ALL"]);
    function codeLabel(c) {
      if (c === "ALL") return "أساسيات";
      var crop = D.crops.filter(function (x) { return x.code === c; })[0];
      return crop ? crop.name + " " + c : c;
    }
    var current = "الكل";
    var shown = 4;
    function renderArchive() {
      var list = D.archive.filter(function (i) { return current === "الكل" || i.code === current; });
      archiveWrap.innerHTML = list.slice(0, shown).map(infoCard).join("") || '<p class="empty">مفيش معلومات في القسم ده لسه.</p>';
      var more = document.getElementById("archiveMore");
      if (more) { more.style.display = list.length > shown ? "inline-flex" : "none"; }
    }
    if (filterWrap) {
      filterWrap.innerHTML = codes.map(function (c) {
        return '<button class="filter" type="button" data-code="' + c + '" aria-pressed="' + (c === "الكل") + '">' + codeLabel(c) + '</button>';
      }).join("");
      filterWrap.addEventListener("click", function (e) {
        var b = e.target.closest(".filter"); if (!b) return;
        current = b.getAttribute("data-code"); shown = 4;
        filterWrap.querySelectorAll(".filter").forEach(function (f) { f.setAttribute("aria-pressed", f === b ? "true" : "false"); });
        renderArchive();
      });
    }
    var moreBtn = document.getElementById("archiveMore");
    if (moreBtn) { moreBtn.addEventListener("click", function () { shown += 4; renderArchive(); }); }
    renderArchive();
  }

  /* ---------- crop page ---------- */
  var cropPage = document.getElementById("cropPage");
  if (cropPage) {
    var code = new URLSearchParams(location.search).get("c") || (D.crops[0] && D.crops[0].code);
    var crop = D.crops.filter(function (c) { return c.code.toUpperCase() === String(code).toUpperCase(); })[0];
    if (!crop) {
      cropPage.innerHTML = '<div class="wrap" style="padding:4rem 0"><h1>المحصول مش موجود</h1><p>الكود اللي في الرابط مش متسجل عندنا. ارجع لقايمة المحاصيل واختار محصول.</p><a class="btn btn--primary" href="index.html#crops">كل المحاصيل</a></div>';
      document.title = "محصول غير موجود — زراعولوجي";
    } else {
      document.title = crop.name + " (" + crop.code + ") — زراعولوجي | Zear3ology";
      var related = D.archive.filter(function (i) { return i.code === crop.code; });
      var hasDetail = !crop.pending && crop.facts && crop.facts.length;
      var html =
        '<header class="crop-hero"><div class="wrap">' +
        '<a class="back-link" href="index.html#crops">' + icon("arrow") + ' كل المحاصيل والأشجار</a>' +
        '<span class="crop-hero__code">' + crop.code + '</span>' +
        '<h1>' + crop.name + '</h1>' +
        '<p>' + crop.summary + '</p>' +
        '<div class="crop-facts">' +
        '<div class="fact"><b>' + crop.season + '</b><span>الميعاد</span></div>' +
        '<div class="fact"><b>' + crop.cycle + '</b><span>نوع المحصول</span></div>' +
        '<div class="fact"><b>' + crop.family + '</b><span>العائلة</span></div>' +
        '<div class="fact"><b>' + crop.use + '</b><span>الاستخدام</span></div>' +
        '</div></div></header>';
      if (hasDetail) {
        html +=
          '<section class="section"><div class="wrap"><div class="section-head"><h2>معلومات المحصول</h2><p>كل نقطة مربوطة بكود ' + crop.code + ' — وكل معلومة جديدة بتنزل على الصفحة بتتسجل هنا.</p></div>' +
          '<div class="grid grid--2">' + crop.facts.map(function (f) {
            return '<article class="card"><h3>' + f[0] + '</h3><p>' + f[1] + '</p></article>';
          }).join("") + '</div></div></section>' +
          '<section class="section section--tint"><div class="wrap"><div class="section-head"><h2>مشاكل شائعة</h2><p>العَرَض، والسبب المحتمل، والخطوة الجاية.</p></div><div class="archive-list">' +
          crop.problems.map(function (p) {
            return '<article class="info-card"><div class="info-card__top"><span class="code-chip">' + crop.code + '</span><h3>' + p[0] + '</h3></div><p><strong>الأعراض:</strong> ' + p[1] + '</p><p><strong>السبب المحتمل:</strong> ' + p[2] + '</p></article>';
          }).join("") + '</div><div class="note">أي أعراض مش واضحة أو إصابة واسعة: الأفضل زيارة حقلية أو صورة واضحة للنبات قبل أي رش. القرار من غير تشخيص بيكلف أكتر من الاستشارة.</div></div></section>' +
          '<section class="section"><div class="wrap"><div class="section-head"><h2>الحصاد والتخزين</h2></div><ol class="steps">' +
          crop.harvest.map(function (h) { return '<li><b>' + h[0] + '</b><span>' + h[1] + '</span></li>'; }).join("") +
          '</ol></div></section>';
      } else {
        html +=
          '<section class="section"><div class="wrap"><div class="section-head"><h2>صفحة ' + crop.name + ' بتتجهّز</h2>' +
          '<p>الصفحة معمولة بكود ' + crop.code + ' من أول يوم، والمحتوى التفصيلي بينزل تدريجي: الميعاد، الأرض، الري، التسميد، المشاكل الشائعة، والحصاد. كل معلومة بتنزل بتتسجل هنا بنفس الكود.</p></div>' +
          '<div class="note">عندك سؤال في ' + crop.name + ' دلوقتي؟ ابعته على واتساب ومعاه الكود ' + crop.code + '، وهنرجعلك بالخطوة الجاية.</div></div></section>';
      }
      if (related.length) {
        html += '<section class="section section--tint"><div class="wrap"><div class="section-head"><h2>معلومات مرتبطة بكود ' + crop.code + '</h2></div><div class="archive-list">' + related.map(infoCard).join("") + '</div></div></section>';
      }
      html += '<section class="section"><div class="wrap"><div class="qr-panel"><div><h3>عندك مشكلة في ' + crop.name + '؟</h3><p>ابعت صورة واضحة للنبات والأرض، والكود ' + crop.code + '، وهنرجعلك بالتشخيص والخطوة الجاية.</p><div class="qr-actions"><a class="btn btn--primary" href="https://wa.me/201020159742?text=' + encodeURIComponent("السلام عليكم م. هاني، عندي استفسار عن " + crop.name + " (" + crop.code + ")") + '" target="_blank" rel="noopener">تواصل واتساب</a><a class="btn btn--ghost" href="index.html#services">الخدمات</a></div></div></div></div></section>';
      cropPage.innerHTML = html;
    }
  }

  /* ---------- QR: print + download ---------- */
  var printBtn = document.getElementById("printQr");
  if (printBtn) { printBtn.addEventListener("click", function () { window.print(); }); }
  var dlBtn = document.getElementById("downloadQr");
  if (dlBtn) {
    dlBtn.addEventListener("click", function () {
      var img = document.querySelector("#qrImage img");
      if (!img) return;
      var a = document.createElement("a");
      a.href = img.src; a.download = "zear3ology-qr.png"; document.body.appendChild(a); a.click(); a.remove();
    });
  }
  var year = document.getElementById("year");
  if (year) { year.textContent = new Date().getFullYear(); }

  initReveal();
  window.addEventListener("load", initReveal);
})();
