/* Babylist page: big claims with the work that proves them, a list of more work, and a details panel. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const V2 = true; /* the page ships as V2 only */
  window.__mountStage = (id, el, ctl) => mount(byId(id), el, ctl);
  const TINT = false; /* colored blurred backgrounds behind project images; false = the plain gray stages */
  const SOLO = false; /* true = stacked panels show only their biggest image, centered; wallpaper panels stay wallpaper */
  const CTINT = true; /* cards sit in a box over a soft blue blur taken from the work (false = plain gray) */
  const CARD = { yt: "box", ys: "wall", ho: "nobox", z1: "wall", v2: "nobox", z4: "nobox", l3: "nobox", v1: "wall" };
  /* card backgrounds: zoom into the most colorful patch of one of the project's own images (a photo, a chart), then blur it.
     [image, x, y] with x and y the patch's center, 0 to 1 (picked by measuring color in a 12 x 12 grid) */
  const BLUE = [["img/yahoo-trending-srp2.webp", .21, .46], ["img/yahoo-st-weather.webp", .71, .88], ["img/onb-coach-tile.webp", .46, .21]];
  /* every row uses the same three soft blues, left to right, taken from the top row's own images */
  const BLUR = { yt: BLUE[0], ys: BLUE[1], ho: BLUE[2], z1: BLUE[0], v2: BLUE[1], z4: BLUE[2], l3: BLUE[0], v1: BLUE[1] };
  const blurStyle = b => {
    const k = 5, pos = v => (Math.min(1, Math.max(0, (v * k - .5) / (k - 1))) * 100).toFixed(1) + "%";
    return `background-image:url(${b[0]});background-size:${k * 100}%;background-position:${pos(b[1])} ${pos(b[2])}`;
  };
  const blurBg = p => BLUR[p.id] ? blurStyle(BLUR[p.id])
    : `background-image:url(${(p.stage.frames && p.stage.frames[0] && p.stage.frames[0].img) || p.thumb || p.img})`;
  const CYCLE = false; /* sections show only bold lines and cycle through one open item; false = the full list (tag babylist-full-v2) */
  const P = window.PROJECTS, S = V2 ? window.SECTIONS_V2 : window.SECTIONS;
  if (V2 && window.HERO_V2) { $(".hero .lede").textContent = window.HERO_V2.lede; $(".hero .note").textContent = window.HERO_V2.note; $(".hero .note").hidden = !window.HERO_V2.note;
    /* V2: bigger logos, and only the four companies plus Carnegie Mellon */
    const ul = $(".hero .logos");
    if (ul) { ul.classList.add("logos-big"); }
    /* V2: small headings above the logos and the jump links */
    const mh = txt => { const h = document.createElement("p"); h.className = "mini-h"; h.textContent = txt; return h; };
    if ($(".hero .logos")) $(".hero .logos").before(mh("Where I’ve been designing"));
    /* V2: no jump links or numbered section tags; "Why Babylist" link sits in the header */
    document.body.classList.add("v2");
    if (window.WHY_OVER_V2 && $("#why .label > span")) { $("#why .label > span").textContent = window.WHY_OVER_V2; $("#why .label").classList.add("over"); }
    if (window.HERO_V2.pitch) { const el = document.createElement("p"); el.className = "pitch"; el.textContent = window.HERO_V2.pitch; const rp = (window.REVIEW || {}).pitch; if (rp) { el.textContent = ""; const d = document.createElement("del"); d.className = "rv-old"; d.textContent = window.HERO_V2.pitch; const n = document.createElement("ins"); n.className = "rv-new"; n.textContent = rp; el.append(d, n); } $(".hero .lede").after(el); } }
  const byId = id => P.find(p => p.id === id);
  /* review mode: old text crossed out, proposed text underneath */
  const RV = window.REVIEW || {};
  const rv = (o, n) => n && n !== o ? `<del class="rv-old">${esc(o)}</del><ins class="rv-new">${esc(n)}</ins>` : esc(o);
  const EMAIL = "sarah.gottfried@gmail.com";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* WCAG 2.2.2: continuous motion gets a pause button; the choice holds across projects */
  let motionPaused = false;
  const ICON_PAUSE = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><rect x="2" y="1.5" width="2.8" height="9" rx="1" fill="currentColor"/><rect x="7.2" y="1.5" width="2.8" height="9" rx="1" fill="currentColor"/></svg>';
  const ICON_PLAY = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M3.2 1.6v8.8l7.2-4.4z" fill="currentColor"/></svg>';
  const size = (url, w) => url && url.includes("squarespace-cdn") ? `${url}?format=${w}w` : url;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const todo = (p, k) => (p.todo || []).includes(k) ? ' class="todo"' : "";
  const meta = p => [p.company, p.year].filter(Boolean).join(", ");
  const LOGOS = { "Yahoo": "yahoo.svg", "Hinge Health": "hinge-health.png", "Lyft": "lyft.png", "OpenTable": "opentable-wide.png" };
  /* dotted underline + hover note that says what each company is */
  const ABOUT = {
    "Hinge Health": "Hinge Health offers virtual physical therapy. As senior staff product designer, I touched everything on the consumer side and ended up owning the design across the daily member experience.",
    "Yahoo": "Yahoo is a family of brands, including Search, News, Mail and Finance. As principal product designer, I designed for Yahoo Search, helping people find what’s trending and what they need.",
    "Lyft": "Lyft offers rides where and when you need them. As product designer, I owned rider and driver support.",
    "OpenTable": "OpenTable offers reservations at the world’s best restaurants. As lead product designer, I worked on the toughest problems for restaurant hosts and general managers.",
  };
  const CO_INTRO = {
    "Hinge Health": "Hinge Health offers virtual physical therapy for joint and muscle pain, usually as a free benefit through an employer or health plan.",
  };
  const CO_RE = /\b(Hinge Health|Yahoo|Lyft|OpenTable)\b/g;
  const tipify = root => {
    if (!root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest(".co-tip, script, style") ? NodeFilter.FILTER_REJECT
        : (CO_RE.lastIndex = 0, CO_RE.test(n.nodeValue)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(n => {
      const f = document.createDocumentFragment(); let last = 0; const t = n.nodeValue;
      t.replace(CO_RE, (m, co, i) => {
        f.append(t.slice(last, i));
        const sp = document.createElement("span");
        sp.className = "co-tip"; sp.dataset.tip = ABOUT[co]; sp.textContent = m;
        if (!n.parentElement.closest("button, a")) sp.tabIndex = 0;
        const sr = document.createElement("span"); sr.className = "vh"; sr.textContent = ` (${ABOUT[co]})`;
        sp.append(sr); f.append(sp); last = i + m.length;
      });
      f.append(t.slice(last)); n.replaceWith(f);
    });
  };
  const logo = p => LOGOS[p.company] ? `<img class="co-logo" src="img/logos/${LOGOS[p.company]}" alt="${esc(p.company)}" data-co="${esc(p.company)}">` : "";

  function media(p, w) {
    return p.img
      ? `<img src="${size(p.img, w)}" alt="${esc(p.alt)}" loading="lazy"${p.fit ? ` class="${p.fit}"` : ""}>`
      : `<span class="word" aria-hidden="true">${esc(p.cover || p.name || "")}</span>`;
  }

  /* featured work in the introduction: large pictures */
  if ($("#featured")) $("#featured").innerHTML = (window.FEATURED || []).map(byId).filter(Boolean).map(p => `
    <li><button type="button" data-open="${p.id}" aria-haspopup="dialog">
      <span class="f-shot"><img src="${p.thumb || size(p.img, 1400)}" alt="${esc(p.alt)}"></span>
      <span class="cap"><span class="d"><strong>${esc(p.name || p.title)}:</strong> ${esc(p.why)}</span><span class="m"><span>${esc(meta(p))}</span></span><span class="go"><span class="go-t">See the work</span> <span aria-hidden="true">→</span></span></span>
    </button></li>`).join("");

  /* jump links under the intro */
  $("#jump").innerHTML = S.map((s, i) =>
    `<li><a href="#${s.id}"><span>${String(i + 1).padStart(2, "0")}</span>${esc(s.label)}</a></li>`).join("")
    + `<li><a href="#why"><span>${String(S.length + 1).padStart(2, "0")}</span>Why Babylist</a></li>`;

  /* one section per claim */
  const used = new Set();
  setTimeout(() => $$(".cstage").forEach(el => {
    const p = byId(el.dataset.cs); if (!p) return;
    mount(p, el, {}, true);
    el.classList.add("cstage");
    const st = $(".stage", el); if (st) st.classList.add("still");
  }), 0);
  $("#sections").innerHTML = S.map((s, si) => {
    (s.work || []).forEach(id => used.add(id));
    const tile = p => p.thumb || p.img
      ? `<img src="${p.thumb || size(p.img, 900)}" alt="" loading="lazy"${p.thumb ? "" : ' class="whole"'}>`
      : `<span class="w">${esc(p.cover || p.name || "")}</span>`;
    const stack = s.work
      ? `<div class="stack n${s.work.length}" aria-hidden="true">${s.work.map(byId).map((p, i) =>
          `<span class="tile t${i}${p.thumb || p.img ? "" : " blank"}" data-i="${i}" data-open="${p.id}" data-co="${(p.company || "").toLowerCase().replace(/[^a-z]+/g, "")}">${tile(p)}</span>`).join("")}</div>`
      : "";
    /* cycling list: only the bold lines show; one at a time opens with its text and image, then moves to the next */
    const cyc = () => `<div class="split cyc-wrap"><ul class="cyc" data-sec="${s.id}">${s.work.map(byId).map((p, i) => {
      const nm = (s.names || {})[p.id] || p.name || p.title;
      return `<li data-id="${p.id}"${i === 0 ? ' class="on"' : ""}>
        <button type="button" class="cy-h" id="cy-${s.id}-${i}-h" aria-expanded="${i === 0}" aria-controls="cy-${s.id}-${i}"><span class="cy-n">${esc(nm)}</span></button>
        <div class="cy-b" id="cy-${s.id}-${i}" role="region" aria-labelledby="cy-${s.id}-${i}-h"><div class="cy-in">
          <div class="cy-t"><p class="cy-d">${esc(p.why)}</p><p class="cy-m">${esc(meta(p))}</p>
            <button type="button" class="cy-go" data-open="${p.id}" aria-haspopup="dialog">See the work <span aria-hidden="true">→</span></button></div>
        </div></div>
      </li>`; }).join("")}</ul><div class="cy-stage"><div class="p-media"></div></div></div>`;
    const body = s.work && CYCLE ? cyc()
      : s.work
      ? `<div class="split">${stack}<ul class="work">${s.work.map(byId).map((p, i, all) => `
          <li${i === 0 ? ' class="lead"' : ""}><button type="button" data-open="${p.id}" aria-haspopup="dialog">
            <span data-co="${(p.company || "").toLowerCase().replace(/[^a-z]+/g, "")}" class="shot${CARD[p.id] && p.stage ? " cardstage cs-" + CARD[p.id] : ""}${p.img ? "" : " blank"}${p.thumb ? " fit-crop" : p.fit ? " fit-" + p.fit : ""}${p.stage && CTINT && p.stage.bg ? " tinted" : ""}"${p.stage && CTINT && p.stage.bg ? ` style="--c1:${p.stage.bg[0]};--c2:${p.stage.bg[1]};--c3:${p.stage.bg[2]};--c4:${p.stage.bg[3]}"` : ""}>${p.stage && CTINT && p.stage.bg ? `<span class="bblur" aria-hidden="true" style="${blurBg(p)}"></span>` : ""}${CARD[p.id] && p.stage ? `<span class="cstage" data-cs="${p.id}" role="img" aria-label="${esc(p.alt || p.name || "")}"></span>` : p.thumb ? `<img src="${p.thumb}" alt="${esc(p.alt)}" loading="lazy" class="crop">` : media(p, 1000)}${logo(p) ? `<span class="shot-logo" aria-hidden="true">${logo(p).replace(/alt="[^"]*"/, 'alt=""')}</span>` : ""}<span class="peek" aria-hidden="true">Open project</span></span>
            <span class="cap">${logo(p) ? `<span class="cl">${logo(p)}</span>` : ""}<span class="ttl"><span class="n">${esc((s.names || {})[p.id] || p.name || p.title)}</span><span class="co">${esc(meta(p))}${p.year ? "" : ` <span class="todo">year?</span>`}</span></span><span class="d"><strong>${rv((s.names || {})[p.id] || p.name || p.title, (RV.names || {})[p.id])}</strong> <span class="dt">${rv(p.why, (RV.why || {})[p.id])}</span></span>${(p.fill || []).map(f => `<span class="fill"><span class="todo">${esc(f)}</span></span>`).join("")}<span class="m"><span>${esc(meta(p))}</span>${p.year ? "" : ` <span class="todo">add year</span>`}</span><span class="go"><span class="go-t">See the work</span> <span aria-hidden="true">→</span></span></span>
          </button></li>`).join("")}</ul></div>`
      : `<ul class="points" style="--rows:${Math.ceil(s.points.length / 2)}">${s.points.map((t, i) =>
          `<li${(s.todo || []).includes(i) ? ' class="todo-li"' : ""}><span${(s.todo || []).includes(i) ? ' class="todo"' : ""}>${rv(t, (RV.points || {})[i])}</span></li>`).join("")}</ul>`;
    return `<section class="wrap block" id="${s.id}" aria-labelledby="${s.id}-h">
      ${s.art ? `<div class="sechead ${s.art.kind}"><div class="sh-t">` : ""}
      <p class="label${s.over ? " over" : ""}"><span>${s.over ? esc(s.over) : `<i>${String(si + 1).padStart(2, "0")}</i>${esc(s.label)}`}</span></p>
      <h2 class="claim" id="${s.id}-h">${esc(s.claim)}</h2>
      ${s.sub ? `<p class="sub">${esc(s.sub)}</p>` : ""}
      ${s.art ? `</div><button type="button" class="sh-art" data-open="${s.art.open}" aria-haspopup="dialog"><span class="sh-img"><img src="${s.art.img}" alt="${esc(s.art.alt)}" loading="lazy" decoding="async"></span><span class="sh-cap"><b>${esc(s.art.cap)}</b> ${esc(meta(byId(s.art.open)))} <span aria-hidden="true">→</span></span></button></div>` : ""}
      ${body}
    </section>`;
  }).join("");

  /* more work: everything not shown above */
  const rest = V2 ? (window.MORE_V2 || []).map(byId).filter(p => p && !used.has(p.id)) : P.filter(p => !used.has(p.id) && !p.hide);
  $("#more").innerHTML = rest.map(p => `
    <li><button type="button" data-open="${p.id}" aria-haspopup="dialog">
      <span class="t">${esc(p.title)}</span>
      <span class="c">${esc(p.company)}</span>
      <span class="y">${esc(p.year)}</span>
    </button></li>`).join("");

  const order = [...[...used].map(byId), ...rest];

  /* the logos across the top: hover or focus shows what each company is */
  $$(".logos li").forEach(li => {
    const im = $("img", li), k = im && Object.keys(ABOUT).find(c => c === im.alt);
    if (!k) return;
    li.classList.add("co-tip", "logo-tip"); li.dataset.tip = ABOUT[k]; li.tabIndex = 0;
    const sr = document.createElement("span"); sr.className = "vh"; sr.textContent = ` (${ABOUT[k]})`; li.append(sr);
  });
  /* underline only the first mention of each company in a block, so it stays quiet */
  function firstOnly(root) { const seen = new Set();
    root.querySelectorAll(".co-tip").forEach(t => { const k = t.dataset.tip;
      if (seen.has(k) || !t.getClientRects().length) t.replaceWith(t.firstChild.nodeValue); else seen.add(k); }); }
  $$("#sections li, #more li").forEach(firstOnly);
  firstOnly($(".hero"));

  if (V2) { const m = $("#more"); if (m) m.closest("section").hidden = true; }

  /* details panel */
  const dlg = $("dialog.panel");
  let openId = null, lastFocus = null;

  /* Draw each crop once into a 2x bitmap so the motion moves a plain image, not a heavy vector file */
  const RAST = new Map();
  const raster = f => {
    if (!/\.svg$/.test(f.img) && !f.rast) return Promise.resolve(null);
    const key = f.img + f.crop.join();
    if (!RAST.has(key)) RAST.set(key, (async () => {
      const im = new Image(); im.src = f.img; await im.decode();
      const [x, y, w, h] = f.crop, [W, H] = f.size, k = Math.min(Math.max(2, 1400 / (w * W)), 4096 / (w * W), 4096 / (h * H));
      const c = document.createElement("canvas"); c.width = Math.round(w * W * k); c.height = Math.round(h * H * k);
      c.getContext("2d").drawImage(im, x * W, y * H, w * W, h * H, 0, 0, c.width, c.height);
      const b = await new Promise(r => c.toBlob(r, "image/webp", 0.92));
      return b ? URL.createObjectURL(b) : null;
    })().catch(() => null));
    return RAST.get(key);
  };
  (window.requestIdleCallback || (cb => setTimeout(cb, 800)))(() => P.forEach(p => p.stage && p.stage.frames.forEach(raster)));

  /* builds a project's media (the gray stage and its pieces) into m; ctl holds that slot's timers */
  function mount(p, m, ctl, still) {
    clearTimeout(ctl.zt); clearTimeout(ctl.zd); ctl.tok = {};
    m.className = "p-media" + (p.img ? "" : " blank") + (p.fit ? " fit-" + p.fit : "") + (p.stage ? " staged" : "");
    m.innerHTML = media(p, 1500);
    if (p.stage && p.stage.wall) {
      /* Wallpaper: every screenshot whole, tiled in tilted columns; they drift in, then the wall slowly pans */
      const fr = p.stage.frames, cols = p.stage.wall;
      m.innerHTML = `<div class="stage wall${p.stage.wallClass ? " " + p.stage.wallClass : ""}${TINT && p.stage.bg ? " tinted" : ""}" role="img" aria-label="${esc((p.stage.wallCenter ? [p.stage.wallCenter] : []).concat(fr, p.stage.over || []).map(f => f.alt).join(". "))}"${TINT && p.stage.bg ? ` style="--c1:${p.stage.bg[0]};--c2:${p.stage.bg[1]};--c3:${p.stage.bg[2]};--c4:${p.stage.bg[3]}"` : ""}>${TINT && p.stage.bg ? `<span class="dbg" aria-hidden="true"><i></i><i></i><i></i></span>` : ""}<div class="wtrack"${p.stage.wallW ? ` style="width:${p.stage.wallW}%"` : ""}>${(p.stage.collage || []).map(([n, x, y, w, r = 0], q) => { const f = fr[n]; return `<img src="${f.img}" class="ctile${f.cls ? " " + f.cls : ""}" alt="" decoding="async" style="--i:${q};--r:${r}deg;left:${(x * 100).toFixed(2)}%;top:${(y * 100).toFixed(2)}%;width:${(w * 100).toFixed(2)}%;aspect-ratio:${f.ar || f.size[0] / f.size[1]}">`; }).join("")}${cols.map((col, c) =>
        `<div class="wcol" style="--c:${c}${p.stage.wallOff ? `;margin-top:${p.stage.wallOff[c]}cqw` : ""}">${col.map(k => fr[k]).map((f, r) =>
          `<img ${f.rast ? `data-k="${fr.indexOf(f)}"` : `src="${f.img}"`}${f.cls ? ` class="${f.cls}"` : ""} alt="" decoding="async" style="--i:${c * 2 + r};aspect-ratio:${p.stage.wallAr || f.size[0] / f.size[1]}">`).join("")}</div>`).join("")}${p.stage.wallCenter ? `<span class="wcenter" style="--w:${p.stage.wallCenter.w};--x:${p.stage.wallCenter.x ?? .5};--y:${p.stage.wallCenter.y ?? .5}"><img src="${p.stage.wallCenter.img}" alt="" decoding="async" style="aspect-ratio:${p.stage.wallCenter.ar}"></span>` : ""}</div>${(p.stage.over || []).length ? `<div class="wover">${p.stage.over.map((f, k) => {
        const [x, y, w, h] = f.crop, ar = (w * f.size[0]) / (h * f.size[1]), pc = v => (v * 100).toFixed(3) + "%";
        const covers = (f.covers || []).map(r => `<span class="scover" style="left:${pc((r[0] - x) / w)};top:${pc((r[1] - y) / h)};width:${pc(r[2] / w)};height:${pc(r[3] / h)};background:${r[4]}"></span>`).join("");
        return `<figure class="wpiece${f.chrome ? " chrome" : ""}${f.mframe ? " mframe" : ""}" style="--x:${f.at[0]};--y:${f.at[1]};--w:${f.at[2]};--k:${k}"><span class="sbody">${f.chrome ? `<span class="sbar" aria-hidden="true"><i></i><i></i><i></i></span>` : ""}<span class="swin" style="aspect-ratio:${ar.toFixed(4)}"><img src="${f.img}" alt="" decoding="async" style="width:${pc(1 / w)};left:${pc(-x / w)};top:${pc(-y / h)}">${covers}</span></span></figure>`;
      }).join("")}</div>` : ""}</div>`;
      const st = $(".stage", m);
      const token = ctl.tok = {};
      Promise.all(fr.map(raster)).then(urls => {
        if (ctl.tok !== token) return;
        st.querySelectorAll("img[data-k]").forEach(im => { const u = urls[+im.dataset.k]; im.src = u || fr[+im.dataset.k].img; });
        requestAnimationFrame(() => requestAnimationFrame(() => st.classList.add("in")));
      });
    } else if (p.stage && p.stage.board) {
      /* Board: one still card on a soft blurred color field, with every piece of the work laid out together */
      const fr = p.stage.frames, b = p.stage.board, pc = v => (v * 100).toFixed(3) + "%", bg = p.stage.bg || ["#2a2160", "#6b4fe0", "#3f8fd0", "#e9b48f"];
      const H = 100 / b.ar;
      m.className = "p-media deckm";
      m.innerHTML = `<figure class="board" style="aspect-ratio:${b.ar};--c1:${bg[0]};--c2:${bg[1]};--c3:${bg[2]};--c4:${bg[3]}">
        <span class="dbg" aria-hidden="true"><i></i><i></i><i></i></span>
        ${b.at.map(([n, x, y, w], q) => { const f = fr[n], [cx, cy, cw, ch] = f.crop, ar = (cw * f.size[0]) / (ch * f.size[1]);
          return `<span class="bpiece" style="left:${x}%;top:${(y / H * 100).toFixed(2)}%;width:${w}%;--q:${q}">
            ${f.tag ? `<span class="btag">${esc(f.tag)}</span>` : ""}
            <span class="dpiece${f.chrome ? " chrome" : ""}">${f.chrome ? `<span class="dbar" aria-hidden="true"><i></i><i></i><i></i><b>${esc(f.url || "")}</b></span>` : ""}<span class="dwin" style="aspect-ratio:${ar.toFixed(4)}"><img src="${f.img}" alt="${esc(f.alt)}" decoding="async" style="width:${pc(1 / cw)};left:${pc(-cx / cw)};top:${pc(-cy / ch)}"></span></span>
          </span>`; }).join("")}
      </figure>`;
      const st = $(".board", m), pieces = $$(".bpiece", st);
      const token = ctl.tok = {};
      Promise.all(fr.map(raster)).then(urls => {
        if (ctl.tok !== token) return;
        b.at.forEach(([n], q) => { const u = urls[n]; if (!u) return; const im = $(".dwin img", pieces[q]); im.src = u; im.style.cssText = "width:100%;left:0;top:0"; });
        requestAnimationFrame(() => requestAnimationFrame(() => st.classList.add("in")));
      });
    } else if (p.stage && p.stage.deck) {
      /* Deck: one rounded card per step on a soft blurred color field; the next card tilts up into place, the last tilts away */
      const fr = p.stage.frames, pc = v => (v * 100).toFixed(3) + "%", bg = p.stage.bg || ["#2a2160", "#6b4fe0", "#3f8fd0", "#e9b48f"];
      m.className = "p-media deckm";
      m.innerHTML = `<div class="deck" role="group" aria-roledescription="slideshow" aria-label="${esc(p.title)}" style="--c1:${bg[0]};--c2:${bg[1]};--c3:${bg[2]};--c4:${bg[3]}">
        <div class="dview">${fr.map((f, i) => {
          const [x, y, w, h] = f.crop, ar = (w * f.size[0]) / (h * f.size[1]);
          const wd = Math.min(f.chrome ? 80 : 84, (f.chrome ? 44 : 50) * ar);
          return `<figure class="dcard" data-i="${i}" aria-hidden="${i ? "true" : "false"}">
            <span class="dbg" aria-hidden="true"><i></i><i></i><i></i></span>
            ${f.tag ? `<figcaption class="dtag">${esc(f.tag)}</figcaption>` : ""}
            <span class="dpiece${f.chrome ? " chrome" : ""}" style="width:${wd.toFixed(2)}%">${f.chrome ? `<span class="dbar" aria-hidden="true"><i></i><i></i><i></i><b>${esc(f.url || "")}</b></span>` : ""}<span class="dwin" style="aspect-ratio:${ar.toFixed(4)}"><img src="${f.img}" alt="${esc(f.alt)}" decoding="async" style="width:${pc(1 / w)};left:${pc(-x / w)};top:${pc(-y / h)}"></span></span>
          </figure>`; }).join("")}</div>
        <div class="dpager">${fr.map((f, i) => `<button type="button" data-i="${i}" aria-label="${esc(f.label)}"></button>`).join("")}</div>
      </div>`;
      const st = $(".deck", m), cards = $$(".dcard", st), dots = $$(".dpager button", st);
      let cur = 0;
      const show = i => {
        cur = i;
        cards.forEach((c, k) => { c.classList.toggle("on", k === i); c.classList.toggle("past", k < i); c.classList.toggle("next", k > i); c.setAttribute("aria-hidden", k === i ? "false" : "true"); });
        dots.forEach((d, k) => d.setAttribute("aria-current", k === i ? "step" : "false"));
      };
      const hold = (p.stage.deckHold || 4.2) * 1000;
      const auto = i => { show(i); if (i < fr.length - 1 && !reduce) ctl.zt = setTimeout(() => auto(i + 1), hold); };
      const go = i => { clearTimeout(ctl.zt); show(Math.max(0, Math.min(fr.length - 1, i))); };
      dots.forEach((d, k) => d.addEventListener("click", () => go(k)));
      st.addEventListener("keydown", e => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); dots[cur].focus(); }
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); dots[cur].focus(); }
      });
      show(0);
      const token = ctl.tok = {};
      Promise.all(fr.map(raster)).then(urls => {
        if (ctl.tok !== token) return;
        urls.forEach((u, i) => { if (!u) return; const im = $(".dwin img", cards[i]); im.src = u; im.style.cssText = "width:100%;left:0;top:0"; });
        if (!reduce) ctl.zt = setTimeout(() => auto(1), hold);
      });
    } else if (p.stage) {
      /* Cropped pieces of the work arrive one at a time and stack, each settling from a slight rotation */
      let fr = p.stage.frames;
      const solo = SOLO && fr.length > 1;
      if (solo) {
        const area = f => f.size[0] * f.crop[2] * f.size[1] * f.crop[3];
        const big = fr.reduce((a, f) => area(f) > area(a) ? f : a);
        const sc = Math.min(1.12, Math.max(0.95, (big.front || [0, 0, 1])[2]));
        fr = [{ ...big, notag: true, hold: null, front: [0.5, 0.47, sc], past: [0.5, 0.47, sc, 0] }];
      }
      const hold = (p.stage.hold || 5) * 1000, pc = v => (v * 100).toFixed(3) + "%";
      m.innerHTML = `<div class="stage${solo || fr.length === 1 ? " solo" : ""}${p.stage.carousel ? " carousel" : ""}${p.stage.drift ? " drift" : ""}${p.stage.short ? " short" : ""}${p.stage.fan ? " fan" : ""}${p.stage.gentle ? " gentle" : ""}${TINT && p.stage.bg ? " tinted" : ""}" role="group" aria-roledescription="${p.stage.carousel ? "carousel" : "slideshow"}" aria-label="${esc(p.title)}"${TINT && p.stage.bg ? ` style="--c1:${p.stage.bg[0]};--c2:${p.stage.bg[1]};--c3:${p.stage.bg[2]};--c4:${p.stage.bg[3]}"` : ""}>
        ${TINT && p.stage.bg ? `<span class="dbg" aria-hidden="true"><i></i><i></i><i></i></span>` : ""}
        ${fr.map((f, i) => {
          const [x, y, w, h] = f.crop, ar = (w * f.size[0]) / (h * f.size[1]);
          /* fade every edge into the stage: cropped edges fade further than the page's own edges */
          const e = (cut, n) => (cut ? n : 3) + "%";
          const [ft, fr, fb, fl] = (f.fade || [0, 0, 0, 0]).map(v => v + "%");
          const fade = `--fade:linear-gradient(to right,transparent,#000 ${fl},#000 calc(100% - ${fr}),transparent),linear-gradient(to bottom,transparent,#000 ${ft},#000 calc(100% - ${fb}),transparent)`;
          const masks = (f.rows || []).map((r, k) =>
            `<span class="smask" style="left:${pc((r[0] - x) / w)};top:${pc((r[1] - y) / h)};width:${pc(r[2] / w)};height:${pc(r[3] / h)};--d:${(0.25 + k * 0.06).toFixed(2)}s"></span>`).join("");
          const covers = (f.covers || []).map(r =>
            `<span class="scover" style="left:${pc((r[0] - x) / w)};top:${pc((r[1] - y) / h)};width:${pc(r[2] / w)};height:${pc(r[3] / h)};background:${r[4]}"></span>`).join("");
          return `<figure class="spiece${f.chrome ? " chrome" : ""}${f.phone ? " phone" : ""}${f.bare ? " bare" : ""}${f.flat ? " flat" : ""}${f.tablet ? " tablet" : ""}${f.mframe ? " mframe" : ""}${f.shine ? " shine" : ""}${f.paper ? " paper" : ""}${f.html ? " htmlcard" : ""}${f.cls ? " " + f.cls : ""}" data-i="${i}" style="${fade};width:${Math.min(86, 61.7 * ar).toFixed(2)}%;${["fx","fy","fs","px","py","ps","pr"].map((n, q) => `--${n}:${[...(f.front || [0.5, 0.4167, 1]), ...(f.past || [0.5, 0.4167, 0.8, 0])][q]}`).join(";")}">
              ${f.notag ? "" : `<span class="slabel${f.tagAt === "below" ? " below" : ""}">${esc(f.tag || f.label)}</span>`}<span class="sbody">${f.chrome ? `<span class="sbar" aria-hidden="true"><i></i><i></i><i></i></span>` : ""}<span class="swin" style="aspect-ratio:${ar.toFixed(4)}${f.shine ? `;--m:url(${f.img})` : ""}">${f.html ? `<span class="shtml">${f.html}</span>` : `<img src="${f.img}" alt="${esc(f.alt)}" decoding="async" style="width:${pc(1 / w)};left:${pc(-x / w)};top:${pc(-y / h)}">`}${masks}${covers}</span></span>
            </figure>`;
        }).join("")}
        <p class="scap" aria-live="off"></p>
        <div class="steps">${fr.map((f, i) => `<button type="button" data-i="${i}" aria-label="${esc(f.label)}"></button>`).join("")}</div>
      </div>`;
      const st = $(".stage", m), pieces = $$(".spiece", st), dots = $$(".steps button", st), cap = $(".scap", st);
      if (st.classList.contains("solo")) {
        /* one image, centered and sized to fit the stage whole: nothing cut off at the bottom */
        const f0 = fr[0], ar = (f0.crop[2] * f0.size[0]) / (f0.crop[3] * f0.size[1]);
        const fit = () => { const W = st.clientWidth, H = st.clientHeight; if (W && H) pieces[0].style.width = Math.min(W * 0.84, H * 0.8 * ar) + "px"; };
        fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(st);
      }
      const show = i => {
        pieces.forEach((f, k) => {
          f.classList.toggle("on", k === i); f.classList.toggle("past", k < i);
          f.style.setProperty("--n", Math.max(0, i - k));
          f.classList.toggle("go", k === i && f.dataset.played !== "1");
          if (k === i) f.dataset.played = "1";
        });
        dots.forEach((d, k) => d.setAttribute("aria-current", k === i ? "step" : "false"));
        cap.textContent = fr[i].label;
        st.classList.toggle("after", fr.some((f, k) => f.after && k <= i));
      };
      const loop = !!p.stage.carousel;
      const auto = i => { show(i); if (!loop && i === fr.length - 1) ctl.zd = setTimeout(() => st.classList.add("settled"), 1600); if (loop || i < fr.length - 1) ctl.zt = setTimeout(() => auto((i + 1) % fr.length), fr[i].hold != null ? fr[i].hold * 1000 : hold); };
      clearTimeout(ctl.zt); clearTimeout(ctl.zd);
      /* Draw each crop once into a 2x bitmap so the motion moves a plain image, not a heavy vector file */
      const token = ctl.tok = {};
      st.classList.add("loading");
      Promise.all(fr.map(raster)).then(urls => {
        if (ctl.tok !== token) return;
        urls.forEach((u, i) => { if (!u) return; const im = $(".swin img", pieces[i]); im.src = u; im.style.cssText = "width:100%;left:0;top:0"; });
        st.classList.remove("loading");
        if (still) { show(fr.length - 1); st.classList.add("settled"); } else auto(0);
      });
      dots.forEach((d, k) => d.addEventListener("click", () => { cap.setAttribute("aria-live", "polite"); clearTimeout(ctl.zt); if (loop) auto(k); else show(k); }));
    }
    if (p.stage && (p.stage.wall || (p.stage.drift && !SOLO)) && !reduce && !still) {
      const pb = document.createElement("button"); pb.type = "button"; pb.className = "mpause";
      const set = () => { m.classList.toggle("paused", motionPaused); pb.setAttribute("aria-label", motionPaused ? "Play animation" : "Pause animation"); pb.innerHTML = motionPaused ? ICON_PLAY : ICON_PAUSE; };
      pb.addEventListener("click", () => { motionPaused = !motionPaused; set(); });
      m.append(pb); set();
    }
  }

  function fill(id) {
    const p = byId(id); openId = id;
    $("#p-meta").textContent = meta(p);
    mount(p, $("#p-media"), fill);
    /* the same soft blue blur as the cards, behind the project's images */
    { const st = $(".stage", $("#p-media")); const b = BLUR[p.id] || BLUE[[...p.id].reduce((n, c) => n + c.charCodeAt(0), 0) % BLUE.length];
      if (st && CTINT && b) st.insertAdjacentHTML("afterbegin", `<span class="bblur" aria-hidden="true" style="${blurStyle(b)}"></span>`); }
    $("#p-title").textContent = p.title;
    $("#p-why").textContent = p.why;
    let ab = $("#p-about");
    if (!ab) { ab = document.createElement("p"); ab.id = "p-about"; ab.className = "p-about"; $("#p-why").after(ab); }
    ab.textContent = CO_INTRO[p.company] || ""; ab.hidden = !CO_INTRO[p.company];

    const g = p.glance || {};
    const fact = (k, label, v) => v ? `<div><dt>${label}</dt><dd${todo(p, k)}>${esc(v)}</dd></div>` : "";
    $("#p-facts").innerHTML =
      fact("role", "Role", g.role) + fact("when", "When", g.when) + fact("badges", "Status", p.badges.join(", "));

    const s = p.story || {};
    const row = (k, label) => s[k] ? `<div><dt>${label}</dt><dd${todo(p, k)}>${esc(s[k])}</dd></div>` : "";
    const dec = (s.decisions || []).length
      ? `<div><dt>Key decisions</dt><dd><ul class="p-dec">${s.decisions.map(d => `<li><strong>${esc(d[0])}</strong> ${esc(d[1])}</li>`).join("")}</ul></dd></div>`
      : "";
    $("#p-story").innerHTML = row("problem", "Problem") + row("did", "What I did") + dec + row("outcome", "Outcome");

    const subj = encodeURIComponent(`Walkthrough request (Babylist): ${p.title}`);
    $("#p-gmail").href = `https://mail.google.com/mail/?view=cm&to=${EMAIL}&su=${subj}`;
    firstOnly($(".panel-in", dlg));
    $(".panel-in", dlg).scrollTop = 0; dlg.scrollTop = 0;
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
    reduce ? done() : setTimeout(done, 350);
  }
  const step = d => {
    const i = order.findIndex(p => p.id === openId);
    fill(order[(i + d + order.length) % order.length].id);
  };

  document.addEventListener("click", e => { const o = e.target.closest("[data-open]"); if (o) open(o.dataset.open); });
  /* Warm each panel's images before it opens: a card's own images on hover or focus, then the rest quietly after load */
  const warmed = new Set(), held = [];
  const warm = id => {
    if (warmed.has(id)) return; warmed.add(id);
    const p = byId(id); if (!p) return;
    const urls = new Set([p.img, ...((p.stage && p.stage.frames) || []).map(f => f.img)].filter(u => u && !/^https?:/.test(u) && !/\.svg$/.test(u)));
    urls.forEach(u => { const im = new Image(); im.decoding = "async"; im.fetchPriority = "low"; im.src = u; held.push(im); });
  };
  const warmFrom = e => { const o = e.target.closest && e.target.closest("[data-open]"); if (o) warm(o.dataset.open); };
  document.addEventListener("pointerover", warmFrom, { passive: true });
  document.addEventListener("focusin", warmFrom);
  document.addEventListener("touchstart", warmFrom, { passive: true });
  const warmAll = () => {
    const ids = [...new Set([...document.querySelectorAll("[data-open]")].map(o => o.dataset.open))];
    let k = 0; const next = () => { if (k >= ids.length) return; warm(ids[k++]); (window.requestIdleCallback || (f => setTimeout(f, 200)))(next); };
    next();
  };
  if (document.readyState === "complete") setTimeout(warmAll, 600); else addEventListener("load", () => setTimeout(warmAll, 600), { once: true });
  $(".close", dlg).addEventListener("click", close);
  $$("[data-step]", dlg).forEach(b => b.addEventListener("click", () => step(+b.dataset.step)));
  dlg.addEventListener("cancel", e => { e.preventDefault(); close(); });
  dlg.addEventListener("click", e => { if (e.target === dlg) close(); });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || document.body.classList.contains("tips-off")) return;
    if (document.querySelector(".co-tip:hover, .co-tip:focus-visible, button:focus-visible .co-tip")) { document.body.classList.add("tips-off"); e.preventDefault(); e.stopPropagation(); }
  }, true);
  ["pointermove", "focusin"].forEach(t => document.addEventListener(t, e => {
    if (document.body.classList.contains("tips-off") && (t === "focusin" || !e.target.closest(".co-tip"))) document.body.classList.remove("tips-off");
  }));
  dlg.addEventListener("keydown", e => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });

  /* copy email */
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    const t = $(".ct", b) || b;
    try { await navigator.clipboard.writeText(b.dataset.copy); t.textContent = "Copied ✓"; b.classList.add("done"); }
    catch { t.textContent = b.dataset.copy; }
    setTimeout(() => { t.textContent = b.dataset.copy; b.classList.remove("done"); }, 2200);
  }));
})();

