// Tanzilya's Block World — language switching and project chest rendering.
// Iteration 1: full trilingual rendering. Chest opening and exploration
// progress are planned for iteration 2.

(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
  var currentLang = "en";
  var SECTIONS = ["intro","education","subjects","activities","projects","plans","contact","privacy"];
  var visited = [];
  var DEFAULT_LANG = "en";

  function detectLang() {
    var stored = null;
    try {
      stored = window.localStorage.getItem("tbw-lang");
    } catch (e) {
      stored = null;
    }
    if (stored && LANGS.indexOf(stored) !== -1) {
      return stored;
    }
    return DEFAULT_LANG;
  }

  function persistLang(lang) {
    try {
      window.localStorage.setItem("tbw-lang", lang);
    } catch (e) {
      /* storage unavailable; the site stays usable without persistence */
    }
  }

  function lookup(dict, path) {
    var parts = path.split(".");
    var node = dict;
    for (var i = 0; i < parts.length; i++) {
      if (node == null) {
        return undefined;
      }
      node = node[parts[i]];
    }
    return node;
  }

  function setAria(el, value) {
    el.setAttribute("aria-label", value);
  }

  // Renders one chest card; called per language so content switches cleanly.
  function buildChest(project, labels) {
    var card = document.createElement("article");
    card.className = "chest-card";

    var art = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    art.setAttribute("viewBox", "0 0 84 60");
    art.setAttribute("class", "chest-art");
    art.setAttribute("role", "img");
    art.setAttribute("aria-hidden", "true");
    var base = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    base.setAttribute("x", "8");
    base.setAttribute("y", "24");
    base.setAttribute("width", "68");
    base.setAttribute("height", "30");
    base.setAttribute("fill", "#62482D");
    base.setAttribute("stroke", "#14251B");
    base.setAttribute("stroke-width", "3");
    var lid = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    lid.setAttribute("x", "8");
    lid.setAttribute("y", "14");
    lid.setAttribute("width", "68");
    lid.setAttribute("height", "14");
    lid.setAttribute("fill", "#62482D");
    lid.setAttribute("stroke", "#3a2c1a");
    lid.setAttribute("stroke-width", "3");
    var lock = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    lock.setAttribute("x", "37");
    lock.setAttribute("y", "22");
    lock.setAttribute("width", "10");
    lock.setAttribute("height", "12");
    lock.setAttribute("fill", "#B39B55");
    lock.setAttribute("stroke", "#3a2c1a");
    lock.setAttribute("stroke-width", "2");
    lid.setAttribute("class", "chest-lid");
    art.appendChild(base);
    art.appendChild(lid);
    art.appendChild(lock);
    var detail=document.createElementNS("http://www.w3.org/2000/svg","g");
    detail.innerHTML='<path d="M10 34H74M10 45H74" stroke="#a17a47" stroke-width="2"/><path d="M12 28V52H20V28M64 28V52H72V28" fill="#3c403a" stroke="#232821" stroke-width="2"/><path d="M23 39H36M49 49H60" stroke="#c29a61" stroke-width="2"/><path d="M40 26H44V30H40Z" fill="#24271c"/>';
    art.appendChild(detail);
    card.appendChild(art);

    var name = document.createElement("h3");
    name.textContent = project.name;
    card.appendChild(name);

    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "btn";
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = UI[currentLang].open;
    card.appendChild(toggle);
    var body = document.createElement("div");
    body.className = "chest-body";
    var bodyId = "chest-" + project.slug;
    body.id = bodyId;
    toggle.setAttribute("aria-controls", bodyId);
    var shot = document.createElement("img");
    shot.alt = project.name;
    shot.loading = "lazy";
    shot.src = "assets/placeholders/photo.svg";
    var real = new Image();
    real.onload = function () { shot.src = real.src; };
    real.src = "assets/projects/" + project.slug + ".jpg";
    var photoButton = document.createElement("button");
    photoButton.type="button"; photoButton.className="project-photo";
    photoButton.setAttribute("aria-label", EXTRA[currentLang].photo+" — "+project.name);
    photoButton.appendChild(shot); body.appendChild(photoButton);
    photoButton.onclick=function(){Adventure.photo([{src:shot.src,alt:shot.alt}],0);};
    body.inert=true;
    toggle.addEventListener("click", function () {
      var o = card.classList.toggle("open");
      body.inert=!o;
      toggle.setAttribute("aria-expanded", o ? "true" : "false");
      toggle.textContent = UI[currentLang][o ? "close" : "open"];
      if (o) { unlock("chest-" + project.slug); }
    });
    art.addEventListener("click", function () { toggle.click(); });

    var type = document.createElement("p");
    type.className = "chest-type";
    type.textContent = project.type;
    body.appendChild(type);

    var desc = document.createElement("p");
    desc.className = "chest-desc";
    desc.textContent = project.desc;
    body.appendChild(desc);

    if (project.role) {
      var role = document.createElement("p");
      role.className = "chest-role";
      role.textContent = project.role;
      body.appendChild(role);
    }

    if (project.link && project.linkLabel) {
      var a = document.createElement("a");
      a.className = "btn";
      a.href = project.link;
      a.rel = "noopener";
      a.textContent = project.linkLabel;
      body.appendChild(a);
    }
    card.appendChild(body);
    return card;
  }

  function apply(lang) {
    var dict = T[lang];
    if (!dict) {
      return;
    }

    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = dict.meta.title;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", dict.meta.description);
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var value = lookup(dict, nodes[i].getAttribute("data-i18n"));
      if (typeof value === "string") {
        nodes[i].textContent = value;
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var j = 0; j < ariaNodes.length; j++) {
      var ariaValue = lookup(dict, ariaNodes[j].getAttribute("data-i18n-aria"));
      if (typeof ariaValue === "string") {
        setAria(ariaNodes[j], ariaValue);
      }
    }

    var imgNodes = document.querySelectorAll("[data-i18n-img]");
    for (var k = 0; k < imgNodes.length; k++) {
      var imgValue = lookup(dict, imgNodes[k].getAttribute("data-i18n-img"));
      if (typeof imgValue === "string") {
        setAria(imgNodes[k], imgValue);
      }
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var q = 0; q < altNodes.length; q++) {
      var altValue = lookup(dict, altNodes[q].getAttribute("data-i18n-alt"));
      if (typeof altValue === "string") { altNodes[q].setAttribute("alt", altValue); }
    }

    var listNodes = document.querySelectorAll("[data-i18n-list]");
    for (var m = 0; m < listNodes.length; m++) {
      var el = listNodes[m];
      var items = lookup(dict, el.getAttribute("data-i18n-list"));
      if (Array.isArray(items)) {
        el.textContent = "";
        for (var n = 0; n < items.length; n++) {
          var li = document.createElement("li");
          li.textContent = items[n];
          el.appendChild(li);
        }
      }
    }

    var grid = document.getElementById("chest-grid");
    if (grid) {
      grid.textContent = "";
      var projects = lookup(dict, "sections.projects.items");
      if (Array.isArray(projects)) {
        for (var p = 0; p < projects.length; p++) {
          projects[p].slug = ["litbook","smart-campus","pawmatch","university-system","diabetes-prediction"][p];
          grid.appendChild(buildChest(projects[p], dict.sections.projects));
        }
      }
    }

    Adventure.render(lang); Adventure.progress(visited);
    var buttons = document.querySelectorAll(".lang-btn");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute(
        "aria-pressed",
        buttons[b].getAttribute("data-lang") === lang ? "true" : "false"
      );
    }
  }

  function store(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* in-memory only */ } }
  function load(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  var unlocked = {};
  function toast(msg) {
    var r = document.getElementById("toast");
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    r.appendChild(t);
    setTimeout(function () { t.remove(); }, 3500);
  }
  function unlock(id) {
    if (unlocked[id]) { return; }
    unlocked[id] = true;
    toast(UI[currentLang].ach + ": " + (T[currentLang].sections.projects.items.find(p=>"chest-"+p.slug===id)?.name || id));
  }
  function renderProgress() {
    var pct = Math.round(visited.length / SECTIONS.length * 100);
    document.getElementById("prog-fill").style.width = pct + "%";
    document.getElementById("prog").setAttribute("aria-valuenow", String(pct));
    document.getElementById("prog").setAttribute("aria-label", UI[currentLang].prog + " " + pct + "%");
    document.getElementById("prog-pct").textContent = pct + "%";
    document.getElementById("prog-label").textContent = UI[currentLang].prog; Adventure.progress(visited);
  }
  function markVisited(id) {
    if (SECTIONS.indexOf(id) === -1 || visited.indexOf(id) !== -1) { return; }
    visited.push(id);
    store("tbw-visited", JSON.stringify(visited));
    renderProgress();
    if (visited.length === SECTIONS.length) { toast(UI[currentLang].all); }
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    store("tbw-theme", t);
    var b = document.getElementById("theme-btn");
    b.setAttribute("aria-pressed", t === "night" ? "true" : "false");
    b.setAttribute("aria-label", UI[currentLang].theme);
    b.textContent = t === "night" ? UI[currentLang].night : UI[currentLang].day;
  }
  function runIntro() {
    var box = document.getElementById("world-intro");
    var msg = document.getElementById("intro-msg");
    var segs = box.querySelectorAll(".seg-bar i");
    var skip = document.getElementById("intro-skip");
    skip.textContent = UI[currentLang].skip;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var step = 0, timer;
    function end() { clearInterval(timer); box.classList.add("done"); }
    skip.addEventListener("click", end);
    if (reduce) { end(); return; }
    function tick() {
      msg.textContent = UI[currentLang].intro[step];
      for (var s = 0; s <= step; s++) { segs[s].className = "on"; }
      step++;
      if (step >= segs.length) { clearInterval(timer); setTimeout(end, 250); }
    }
    tick();
    timer = setInterval(tick, 250);
    setTimeout(end, 1800);
  }
  function setupExplore() {
    try { visited = JSON.parse(load("tbw-visited") || "[]").filter(function (x) { return SECTIONS.indexOf(x) !== -1; }); } catch (e) { visited = []; }
    renderProgress();
    var secs = document.querySelectorAll("[data-section]");
    visited = [...new Set(visited)];
    document.addEventListener("click", function(e){var a=e.target.closest('a[href^="#"]');if(a){var target=document.getElementById(a.hash.slice(1));var sec=target?.closest("[data-section]");if(sec)markVisited(sec.dataset.section);}});
    function visible(){secs.forEach(function(s){var r=s.getBoundingClientRect();var top=document.getElementById("site-header").getBoundingClientRect().bottom;if(r.bottom>top && r.top<window.innerHeight && Math.min(r.bottom,window.innerHeight)-Math.max(r.top,top)>20)markVisited(s.dataset.section);});}
    window.addEventListener("scroll",visible,{passive:true});window.addEventListener("resize",visible);visible();
    if (!("IntersectionObserver" in window)) { return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { markVisited(e.target.getAttribute("data-section")); } });
    }, { threshold: 0 });
    secs.forEach(function (s) { io.observe(s); });
  }

  function init() {
    var menuBtn = document.getElementById("menu-btn");
    var nav = document.getElementById("site-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.addEventListener("click", function (event) {
        if (event.target && event.target.closest("a")) {
          nav.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    var buttons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        var lang = event.currentTarget.getAttribute("data-lang");
        if (LANGS.indexOf(lang) !== -1) {
          apply(lang);
          persistLang(lang);
          setTheme(document.documentElement.getAttribute("data-theme") || "day");
          renderProgress();
        }
      });
    }

    apply(detectLang());
    var tb = document.getElementById("theme-btn");
    setTheme(load("tbw-theme") === "night" ? "night" : "day");
    tb.addEventListener("click", function () {
      setTheme(document.documentElement.getAttribute("data-theme") === "night" ? "day" : "night");
    });
    setupExplore();
    runIntro();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

