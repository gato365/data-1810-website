/* =========================================================================
   DATA 1810 course site — shared helpers + page renderers
   Data comes from assets/data/*.js (window.DATA_CLOS, window.DATA_DATASETS,
   window.DATA_FUNCTIONS). Edit those files, not this one, to change content.
   ========================================================================= */

/* ---------- pill helpers ---------- */

var PARADIGM_CLASS = {
  "Foundations": "p-found",
  "Found.": "p-found",
  "DATA": "p-data",
  "Data": "p-data",
  "ETV": "p-data",
  "CS": "p-cs",
  "STAT": "p-stat"
};

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function pill(text, cls) {
  return '<span class="pill ' + cls + '">' + esc(text) + '</span>';
}

function paradigmPill(name) {
  return pill(name, PARADIGM_CLASS[name] || "p-gray");
}

function ploPill(id) { return pill(id, "p-plo"); }

/* assessment / learn / practice code -> pill class */
function codeClass(code) {
  var c = code.replace("*", "");
  if (c === "FE" || c.indexOf("ME") === 0) return "p-exam";
  if (c === "CI_s" || c === "CI_c") return "p-ci";
  if (c === "L") return "p-lab";
  if (c === "D") return "p-drill";
  if (c === "NV" || c === "NC") return "p-notes";
  return "p-gray"; /* NA, OPT, DEF */
}

function codePills(codes) {
  if (!codes || !codes.length) return '<span class="pill p-gray">—</span>';
  return codes.map(function (c) { return pill(c, codeClass(c)); }).join(" ");
}

function srcPill(source) {
  return pill(source, "p-src-" + source.toLowerCase());
}

function statusPill(status) {
  return pill(status, "p-" + status);
}

/* ---------- tabs ---------- */
function initTabs(root) {
  var scope = root || document;
  var tabGroups = scope.querySelectorAll("[data-tabs]");
  tabGroups.forEach(function (group) {
    var buttons = group.querySelectorAll(".tabs button");
    var panels = group.querySelectorAll(".tab-panel");
    buttons.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.remove("active"); });
        panels.forEach(function (p) { p.classList.remove("active"); });
        btn.classList.add("active");
        panels[i].classList.add("active");
      });
    });
  });
}

/* ---------- expand/collapse all ---------- */
function initToolbar(containerSel) {
  document.querySelectorAll("[data-open-all]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(containerSel + " details").forEach(function (d) { d.open = true; });
    });
  });
  document.querySelectorAll("[data-close-all]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(containerSel + " details").forEach(function (d) { d.open = false; });
    });
  });
}

/* ---------- CLO card (outcomes + notes pages) ---------- */

function subTable(subs, opts) {
  opts = opts || {};
  var hasCategory = subs.some(function (s) { return s.category; });
  var html = '<div class="tbl-scroll"><table><thead><tr>' +
    "<th>#</th>" +
    (hasCategory ? "<th>Category</th>" : "") +
    "<th>Outcome</th>" +
    (opts.lpa ? "<th>Learn</th><th>Practice</th>" : "") +
    "<th>Assess</th></tr></thead><tbody>";
  subs.forEach(function (s) {
    html += "<tr><td><strong>" + esc(s.id) + "</strong></td>" +
      (hasCategory ? "<td><strong>" + esc(s.category || "") + "</strong></td>" : "") +
      "<td>" + esc(s.text) + "</td>" +
      (opts.lpa ? "<td>" + codePills(s.learn) + "</td><td>" + codePills(s.practice) + "</td>" : "") +
      "<td>" + codePills(s.assess) + "</td></tr>";
  });
  html += "</tbody></table></div>";
  return html;
}