/* Images / Text only toggle (remembered on this device) */
(function () {
  const btns = document.querySelectorAll(".view:not(.version) button");
  function set(v) {
    document.body.classList.toggle("text-only", v === "text");
    document.body.classList.toggle("hybrid", v === "hybrid");
    document.body.classList.toggle("gallery", v === "images");
    document.body.classList.toggle("collage", v === "collage");
    btns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === v)));
    try { localStorage.setItem("layout", v); } catch (e) {}
  }
  btns.forEach(b => b.addEventListener("click", () => set(b.dataset.view)));
  let saved = null; try { saved = localStorage.getItem("layout"); } catch (e) {}
  if (btns.length) set(saved === "text" ? "text" : "images");
})();

/* Collage view: hovering a row (or its picture) brings that picture to the center of the group */
(function () {
  const pick = (split, i) => { if (split) split.dataset.active = i; };
  document.addEventListener("mouseover", e => {
    const li = e.target.closest(".split .work > li");
    if (li) return pick(li.closest(".split"), [...li.parentNode.children].indexOf(li));
    const t = e.target.closest(".split .tile");
    if (t) pick(t.closest(".split"), t.dataset.i);
  });
  document.addEventListener("focusin", e => {
    const li = e.target.closest(".split .work > li");
    if (li) pick(li.closest(".split"), [...li.parentNode.children].indexOf(li));
  });
  document.addEventListener("mouseout", e => {
    const sp = e.target.closest(".split");
    if (sp && !sp.contains(e.relatedTarget)) delete sp.dataset.active;
  });
})();