// ---------------------------------------------------------------------------
// Spawn Point scene: procedural voxel forest (original artwork, seeded, static).
// Every tree, trunk, ground block, cloud, star and firefly is generated here
// from simple squares; colours come from CSS classes so day/night can switch.
// ---------------------------------------------------------------------------
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var seed = 11;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function sq(acc, cls, x, y, w, h) {
    acc[cls] = (acc[cls] || "") + "M" + Math.round(x) + " " + Math.round(y) + "h" + Math.round(w) + "v" + Math.round(h) + "h-" + Math.round(w) + "z";
  }
  function layer(svg, name, opacity) {
    var g = document.createElementNS(NS, "g");
    g.setAttribute("class", "layer " + name);
    if (opacity) { g.setAttribute("opacity", opacity); }
    svg.appendChild(g);
    return g;
  }
  function flush(g, acc) {
    Object.keys(acc).forEach(function (cls) {
      var p = document.createElementNS(NS, "path");
      p.setAttribute("class", cls);
      p.setAttribute("d", acc[cls]);
      g.appendChild(p);
    });
  }
  var LEAF = ["f0", "f1", "f2", "f3", "f4", "f5"];
  var BARK = ["b0", "b1", "b2", "b3"];

  // Leaf canopy made of chunky blocks with pixel speckles and dark block edges.
  function canopy(acc, cx, cy, rw, rh, c, hang) {
    for (var gy = -rh; gy <= rh; gy += c) {
      for (var gx = -rw; gx <= rw; gx += c) {
        var n = (gx * gx) / (rw * rw) + (gy * gy) / (rh * rh) + (rnd() - 0.5) * 0.45;
        if (hang && gy > rh * 0.35 && rnd() < 0.35) { n -= 0.35; }
        if (n > 1) { continue; }
        var light = -(gx / rw) * 0.45 - (gy / rh) * 0.7;
        var i = clamp(Math.floor((light + 1) / 2 * 5.2 + (rnd() - 0.5) * 1.8), 0, 4);
        var x = cx + gx, y = cy + gy;
        sq(acc, LEAF[i], x, y, c, c);
        var s = c / 4;
        for (var k = 0; k < 5; k++) {
          sq(acc, LEAF[clamp(i + (rnd() < 0.5 ? -1 : 1) * (rnd() < 0.2 ? 2 : 1), 0, 5)], x + Math.floor(rnd() * 4) * s, y + Math.floor(rnd() * 4) * s, s, s);
        }
        sq(acc, "f0", x, y + c - s / 2, c, s / 2);
        sq(acc, "f0", x + c - s / 2, y, s / 2, c);
      }
    }
  }

  // Bark trunk with lit left face, shaded right face, vertical grain and roots.
  function trunk(acc, x, y0, y1, w, c) {
    var cols = Math.round(w / c);
    for (var gy = y0; gy < y1; gy += c) {
      for (var i = 0; i < cols; i++) {
        var base = clamp(Math.round(3 - (i / (cols - 1 || 1)) * 3 + (rnd() - 0.5) * 1.4), 0, 3);
        sq(acc, BARK[base], x + i * c, gy, c, c);
        if (rnd() < 0.55) { sq(acc, BARK[clamp(base + (rnd() < 0.5 ? -1 : 1), 0, 3)], x + i * c + rnd() * c * 0.5, gy, c / 3, c * (1 + rnd())); }
      }
    }
    sq(acc, "b0", x + w - c * 0.4, y0, c * 0.4, y1 - y0);
    sq(acc, "b0", x - c, y1 - c * 2, c, c * 2);
    sq(acc, "b1", x + w, y1 - c * 2, c, c * 2);
    sq(acc, "b0", x - c * 2, y1 - c, c, c);
    sq(acc, "b1", x + w + c, y1 - c, c, c);
  }

  function ground(svg) {
    var g = layer(svg, "ground");
    var acc = {};
    var y = 560, row = 0;
    while (y < 930) {
      var s = 22 * (1 + row * 0.5);
      var th = s * 0.5, fh = s * 0.62;
      var px = 800 + Math.sin(row * 0.85 + 0.6) * (60 + row * 34);
      var pw = s * (1.4 + row * 0.16);
      var step = 0;
      for (var x = -s; x < 1620; x += s) {
        step = clamp(step + (rnd() < 0.3 ? (rnd() < 0.5 ? -1 : 1) : 0), -1, 1);
        var cx = x + s / 2, off = step * s * 0.18;
        var onPath = Math.abs(cx - px) < pw / 2;
        var yy = y + off + (onPath ? th * 0.55 : 0);
        if (onPath) {
          sq(acc, pick(["p0", "p1"]), x, yy, s, th + fh * 0.4);
          for (var k = 0; k < 3; k++) { sq(acc, "d1", x + rnd() * s * 0.8, yy + rnd() * th, s * 0.18, s * 0.12); }
          continue;
        }
        sq(acc, pick(["g1", "g1", "g2", "g0"]), x, yy, s, th);
        sq(acc, "g3", x, yy, s, Math.max(2, th * 0.14));
        for (var j = 0; j < 4; j++) { sq(acc, pick(["g0", "g3", "g2"]), x + Math.floor(rnd() * 5) * s / 5, yy + Math.floor(rnd() * 3) * th / 3, s / 5, th / 4); }
        sq(acc, pick(["d0", "d1"]), x, yy + th, s, fh);
        for (var m = 0; m < 5; m++) { sq(acc, pick(["d2", "d0", "d1"]), x + Math.floor(rnd() * 5) * s / 5, yy + th + Math.floor(rnd() * 3) * fh / 3, s / 5, fh / 4); }
        sq(acc, "d0", x + s - Math.max(2, s * 0.08), yy + th, Math.max(2, s * 0.08), fh);
        sq(acc, "g0", x, yy + th - 2, s, 3);
        if (rnd() < 0.2) {
          var bx = x + rnd() * s * 0.7;
          sq(acc, "g3", bx, yy - s * 0.22, s * 0.07, s * 0.22);
          sq(acc, "g2", bx + s * 0.1, yy - s * 0.3, s * 0.07, s * 0.3);
        }
        if (rnd() < 0.09) {
          var fx = x + rnd() * s * 0.6, fcl = pick(["fl1", "fl2", "fl3"]);
          sq(acc, "g3", fx + s * 0.05, yy - s * 0.2, s * 0.07, s * 0.2);
          sq(acc, fcl, fx, yy - s * 0.38, s * 0.18, s * 0.18);
        }
      }
      y += th + fh * 0.5;
      row++;
    }
    flush(g, acc);
  }

  function lamp(svg, x, y, k) {
    var g = document.createElementNS(NS, "g");
    g.setAttribute("class", "lamp");
    g.setAttribute("transform", "translate(" + x + " " + y + ") scale(" + k + ")");
    g.innerHTML = '<circle class="glow" r="150" cy="-70"/><rect class="b2" x="-4" y="-60" width="8" height="60"/><rect class="b0" x="-4" y="-60" width="3" height="60"/><rect class="b1" x="-18" y="-100" width="36" height="6"/><rect class="b0" x="-14" y="-94" width="4" height="34"/><rect class="b0" x="10" y="-94" width="4" height="34"/><rect class="flame" x="-10" y="-94" width="20" height="30"/><rect class="b1" x="-18" y="-64" width="36" height="6"/><rect class="spark" x="-3" y="-86" width="6" height="12"/>';
    svg.appendChild(g);
  }

  function buildForest() {
    var svg = document.getElementById("forest-svg");
    if (!svg || svg.firstChild) { return; }
    svg.innerHTML = '<defs><radialGradient id="lampglow"><stop offset="0" stop-color="#f3dd9a" stop-opacity=".55"/><stop offset="1" stop-color="#f3dd9a" stop-opacity="0"/></radialGradient></defs>';
    var acc, g, i;
    // far fog layer
    g = layer(svg, "far", "0.5"); acc = {};
    for (i = 0; i < 17; i++) {
      var fx = i * 100 + rnd() * 50;
      trunk(acc, fx, 190 + rnd() * 60, 600, 32, 16);
      canopy(acc, fx + 16, 200 + rnd() * 40, 110 + rnd() * 40, 46, 16, true);
    }
    flush(g, acc);
    // mid layer
    g = layer(svg, "mid", "0.82"); acc = {};
    [130, 400, 1090, 1330, 1560].forEach(function (mx) {
      var x0 = mx + (rnd() - 0.5) * 90;
      trunk(acc, x0, 150 + rnd() * 60, 640, 52, 13);
      canopy(acc, x0 + 26, 150 + rnd() * 50, 150 + rnd() * 40, 70, 22, true);
    });
    flush(g, acc);
    ground(svg);
    // near giants framing the scene
    g = layer(svg, "near"); acc = {};
    trunk(acc, 10, -40, 700, 120, 24);
    trunk(acc, 1450, -40, 720, 130, 26);
    trunk(acc, 1160, 110, 690, 66, 22);
    canopy(acc, 110, 10, 330, 170, 30, true);
    canopy(acc, 1480, 0, 360, 160, 30, true);
    canopy(acc, 1190, 110, 130, 60, 26, true);
    flush(g, acc);
    lamp(svg, 330, 800, 1.5);
    lamp(svg, 1250, 760, 1.2);
    lamp(svg, 640, 650, 0.75);
  }

  function pixelCloud(w) {
    var u = 12, rows = [[3, 5], [1, 9], [0, 12], [1, 10], [3, 6]];
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 " + 12 * u + " " + rows.length * u);
    s.setAttribute("width", w);
    s.setAttribute("shape-rendering", "crispEdges");
    s.setAttribute("class", "cloud");
    var d = "", sh = "";
    rows.forEach(function (r, i) { (i < 4 ? (d += "M" + r[0] * u + " " + i * u + "h" + r[1] * u + "v" + u + "h-" + r[1] * u + "z") : (sh += "M" + r[0] * u + " " + i * u + "h" + r[1] * u + "v" + u + "h-" + r[1] * u + "z")); });
    s.innerHTML = '<path class="cl1" d="' + d + '"/><path class="cl2" d="' + sh + '"/>';
    return s;
  }

  function buildSky() {
    var cl = document.getElementById("clouds"), st = document.getElementById("stars"), fl = document.getElementById("flies"), i, e;
    if (cl && !cl.firstChild) {
      for (i = 0; i < 5; i++) {
        e = document.createElement("div");
        e.className = "cloud-wrap";
        e.style.top = (4 + i * 6 + rnd() * 4) + "%";
        e.style.animationDuration = (110 + i * 28) + "s";
        e.style.animationDelay = (-i * 31) + "s";
        e.appendChild(pixelCloud(90 + Math.round(rnd() * 110)));
        cl.appendChild(e);
      }
    }
    if (st && !st.firstChild) {
      for (i = 0; i < 70; i++) {
        e = document.createElement("i");
        var z = rnd() < 0.2 ? 5 : 3;
        e.style.cssText = "left:" + (rnd() * 100) + "%;top:" + (rnd() * 55) + "%;width:" + z + "px;height:" + z + "px;animation-delay:" + (-rnd() * 6) + "s";
        st.appendChild(e);
      }
    }
    if (fl && !fl.firstChild) {
      for (i = 0; i < 22; i++) {
        e = document.createElement("b");
        e.style.cssText = "left:" + (rnd() * 100) + "%;top:" + (38 + rnd() * 56) + "%;--dx:" + Math.round((rnd() - 0.5) * 90) + "px;--dy:" + Math.round((rnd() - 0.5) * 60) + "px;animation-duration:" + (7 + rnd() * 9) + "s,"+ (2 + rnd() * 3) + "s;animation-delay:" + (-rnd() * 9) + "s";
        fl.appendChild(e);
      }
    }
  }

  function run() { buildForest(); buildSky(); }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", run); } else { run(); }
})();
