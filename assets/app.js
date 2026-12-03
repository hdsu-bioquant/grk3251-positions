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

  function safeUploadUrl(u) {
    if (!u) return null;
    try {
      var url = new URL(u);
      if (url.protocol !== "https:") return null;
      if (url.hostname !== G.site.allowedUploadHost) return null;
      return url.href;
    } catch (e) { return null; }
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

  function avatar(name) {
    var parts = name.replace(/[^\p{L} -]/gu, "").split(/\s+/).filter(Boolean);
    var ini = (parts[0] ? parts[0][0] : "") + (parts.length > 1 ? parts[parts.length - 1][0] : "");
    return el("span", { class: "avatar", "aria-hidden": "true", text: ini.toUpperCase() });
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
        avatar(pi.name),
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
      var btn = el("button", { type: "button", class: "btn btn-primary", "data-apply": p.id + ":" + pos.role });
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

  /* ---------- apply page ---------- */
  var chips = document.getElementById("apply-chips");
  G.projects.forEach(function (p) {
    p.positions.forEach(function (pos) {
      chips.appendChild(el("a", { class: "chip " + p.hue, href: "#" + p.id, "data-nav": p.id, text: refCode(p, pos) }));
    });
  });
  var docsList = document.getElementById("docs-list");
  G.requiredDocs.forEach(function (d) {
    docsList.appendChild(el("li", null, [el("strong", { text: d.name }), document.createTextNode(" – " + d.text)]));
  });
  var mail = document.getElementById("mail-link");
  mail.textContent = G.site.contactEmail;
  mail.setAttribute("href", "mailto:" + G.site.contactEmail + "?subject=" + encodeURIComponent("Application received? – reference code"));

  /* ---------- apply dialog ---------- */
  var dlg = document.getElementById("apply-dialog");
  var goBtn = document.getElementById("dlg-go");
  var ack1 = document.getElementById("ack-privacy");
  var ack2 = document.getElementById("ack-data");
  var statusEl = document.getElementById("dlg-status");
  var currentUrl = null;

  function refreshGo() {
    var ok = !!currentUrl && ack1.checked && ack2.checked && !isClosed();
    goBtn.classList.toggle("is-disabled", !ok);
    goBtn.setAttribute("aria-disabled", ok ? "false" : "true");
    goBtn.setAttribute("href", ok ? currentUrl : "#");
  }
  ack1.addEventListener("change", refreshGo);
  ack2.addEventListener("change", refreshGo);
  goBtn.addEventListener("click", function (e) {
    if (goBtn.getAttribute("aria-disabled") === "true") { e.preventDefault(); return; }
    setTimeout(function () { dlg.close(); }, 150);
  });

  function openDialog(projectId, role) {
    var p = G.projects.filter(function (x) { return x.id === projectId; })[0];
    var pos = p && p.positions.filter(function (x) { return x.role === role; })[0];
    if (!pos) return;
    var code = refCode(p, pos);
    document.getElementById("dlg-code").textContent = "Reference code " + code;
    document.getElementById("dlg-title").textContent = p.name + " – " + G.roles[role].label + " researcher";
    document.getElementById("dlg-sub").textContent = "Main supervisor: " + pos.supervisor + ". " + G.starts[role] + ".";
    document.getElementById("dlg-filename").textContent = "Lastname_Firstname_" + code + "_CV.pdf";
    var ul = document.getElementById("dlg-docs");
    clear(ul);
    G.requiredDocs.forEach(function (d) {
      ul.appendChild(el("li", null, [el("strong", { text: d.name }), document.createTextNode(" (PDF) – file ending “_" + d.file + ".pdf”")]));
    });
    ack1.checked = false; ack2.checked = false;
    currentUrl = safeUploadUrl(pos.upload);
    statusEl.textContent = currentUrl ? "" : "The upload for this position is not open yet. Please check back soon or contact " + G.site.contactEmail + ".";
    statusEl.className = "dlg-status" + (currentUrl ? "" : " warn");
    refreshGo();
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-apply]");
    if (b) { var s = b.getAttribute("data-apply").split(":"); openDialog(s[0], s[1]); }
  });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) dlg.close();   // click on backdrop
  });

  /* ---------- start ---------- */
  show(location.hash.slice(1) || "overview", false);
})();
