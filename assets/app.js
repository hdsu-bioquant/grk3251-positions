/* RTG 3251 recruitment site – no dependencies, no network requests, no storage. */
(function () {
  "use strict";

  var G = window.GRK;
  if (!G) { return; }

  /* ---------- tiny DOM helper (text is always set via textContent → no HTML injection) ---------- */
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") n.className = attrs[k];
        else if (k === "text") n.textContent = attrs[k];
        else n.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  /* ---------- helpers ---------- */
  function refCode(project, pos) { return project.code + "-" + pos.role; }

  function isClosed() {
    if (!G.site.deadlineISO) return false;
    var end = new Date(G.site.deadlineISO + "T23:59:59");
    return !isNaN(end) && new Date() > end;
  }

  /* ---------- tabs ---------- */
  var tabs = [{ id: "overview", label: "Overview" }]
    .concat(G.projects.map(function (p) { return { id: p.id, label: p.code, sub: p.name, hue: p.hue }; }))
    .concat([{ id: "apply", label: "How to apply", cta: true }]);

  var tablist = document.getElementById("tablist");
  var tabEls = {};
  tabs.forEach(function (t) {
    var b = el("button", {
      role: "tab", id: "tab-" + t.id, type: "button",
      "aria-controls": "panel-" + t.id, "aria-selected": "false", tabindex: "-1",
      "data-id": t.id, class: "tab" + (t.hue ? " " + t.hue : "") + (t.cta ? " tab-cta" : "")
    });
    b.appendChild(el("span", { class: "tab-main", text: t.label }));
    if (t.sub) b.appendChild(el("span", { class: "tab-sub", text: t.sub }));
    tablist.appendChild(b);
    tabEls[t.id] = b;
  });

  function show(id, focusPanel) {
    if (!tabEls[id]) id = "overview";
    tabs.forEach(function (t) {
      var sel = t.id === id;
      tabEls[t.id].setAttribute("aria-selected", sel ? "true" : "false");
      tabEls[t.id].tabIndex = sel ? 0 : -1;
      var panel = document.getElementById("panel-" + t.id);
      if (panel) panel.hidden = !sel;
    });
    var active = tabEls[id];
    if (active && active.scrollIntoView) {
      try { active.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) { /* ignore */ }
    }
    var proj = G.projects.filter(function (p) { return p.id === id; })[0];
    document.title = (proj ? proj.code + " " + proj.name + " – " : id === "apply" ? "How to apply – " : "") +
      "From Omics to Mechanisms – RTG 3251";
    if (focusPanel) {
      window.scrollTo(0, 0);
      document.getElementById("main").focus({ preventScroll: true });
    }
  }

  function go(id) {
    if (location.hash !== "#" + id) { location.hash = id; } else { show(id, true); }
  }

  tablist.addEventListener("click", function (e) {
    var b = e.target.closest("[role=tab]");
    if (b) go(b.getAttribute("data-id"));
  });
  tablist.addEventListener("keydown", function (e) {
    var ids = tabs.map(function (t) { return t.id; });
    var cur = ids.indexOf(document.activeElement && document.activeElement.getAttribute("data-id"));
    if (cur < 0) return;
    var next = null;
    if (e.key === "ArrowRight") next = (cur + 1) % ids.length;
    else if (e.key === "ArrowLeft") next = (cur - 1 + ids.length) % ids.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = ids.length - 1;
    if (next !== null) { e.preventDefault(); tabEls[ids[next]].focus(); go(ids[next]); }
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-nav]");
    if (a) { e.preventDefault(); go(a.getAttribute("data-nav")); }
  });
  window.addEventListener("hashchange", function () { show(location.hash.slice(1), true); });

  /* ---------- burger menu (top left) and footer navigation ---------- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  function setMenu(open) {
    menu.hidden = !open;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  }
  burger.addEventListener("click", function () { setMenu(menu.hidden); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false); burger.focus(); }
  });
  window.addEventListener("hashchange", function () { setMenu(false); });
  document.addEventListener("click", function (e) {
    if (e.target.closest("#menu a")) setMenu(false);
  });
  ["menu-list", "foot-nav"].forEach(function (id) {
    var ul = document.getElementById(id);
    tabs.forEach(function (t) {
      var label = t.sub ? t.label + " – " + t.sub : t.label;
      ul.appendChild(el("li", null, [el("a", { href: "#" + t.id, "data-nav": t.id, text: label })]));
    });
  });

  /* ---------- overview: project cards, spokespersons, deadline ---------- */
  var cards = document.getElementById("project-cards");
  G.projects.forEach(function (p) {
    var a = el("a", { class: "pcard " + p.hue, href: "#" + p.id, "data-nav": p.id }, [
      el("span", { class: "pcard-code", text: p.code }),
      el("h3", { text: p.name }),
      el("p", { class: "pcard-title", text: p.title }),
      el("p", { class: "pcard-sys", text: p.system }),
      el("span", { class: "pcard-more", text: "3 positions →" })
    ]);
    cards.appendChild(a);
  });

  var spokes = document.getElementById("spokes");
  G.spokespersons.forEach(function (s) {
    spokes.appendChild(el("article", { class: "card person" }, [
      avatar(s.name),
      el("div", null, [
        el("h3", { text: s.title + " " + s.name }),
        el("p", { class: "muted", text: s.role }),
        el("p", { class: "tiny", text: s.note })
      ])
    ]));
  });

  var dl = document.getElementById("deadline-line");
  if (isClosed()) dl.textContent = "Applications closed on " + G.site.deadline + ".";
  else dl.textContent = "Application deadline: " + (G.site.deadline || "to be announced") + ".";

  function avatar(name, role) {
    var parts = name.replace(/[^\p{L} -]/gu, "").split(/\s+/).filter(Boolean);
    var ini = (parts[0] ? parts[0][0] : "") + (parts.length > 1 ? parts[parts.length - 1][0] : "");
    return el("span", { class: "avatar" + (role ? " role-" + role : ""), "aria-hidden": "true", text: ini.toUpperCase() });
  }

  /* ---------- project panels ---------- */
  var host = document.getElementById("project-panels");

  G.projects.forEach(function (p, i) {
    var panel = el("section", {
      id: "panel-" + p.id, role: "tabpanel", "aria-labelledby": "tab-" + p.id,
      class: "panel " + p.hue
    });
    panel.hidden = true;

    // header
    panel.appendChild(el("div", { class: "phead" }, [
      el("div", { class: "wrap" }, [
        el("p", { class: "eyebrow", text: "Project " + p.code + " · " + p.system }),
        el("h1", { class: "h1-sm", text: p.name }),
        el("p", { class: "lead", text: p.title }),
        el("ul", { class: "kw", "aria-label": "Keywords" }, p.keywords.map(function (k) { return el("li", { text: k }); }))
      ])
    ]));

    var wrap = el("div", { class: "wrap" });

    // about
    wrap.appendChild(el("section", { class: "block" }, [
      el("h2", { text: "About the project" }),
      el("p", { class: "prose", text: p.summary })
    ]));

    // PIs
    var pis = el("div", { class: "cards-3" });
    p.pis.forEach(function (pi) {
      pis.appendChild(el("article", { class: "card person" }, [
        avatar(pi.name, pi.role),
        el("div", null, [
          el("h3", { text: pi.title + " " + pi.name }),
          el("p", { class: "role-tag role-" + pi.role, text: "Supervises " + G.roles[pi.role].label.toLowerCase() + " position" }),
          el("p", { class: "tiny", text: pi.area })
        ])
      ]));
    });
    wrap.appendChild(el("section", { class: "block" }, [
      el("h2", { text: "Principal investigators" }),
      pis
    ]));

    // positions
    var posGrid = el("div", { class: "pos-grid" });
    p.positions.forEach(function (pos, idx) {
      var role = G.roles[pos.role];
      var code = refCode(p, pos);
      var btn = el("button", { type: "button", class: "btn btn-primary", "data-apply": code });
      btn.textContent = isClosed() ? "Applications closed" : "Apply for this position";
      if (isClosed()) btn.disabled = true;

      posGrid.appendChild(el("article", { class: "pos role-" + pos.role }, [
        el("div", { class: "pos-top" }, [
          el("span", { class: "pos-num", text: "PhD #" + (idx + 1) }),
          el("span", { class: "pos-code", text: code })
        ]),
        el("h3", { text: role.label + " researcher" }),
        el("p", { class: "pos-sup", text: "Main supervisor: " + pos.supervisor }),
        el("p", { text: pos.text }),
        el("details", null, [
          el("summary", { text: "Who we are looking for" }),
          el("p", { text: role.profile })
        ]),
        el("ul", { class: "pos-meta" }, [
          el("li", { text: G.starts[pos.role] }),
          el("li", { text: "4-year position at Heidelberg University" }),
          el("li", { text: "Salary: 65% E13 TV-L" }),
          el("li", { text: "Application deadline: " + (G.site.deadline || "to be announced") })
        ]),
        btn
      ]));
    });
    wrap.appendChild(el("section", { class: "block" }, [
      el("h2", { text: "Three PhD positions" }),
      el("p", { class: "muted", text: "The three researchers work as a triplet: they plan together, analyze together and test each other’s predictions. Each can be pursued independently, so that every thesis stands on its own." }),
      posGrid
    ]));

    // prev / next
    var prev = G.projects[i - 1], next = G.projects[i + 1];
    var pn = el("nav", { class: "prevnext", "aria-label": "Other projects" });
    pn.appendChild(prev ? el("a", { href: "#" + prev.id, "data-nav": prev.id, text: "← " + prev.code + " " + prev.name }) : el("a", { href: "#overview", "data-nav": "overview", text: "← Overview" }));
    pn.appendChild(next ? el("a", { href: "#" + next.id, "data-nav": next.id, text: next.code + " " + next.name + " →" }) : el("a", { href: "#apply", "data-nav": "apply", text: "How to apply →" }));
    wrap.appendChild(pn);

    panel.appendChild(wrap);
    host.appendChild(panel);
  });

  /* ---------- apply page: choose positions, compose e-mail ---------- */
  var email = G.site.applicationEmail;
  var picker = document.getElementById("picker");
  var boxes = {};
  G.projects.forEach(function (p) {
    var set = el("fieldset", { class: "pick" }, [el("legend", { text: p.code + " · " + p.name })]);
    p.positions.forEach(function (pos) {
      var code = refCode(p, pos);
      var input = el("input", { type: "checkbox", value: code });
      input.addEventListener("change", refresh);
      boxes[code] = input;
      set.appendChild(el("label", { class: "pick-row role-" + pos.role }, [
        input,
        el("span", null, [
          el("strong", { text: G.roles[pos.role].label }),
          el("small", { text: code + " · " + pos.supervisor })
        ])
      ]));
    });
    picker.appendChild(set);
  });

  var docsList = document.getElementById("docs-list");
  G.requiredDocs.forEach(function (d) {
    docsList.appendChild(el("li", null, [el("strong", { text: d.name }), document.createTextNode(" – " + d.text)]));
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-mail]"), function (a) {
    a.textContent = email;
    a.setAttribute("href", "mailto:" + email);
  });

  var send = document.getElementById("send");
  var ack = document.getElementById("ack-privacy");
  var subjectEl = document.getElementById("subject");
  var statusEl = document.getElementById("status");
  var mailUrl = null;

  function selected() {
    return Object.keys(boxes).filter(function (c) { return boxes[c].checked; });
  }

  function refresh() {
    var codes = selected();
    var subject = "Application RTG 3251: " + (codes.length ? codes.join(", ") : "[position codes]");
    subjectEl.textContent = subject;
    var lines = ["Dear selection committee,", "", "I am applying for the following position(s) in RTG 3251:"];
    G.projects.forEach(function (p) {
      p.positions.forEach(function (pos) {
        var c = refCode(p, pos);
        if (boxes[c].checked) lines.push("- " + c + ": " + p.name + ", " + G.roles[pos.role].label);
      });
    });
    lines.push("", "My documents are attached as PDF.", "", "Kind regards,", "");
    var ok = codes.length > 0 && ack.checked && !isClosed();
    mailUrl = ok ? "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\r\n")) : null;
    send.classList.toggle("is-disabled", !ok);
    send.setAttribute("aria-disabled", ok ? "false" : "true");
    send.setAttribute("href", ok ? mailUrl : "#apply");
    statusEl.textContent = isClosed() ? "Applications are closed." :
      !codes.length ? "Select at least one position above." :
      !ack.checked ? "Please confirm that you have read the privacy notice." :
      "Remember to attach your PDF before sending.";
  }
  ack.addEventListener("change", refresh);
  send.addEventListener("click", function (e) { if (!mailUrl) e.preventDefault(); });

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-apply]");
    if (!b) return;
    var code = b.getAttribute("data-apply");
    if (boxes[code]) boxes[code].checked = true;
    refresh();
    go("apply");
  });
  refresh();

  /* ---------- start ---------- */
  show(location.hash.slice(1) || "overview", false);
})();
