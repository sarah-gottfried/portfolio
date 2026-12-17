/* Builds the work grid, index and side panel from content.js. You shouldn't need to edit this file.
   Used by the main site and by tailored pages such as babylist/. */
(() => {
  const P = window.PROJECTS, T = window.THEMES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const size = (url, w) => url && url.includes("squarespace-cdn") ? `${url}?format=${w}w` : url;
  const byId = id => P.find(p => p.id === id);
  const tagsOf = p => p.tags || [p.theme];
  const labelOf = p => tagsOf(p).map(t => T[t].label).join(" · ");
  const EMAIL = "sarah.gottfried@gmail.com";
  const askSubject = document.body.dataset.askSubject || "Walkthrough request";

  const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  // order for prev/next: as they appear in NEEDS (tailored pages), else finished projects first
  const N = window.NEEDS;
  const order = N
    ? [...new Set(N.flatMap(n => n.items.filter(x => typeof x === "string")))].map(byId)
    : P.filter(p => !p.todo).concat(P.filter(p => p.todo));

  /* ---------- Work grid + filters ---------- */
  const grid = $("#grid"), intro = $(".theme-intro");
  let current = "all";

  function cardHTML(p, showTag = true) {
    const t = p.todo ? ' class="todo"' : "";
    const well = p.img
      ? `<span class="well"><img src="${size(p.img, 750)}" alt="${esc(p.alt)}" loading="lazy"></span>`
      : `<span class="well empty">Image coming soon</span>`;
    return `<li class="card" style="view-transition-name:p-${p.id}">
      <button type="button" data-open="${p.id}">
        ${well}
        <span class="body">
          <span class="mono">${esc(p.company)} · ${esc(p.year)}${showTag ? " · " + esc(T[tagsOf(p)[0]].label) : ""}</span>
          <strong${t}>${esc(p.title)}</strong>
        </span>
        <span class="arrow" aria-hidden="true">↗</span>
      </button>
    </li>`;
  }

  function render(filter) {
    const list = filter === "all" ? order : order.filter(p => tagsOf(p).includes(filter));
    grid.innerHTML = list.map(cardHTML).join("");
    if (!intro) return;
    if (filter === "all") { intro.classList.remove("show"); intro.innerHTML = "<div></div>"; }
    else {
      const th = T[filter], c = th.todo ? ' class="todo"' : "";
      intro.innerHTML = `<div><h3${c}>${esc(th.title)}</h3><p${c}>${esc(th.intro)}</p></div>`;
      requestAnimationFrame(() => intro.classList.add("show"));
    }
  }

  function setFilter(f) {
    if (!grid || f === current) return;
    current = f;
    $$(".filters button").forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === f));
    if (document.startViewTransition && !reduce) document.startViewTransition(() => render(f));
    else render(f);
  }

  if (grid) {
    $$(".filters button").forEach(b => b.addEventListener("click", () => setFilter(b.dataset.filter)));
    $$("[data-filter-link]").forEach(a => a.addEventListener("click", () => setFilter(a.dataset.filterLink)));
    render("all");
  }

  /* ---------- Needs → work (tailored pages) ---------- */
  const needsEl = $("#needs"), toc = $("#needs-toc");
  if (N && needsEl) {
    const note = it => `<li class="card note"><div class="note-tile${it.dark ? " dark" : ""}">
      <span class="mono">${esc(it.label)}</span><strong${it.todo ? ' class="todo"' : ""}>${esc(it.text)}</strong></div></li>`;
    needsEl.innerHTML = N.map((n, i) => `
      <section class="need" id="need-${n.id}" aria-labelledby="need-${n.id}-h">
        <div class="need-head">
          <div>
            <p class="need-num"><span class="dash">–${String(i + 1).padStart(2, "0")}</span> <span class="mono">you need</span></p>
            <h2 id="need-${n.id}-h">${esc(n.need)}</h2>
            <span class="script" aria-hidden="true">here’s the proof</span>
          </div>
          <p class="need-answer">${esc(n.answer)}</p>
        </div>
        <ul class="need-work" style="--n:${Math.min(n.items.length, 4)}">
          ${n.items.map(it => typeof it === "string" ? cardHTML(byId(it), false) : note(it)).join("")}
        </ul>
      </section>`).join("");
    if (toc) toc.innerHTML = N.map((n, i) => `<li><a href="#need-${n.id}">
      <span class="mono">${String(i + 1).padStart(2, "0")}</span><strong>${esc(n.need)}</strong><span class="go" aria-hidden="true">↓</span></a></li>`).join("");
  }

  /* ---------- Index (optional) ---------- */
  const indexList = $("#index-list");
  if (indexList) {
    indexList.innerHTML = order.map((p, i) => `<li>
      <button type="button" data-open="${p.id}" data-peek="${p.img ? size(p.img, 750) : ""}">
        <span class="mono">${String(i + 1).padStart(2, "0")}</span>
        <span class="t${p.todo ? " todo" : ""}">${esc(p.title)}</span>
        <span class="mono c">${esc(p.company)}</span>
        <span class="mono th">${esc(T[tagsOf(p)[0]].label)}</span>
        <span class="mono y">${esc(p.year)}</span>
      </button></li>`).join("");
    const count = $(".count"); if (count) count.textContent = `${order.length} projects`;

    const peek = $(".peek"), peekImg = $("img", peek);
    let px = 0, py = 0, tx = 0, ty = 0, raf = 0;
    const place = () => { peek.style.left = px + 168 + "px"; peek.style.top = py + "px"; };
    const loop = () => {
      px += (tx - px) * .18; py += (ty - py) * .18; place();
      raf = Math.abs(tx - px) + Math.abs(ty - py) > .5 ? requestAnimationFrame(loop) : 0;
    };
    $$("button", indexList).forEach(b => {
      b.addEventListener("mouseenter", e => {
        if (!b.dataset.peek) return;
        peekImg.src = b.dataset.peek;
        if (!peek.classList.contains("on")) { px = tx = e.clientX; py = ty = e.clientY; place(); }
        peek.classList.add("on");
      });
      b.addEventListener("mouseleave", () => peek.classList.remove("on"));
    });
    indexList.addEventListener("mousemove", e => {
      tx = e.clientX; ty = e.clientY;
      if (reduce) { px = tx; py = ty; place(); }
      else if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  /* ---------- Side panel ---------- */
  const dlg = $("dialog.drawer");
  let openId = null, lastFocus = null;

  function fill(id) {
    const p = byId(id), th = T[tagsOf(p)[0]];
    openId = id;
    $(".drawer-meta", dlg).textContent = `${p.company} · ${p.year}`;
    const media = $(".drawer-media", dlg);
    media.className = "drawer-media" + (p.img ? "" : " empty");
    media.innerHTML = p.img ? `<img src="${size(p.img, 1500)}" alt="${esc(p.alt)}">` : "";
    const title = $("#drawer-title");
    title.textContent = p.title; title.className = p.todo ? "todo" : "";
    $(".drawer-theme", dlg).textContent = labelOf(p);

    const ip = $(".drawer-intro", dlg), sum = $(".drawer-summary", dlg);
    if (p.summary && sum) {
      const s = p.summary, todo = s.todo || [];
      const row = (k, label) => s[k] ? `<div><dt class="mono">${label}</dt><dd${todo.includes(k) ? ' class="todo"' : ""}>${esc(s[k])}</dd></div>` : "";
      sum.innerHTML = row("problem", "The problem") + row("role", "My role") + row("outcome", "Outcome") + row("ask", "Ask me about");
      sum.hidden = false; ip.hidden = true;
    } else {
      if (sum) sum.hidden = true;
      ip.hidden = false;
      ip.textContent = th.intro; ip.className = "drawer-intro" + (th.todo ? " todo" : "");
    }
    const ask = $("#drawer-ask");
    if (ask) ask.href = `mailto:${EMAIL}?subject=` + encodeURIComponent(`${askSubject}: ${p.title}`);
  }

  function open(id) {
    lastFocus = document.activeElement;
    fill(id);
    dlg.showModal();
    document.body.classList.add("locked");
    requestAnimationFrame(() => dlg.classList.add("in"));
  }
  function close() {
    dlg.classList.remove("in");
    const done = () => { dlg.close(); document.body.classList.remove("locked"); lastFocus && lastFocus.focus(); };
    reduce ? done() : setTimeout(done, 420);
  }
  function step(d) {
    const i = order.findIndex(p => p.id === openId);
    fill(order[(i + d + order.length) % order.length].id);
  }

  if (dlg) {
    document.addEventListener("click", e => {
      const t = e.target.closest("[data-open]");
      if (t) open(t.dataset.open);
    });
    $(".close", dlg).addEventListener("click", close);
    $$("[data-step]", dlg).forEach(b => b.addEventListener("click", () => step(+b.dataset.step)));
    dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
    dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
    dlg.addEventListener("keydown", e => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
  }

  /* ---------- Copy email ---------- */
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied ✓"; }
    catch { location.href = "mailto:" + b.dataset.copy; }
    setTimeout(() => (b.textContent = "Copy email"), 1800);
  }));
})();
