// Tanzilya's Block World — language switching and project chest rendering.
// Iteration 1: full trilingual rendering. Chest opening and exploration
// progress are planned for iteration 2.

(function () {
  "use strict";

  var LANGS = ["kk", "ru", "en"];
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
    art.setAttribute("aria-label", project.name + " chest");
    var base = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    base.setAttribute("x", "8");
    base.setAttribute("y", "24");
    base.setAttribute("width", "68");
    base.setAttribute("height", "30");
    base.setAttribute("fill", "#a9713d");
    base.setAttribute("stroke", "#3a2c1a");
    base.setAttribute("stroke-width", "3");
    var lid = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    lid.setAttribute("x", "8");
    lid.setAttribute("y", "14");
    lid.setAttribute("width", "68");
    lid.setAttribute("height", "14");
    lid.setAttribute("fill", "#c98f55");
    lid.setAttribute("stroke", "#3a2c1a");
    lid.setAttribute("stroke-width", "3");
    var lock = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    lock.setAttribute("x", "37");
    lock.setAttribute("y", "22");
    lock.setAttribute("width", "10");
    lock.setAttribute("height", "12");
    lock.setAttribute("fill", "#ffe28a");
    lock.setAttribute("stroke", "#3a2c1a");
    lock.setAttribute("stroke-width", "2");
    art.appendChild(base);
    art.appendChild(lid);
    art.appendChild(lock);
    card.appendChild(art);

    var name = document.createElement("h3");
    name.textContent = project.name;
    card.appendChild(name);

    var type = document.createElement("p");
    type.className = "chest-type";
    type.textContent = project.type;
    card.appendChild(type);

    var desc = document.createElement("p");
    desc.className = "chest-desc";
    desc.textContent = project.desc;
    card.appendChild(desc);

    if (project.role) {
      var role = document.createElement("p");
      role.className = "chest-role";
      role.textContent = project.role;
      card.appendChild(role);
    }

    if (project.link && project.linkLabel) {
      var a = document.createElement("a");
      a.className = "btn";
      a.href = project.link;
      a.rel = "noopener";
      a.textContent = project.linkLabel;
      card.appendChild(a);
    }

    return card;
  }

  function apply(lang) {
    var dict = T[lang];
    if (!dict) {
      return;
    }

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
          grid.appendChild(buildChest(projects[p], dict.sections.projects));
        }
      }
    }

    var buttons = document.querySelectorAll(".lang-btn");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].setAttribute(
        "aria-pressed",
        buttons[b].getAttribute("data-lang") === lang ? "true" : "false"
      );
    }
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
        }
      });
    }

    apply(detectLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
