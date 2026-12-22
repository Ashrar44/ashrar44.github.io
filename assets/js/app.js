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
    "I also know WordPress and Canva, so I can take a project from the website itself to the visuals that go with it, whether it is a Shopify storefront, an Odoo platform or a custom web app.",
    "I use AI tools such as Claude, ChatGPT, Gemini, Cursor, GitHub Copilot, DeepSeek and Amazon Q, along with AI agents, to assist with my development work."
  ],
  does: [
    ["Full-Stack Web Apps", "code", "Frontend and backend development with React.js, Next.js, Node.js, Python and FastAPI."],
    ["Shopify Stores", "bag", "Store development, theme customization and product management."],
    ["Odoo & ERP", "box", "Odoo platforms, POS systems, inventory management, GST invoicing and payment gateway integration."],
    ["WordPress", "globe", "Websites built with WordPress and Elementor."],
    ["Canva", "pen", "Graphics and visual content created with Canva."],
    ["Blockchain", "db", "Earlier projects such as E-Voting and NFT in Banking."],
    ["AI Tools & Agents", "bolt", "I use Claude, ChatGPT, Gemini, Cursor, GitHub Copilot, DeepSeek, Amazon Q and AI agents to help with coding, debugging, research and everyday development tasks."]    
  ],
  email: "ashrar1601@gmail.com",
  linkedin: "https://linkedin.com/in/md-ashrar",
  github: "https://github.com/ashrar44",
  skills: [
    ["AI Tools & Agents", "bolt", ["Claude", "ChatGPT", "Gemini", "Cursor", "GitHub Copilot", "DeepSeek", "Amazon Q", "AI Agents"]],
    ["Frontend", "code", ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Vite", "Responsive Web Design"]],
    ["Mobile & Desktop Apps", "server", ["React Native", "Expo", "Expo Go", "Electron"]],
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
    arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>'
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

  /* ---------- 3D arrow cursor: colours follow the theme ---------- */
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  function shade(rgb, t) {
    return rgb.split(",").map(function (v) { v = +v; return Math.round(t >= 0 ? v + (255 - v) * t : v * (1 + t)); }).join(",");
  }
  function setCursor(rgb) {
    var st = document.documentElement.style;
    st.setProperty("--c3-hi", shade(rgb, 0.4));
    st.setProperty("--c3-mid", rgb);
    st.setProperty("--c3-lo", shade(rgb, -0.28));
    st.setProperty("--c3-dark", shade(rgb, -0.62));
  }

  /* ---------- theme: apply = preview only, setTheme = keep and save ---------- */
  function applyTheme(name) {
    if (!ACCENTS[name]) return false;
    document.documentElement.style.setProperty("--accent-rgb", ACCENTS[name]);
    setCursor(ACCENTS[name]);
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
  setCursor(ACCENTS[theme]);

  /* ---------- navigation helpers ---------- */
  function go(page) { if (isIndex) location.hash = "#" + page; else location.href = "index.html#" + page; }
  function openProject(p) { if (p.page) location.href = p.page; else window.open(p.url, "_blank", "noopener"); }
  function openUrl(u) { window.open(u, "_blank", "noopener"); }
  function totalSkills() { return DATA.skills.reduce(function (n, s) { return n + s[2].length; }, 0); }
  function liveCount() { return DATA.projects.filter(function (p) { return p.url; }).length; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  var CDN_D = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
  var CDN_S = "https://cdn.jsdelivr.net/npm/simple-icons@14.15.0/icons/";
  var CDN_L = "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.107.0/icons/";
  var AQ = "data:image/png;base64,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";
  var LOGO = {
    "HTML": [CDN_D + "html5/html5-original.svg"], "CSS": [CDN_D + "css3/css3-original.svg"],
    "JavaScript": [CDN_D + "javascript/javascript-original.svg"], "React.js": [CDN_D + "react/react-original.svg"],
    "Next.js": [CDN_D + "nextjs/nextjs-original.svg", 1], "Python": [CDN_D + "python/python-original.svg"],
    "FastAPI": [CDN_D + "fastapi/fastapi-original.svg"], "Node.js": [CDN_D + "nodejs/nodejs-original.svg"],
    "Express.js": [CDN_D + "express/express-original.svg", 1], "MySQL": [CDN_D + "mysql/mysql-original.svg"],
    "PostgreSQL": [CDN_D + "postgresql/postgresql-original.svg"], "MongoDB": [CDN_D + "mongodb/mongodb-original.svg"],
    "Git": [CDN_D + "git/git-original.svg"], "GitHub": [CDN_D + "github/github-original.svg", 1],
    "VS Code": [CDN_D + "vscode/vscode-original.svg"], "WordPress": [CDN_D + "wordpress/wordpress-original.svg"],
    "Canva": [CDN_D + "canva/canva-original.svg"],
    "TypeScript": [CDN_S + "typescript.svg", 1], "Vite": [CDN_S + "vite.svg", 1], "React Native": [CDN_S + "react.svg", 1],
    "Expo": [CDN_S + "expo.svg", 1], "Expo Go": [CDN_S + "expo.svg", 1], "Electron": [CDN_S + "electron.svg", 1],
    "Shopify": [CDN_S + "shopify.svg", 1], "Odoo": [CDN_S + "odoo.svg", 1],
    "Claude": [CDN_L + "claude-color.svg"], "Gemini": [CDN_L + "gemini-color.svg"], "DeepSeek": [CDN_L + "deepseek-color.svg"],
    "Cursor": [CDN_L + "cursor.svg", 1], "ChatGPT": [CDN_S + "openai.svg", 1], "GitHub Copilot": [CDN_S + "githubcopilot.svg", 1],
    "Amazon Q": [AQ]
  };
  function logoItem(t) {
    var s = LOGO[t];
    return '<li class="lg"><img class="' + (s[1] ? "inv" : "") + '" src="' + s[0] + '" width="22" height="22" alt="" onerror="this.remove()"><span>' + t + "</span></li>";
  }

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
    side.innerHTML = '<a class="brand" href="' + base + '#home"><span class="logo">A</span><span><b>Ashrar</b><small>Shopify · Odoo · Full-Stack</small></span></a>' +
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

    /* themes picker: mouse hover = preview, click or tap = keep */
    var tBtn = document.getElementById("themeBtn"), pop = document.getElementById("themePop"), list = document.getElementById("tpList");
    var canHover = matchMedia("(hover: hover)").matches;
    function closeThemes() { pop.hidden = true; tBtn.setAttribute("aria-expanded", "false"); applyTheme(theme); }
    tBtn.addEventListener("click", function () {
      if (pop.hidden) { pop.hidden = false; tBtn.setAttribute("aria-expanded", "true"); }
      else closeThemes();
    });
    list.addEventListener("pointerover", function (e) {
      if (e.pointerType !== "mouse") return;
      var b = e.target.closest(".sw"); if (b) applyTheme(b.dataset.t);
    });
    list.addEventListener("focusin", function (e) { var b = e.target.closest(".sw"); if (b) applyTheme(b.dataset.t); });
    list.addEventListener("focusout", function () { applyTheme(theme); });
    pop.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") applyTheme(theme); });
    list.addEventListener("click", function (e) {
      var b = e.target.closest(".sw"); if (!b) return;
      setTheme(b.dataset.t);
      if (!canHover) closeThemes();
    });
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
      var logos = all.filter(function (t) { return LOGO[t]; });
      var items = logos.concat(logos).map(logoItem).join("");
      return '<section class="hero"><div><p class="status"><i></i>Available for opportunities</p>' +
        '<p class="hello">Hi, I\'m <span class="grad">Muhammed Ashrar</span></p>' +
        '<p class="typing" aria-hidden="true"><span id="typed"></span><span class="cursor">|</span></p>' +
        "<h1>" + DATA.headline + "</h1><p class=\"role\">" + DATA.role + "</p>" +
        '<p class="lead">' + DATA.intro + "</p>" +
        '<div class="actions"><a class="btn primary" href="#projects">View My Work</a><a class="btn" href="#contact">Contact Me</a></div>' +
        '<div class="stats"><div class="stat"><b>' + DATA.projects.length + "</b><span>PROJECTS</span></div>" +
        '<div class="stat"><b>' + liveCount() + "</b><span>ONLINE</span></div>" +
        '<div class="stat"><b>' + totalSkills() + "</b><span>TOOLS</span></div></div></div>" +
        '<div class="term" id="term"><div class="term-head"><i></i><i></i><i></i><span>ashrar@portfolio: ~</span></div>' +
        '<div class="term-body" id="termBody"><pre class="ok">Ashrar OS v1.0  |  type \'help\' or just ask: who is this?</pre><div id="termOut"></div>' +
        '<form id="termForm" autocomplete="off"><span class="ps">ashrar@portfolio:~$</span><input id="termIn" aria-label="Terminal command" spellcheck="false" autocapitalize="off"></form></div>' +
        '<div class="quick"><button type="button">help</button><button type="button">who is this?</button><button type="button">skills</button><button type="button">go summary</button><button type="button">projects</button><button type="button">cls</button></div></div>' +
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
        '<div class="card spot fact wide"><small>ALSO KNOW</small><b>WordPress and Canva</b></div>' +
        '<div class="card spot fact" style="grid-column:1/-1"><small>AI ASSISTANCE</small><b>Claude, ChatGPT, Gemini, Cursor, GitHub Copilot, DeepSeek, Amazon Q and AI agents</b></div>' +
        '</div>' +
        '<div class="actions">' +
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
  function row(a, b) { return ("  " + a).padEnd(Math.max(20, a.length + 5)) + b; }
  function table(rows) {
    var w = 0;
    rows.forEach(function (r) { w = Math.max(w, r[0].length); });
    return rows.map(function (r) { return "  " + r[0].padEnd(w + 3) + r[1]; }).join("\n");
  }

  var cmdFns = {
    help: function () {
      return ["You can type normal questions or commands.", "",
        "Ask like this:",
        table([["who is this?", "about me"], ["what are your skills?", "tech stack"], ["go summary", "Summary page"],
               ["open contact page", "Contact page"], ["tell me about azlia", "project info"], ["change theme to blue", "new colour"]]),
        "", "Or use commands:",
        table([["about / whoami", "who I am"], ["skills", "tech stack"], ["projects", "all projects"], ["live", "live websites"],
               ["contact", "email and links"], ["open <name>", "open a project"], ["cd <page>", "go to a page"],
               ["neofetch", "system card"], ["history", "past commands"], ["cls / clear", "clear screen"]]),
        "", "Colours: " + Object.keys(ACCENTS).join(", ") + "  (theme <name>)"].join("\n");
    },
    about: function () { return DATA.about.join("\n\n"); },
    whoami: function () { return DATA.name + "\n" + DATA.role + "\nAlso know: WordPress, Canva\nStatus: Available for opportunities"; },
    skills: function () { return DATA.skills.map(function (s) { return s[0] + "\n  " + s[2].join(", "); }).join("\n\n"); },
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

  var PAGE_WORDS = [
    ["home", /\bhome\b/], ["about", /\babout\b/], ["summary", /\bsummary\b/], ["skills", /\bskills?\b/],
    ["projects", /\b(projects?|work|portfolio)\b/], ["live", /\b(live|websites?|sites?)\b/], ["contact", /\bcontact\b/]
  ];
  var ALIASES = [
    [/\bovo\b/, "ovo signature"], [/zaytoon|\bboxes\b/, "al zaytoon"], [/azlia/, "azlia"], [/mooei/, "mooei"],
    [/maxes/, "maxesfit"], [/\bvoting\b|\bvote\b/, "e-voting"], [/\bnft\b|\bbanking\b/, "nft in banking"],
    [/personal portfolio|portfolio site/, "personal portfolio"]
  ];

  function openPage(pg) { setTimeout(function () { go(pg); }, 350); return "Opening the " + pg + " page..."; }

  /* understands normal questions; returns text, or null if it did not understand */
  function smart(q) {
    var nav = /\b(go|goto|open|visit|navigate|jump|switch|launch|take me|bring me|back)\b/.test(q);
    var proj = null, i;
    for (i = 0; i < ALIASES.length; i++) { if (ALIASES[i][0].test(q)) { proj = findProject(ALIASES[i][1]); break; } }

    if (/^(hi+|hello|hey|hola|yo|good (morning|afternoon|evening))\b/.test(q))
      return "Hi! I'm Ashrar's portfolio terminal.\nTry: who is this?   what skills do you have?   go summary";
    if (/\b(thanks|thank you|thx)\b/.test(q)) return "You're welcome!";

    if (nav) {
      if (proj) { setTimeout(function () { openProject(proj); }, 350); return "Opening " + proj.title + "..."; }
      for (i = 0; i < PAGE_WORDS.length; i++) { if (PAGE_WORDS[i][1].test(q)) return openPage(PAGE_WORDS[i][0]); }
    }
    if (proj) {
      return proj.title + "  [" + proj.badge + "]\n" + proj.text + (proj.url ? "\n" + proj.url : "") + "\n\nSay 'open " + proj.title.toLowerCase() + "' to visit it.";
    }
    if (/\b(ai|claude|chatgpt|gpt|gemini|cursor|copilot|deepseek|amazon q|agents?)\b/.test(q))
      return "Ashrar uses AI tools to assist his development work:\nClaude, ChatGPT, Gemini, Cursor, GitHub Copilot, DeepSeek, Amazon Q and AI agents.";
    if (/\bwho\b/.test(q) && q.split(" ").length <= 7) return cmdFns.whoami();
    if (/\b(introduce|intro|yourself|about (you|him|ashrar|muhammed))\b/.test(q)) return cmdFns.about();
    if (/\b(wordpress|canva)\b/.test(q)) return "Yes, Ashrar knows WordPress (with Elementor) and Canva.\nSay 'skills' to see the full list.";
    if (/\bshopify\b/.test(q)) return "Shopify is a core specialty: store development, theme customization and product management.\nSay 'projects' to see the stores.";
    if (/\bodoo\b/.test(q)) return "Odoo is a core specialty: ERP platforms, POS systems, inventory management and GST invoicing.\nSay 'projects' to see MaxesFit ERP.";

    if (/\b(theme|colou?rs?|accent)\b/.test(q)) {
      var names = Object.keys(ACCENTS).filter(function (n) { return q.indexOf(n) >= 0; });
      if (names.length) { setTheme(names[0]); return "Theme set to " + names[0] + "."; }
      return cmdFns.theme("");
    }
    if (/\b(skills?|tech stack|technologies|technology|tools|stack|what can you do|what do you know|languages?|expertise)\b/.test(q)) return cmdFns.skills();
    if (/\b(experience|background|worked)\b/.test(q))
      return "Created websites using full-stack development, Shopify and Odoo, plus POS and inventory applications, API and database integration, and blockchain projects.";
    if (/\b(education|study|studied|degree|graduate|university)\b/.test(q)) return "Computer Science Engineering graduate.";
    if (/\b(available|availability|open to work|looking for)\b/.test(q)) return "Yes, available for opportunities.\nSay 'contact' to reach out.";
    if (/\b(contact|email|e mail|mail|reach|hire|linkedin|github|call|message|talk)\b/.test(q)) return cmdFns.contact();
    if (/\b(live|websites?|sites?|online|stores?|demo)\b/.test(q)) return cmdFns.live();
    if (/\b(projects?|work|built|made|portfolio|examples?)\b/.test(q)) return cmdFns.projects();
    if (/\b(help|commands?|options)\b/.test(q)) return cmdFns.help();
    if (/\b(date|time|today)\b/.test(q)) return cmdFns.date();
    if (/\b(about|summary|overview)\b/.test(q)) return cmdFns.about();
    return null;
  }

  function normalize(raw) { return raw.toLowerCase().replace(/[?!.,]/g, " ").replace(/\s+/g, " ").trim(); }
  function answer(raw) {
    var norm = normalize(raw), parts = norm.split(" "), cmd = parts[0], arg = parts.slice(1).join(" "), res = null;
    if (cmdFns[cmd] && cmd !== "open") res = cmdFns[cmd](arg, raw);
    else res = smart(norm);
    if (res === null && cmd === "open") res = cmdFns.open(arg, raw);
    if (res === null) res = "I didn't catch that. Try: who is this, what skills do you have, go summary, or type help.";
    return res;
  }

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
      if (/^(cls|clear|clean)( screen| terminal| it)?$/.test(normalize(raw))) { out.textContent = ""; return; }
      print("ashrar@portfolio:~$ " + raw, "cmd");
      print(answer(raw));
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

  /* ---------- "Ask me" popup: button on every page + a friendly nudge once per visit ---------- */
  function buildAsk() {
    var chips = ["Who is this?", "What are your skills?", "Show projects", "Go to summary", "How can I contact you?", "Help"];
    var wrap = document.createElement("div");
    wrap.className = "ask";
    wrap.style.cssText = "position:fixed;right:20px;bottom:20px;z-index:45";
    wrap.innerHTML =
      '<div class="ask-nudge" id="askNudge" hidden><button class="ask-x nx" type="button" aria-label="Dismiss">' + ic("x") + "</button>" +
      "<b>Want to know about me?</b><p>Ask me anything, or tell me where to go.</p>" +
      '<button class="qbtn" type="button" data-q="Who is this?">Who is this?</button><button class="qbtn" type="button" data-q="Help">What can I ask?</button></div>' +
      '<section class="ask-panel" id="askPanel" role="dialog" aria-label="Ask about Ashrar" hidden>' +
      '<div class="ask-head"><b>Ask about Ashrar</b><button class="ask-x" type="button" id="askClose" aria-label="Close">' + ic("x") + "</button></div>" +
      '<div class="ask-log" id="askLog" aria-live="polite"></div>' +
      '<div class="ask-chips">' + chips.map(function (c) { return '<button type="button" class="qbtn" data-q="' + c + '">' + c + "</button>"; }).join("") + "</div>" +
      '<form class="ask-form" id="askForm" autocomplete="off"><input id="askIn" placeholder="Ask a question or type a command" aria-label="Ask a question"><button class="btn primary" type="submit">Send</button></form></section>' +
      '<button class="ask-fab" id="askFab" type="button" aria-expanded="false" aria-controls="askPanel">' + ic("chat") + "<span>Ask me</span></button>";
    document.body.appendChild(wrap);

    var nudge = document.getElementById("askNudge"), panel = document.getElementById("askPanel"), log = document.getElementById("askLog");
    var input = document.getElementById("askIn"), fab = document.getElementById("askFab"), started = false, t1, t2;

    function add(text, who) {
      var d = document.createElement("div"); d.className = "msg " + who; d.textContent = text;
      log.appendChild(d); log.scrollTop = log.scrollHeight;
    }
    function openAsk() {
      clearTimeout(t1); clearTimeout(t2); nudge.hidden = true;
      panel.hidden = false; fab.setAttribute("aria-expanded", "true");
      if (!started) { started = true; add("Hi! I'm Ashrar's assistant. Ask about his skills, projects or experience, or tell me where to go, like \"go summary\".", "bot"); }
      input.focus({ preventScroll: true });
    }
    function closeAsk() { panel.hidden = true; fab.setAttribute("aria-expanded", "false"); }
    function send(q) {
      q = q.trim(); if (!q) return;
      if (/^(cls|clear|clean)$/.test(normalize(q))) { log.textContent = ""; return; }
      add(q, "me");
      var res = answer(q);
      setTimeout(function () { add(res, "bot"); if (/^Opening/.test(res)) setTimeout(closeAsk, 1000); }, reduce ? 0 : 260);
    }

    fab.addEventListener("click", function () { if (panel.hidden) openAsk(); else closeAsk(); });
    document.getElementById("askClose").addEventListener("click", function () { closeAsk(); fab.focus(); });
    wrap.querySelector(".nx").addEventListener("click", function () { nudge.hidden = true; clearTimeout(t2); });
    wrap.addEventListener("click", function (e) { var b = e.target.closest("[data-q]"); if (b) { openAsk(); send(b.dataset.q); } });
    document.getElementById("askForm").addEventListener("submit", function (e) { e.preventDefault(); var v = input.value; input.value = ""; send(v); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { closeAsk(); fab.focus(); } });

    t1 = setTimeout(function () {
      if (!panel.hidden) return;
      nudge.hidden = false;
      t2 = setTimeout(function () { nudge.hidden = true; }, 14000);
    }, 2500);
  }

  /* ---------- background glow that follows the cursor ---------- */
  function buildFx() {
    var cv = document.createElement("canvas");
    cv.className = "dot-fx"; cv.setAttribute("aria-hidden", "true");
    document.body.insertBefore(cv, app);
    var g = cv.getContext("2d"), w = 0, h = 0, tx = -999, ty = -999, x = -999, y = -999, raf = 0, rgb = "127,216,200";

    function readColor() { rgb = getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim() || rgb; }
    function redraw() { if (!raf) raf = requestAnimationFrame(draw); }
    function draw() {
      raf = 0;
      var k = reduce ? 1 : 0.2;
      x += (tx - x) * k; y += (ty - y) * k;
      g.clearRect(0, 0, w, h);
      var base = "rgba(" + rgb + ",";
      g.fillStyle = base + ".12)";
      g.beginPath();
      for (var i = 12; i < w; i += 24) for (var j = 12; j < h; j += 24) { g.moveTo(i + 1.2, j); g.arc(i, j, 1.2, 0, 6.2832); }
      g.fill();
      for (var a = Math.max(12, Math.floor((x - 130) / 24) * 24 + 12); a < x + 130 && a < w; a += 24) {
        for (var b = Math.max(12, Math.floor((y - 130) / 24) * 24 + 12); b < y + 130 && b < h; b += 24) {
          var dx = x - a, dy = y - b, d = Math.hypot(dx, dy) || 1, f = 1 - d / 130;
          if (f <= 0) continue;
          var pull = reduce ? 0 : Math.min(f * 14, d);
          g.fillStyle = base + (0.12 + f * 0.75) + ")";
          g.beginPath();
          g.arc(a + dx / d * pull, b + dy / d * pull, 1.2 + f * 1.5, 0, 6.2832);
          g.fill();
        }
      }
      if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) redraw();
    }
    function size() {
      var r = window.devicePixelRatio || 1;
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * r; cv.height = h * r;
      g.setTransform(r, 0, 0, r, 0, 0);
      redraw();
    }
    window.addEventListener("resize", size);
    new MutationObserver(function () { readColor(); redraw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
    readColor();
    size();
    if (!fine) return;
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      tx = e.clientX; ty = e.clientY;
      if (x === -999) { x = tx; y = ty; }
      redraw();
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", function () { tx = ty = x = y = -999; redraw(); });
  }

  /* ---------- 3D arrow cursor: extruded, shaded, tilts with movement ---------- */
  var QUAD = "M4 4 L27 11.5 L16.2 16.2 L11.5 27Z";
  function arrowSvg(kind) {
    var open = '<svg viewBox="0 0 32 32" width="32" height="32" style="display:block" aria-hidden="true">';
    if (kind === "dark") return open + '<path d="' + QUAD + '" style="fill:rgb(var(--c3-dark));stroke:rgb(var(--c3-dark))" stroke-width="3" stroke-linejoin="round"/></svg>';
    if (kind === "shadow") return open + '<path d="' + QUAD + '" fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round"/></svg>';
    return open + '<defs><linearGradient id="c3a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:rgb(var(--c3-hi))"/><stop offset="1" style="stop-color:rgb(var(--c3-mid))"/></linearGradient>' +
      '<linearGradient id="c3b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:rgb(var(--c3-mid))"/><stop offset="1" style="stop-color:rgb(var(--c3-lo))"/></linearGradient></defs>' +
      '<path d="' + QUAD + '" style="fill:rgb(var(--c3-mid));stroke:rgb(var(--c3-hi))" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M4 4 L27 11.5 L16.2 16.2Z" fill="url(#c3a)"/><path d="M4 4 L16.2 16.2 L11.5 27Z" fill="url(#c3b)"/>' +
      '<path d="M4.5 4.4 L26.2 11.4" stroke="#fff" stroke-opacity=".65" stroke-width=".9" stroke-linecap="round" fill="none"/></svg>';
  }

  function buildCursor() {
    if (!fine) return;
    var root = document.documentElement;
    var c3 = document.createElement("div");
    c3.className = "c3"; c3.setAttribute("aria-hidden", "true");
    c3.style.cssText = "position:fixed;left:0;top:0;width:32px;height:32px;pointer-events:none;z-index:9999;display:none;perspective:220px;perspective-origin:3px 3px";
    var layers = "";
    for (var z = 4; z >= 1; z--) layers += '<div style="position:absolute;left:0;top:0;transform:translateZ(-' + z + 'px)">' + arrowSvg("dark") + "</div>";
    c3.innerHTML = '<div class="c3-ring"></div>' +
      '<div class="c3-shadow" style="position:absolute;left:0;top:0">' + arrowSvg("shadow") + "</div>" +
      '<div class="c3-body" style="position:absolute;left:0;top:0;width:32px;height:32px;transform-style:preserve-3d;transform-origin:3px 3px">' +
      layers + '<div style="position:absolute;left:0;top:0">' + arrowSvg("front") + "</div></div>";
    document.body.appendChild(c3);

    var body = c3.querySelector(".c3-body"), shadow = c3.querySelector(".c3-shadow");
    var x = 0, y = 0, px = 0, py = 0, vx = 0, vy = 0, rx = 0, ry = 0, raf = 0, first = true;
    var CLICK = "a,button,[role=button],[role=option],summary,label,.proj,.sw,.qbtn,.pal li";
    function clamp(v, m) { return Math.max(-m, Math.min(m, v)); }

    function loop() {
      var tvx = x - px, tvy = y - py; px = x; py = y;
      vx += (tvx - vx) * 0.25; vy += (tvy - vy) * 0.25;
      var tY = reduce ? 0 : clamp(vx * 1.6, 38), tX = reduce ? 0 : clamp(-vy * 1.6, 38);
      ry += (tY - ry) * 0.2; rx += (tX - rx) * 0.2;
      body.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      shadow.style.transform = "translate(" + (5 + ry * 0.25).toFixed(2) + "px," + (8 - rx * 0.25).toFixed(2) + "px)";
      if (Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05 || Math.abs(rx) > 0.2 || Math.abs(ry) > 0.2) raf = requestAnimationFrame(loop);
      else { raf = 0; body.style.transform = ""; shadow.style.transform = "translate(5px,8px)"; }
    }
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      x = e.clientX; y = e.clientY;
      if (first) { first = false; px = x; py = y; c3.style.display = "block"; root.classList.add("c3on"); }
      c3.style.transform = "translate3d(" + (x - 3) + "px," + (y - 3) + "px,0)";
      var t = e.target;
      c3.classList.add("on");
      c3.classList.toggle("txt", !!(t.closest && t.closest("input,textarea")));
      c3.classList.toggle("hov", !!(t.closest && t.closest(CLICK)));
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener("pointerdown", function () { c3.classList.add("down"); });
    document.addEventListener("pointerup", function () { c3.classList.remove("down"); });
    root.addEventListener("mouseleave", function () { c3.classList.remove("on"); });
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
  buildAsk();
  buildFx();
  buildCursor();
  if (isIndex) {
    window.addEventListener("hashchange", render);
    render();
  } else {
    var act = document.body.dataset.active || "projects";
    setActive(act, document.body.dataset.slug || act);
    enter();
  }
})();