/* hero: bring the work in once its images are ready */
(function () {
  const art = document.querySelector(".hero-art");
  if (!art) return;
  const imgs = [...art.querySelectorAll("img")];
  Promise.all(imgs.map(i => i.decode ? i.decode().catch(() => {}) : null))
    .then(() => requestAnimationFrame(() => requestAnimationFrame(() => art.classList.add("in"))));
})();

/* hero slideshow: advances every 6.5s, pauses on hover or focus and when the tab is hidden; no autoplay with reduced motion */
(function () {
  const root = document.querySelector(".hero-show");
  if (!root) return;
  const slides = [...root.querySelectorAll(".hs-slide")], dots = [...root.querySelectorAll(".hs-dots button")];
  let i = 0, t = null, paused = false;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go = n => {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => { const on = k === i; s.classList.toggle("on", on); s.inert = !on; s.setAttribute("aria-hidden", on ? "false" : "true"); });
    dots.forEach((d, k) => d.setAttribute("aria-current", k === i ? "true" : "false"));
  };
  const tick = () => { clearTimeout(t); if (!still && !paused && !document.hidden) t = setTimeout(() => { go(i + 1); tick(); }, 6500); };
  dots.forEach((d, k) => d.addEventListener("click", () => { go(k); tick(); }));
  slides.forEach(s => { const b = s.querySelector(".hs-go"); const m = s.querySelector(".hs-media > *");
    if (b && m) m.addEventListener("click", () => b.click()); });
  root.addEventListener("mouseenter", () => { paused = true; clearTimeout(t); });
  root.addEventListener("mouseleave", () => { paused = false; tick(); });
  root.addEventListener("focusin", () => { paused = true; clearTimeout(t); });
  root.addEventListener("focusout", e => { if (!root.contains(e.relatedTarget)) { paused = false; tick(); } });
  document.addEventListener("visibilitychange", tick);
  go(0); tick();
})();

