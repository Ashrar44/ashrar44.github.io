/* ============ YOUR DETAILS (edit here) ============ */
var DATA = {
  name: "Muhammed Ashrar",
  role: "Full-Stack Developer | Shopify & Odoo Specialist",
  phrases: ["Full-Stack Developer", "Shopify Specialist", "Odoo Specialist", "WordPress & Canva"],
  headline: 'I Build <span class="grad">Digital Experiences</span>, E-Commerce Stores &amp; Business Solutions.',
  intro: "I'm a Computer Science Engineering graduate and developer passionate about building modern web applications, e-commerce experiences and business solutions. My experience spans full-stack development, Shopify store development, Odoo platforms, API integration, database management and business automation. I'm also comfortable working with WordPress and Canva. I enjoy transforming business requirements into practical, user-friendly digital solutions.",
  about: [
    "I'm Muhammed Ashrar, a Computer Science Engineering graduate who builds across the stack, from full-stack web applications to Shopify e-commerce stores and Odoo business solutions.",
    "My work includes POS and inventory applications, API and database integration, and earlier blockchain projects such as E-Voting and NFT in Banking. Whatever the platform, I focus on solutions that solve a real business need and are easy for people to use.",
    "I also know WordPress and Canva, so I can take a project from the website itself to the visuals that go with it, whether it is a Shopify storefront, an Odoo platform or a custom web app."
  ],
  does: [
    ["Full-Stack Web Apps", "code", "Frontend and backend development with React.js, Next.js, Node.js, Python and FastAPI."],
    ["Shopify Stores", "bag", "Store development, theme customization and product management."],
    ["Odoo & ERP", "box", "Odoo platforms, POS systems, inventory management, GST invoicing and payment gateway integration."],
    ["WordPress", "globe", "Websites built with WordPress and Elementor."],
    ["Canva", "pen", "Graphics and visual content created with Canva."],
    ["Blockchain", "db", "Earlier projects such as E-Voting and NFT in Banking."]
  ],
  email: "ashrar1601@gmail.com",
  linkedin: "https://linkedin.com/in/md-ashrar",
  github: "https://github.com/ashrar44",
  skills: [
    ["Frontend", "code", ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Responsive Web Design"]],
    ["Backend", "server", ["Python", "FastAPI", "Node.js", "Express.js", "REST APIs"]],
    ["E-Commerce & CMS", "bag", ["Shopify", "Shopify Store Management", "Theme Customization", "Product Management", "WordPress", "Elementor"]],
    ["ERP & Business Solutions", "box", ["Odoo", "POS Systems", "Inventory Management", "GST Invoicing", "Payment Gateway Integration"]],
    ["Database", "db", ["MySQL", "PostgreSQL", "MongoDB"]],
    ["Tools & Design", "tool", ["Git", "GitHub", "VS Code", "API Integration", "AI Development Tools", "Canva"]]
  ],
  projects: [
    { cat: "shopify", title: "OVO Signature", type: "Shopify / Shopify & E-Commerce", badge: "Sample Store",
      text: "A fashion-focused Shopify storefront designed to present collections and products through a modern e-commerce shopping experience.",
      url: "https://ovo-signature-xwbkllwk.myshopify.com/", host: "ovo-signature-xwbkllwk.myshopify.com", pw: "pimpaw",
      img: "assets/Images/ovo-signature.jpg", cta: "View Project" },
    { cat: "shopify", title: "Al Zaytoon Boxes", type: "Shopify / Shopify & E-Commerce", badge: "Sample Store",
      text: "A Shopify-based packaging and boxes storefront featuring organized product categories and a business-focused online shopping experience.",
      url: "https://al-zaytoon-boxes-ind.myshopify.com/", host: "al-zaytoon-boxes-ind.myshopify.com", pw: "yohnte",
      img: "assets/Images/al-zaytoon-boxes.jpg", cta: "View Project" },
    { cat: "shopify", title: "AZLIA", type: "Shopify / Shopify & E-Commerce", badge: "Live",
      text: "A live Shopify e-commerce website, demonstrating real-world online store development and e-commerce implementation.",
      url: "https://azlia.ae/", host: "azlia.ae", img: "assets/Images/azlia.jpg", cta: "Visit Live Website" },
    { cat: "shopify", title: "MOOEI", type: "Shopify / Shopify & E-Commerce", badge: "Live",
      text: "A live Shopify e-commerce project showcasing an online retail experience and storefront implementation.",
      url: "https://mooei.com/", host: "mooei.com", img: "assets/Images/mooei.jpg", cta: "Visit Live Website" },
    { cat: "erp", title: "MaxesFit ERP", type: "Odoo / ERP & Business", badge: "Live",
      text: "An Odoo-based business platform demonstrating ERP website implementation and business management capabilities.",
      url: "https://erp.maxesfit.ae/", host: "erp.maxesfit.ae", img: "assets/Images/maxesfit-erp.jpg", cta: "Visit Live Website" },
    { cat: "fullstack", title: "E-Voting System", type: "Blockchain / Full-Stack", badge: "Project",
      text: "A decentralized voting system built on blockchain for transparent, tamper-proof results.",
      page: "evoting.html", img: "assets/Images/evoting-thumbnail.jpg", cta: "View Project", plain: true },
    { cat: "fullstack", title: "NFT in Banking", type: "Blockchain / Full-Stack", badge: "Project",
      text: "A blockchain-based system where financial data and customer identity are tokenized using NFTs.",
      page: "nft-banking.html", img: "assets/Images/nft-banking-thumbnail.jpg", cta: "View Project", plain: true },
    { cat: "fullstack", title: "Personal Portfolio", type: "Web / Full-Stack", badge: "Project",
      text: "A responsive personal portfolio website showcasing skills, projects and professional profile.",
      page: "portfolio-project.html", url: "https://ashrar44.github.io/", host: "ashrar44.github.io",
      img: "assets/Images/webapp-thumbnail.jpg", cta: "View Project", plain: true }
  ]
};
/* =================================================== */

(function () {
  var ACCENTS = { mint: "127,216,200", blue: "77,163,255", violet: "183,156,255", amber: "255,184,107", rose: "255,122,144", cyan: "34,211,238", lime: "163,230,53" };
  var NAV = [["home", "Home", "home"], ["about", "About", "user"], ["summary", "Summary", "file"], ["skills", "Skills", "bolt"],
             ["projects", "Projects", "folder"], ["live", "Live websites", "globe"], ["contact", "Contact", "mail"]];
  var ICONS = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    db: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-2.6-.6-.6-2.6z"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    drop: '<path d="M12 3c3.5 4 6 6.8 6 10a6 6 0 0 1-12 0c0-3.2 2.5-6 6-10z"/>',
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>'
  };
  var BRAND = {
    linkedin: '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.063 2.063 0 1 1 0-4.128 2.063 2.063 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>',
    github: '<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>'
  };
  function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + "</svg>"; }
  function bic(n) { return '<svg class="ic fill" viewBox="0 0 24 24" aria-hidden="true">' + BRAND[n] + "</svg>"; }

  var SOCIALS = [
    { id: "linkedin", label: "LinkedIn", sub: "linkedin.com/in/md-ashrar", url: DATA.linkedin, icon: bic("linkedin"), ext: true },
    { id: "github", label: "GitHub", sub: "github.com/ashrar44", url: DATA.github, icon: bic("github"), ext: true },
    { id: "mail", label: "Email", sub: DATA.email, url: "mailto:" + DATA.email, icon: ic("mail"), ext: false }
  ];

  var isIndex = document.body.dataset.view !== "detail";
  var base = isIndex ? "" : "index.html";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var app = document.getElementById("app");
  var content = document.getElementById("content");
  var address, progress, typeTimer, history = [], histPos = 0, theme = "mint";

  /* ---------- theme: apply = preview only, setTheme = keep and save ---------- */
  function applyTheme(name) {
    if (!ACCENTS[name]) return false;
    document.documentElement.style.setProperty("--accent-rgb", ACCENTS[name]);
    return true;
  }
  function refreshSwatches() {
    document.querySelectorAll(".sw").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.t === theme)); });
  }
  function setTheme(name) {
    if (!applyTheme(name)) return false;
    theme = name;
    try { localStorage.setItem("ashrar-theme", name); } catch (e) {}
    refreshSwatches();
    return true;
  }
  try { var saved = localStorage.getItem("ashrar-theme"); if (saved && ACCENTS[saved]) { theme = saved; applyTheme(saved); } } catch (e) {}

  /* ---------- navigation helpers ---------- */
  function go(page) { if (isIndex) location.hash = "#" + page; else location.href = "index.html#" + page; }
  function openProject(p) { if (p.page) location.href = p.page; else window.open(p.url, "_blank", "noopener"); }
  function openUrl(u) { window.open(u, "_blank", "noopener"); }
  function totalSkills() { return DATA.skills.reduce(function (n, s) { return n + s[2].length; }, 0); }
  function liveCount() { return DATA.projects.filter(function (p) { return p.url; }).length; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- shell ---------- */
  function buildShell() {
    var nav = NAV.map(function (n) {
      return '<a href="' + base + "#" + n[0] + '" data-page="' + n[0] + '">' + ic(n[2]) + "<span>" + n[1] + "</span></a>";
    }).join("");
    var socials = SOCIALS.map(function (s) {
      return '<a class="soc" href="' + s.url + '"' + (s.ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ' aria-label="' + s.label + '" title="' + s.label + '">' + s.icon + "</a>";
    }).join("");
    var swatches = Object.keys(ACCENTS).map(function (n) {
      return '<button type="button" class="sw" data-t="' + n + '" aria-pressed="' + (n === theme) + '"><i style="background:rgb(' + ACCENTS[n] + ')"></i><span>' + cap(n) + "</span><em>Selected</em></button>";
    }).join("");

    var side = document.createElement("aside");
    side.className = "sidebar"; side.id = "sidebar";
    side.innerHTML = '<a class="brand" href="' + base + '#home"><span class="logo">A</span><span><b>Ashrar</b><small>Full-Stack · Shopify · Odoo</small></span></a>' +
      '<nav class="nav" aria-label="Main menu">' + nav + "</nav>" +
      '<div class="side-foot"><div class="avail"><i></i>Available for opportunities</div><div class="social-row">' + socials + "</div></div>";
    var scrim = document.createElement("div"); scrim.className = "scrim";
    var stage = document.createElement("div"); stage.className = "stage";
    var top = document.createElement("header"); top.className = "topbar";
    top.innerHTML = '<button class="menu-btn" id="menuBtn" type="button" aria-label="Open menu" aria-controls="sidebar" aria-expanded="false"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS.menu + "</svg></button>" +
      '<span class="address" id="address"></span>' +
      '<div class="theme-wrap"><button class="kbd-btn" id="themeBtn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="themePop">' + ic("drop") + "<span>Themes</span></button>" +
      '<div class="theme-pop" id="themePop" role="group" aria-label="Accent color themes" hidden><p class="tp-title">Accent color</p><p class="tp-hint">Move over a color to preview it. Click to keep it.</p><div class="tp-list" id="tpList">' + swatches + "</div></div></div>" +
      '<button class="kbd-btn" id="palBtn" type="button" aria-label="Open command palette"><span>Search or jump to</span><kbd>Ctrl K</kbd></button>' +
      '<span class="progress" id="progress" aria-hidden="true"></span>';
    app.textContent = "";
    stage.appendChild(top); stage.appendChild(content);
    app.appendChild(side); app.appendChild(scrim); app.appendChild(stage);
    address = document.getElementById("address");
    progress = document.getElementById("progress");

    function setMenu(open) {
      app.classList.toggle("menu-open", open);
      document.getElementById("menuBtn").setAttribute("aria-expanded", String(open));
    }
    document.getElementById("menuBtn").addEventListener("click", function () { setMenu(!app.classList.contains("menu-open")); });
    scrim.addEventListener("click", function () { setMenu(false); });
    side.addEventListener("click", function (e) { if (e.target.closest(".nav a, .brand")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

    content.addEventListener("scroll", function () {
      var h = content.scrollHeight - content.clientHeight;
      progress.style.transform = "scaleX(" + (h > 0 ? content.scrollTop / h : 0) + ")";
    }, { passive: true });

    /* themes picker: hover = preview, click = keep */
    var tBtn = document.getElementById("themeBtn"), pop = document.getElementById("themePop"), list = document.getElementById("tpList");
    function closeThemes() { pop.hidden = true; tBtn.setAttribute("aria-expanded", "false"); applyTheme(theme); }
    tBtn.addEventListener("click", function () {
      var open = pop.hidden;
      pop.hidden = !open; tBtn.setAttribute("aria-expanded", String(open));
      if (!open) applyTheme(theme);
    });
    list.addEventListener("pointerover", function (e) { var b = e.target.closest(".sw"); if (b) applyTheme(b.dataset.t); });
    list.addEventListener("focusin", function (e) { var b = e.target.closest(".sw"); if (b) applyTheme(b.dataset.t); });
    pop.addEventListener("pointerleave", function () { applyTheme(theme); });
    list.addEventListener("focusout", function () { applyTheme(theme); });
    list.addEventListener("click", function (e) { var b = e.target.closest(".sw"); if (b) setTheme(b.dataset.t); });
    document.addEventListener("pointerdown", function (e) { if (!pop.hidden && !e.target.closest(".theme-wrap")) closeThemes(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !pop.hidden) { closeThemes(); tBtn.focus(); } });
  }

  function setActive(page, label) {
    document.querySelectorAll(".sidebar .nav a").forEach(function (a) {
      var on = a.dataset.page === page;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });

  }

  function enter() {
    content.classList.remove("enter");
    content.querySelectorAll(".grid > *, .detail-grid > *, .bento > *").forEach(function (el, i) { el.style.setProperty("--i", Math.min(i, 12)); });
    void content.offsetWidth;
    content.classList.add("enter");
    content.scrollTop = 0;
  }

  /* ---------- spotlight on cards ---------- */
  document.addEventListener("pointermove", function (e) {
    var c = e.target.closest && e.target.closest(".spot");
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px");
    c.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });

  /* ---------- project cards ---------- */
  function chips(list) { return '<ul class="chips">' + list.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>"; }
  function thumb(p) {
    if (p.plain) return '<div class="thumb"><img class="plain" src="' + p.img + '" alt="' + p.title + ' project thumbnail" loading="lazy"></div>';
    return '<div class="thumb"><img class="real" src="' + p.img + '" alt="' + p.title + ' screenshot" loading="lazy" onerror="this.remove()">' +
      '<div class="shot" role="img" aria-label="Preview of ' + p.title + '"><div class="bar"><i></i><i></i><i></i><span>' + p.host +
      '</span></div><div class="inner"><b>' + p.title + "</b><small>Screenshot coming soon</small></div></div></div>";
  }
  function card(p, live) {
    var link = live && p.url ? p.url : (p.page || p.url);
    var ext = /^https?:/.test(link) ? ' target="_blank" rel="noopener noreferrer"' : "";
    var cta = live ? "Open site" : p.cta;
    return '<article class="proj spot" data-cat="' + p.cat + '">' + thumb(p) +
      '<div class="pbody"><div class="meta"><span>' + p.type + '</span><span class="badge' + (p.badge === "Live" ? " live" : "") + '">' + p.badge + "</span></div>" +
      "<h3>" + p.title + "</h3><p>" + p.text + "</p>" +
      (p.pw ? '<p class="pw">Store password: <code>' + p.pw + "</code></p>" : "") +
      '<a class="go" href="' + link + '"' + ext + ' aria-label="' + cta + ": " + p.title + '">' + cta + " &rarr;</a></div></article>";
  }

  /* ---------- pages ---------- */
  var views = {
    home: function () {
      var all = DATA.skills.reduce(function (a, s) { return a.concat(s[2]); }, []);
      var items = all.concat(all).map(function (t) { return "<li>" + t + "</li>"; }).join("");
      return '<section class="hero"><div><p class="status"><i></i>Available for opportunities</p>' +
        '<p class="typing" aria-hidden="true"><span id="typed"></span><span class="cursor">|</span></p>' +
        "<h1>" + DATA.headline + "</h1><p class=\"role\">" + DATA.role + "</p>" +
        '<p class="lead">' + DATA.intro + "</p>" +
        '<div class="actions"><a class="btn primary" href="#projects">View My Work</a><a class="btn" href="#contact">Contact Me</a></div>' +
        '<div class="stats"><div class="stat"><b>' + DATA.projects.length + "</b><span>PROJECTS</span></div>" +
        '<div class="stat"><b>' + liveCount() + "</b><span>ONLINE</span></div>" +
        '<div class="stat"><b>' + totalSkills() + "</b><span>TOOLS</span></div></div></div>" +
        '<div class="term" id="term"><div class="term-head"><i></i><i></i><i></i><span>ashrar@portfolio: ~</span></div>' +
        '<div class="term-body" id="termBody"><pre class="ok">Ashrar OS v1.0  |  type \'help\' to see commands</pre><div id="termOut"></div>' +
        '<form id="termForm" autocomplete="off"><span class="ps">ashrar@portfolio:~$</span><input id="termIn" aria-label="Terminal command" spellcheck="false" autocapitalize="off"></form></div>' +
        '<div class="quick"><button type="button">help</button><button type="button">skills</button><button type="button">projects</button><button type="button">neofetch</button><button type="button">theme violet</button><button type="button">cls</button></div></div>' +
        '<div class="marquee" aria-hidden="true"><ul class="track">' + items + "</ul></div></section>";
    },
    about: function () {
      return '<span class="label">01 About</span><h2>Practical, business-focused development.</h2>' +
        DATA.about.map(function (t) { return '<p class="lead">' + t + "</p>"; }).join("") +
        '<h3 class="sub">What I do</h3><div class="grid">' +
        DATA.does.map(function (d) { return '<div class="card spot"><h3>' + ic(d[1]) + d[0] + "</h3><p>" + d[2] + "</p></div>"; }).join("") + "</div>";
    },
    summary: function () {
      return '<span class="label">Summary</span><h2>Who I am at a glance.</h2>' +
        '<p class="lead">Computer Science Engineering graduate building web applications, e-commerce stores and business solutions across Shopify, Odoo and full-stack development. I also know WordPress and Canva.</p>' +
        '<div class="bento">' +
        '<div class="card spot fact big wide"><small>ROLE</small><b>Full-Stack Developer | Shopify &amp; Odoo Specialist</b></div>' +
        '<div class="card spot fact"><small>EDUCATION</small><b>Computer Science Engineering</b></div>' +
        '<div class="card spot fact"><small>STATUS</small><b>Available for opportunities</b></div>' +
        '<div class="card spot fact wide"><small>EXPERIENCE</small><b>I have created websites using full-stack development, Shopify and Odoo, along with POS and inventory applications, API and database integration, and blockchain projects.</b></div>' +
        '<div class="card spot fact"><small>PROJECTS</small><b>' + DATA.projects.length + " total, " + liveCount() + " online</b></div>" +
        '<div class="card spot fact"><small>TOOLS</small><b>' + totalSkills() + " across " + DATA.skills.length + " groups</b></div>" +
        '<div class="card spot fact wide"><small>WEBSITES BUILT WITH</small><b>Full-stack development, Shopify and Odoo</b></div>' +
        '<div class="card spot fact wide"><small>ALSO KNOW</small><b>WordPress and Canva</b></div></div>' +
        '<div class="actions"><a class="btn primary" href="#contact">Contact Me</a><a class="btn" href="#projects">View My Work</a></div>';
    },
    skills: function () {
      return '<span class="label">02 Skills</span><h2>What I work with.</h2>' +
        '<p class="lead">From full-stack code to Shopify, Odoo and WordPress, plus Canva for design.</p><div class="grid">' +
        DATA.skills.map(function (s) { return '<div class="card spot"><h3>' + ic(s[1]) + s[0] + "</h3>" + chips(s[2]) + "</div>"; }).join("") + "</div>";
    },
    projects: function () {
      return '<span class="label">03 Work</span><h2>Selected projects.</h2>' +
        '<div class="tabs" role="group" aria-label="Filter projects">' +
        '<button type="button" data-filter="all" aria-pressed="true">All</button>' +
        '<button type="button" data-filter="shopify" aria-pressed="false">Shopify &amp; E-Commerce</button>' +
        '<button type="button" data-filter="erp" aria-pressed="false">ERP &amp; Business</button>' +
        '<button type="button" data-filter="fullstack" aria-pressed="false">Full-Stack</button></div>' +
        '<div class="grid" id="projGrid">' + DATA.projects.map(function (p) { return card(p, false); }).join("") + "</div>";
    },
    live: function () {
      return '<span class="label">Live websites</span><h2>Running online right now.</h2>' +
        '<p class="lead">Open any site in a new tab. Sample stores need the password shown on the card.</p><div class="grid">' +
        DATA.projects.filter(function (p) { return p.url; }).map(function (p) { return card(p, true); }).join("") + "</div>";
    },
    contact: function () {
      var rows = SOCIALS.map(function (s) {
        return '<a class="linkrow" href="' + s.url + '"' + (s.ext ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + s.icon +
          "<span><b>" + s.label + "</b><small>" + s.sub + '</small></span><span class="arr">' + ic("arrow") + "</span></a>";
      }).join("");
      return '<span class="label">04 Contact</span><h2>Let\'s work together.</h2><div class="contact-grid"><div>' +
        '<div class="chat"><p class="bubble">Hi, thanks for visiting. How can I help?</p><p class="bubble me">I\'d like to work with you.</p><p class="bubble">Great. Leave your details below.</p></div>' +
        '<form class="form" id="contactForm"><input name="from" placeholder="Your name" required aria-label="Your name">' +
        '<textarea name="msg" rows="5" placeholder="Your message" required aria-label="Your message"></textarea>' +
        '<button class="btn primary" type="submit">Send Email</button></form></div>' +
        '<div class="panel"><div class="card spot"><h3>' + ic("globe") + "Find me online</h3>" + rows + "</div>" +
        '<div class="card spot"><h3>' + ic("bolt") + "How I can help</h3>" + chips(["Full-Stack Development", "Shopify Stores", "Odoo & ERP", "WordPress", "Canva Design", "API Integration"]) + "</div>" +
        '<div class="card spot avail-card"><i></i><span>Available for opportunities</span></div></div></div>';
    }
  };

  /* ---------- terminal ---------- */
  var COMMANDS = ["help", "about", "whoami", "skills", "projects", "live", "contact", "open", "ls", "cd", "theme", "neofetch", "history", "date", "echo", "sudo", "cls", "clear"];

  function findProject(q) {
    q = q.toLowerCase();
    return DATA.projects.filter(function (p) { return p.title.toLowerCase().indexOf(q) >= 0 || (p.host && p.host.toLowerCase().indexOf(q) >= 0); })[0];
  }
  function row(a, b) { return ("  " + a).padEnd(20) + b; }

  var cmdFns = {
    help: function () {
      return ["Available commands:",
        row("help", "show this list"), row("about", "who I am"), row("whoami", "one-line intro"),
        row("skills", "my tech stack"), row("projects", "all projects"), row("live", "live websites"),
        row("open <name>", "open a project, e.g. open azlia"), row("ls", "list menu pages"),
        row("cd <page>", "go to a page, e.g. cd contact"), row("contact", "email and links"),
        row("theme <name>", Object.keys(ACCENTS).join(", ")), row("neofetch", "system card"),
        row("history", "commands you ran"), row("date", "current date and time"), row("echo <text>", "print text"),
        row("sudo hire me", "give it a try"), row("cls / clear", "clear the screen")].join("\n");
    },
    about: function () { return DATA.about.join("\n\n"); },
    whoami: function () { return DATA.name + "\n" + DATA.role + "\nAlso know: WordPress, Canva\nStatus: Available for opportunities"; },
    skills: function () { return DATA.skills.map(function (s) { return row(s[0], s[2].join(", ")); }).join("\n"); },
    projects: function () {
      return DATA.projects.map(function (p, i) { return "  " + (i + 1) + ". " + p.title.padEnd(20) + "[" + p.badge + "]"; }).join("\n") + "\n\nTip: open <name> to visit one.";
    },
    live: function () {
      return DATA.projects.filter(function (p) { return p.url; }).map(function (p) { return "  " + p.title.padEnd(20) + p.host; }).join("\n");
    },
    contact: function () { return row("Email", DATA.email) + "\n" + row("LinkedIn", DATA.linkedin) + "\n" + row("GitHub", DATA.github); },
    ls: function () { return NAV.map(function (n) { return n[0] + "/"; }).join("   "); },
    cd: function (a) {
      var page = a === "work" ? "projects" : a;
      if (!NAV.some(function (n) { return n[0] === page; })) return "cd: no such page: " + (a || "(empty)") + ". Try ls.";
      setTimeout(function () { go(page); }, 350);
      return "Opening " + page + "...";
    },
    open: function (a) {
      if (!a) return "Usage: open <name>. Try: open azlia";
      var p = findProject(a);
      if (!p) return "open: nothing called '" + a + "'. Try projects.";
      setTimeout(function () { openProject(p); }, 350);
      return "Opening " + p.title + "...";
    },
    theme: function (a) {
      if (!a) return "Themes: " + Object.keys(ACCENTS).join(", ") + "\nCurrent: " + theme + "\nUsage: theme violet";
      return setTheme(a) ? "Theme set to " + a + "." : "theme: unknown '" + a + "'. Options: " + Object.keys(ACCENTS).join(", ");
    },
    neofetch: function () {
      return ["ashrar@portfolio", "----------------", row("Role", "Full-Stack Developer"), row("Focus", "Shopify, Odoo, web apps"),
        row("Also know", "WordPress, Canva"), row("Projects", DATA.projects.length + " (" + liveCount() + " online)"),
        row("Tools", totalSkills() + " in " + DATA.skills.length + " groups"), row("Theme", theme), row("Contact", DATA.email)].join("\n");
    },
    history: function () { return history.length ? history.map(function (h, i) { return "  " + (i + 1) + "  " + h; }).join("\n") : "No commands yet."; },
    date: function () { return new Date().toString(); },
    echo: function (a, raw) { return raw.replace(/^\s*echo\s*/i, ""); },
    sudo: function (a) {
      if (a === "hire me") { setTimeout(function () { go("contact"); }, 1100); return "[sudo] password for recruiter: ********\nAccess granted. Great choice!\nOpening contact..."; }
      return "sudo: nice try. Maybe: sudo hire me";
    }
  };

  function setupTerminal() {
    var form = document.getElementById("termForm");
    if (!form) return;
    var out = document.getElementById("termOut"), input = document.getElementById("termIn"), body = document.getElementById("termBody");

    function print(text, cls) {
      var pre = document.createElement("pre");
      if (cls) pre.className = cls;
      pre.textContent = text;
      out.appendChild(pre);
    }
    function run(raw) {
      raw = raw.trim();
      if (!raw) return;
      history.push(raw); histPos = history.length;
      var parts = raw.split(/\s+/), cmd = parts[0].toLowerCase(), arg = parts.slice(1).join(" ").toLowerCase();
      if (cmd === "cls" || cmd === "clear") { out.textContent = ""; return; }
      print("ashrar@portfolio:~$ " + raw, "cmd");
      if (cmdFns[cmd]) print(cmdFns[cmd](arg, raw));
      else print("command not found: " + cmd + ". Type 'help' to see commands.");
      body.scrollTop = body.scrollHeight;
    }
    form.addEventListener("submit", function (e) { e.preventDefault(); var v = input.value; input.value = ""; run(v); input.focus(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp") { e.preventDefault(); if (histPos > 0) input.value = history[--histPos]; }
      else if (e.key === "ArrowDown") { e.preventDefault(); histPos = Math.min(histPos + 1, history.length); input.value = history[histPos] || ""; }
      else if (e.key === "Tab") {
        e.preventDefault();
        var v = input.value.toLowerCase(), m = COMMANDS.filter(function (c) { return c.indexOf(v) === 0; });
        if (v && m.length === 1) input.value = m[0] + " ";
      } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); out.textContent = ""; }
    });
    body.addEventListener("click", function (e) { if (!window.getSelection().toString() && e.target.tagName !== "INPUT") input.focus(); });
    document.querySelectorAll(".quick button").forEach(function (b) {
      b.addEventListener("click", function () { run(b.textContent); input.focus({ preventScroll: true }); });
    });
  }

  /* ---------- other page behaviours ---------- */
  function setupTyping() {
    var el = document.getElementById("typed");
    if (!el) return;
    var ph = DATA.phrases, pi = 0, ci = 0, del = false;
    if (reduce) { el.textContent = ph[0]; return; }
    (function tick() {
      var w = ph[pi], d = del ? 35 : 70;
      ci += del ? -1 : 1; el.textContent = w.slice(0, ci);
      if (!del && ci === w.length) { del = true; d = 1400; }
      else if (del && ci === 0) { del = false; pi = (pi + 1) % ph.length; d = 350; }
      typeTimer = setTimeout(tick, d);
    })();
  }
  function setupFilter() {
    var tabs = document.querySelectorAll(".tabs button");
    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        tabs.forEach(function (b) { b.setAttribute("aria-pressed", String(b === t)); });
        document.querySelectorAll("#projGrid .proj").forEach(function (c) { c.hidden = !(t.dataset.filter === "all" || c.dataset.cat === t.dataset.filter); });
      });
    });
  }
  function setupContact() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      location.href = "mailto:" + DATA.email + "?subject=" + encodeURIComponent("Portfolio message from " + f.get("from")) + "&body=" + encodeURIComponent(f.get("msg"));
    });
  }

  /* ---------- command palette (Ctrl+K): pages, projects and links ---------- */
  function buildPalette() {
    var items = [];
    NAV.forEach(function (n) { items.push({ t: n[1], h: "Go to page", run: function () { go(n[0]); } }); });
    DATA.projects.forEach(function (p) { items.push({ t: p.title, h: p.page ? "Open project" : "Open website", run: function () { openProject(p); } }); });
    items.push({ t: "Send an email", h: DATA.email, run: function () { location.href = "mailto:" + DATA.email; } });
    items.push({ t: "GitHub", h: "Open profile", run: function () { openUrl(DATA.github); } });
    items.push({ t: "LinkedIn", h: "Open profile", run: function () { openUrl(DATA.linkedin); } });

    var pal = document.createElement("div");
    pal.className = "pal"; pal.setAttribute("role", "dialog"); pal.setAttribute("aria-modal", "true"); pal.setAttribute("aria-label", "Command palette");
    pal.innerHTML = '<div class="pal-box"><input id="palIn" placeholder="Type to search pages, projects and links..." aria-label="Search" role="combobox" aria-expanded="true" aria-controls="palList" autocomplete="off"><ul id="palList" role="listbox"></ul></div>';
    document.body.appendChild(pal);
    var input = pal.querySelector("input"), list = pal.querySelector("ul"), shown = [], sel = 0, opener = null;

    function draw() {
      var q = input.value.trim().toLowerCase();
      shown = items.filter(function (i) { return !q || (i.t + " " + i.h).toLowerCase().indexOf(q) >= 0; });
      sel = Math.min(sel, Math.max(shown.length - 1, 0));
      list.innerHTML = shown.length ? shown.map(function (i, n) {
        return '<li role="option" id="pal' + n + '" aria-selected="' + (n === sel) + '" data-n="' + n + '"><span>' + i.t + "</span><small>" + i.h + "</small></li>";
      }).join("") : '<li class="empty">No results</li>';
      input.setAttribute("aria-activedescendant", shown.length ? "pal" + sel : "");
    }
    function open() { opener = document.activeElement; pal.classList.add("open"); input.value = ""; sel = 0; draw(); input.focus(); }
    function close() { pal.classList.remove("open"); if (opener && opener.focus) opener.focus(); }
    function choose(n) { var it = shown[n]; if (!it) return; close(); it.run(); }

    input.addEventListener("input", function () { sel = 0; draw(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); draw(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); draw(); }
      else if (e.key === "Enter") { e.preventDefault(); choose(sel); }
    });
    list.addEventListener("click", function (e) { var li = e.target.closest("li[data-n]"); if (li) choose(+li.dataset.n); });
    pal.addEventListener("mousedown", function (e) { if (e.target === pal) close(); });
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.classList.contains("open") ? close() : open(); }
      else if (e.key === "Escape" && pal.classList.contains("open")) close();
    });
    document.getElementById("palBtn").addEventListener("click", open);
  }

  /* ---------- render ---------- */
  function render() {
    clearTimeout(typeTimer);
    var page = location.hash.replace("#", "");
    if (page === "work") page = "projects";
    if (!views[page]) page = "home";
    content.innerHTML = views[page]();
    setActive(page);
    document.title = page === "home" ? "Muhammed Ashrar | Full-Stack Developer, Shopify & Odoo Specialist" : cap(page) + " | Muhammed Ashrar";
    enter();
    setupTyping(); setupTerminal(); setupFilter(); setupContact();
  }

  buildShell();
  buildPalette();
  if (isIndex) {
    window.addEventListener("hashchange", render);
    render();
  } else {
    var act = document.body.dataset.active || "projects";
    setActive(act, document.body.dataset.slug || act);
    enter();
  }
})();