function cloCard(clo, opts) {
  opts = opts || {};
  var borderCls = { DATA: "b-data", CS: "b-cs", STAT: "b-stat" }[clo.label] || "b-found";
  if (clo.paradigm === "Foundations") borderCls = "b-found";
  var html = '<details class="clo ' + borderCls + '">';
  html += "<summary>" +
    paradigmPill(clo.label) +
    '<span class="summary-num">CLO ' + clo.num + "</span> " +
    "<span>" + esc(clo.text) + "</span> " +
    clo.plos.map(ploPill).join(" ") +
    (clo.deferred ? " " + pill("DEFERRED", "p-gray") : "") +
    "</summary>";
  html += '<div class="body">';
  if (clo.note) html += '<div class="clo-note">' + esc(clo.note) + "</div>";
  if (clo.details && clo.details.length) {
    html += "<ul>" + clo.details.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>";
  }
  html += '<h4 class="sub-h">Sub-outcomes of CLO ' + clo.num +
    ' <span class="sub-hint">— the ' + clo.subs.length + ' specific, assessable skills that together make up this outcome. ' +
    'Each row is one skill; its codes show where it is learned, practiced, and assessed.</span></h4>';
  html += subTable(clo.subs, { lpa: opts.lpa });
  html += "</div></details>";
  return html;
}

/* ---------- renderers ---------- */

function renderPLOs(sel) {
  var el = document.querySelector(sel);
  if (!el) return;
  var html = "";
  window.DATA_CLOS.plos.forEach(function (p) {
    html += '<details class="clo b-found"><summary>' +
      ploPill(p.id) + "<span>" + esc(p.name) + "</span></summary>" +
      '<div class="body"><p>' + esc(p.text) + "</p></div></details>";
  });
  el.innerHTML = html;
}

function renderCLOs(sel, opts) {
  var el = document.querySelector(sel);
  if (!el) return;
  el.innerHTML = window.DATA_CLOS.clos.map(function (c) { return cloCard(c, opts); }).join("");
}

/* notes page: CLO cards grouped into the four paradigms */
function renderParadigm(sel, paradigm, opts) {
  var el = document.querySelector(sel);
  if (!el) return;
  var clos = window.DATA_CLOS.clos.filter(function (c) { return c.paradigm === paradigm; });
  el.innerHTML = clos.map(function (c) { return cloCard(c, opts); }).join("");
}

function renderDatasets(sel) {
  var el = document.querySelector(sel);
  if (!el) return;
  var d = window.DATA_DATASETS;
  var html = '<div class="tbl-scroll"><table><thead><tr>' +
    "<th>Dataset</th><th>Source</th><th>Cycles</th><th>Driving question(s)</th><th>What reuse adds</th><th>Returns later</th>" +
    "</tr></thead><tbody>";
  d.datasets.forEach(function (ds) {
    html += "<tr><td><strong>" + esc(ds.name) + "</strong>" + (ds.anchor ? " ⏺" : "") + "</td>" +
      "<td>" + srcPill(ds.source) + "</td>" +
      "<td>" + ds.cycles.map(function (c) { return pill(c, "p-data"); }).join(" ") + "</td>" +
      "<td>" + ds.questions.map(esc).join("<br>") + "</td>" +
      "<td>" + esc(ds.reuseAdds) + "</td>" +
      "<td>" + (ds.laterUse ? esc(ds.laterUse) : "—") + "</td></tr>";
  });
  html += "</tbody></table></div>" +
    '<p style="color:var(--muted);font-size:0.9rem">⏺ = anchor dataset · ' + esc(d.note) + "</p>";
  el.innerHTML = html;
}

function renderFunctions(sel, paradigmFilter) {
  var el = document.querySelector(sel);
  if (!el) return;
  var groups = window.DATA_FUNCTIONS.groups.filter(function (g) {
    return !paradigmFilter || g.paradigm === paradigmFilter;
  });
  var html = '<div class="tbl-scroll"><table><thead><tr>' +
    "<th>Package / area</th><th>Paradigm</th><th>CLO</th><th>Functions covered</th>" +
    "</tr></thead><tbody>";
  groups.forEach(function (g) {
    html += "<tr><td><strong>" + esc(g.package) + "</strong></td>" +
      "<td>" + paradigmPill(g.paradigm) + "</td>" +
      "<td>" + g.clos.map(function (n) { return pill("CLO " + n, "p-plo"); }).join(" ") + "</td>" +
      "<td>" + g.functions.map(function (f) {
        var mark = f.status === "core" ? "" : " " + statusPill(f.status);
        return "<code>" + esc(f.name) + "</code>" + mark;
      }).join(", ") + "</td></tr>";
  });
  html += "</tbody></table></div>" +
    '<p style="color:var(--muted);font-size:0.9rem">Unmarked functions are core (assessable). ' +
    statusPill("optional") + " = named in class, never assessed. " +
    statusPill("deferred") + " = deferred to the follow-on course.</p>";
  el.innerHTML = html;
}