/* cycling lists: bold lines on the left, one fixed stage box on the right showing the open item's project; advances once that stage has played, while on screen; pauses on hover or focus */
(function () {
  const lists = [...document.querySelectorAll(".cyc")];
  if (!lists.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const byId = id => (window.PROJECTS || []).find(p => p.id === id);
  const dur = id => { const st = (byId(id) || {}).stage; if (!st) return 7000; if (st.wall) return 11000;
    const hold = st.hold || 5, fr = st.frames || [];
    return Math.max(7000, Math.round((fr.slice(0, -1).reduce((a, f) => a + (f.hold != null ? f.hold : hold), 0) + 3.5) * 1000)); };
  lists.forEach(ul => {
    const items = [...ul.children], ctl = {}, box = ul.parentElement.querySelector(".cy-stage"), slot = box.querySelector(".p-media");
    let i = 0, t = null, seen = false, held = false, shown = null, swap = null;
    const mountAt = k => { const id = items[k].dataset.id; if (!seen || shown === id) return;
      const first = shown === null; shown = id; clearTimeout(swap);
      const put = () => { if (shown !== id) return; slot.className = "p-media"; window.__mountStage && window.__mountStage(id, slot, ctl); box.classList.remove("swap"); };
      if (first) put(); else { box.classList.add("swap"); swap = setTimeout(put, 320); } };
    const set = n => {
      i = (n + items.length) % items.length;
      items.forEach((li, k) => { const on = k === i; li.classList.toggle("on", on); li.querySelector(".cy-h").setAttribute("aria-expanded", on);
        li.querySelectorAll(".cy-go").forEach(b => b.tabIndex = on ? 0 : -1); });
      box.setAttribute("aria-label", "Work from: " + items[i].querySelector(".cy-n").textContent);
      mountAt(i);
      return dur(items[i].dataset.id);
    };
    let ms = 7000;
    const run = () => { clearTimeout(t); const go = !still && seen && !held && !document.hidden;
      if (go) t = setTimeout(() => { ms = set(i + 1); run(); }, ms); };
    items.forEach((li, k) => li.querySelector(".cy-h").addEventListener("click", () => { ms = set(k); run(); }));
    box.addEventListener("click", e => { if (e.target.closest(".steps, .mpause")) return; items[i].querySelector(".cy-go").click(); });
    const wrap = ul.parentElement;
    wrap.addEventListener("pointerenter", () => { held = true; run(); });
    wrap.addEventListener("pointerleave", () => { held = false; run(); });
    wrap.addEventListener("focusin", () => { held = true; run(); });
    wrap.addEventListener("focusout", e => { if (!wrap.contains(e.relatedTarget)) { held = false; run(); } });
    new IntersectionObserver(es => { const was = seen; seen = es[0].isIntersecting; if (seen && !was) mountAt(i); run(); }, { rootMargin: "-35% 0px -35% 0px", threshold: 0 }).observe(wrap); /* "on screen" = the section reaches the middle band of the window */
    document.addEventListener("visibilitychange", run);
    ms = set(0); run();
  });
})();

/* no orphans: join the last two words of each text block with a no-break space (backs up text-wrap: pretty) */
(function () {
  const sel = "h1, h2, h3, p, li, dd, figcaption, .lede, .pitch, .note, .sub, .work .d, .work .d strong, .work .d .dt, .claim, .foot span";
  const glue = el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let last = null;
    while (w.nextNode()) if ((w.currentNode.nodeValue || "").trim()) last = w.currentNode;
    if (!last) return;
    const s = last.nodeValue, v = s.replace(/\s+$/, "");
    if (/\u00a0\S+$/.test(v)) return; /* already joined */
    const i = v.lastIndexOf(" ");
    if (i > 0) last.nodeValue = v.slice(0, i) + "\u00a0" + v.slice(i + 1) + s.slice(v.length);
  };
  const run = root => root.querySelectorAll(sel).forEach(el => { try { glue(el); } catch (e) {} });
  run(document);
  /* the project panel is filled when opened: glue it each time */
  const p = document.querySelector("dialog.panel");
  if (p) new MutationObserver(() => { clearTimeout(run.t); run.t = setTimeout(() => run(p), 30); }).observe(p, { childList: true, subtree: true });
})();