/* code legend, rendered from data so it always matches */
function renderLegend(sel) {
  var el = document.querySelector(sel);
  if (!el) return;
  var L = window.DATA_CLOS.legend;
  function block(title, obj) {
    var html = "<div><strong>" + esc(title) + "</strong></div>";
    Object.keys(obj).forEach(function (k) {
      html += "<div>" + codePills([k]) + " " + esc(obj[k]) + "</div>";
    });
    return html;
  }
  el.innerHTML =
    '<div class="legend-grid">' +
    "<div>" + block("Learning codes", L.learn) + "</div>" +
    "<div>" + block("Practice codes", L.practice) + "</div>" +
    "<div>" + block("Assessment codes", L.assess) + "</div>" +
    "</div>" +
    '<p style="color:var(--muted);font-size:0.9rem;margin-bottom:0">' +
    "Exams are cumulative: <strong>ME1+</strong> means first assessable on Midterm 1 and eligible on every exam after. " +
    "A trailing <strong>*</strong> (e.g. NC*) means mentioned in class only.</p>";
}

/* ---------- question types: interactive table ---------- */
function renderQuestionTypes(sel) {
  var el = document.querySelector(sel);
  if (!el || !window.DATA_QUESTIONS) return;
  var types = window.DATA_QUESTIONS.types;
  var html = '<div class="tbl-scroll"><table class="qtable"><thead><tr>' +
    "<th>Type</th><th>Name</th><th>Prompt pattern</th><th>Student…</th><th></th></tr></thead><tbody>";
  types.forEach(function (t) {
    html += '<tr class="qrow" data-q="' + t.num + '" tabindex="0" title="Click to show examples">' +
      "<td>" + pill("Type " + t.num, PARADIGM_CLASS[t.color] || "p-gray") + "</td>" +
      "<td><strong>" + esc(t.name) + "</strong></td>" +
      "<td>" + esc(t.pattern) + "</td>" +
      "<td>" + (t.readsCode ? pill("reads code", "p-notes") : pill("produces", "p-notes")) + "</td>" +
      '<td class="qtoggle">▸ examples</td></tr>';
    html += '<tr class="qex" data-qex="' + t.num + '"><td colspan="5"><div class="qex-inner">' +
      "<strong>Example" + (t.examples.length > 1 ? "s" : "") + " (" + t.examples.length + ")</strong>" +
      "<ol>" + t.examples.map(function (e) {
        return "<li>" + esc(e.stem) +
          (e.code ? "<pre><code>" + esc(e.code) + "</code></pre>" : "") +
          (e.note ? '<div class="qnote">' + esc(e.note) + "</div>" : "") + "</li>";
      }).join("") + "</ol></div></td></tr>";
  });
  html += "</tbody></table></div>" +
    '<p style="color:var(--muted);font-size:0.9rem;margin-bottom:0">Click a row to show or hide its examples. Edit <code>assets/data/questions.js</code> to change types or examples.</p>';
  el.innerHTML = html;
  el.querySelectorAll(".qrow").forEach(function (row) {
    function toggle() {
      var ex = el.querySelector('[data-qex="' + row.getAttribute("data-q") + '"]');
      var open = ex.classList.toggle("open");
      row.classList.toggle("open", open);
      row.querySelector(".qtoggle").textContent = (open ? "▾ " : "▸ ") + "examples";
    }
    row.addEventListener("click", toggle);
    row.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(); } });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initTabs();
});
