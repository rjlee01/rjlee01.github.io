(() => {
  "use strict";

  const G = window.GIFT;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fill = (s) => String(s).replace(/\{(pup|couple|from)\}/g, (_, k) => G[k]);
  const esc = (s) => fill(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ── State (per device) ─────────────────────────────────── */
  const KEY = "xmas-2026";
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } },
    set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private mode: fine */ } },
  };
  const DEFAULTS = () => ({
    unlocked: false, opened: false, night: null, afternoon: null, golden: null, table: null, nightcap: null, custom: {}, units: "F", kbbq: 0,
    seen: {}, unwrapped: {}, letterOpen: false, giftcard: false, announced: false, sealed: false, muted: false,
  });
  const state = Object.assign(DEFAULTS(), store.get());
  const save = () => store.set(state);

  const pick = {
    night: () => G.nights.find((n) => n.id === state.night),
    table: () => G.restaurants.find((r) => r.id === state.table),
    afternoon: () => (state.afternoon === G.activity.id ? G.activity : undefined),
    golden: () => G.golden.find((g) => g.id === state.golden),
    nightcap: () => G.bars.find((b) => b.id === state.nightcap),
  };
  const CHOICES = ["night", "afternoon", "golden", "table", "nightcap"];
  const allPicked = () => CHOICES.every((k) => pick[k]());
  const LISTS = { table: () => G.restaurants, golden: () => G.golden, nightcap: () => G.bars };
  // What to call a pick: the option's name, or what they typed for a "your pick" option.
  const label = (field) => {
    const o = pick[field]?.();
    if (!o) return undefined;
    return o.custom ? (state.custom?.[field]?.trim() || o.name) : o.name;
  };

  /* ── Dates ──────────────────────────────────────────────── */
  const toDate = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmt = (iso, opts) => toDate(iso).toLocaleDateString("en-US", opts);
  const fmtShort = (iso) => fmt(iso, { weekday: "short", month: "short", day: "numeric" });
  const fmtLong = (iso) => fmt(iso, { weekday: "long", month: "long", day: "numeric" });
  const daysUntil = (iso) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((toDate(iso) - today) / 864e5);
  };
  const awayText = (iso) => {
    const d = daysUntil(iso);
    return d > 1 ? `${d} sleeps away` : d === 1 ? "Tomorrow!" : d === 0 ? "Tonight!" : "Already happened";
  };

  /* ── Icons ──────────────────────────────────────────────── */
  const svg = (inner, vb = "0 0 24 24") =>
    `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICON = {
    check: svg('<path d="M5 12.5l4.2 4L19 7" stroke-width="2.6"/>'),
    lock: svg('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
    bow: '<svg viewBox="0 0 34 24" aria-hidden="true"><path d="M17 11C13 3 3 2 3 9s10 5 14 2zm0 0c4-8 14-9 14-2s-10 5-14 2z" fill="#e3cc94"/><path d="M15.5 12 11 22l3-1 1.4 2.5L18 13zm3 0L23 22l-3-1-1.4 2.5L16 13z" fill="#c8a45d"/><rect x="14" y="8" width="6" height="6.5" rx="2.4" fill="#c8a45d"/></svg>',
  };

  const miniBow = (id) => `
    <svg class="mini-bow" viewBox="0 0 240 170" aria-hidden="true">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffaf0"/><stop offset=".55" stop-color="#efe4cd"/><stop offset="1" stop-color="#cdbd9a"/>
      </linearGradient></defs>
      <path d="M120 84C92 30 22 22 20 64c-2 38 64 44 100 20z" fill="url(#${id})"/>
      <path d="M120 84c28-54 98-62 100-20 2 38-64 44-100 20z" fill="url(#${id})"/>
      <path d="M120 84C96 58 52 52 46 70c6 16 46 22 74 14zm0 0c24-26 68-32 74-14-6 16-46 22-74 14z" fill="#b3a07a" opacity=".45"/>
      <rect x="104" y="68" width="32" height="34" rx="12" fill="url(#${id})"/>
    </svg>`;

  // Noki, front view: a white Samoyed puppy in a Santa hat.
  const INK = "#13271d", FUR = "#fffdf8";
  const inkA = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const fluff = (circles, fill) =>
    circles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 3.5}" fill="${INK}"/>`).join("") +
    circles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join("");
  const PUP_SVG = `
    <svg viewBox="0 0 220 220" aria-hidden="true">
      <path d="M58 104L64 40L110 80Z" fill="${FUR}" ${inkA}/><path d="M69 90L72 56L99 80Z" fill="#f2c4c0"/>
      <path d="M162 104L156 40L110 80Z" fill="${FUR}" ${inkA}/><path d="M151 90L148 56L121 80Z" fill="#f2c4c0"/>
      ${fluff([[110, 122, 54], [66, 142, 24], [154, 142, 24], [86, 172, 24], [134, 172, 24], [110, 180, 26], [80, 92, 16], [140, 92, 16]], FUR)}
      <ellipse cx="110" cy="186" rx="34" ry="10" fill="#e6eae5"/>
      <ellipse cx="88" cy="118" rx="7.5" ry="8.5" fill="#1a1512"/><ellipse cx="132" cy="118" rx="7.5" ry="8.5" fill="#1a1512"/>
      <circle cx="90.6" cy="114.4" r="2.6" fill="#fff"/><circle cx="134.6" cy="114.4" r="2.6" fill="#fff"/>
      <ellipse cx="72" cy="142" rx="9" ry="5" fill="#f2a7a0" opacity=".5"/><ellipse cx="148" cy="142" rx="9" ry="5" fill="#f2a7a0" opacity=".5"/>
      <path d="M100 136q10-6 20 0-2 9-10 11-8-2-10-11z" fill="#1a1512"/>
      <path d="M104 156q6 13 12 0z" fill="#ef8f95" stroke="#1a1512" stroke-width="1.5"/>
      <path d="M110 147v5m0 0q-8 8-16 2m16-2q8 8 16 2" stroke="#1a1512" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M80 82Q98 30 148 40Q170 46 174 70L160 74Q154 58 142 60Q146 70 146 82Z" fill="#1d3d2f" ${inkA}/>
      <rect x="74" y="74" width="80" height="17" rx="8.5" fill="#f6efe2" ${inkA} transform="rotate(-6 114 82)"/>
      <circle cx="172" cy="74" r="10" fill="#f6efe2" ${inkA}/>
      <path d="M80 200q30 12 60 0" stroke="#c8a45d" stroke-width="8" fill="none" stroke-linecap="round"/>
      <circle cx="110" cy="208" r="7" fill="#e3cc94" stroke="#8f6f35" stroke-width="1.5"/>
    </svg>`;

  /* ── Snow + confetti ────────────────────────────────────── */
  const fx = (() => {
    const snow = $("#snow"), conf = $("#confetti");
    const sx = snow.getContext("2d"), cx = conf.getContext("2d");
    const COLORS = ["#e3cc94", "#c8a45d", "#f6efe2", "#a9bdb0", "#fffaf0"];
    let W = 0, H = 0, dpr = 1, flakes = [], bits = [];

    const flake = (anywhere) => {
      const r = Math.random() * 2.1 + 0.6;
      return { x: Math.random() * W, y: anywhere ? Math.random() * H : -8, r, vy: r * 0.32 + 0.2, ph: Math.random() * 6.28, a: Math.random() * 0.45 + 0.35 };
    };
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      for (const [c, ctx] of [[snow, sx], [conf, cx]]) {
        c.width = W * dpr; c.height = H * dpr;
        c.style.width = W + "px"; c.style.height = H + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const target = reduced ? 0 : Math.min(150, Math.round((W * H) / 9000));
      while (flakes.length < target) flakes.push(flake(true));
      flakes.length = target;
    }
    function star(ctx, r) {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 ? r * 0.38 : r, a = (i * Math.PI) / 4;
        ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath(); ctx.fill();
    }
    function tick(t) {
      sx.clearRect(0, 0, W, H);
      sx.fillStyle = "#fff";
      for (const f of flakes) {
        f.y += f.vy; f.x += Math.sin(t / 1600 + f.ph) * 0.35;
        if (f.y > H + 8) Object.assign(f, flake(false));
        sx.globalAlpha = f.a;
        sx.beginPath(); sx.arc(f.x, f.y, f.r, 0, 6.28); sx.fill();
      }
      if (bits.length) {
        cx.clearRect(0, 0, W, H);
        for (const b of bits) {
          b.vy += 0.2; b.vx *= 0.985; b.vy *= 0.985;
          b.x += b.vx; b.y += b.vy; b.rot += b.vr; b.life -= 0.0045;
          cx.save();
          cx.globalAlpha = Math.max(0, Math.min(1, b.life * 1.6));
          cx.translate(b.x, b.y); cx.rotate(b.rot);
          cx.fillStyle = b.c;
          b.star ? star(cx, b.w * 0.9) : cx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
          cx.restore();
        }
        bits = bits.filter((b) => b.life > 0 && b.y < H + 40);
        if (!bits.length) cx.clearRect(0, 0, W, H);
      }
      requestAnimationFrame(tick);
    }
    function burst(x = W / 2, y = H / 2, n = 160) {
      if (reduced) return;
      // A modal <dialog> sits in the top layer, above any z-index — draw inside it while it's open.
      const host = $("#sheet").open ? $("#sheet") : document.body;
      if (conf.parentNode !== host) host.appendChild(conf);
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * 6.28, sp = Math.random() * 10 + 3;
        bits.push({
          x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 5,
          rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
          w: Math.random() * 7 + 4, h: Math.random() * 4 + 2,
          c: COLORS[i % COLORS.length], star: Math.random() < 0.28, life: 1,
        });
      }
    }
    addEventListener("resize", resize);
    resize();
    requestAnimationFrame(tick);
    return { burst };
  })();

  /* ── Screens ────────────────────────────────────────────── */
  function show(id) {
    $$(".screen").forEach((s) => s.classList.toggle("is-active", s.id === id));
    document.body.dataset.screen = id;
  }
  function enterHub(animate) {
    show("hub");
    const hub = $("#hub");
    hub.classList.remove("in-town");
    document.body.classList.remove("hub-ready");
    hub.classList.remove("is-revealed", "is-settled");
    clearTimeout(enterHub.t);
    if (!animate) return hub.classList.add("is-settled");
    void hub.offsetWidth; // restart the entrance animation
    hub.classList.add("is-revealed");
    // Once it has played, freeze it so re-rendered tiles don't replay their delays.
    enterHub.t = setTimeout(() => hub.classList.add("is-settled"), 2000);
  }

  // "Ready? Awoo woo!" → a wall of snow sweeps up, Noki dashes across, and it clears onto the snow park.
  const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
  function showTown() {
    $("#hub").classList.add("in-town");
    scrollTo(0, 0);
    town.render();
    document.body.classList.add("hub-ready");
    const hello = allPicked() && !state.giftcard ? "One more present is waiting…" : state.unwrapped.night ? "Awoo! Welcome back." : "Awoo! Tap a present.";
    setTimeout(() => town.say(hello, 3200), reduced ? 0 : 900);
  }
  async function enterTown() {
    const wipe = $("#snowwipe");
    if (reduced) return showTown();
    wipe.hidden = false;
    wipe.classList.remove("go"); void wipe.offsetWidth; wipe.classList.add("go");
    await wait(720);   // fully covered
    showTown();
    await wait(1000);
    wipe.hidden = true;
  }
  $("#to-town").addEventListener("click", enterTown);

  /* ── 1. Lock ────────────────────────────────────────────── */
  const normalize = (s) => s.toLowerCase().replace(/[^a-z]/g, "");
  async function hash(str) {
    try {
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      return sha256Hex(str); // crypto.subtle needs https or localhost
    }
  }
  $("#lock-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const input = $("#pw"), err = $("#lock-error"), wrap = $("#tag-wrap");
    if ((await hash(normalize(input.value))) === G.passwordHash) {
      state.unlocked = true; save();
      startMusic();
      input.blur();
      $("#lock").classList.add("is-unlocked");
      setTimeout(() => show("gift"), reduced ? 0 : 650);
    } else {
      err.textContent = "Hmm, that sounds a little grinchy. Try again.";
      wrap.classList.remove("shake"); void wrap.offsetWidth; wrap.classList.add("shake");
      input.select();
    }
  });

  /* ── 2. Gift ────────────────────────────────────────────── */
  $("#box").addEventListener("click", () => {
    const gift = $("#gift");
    if (gift.classList.contains("is-opening")) return;
    gift.classList.add("is-opening");
    // Hub sits underneath (still invisible) while the paper parts.
    $("#hub").classList.add("is-active");
    const bow = $(".bow").getBoundingClientRect();
    setTimeout(() => fx.burst(bow.left + bow.width / 2, bow.top + bow.height / 2), 900);
    setTimeout(() => {
      gift.classList.remove("is-opening");
      state.opened = true; save();
      enterHub(true);
    }, reduced ? 0 : 1500);
  });

  /* ── 3. Hub: the town ───────────────────────────────────── */
  const PLACES = [
    { key: "night", no: "01", title: "The Night", kicker: "No. 1 · The night",
      status: () => (pick.night() ? fmtShort(pick.night().date) : "Fri or Sat?") },
    { key: "afternoon", no: "02", title: "The Afternoon", kicker: "No. 2 · The afternoon",
      status: () => pick.afternoon()?.name ?? "A surprise" },
    { key: "golden", no: "03", title: "The Golden Hour", kicker: "No. 3 · Five o'clock",
      status: () => label("golden") ?? "Before dinner" },
    { key: "table", no: "04", title: "The Table", kicker: "No. 4 · Dinner",
      status: () => label("table") ?? "Choose your spot" },
    { key: "nightcap", no: "05", title: "The Nightcap", kicker: "No. 5 · After dinner",
      status: () => label("nightcap") ?? "One more round" },
    { key: "note", no: "06", title: "A Note", kicker: "No. 6 · A note",
      status: () => (state.letterOpen ? "Read" : "Still sealed") },
    { key: "pup", no: "07", title: `${G.pup}'s Place`, kicker: `No. 7 · ${G.pup}'s night in`,
      status: () => `${G.pup} stays with ${G.from}` },
    { key: "after", no: "08", title: "One More Thing", kicker: "",
      status: () => (state.giftcard ? "Dinner's covered" : "Waiting for you") },
  ];
  const isDone = (key) => (key in pick ? !!pick[key]() : key === "note" ? !!state.letterOpen : !!state.seen[key]);
  const townStatus = (key) => {
    if (key === "after") return !allPicked() ? "locked" : state.giftcard ? "done" : "new";
    const unwrapped = state.unwrapped[key] || (key === "afternoon" && pick.afternoon());
    return !unwrapped ? "new" : isDone(key) ? "done" : "open";
  };

  const town = createTown({
    el: $("#town"), places: PLACES, reduced,
    status: townStatus,
    markUnwrapped(key) {
      state.unwrapped[key] = true;
      if (key === "afternoon") state.afternoon = G.activity.id;
      save(); renderList(); renderBar();
    },
    onArrive: (key, from) => (key === "after" ? openStage(from) : openPanel(key)),
    burst: (x, y, n) => fx.burst(x, y, n),
  });

  function renderList() {
    $("#list").innerHTML = PLACES.map((p) => {
      const st = townStatus(p.key);
      return `<button type="button" class="chip is-${st}" data-go="${p.key}">
        <span class="chip-dot">${st === "done" ? ICON.check : st === "locked" ? ICON.lock : st === "new" ? ICON.bow : "?"}</span>
        <span class="chip-text"><b>${esc(p.title)}</b><small>${esc(st === "locked" ? "Locked for now" : st === "new" ? "Unopened" : p.status())}</small></span>
      </button>`;
    }).join("");
  }
  function renderBar() {
    const parts = [pick.night() && fmtShort(pick.night().date), pick.afternoon()?.name, label("golden"), label("table"), label("nightcap")].filter(Boolean);
    const left = CHOICES.filter((k) => !pick[k]()).length;
    const waiting = allPicked() && !state.giftcard;
    $("#bar-text").innerHTML = waiting ? "All picked. <b>One more present</b> is waiting…"
      : parts.length ? parts.map((p) => `<b>${esc(p)}</b>`).join(" · ") + (left ? ` · ${left} to go` : "")
      : "Make your picks, then lock it in.";
    $("#bar-btn").textContent = waiting ? "Find it →" : "All done →";
  }
  const renderPill = () => ($("#date-pill").textContent = fill(G.datePill));
  // The next unfinished spot, in order (skipping `except`, the panel you're in).
  function nextUp(except) {
    const n = PLACES.find((p) => p.key !== "after" && p.key !== except && townStatus(p.key) !== "done");
    return n ? n.key : allPicked() && !state.giftcard ? "after" : null;
  }
  function renderGuide() {
    const n = nextUp(), started = Object.keys(state.unwrapped).length > 0;
    $("#guide").innerHTML = !started ? `Seven presents are hidden around the park. Tap one and ${esc(G.pup)} will walk you there.`
      : n === "after" ? `One more present… walk ${esc(G.pup)} off to the <b>right</b> →`
      : n ? `Next up: walk ${esc(G.pup)} to <b>${esc(place(n).title)}</b>`
      : "That's everything! Tap <b>All done</b> below.";
  }
  const refresh = () => { renderList(); renderBar(); renderPill(); renderGuide(); town.update(); };

  /* ── Sheet panels ───────────────────────────────────────── */
  const sheet = $("#sheet"), body = $("#sheet-body");
  let current = null;

  // No "Next" buttons: picks send you straight back to the park, where Noki points to the next spot.
  const nextFoot = (key) => {
    const n = nextUp(key);
    const hint = key in pick && key !== "afternoon" ? "Pick one and you'll head straight back to the park."
      : n && n !== "after" ? `Then walk ${G.pup} to ${place(n).title}.` : "";
    return `<div class="sheet-foot">
      <p class="foot-hint">${esc(hint)}</p>
      <button type="button" class="btn btn-ever" data-close>Back to town →</button>
    </div>`;
  };
  const mapsUrl = (o) => o.url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.name + " Boston")}`;
  const ART = {
    grill: svg('<rect x="3.5" y="12" width="17" height="3" rx="1.5"/><path d="M6 15l-2 5M18 15l2 5M12 15v5M8 9.5c0-2 2-2 2-4.5M12 9.5c0-2 2-2 2-4.5M16 9.5c0-2 2-2 2-4.5"/>'),
    moon: svg('<path d="M15.5 3.5a8.5 8.5 0 1 0 5 14 7.5 7.5 0 0 1-5-14z"/><path d="M5 5h2.4M6.2 3.8v2.4M17.5 9.5h2.4M18.7 8.3v2.4"/>'),
  };
  const KBBQ_LINES = ["KBBQ it is.", "Still KBBQ.", "jk, just choose anything 😂"];
  const PIN = svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>');
  const optionList = (field, items) => `<div class="opts">${items.map((o) => {
    const on = state[field] === o.id;
    return `
      <div class="opt ${on ? "is-on" : ""}">
        <button type="button" class="opt-main" data-pick="${field}" data-id="${o.id}" aria-pressed="${on}">
          ${o.img ? `<img class="opt-img" src="${esc(o.img)}" alt="Inside ${esc(o.name)}" loading="lazy">`
                  : o.art ? `<span class="opt-art">${ART[o.art] || ""}</span>` : ""}
          <span class="opt-body ${o.img || o.art ? "" : "is-plain"}">
            <span class="opt-meta">${esc(o.cuisine)}</span>
            <span class="opt-name">${esc(o.name)}</span>
            ${o.area ? `<span class="opt-loc">${PIN}${esc(o.area)}</span>` : ""}
            <span class="opt-blurb">${esc(o.blurb)}</span>
            ${o.try ? `<span class="opt-try"><b>Try</b>${esc(o.try)}</span>` : ""}
          </span>
          <span class="opt-radio">${ICON.check}</span>
        </button>
        ${o.custom
          ? (on ? `<label class="opt-custom"><span class="sr-only">Which spot?</span><input type="text" data-custom="${field}" value="${esc(state.custom?.[field] || "")}" placeholder="${esc(o.placeholder || "Where?")}" maxlength="60" enterkeyhint="done"><span class="opt-custom-hint" aria-live="polite">${KBBQ_LINES[state.kbbq - 1] || ""}</span></label>
              ${o.suggest ? `<div class="opt-suggest"><span class="opt-suggest-label">✨ Recommended for you</span>${o.suggest.map((x) =>
                `<button type="button" class="suggest" data-suggest="${field}" data-val="${esc(x)}">${esc(x)}</button>`).join("")}</div>` : ""}` : "")
          : o.url || o.area ? `<a class="opt-link" href="${esc(mapsUrl(o))}" target="_blank" rel="noopener">Look it up ↗</a>` : ""}
      </div>`;
  }).join("")}</div>`;

  // Weather for each night, with a °F/°C switch.
  const WX = (c) => c === 0 ? ["sun", "Sunny"] : c === 1 ? ["sun", "Mostly sunny"] : c === 2 ? ["partly", "Partly cloudy"]
    : c === 3 ? ["cloud", "Cloudy"] : c <= 48 ? ["cloud", "Foggy"] : c <= 57 ? ["rain", "Drizzle"] : c <= 67 ? ["rain", "Rainy"]
    : c <= 77 ? ["snow", "Snowy"] : c <= 82 ? ["rain", "Showers"] : c <= 86 ? ["snow", "Snow showers"] : ["storm", "Stormy"];
  const sunG = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f2c14e"/><g stroke="#f2c14e" stroke-width="2" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
    const t = (a * Math.PI) / 180; return `<path d="M${(cx + Math.cos(t) * (r + 3)).toFixed(1)} ${(cy + Math.sin(t) * (r + 3)).toFixed(1)}L${(cx + Math.cos(t) * (r + 6)).toFixed(1)} ${(cy + Math.sin(t) * (r + 6)).toFixed(1)}"/>`; }).join("")}</g>`;
  const cloudG = (fill = "#c9d3d6") => `<path d="M9 27h17a6 6 0 0 0 0-12 8 8 0 0 0-15-2A6 6 0 0 0 9 27z" fill="${fill}" stroke="#13271d" stroke-width="1.6"/>`;
  const WX_ICON = {
    sun: `<svg viewBox="0 0 36 36" aria-hidden="true">${sunG(18, 18, 7)}</svg>`,
    partly: `<svg viewBox="0 0 36 36" aria-hidden="true">${sunG(13, 12, 5.5)}${cloudG("#e8edee")}</svg>`,
    cloud: `<svg viewBox="0 0 36 36" aria-hidden="true">${cloudG()}</svg>`,
    rain: `<svg viewBox="0 0 36 36" aria-hidden="true">${cloudG()}<path d="M13 30l-1.5 3M19 30l-1.5 3M25 30l-1.5 3" stroke="#4f7d8a" stroke-width="2" stroke-linecap="round"/></svg>`,
    snow: `<svg viewBox="0 0 36 36" aria-hidden="true">${cloudG()}<g fill="#7fa6b3"><circle cx="13" cy="31" r="1.6"/><circle cx="19" cy="33" r="1.6"/><circle cx="25" cy="31" r="1.6"/></g></svg>`,
    storm: `<svg viewBox="0 0 36 36" aria-hidden="true">${cloudG("#aeb9bd")}<path d="M19 27l-3 5h3l-2 4" fill="none" stroke="#f2c14e" stroke-width="2" stroke-linejoin="round"/></svg>`,
  };
  const temp = (f) => Math.round(state.units === "C" ? ((f - 32) * 5) / 9 : f);
  let weatherLive = false;
  async function fetchWeather() { // live forecast (Open-Meteo, free, no key); keeps the estimate if it fails
    try {
      const { lat, lon } = G.weatherAt, dates = G.nights.map((n) => n.date).sort();
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&timezone=America%2FNew_York&start_date=${dates[0]}&end_date=${dates[dates.length - 1]}`);
      if (!r.ok) return;
      const d = (await r.json()).daily;
      d.time.forEach((t, i) => {
        const n = G.nights.find((x) => x.date === t);
        if (n && d.weather_code[i] != null) n.weather = { code: d.weather_code[i], hi: d.temperature_2m_max[i], lo: d.temperature_2m_min[i], pop: d.precipitation_probability_max[i] };
      });
      weatherLive = true;
      if (current === "night") rerender();
    } catch { /* offline: the estimate stays */ }
  }

  const PANELS = {
    night: () => `
      <h2 id="sheet-title">Which night is <em>yours?</em></h2>
      <p class="sub">${esc(G.nightNote)}</p>
      <div class="units" role="group" aria-label="Temperature units">
        <button type="button" data-units="F" aria-pressed="${state.units !== "C"}">°F</button><button type="button" data-units="C" aria-pressed="${state.units === "C"}">°C</button>
      </div>
      <div class="cals">${G.nights.map((n) => {
        const w = n.weather, [kind, desc] = w ? WX(w.code) : [];
        return `
        <button type="button" class="cal" data-pick="night" data-id="${n.id}" aria-pressed="${state.night === n.id}">
          <span class="cal-mon">${esc(fmt(n.date, { month: "long", year: "numeric" }))}</span>
          <span class="cal-day">${toDate(n.date).getDate()}</span>
          <span class="cal-dow">${esc(fmt(n.date, { weekday: "long" }))}</span>
          ${w ? `<span class="cal-wx">${WX_ICON[kind]}<span><b>${temp(w.hi)}°</b> / ${temp(w.lo)}°</span></span>
          <span class="cal-wxl">${esc(desc)}${w.pop != null ? ` · ${Math.round(w.pop)}% precip` : ""}</span>` : ""}
          <span class="cal-away">${esc(awayText(n.date))}</span>
          <span class="stamp">Ours</span>
        </button>`;
      }).join("")}
      </div>
      <p class="note-line">${weatherLive ? `Live forecast for ${esc(G.weatherAt.place)}.` : `Early forecast for ${esc(G.weatherAt.place)} (as of ${esc(G.weatherAsOf)}). It'll firm up as the date gets closer.`}</p>
      ${nextFoot("night")}`,

    golden: () => `
      <h2 id="sheet-title">The golden <em>hour</em></h2>
      <p class="sub">${esc(G.goldenNote)}</p>
      ${optionList("golden", G.golden)}
      ${nextFoot("golden")}`,

    nightcap: () => `
      <h2 id="sheet-title">A night<em>cap</em></h2>
      <p class="sub">After dinner, one more round. Pick a bar.</p>
      ${optionList("nightcap", G.bars)}
      ${nextFoot("nightcap")}`,

    table: () => `
      <h2 id="sheet-title">A table for <em>two</em></h2>
      <p class="sub">A couple of spots I picked out, or go rogue. Choose the one that sounds like your night.</p>
      ${optionList("table", G.restaurants)}
      <p class="note-line">${esc(G.restaurantNote)}</p>
      ${nextFoot("table")}`,

    afternoon: () => {
      const a = G.activity;
      if (!pick.afternoon()) return `
        <h2 id="sheet-title">Something to do <em>first</em></h2>
        <p class="sub">Before dinner, an afternoon out. I already picked it. Go on, unwrap it.</p>
        <button type="button" class="mini" data-act="unwrap" aria-label="Unwrap the afternoon">
          <span class="mini-lid"><span class="mini-ribbon"></span>${miniBow("bow-panel")}</span>
          <span class="mini-base"><span class="mini-ribbon"></span></span>
        </button>
        <p class="mini-hint">Tap to unwrap</p>
        ${nextFoot("afternoon")}`;
      return `
        <h2 id="sheet-title">An afternoon <em>out</em></h2>
        <p class="sub">Make a whole day of it. Here's where you're starting.</p>
        <div class="reveal">
          <p class="reveal-kicker">Your afternoon</p>
          <p class="reveal-name">${esc(a.name)}</p>
          <p class="reveal-meta">${esc(a.kind)} · ${esc(a.area)}</p>
          <p class="reveal-blurb">${esc(a.blurb)}</p>
          <a class="opt-link" href="${esc(mapsUrl(a))}" target="_blank" rel="noopener">Look it up ↗</a>
        </div>
        <p class="note-line">${esc(G.activityNote)}</p>
        ${nextFoot("afternoon")}`;
    },

    pup: () => `
      <div class="pup-hero">${G.pupPhoto
        ? `<figure class="polaroid"><img src="${esc(G.pupPhoto)}" alt="${esc(G.pup)}"><figcaption>${esc(G.pup)}</figcaption></figure>`
        : `<div class="pup-frame">${PUP_SVG}</div>`}</div>
      <h2 id="sheet-title">${esc(G.pup)}'s <em>night in</em></h2>
      <p class="sub">${esc(G.pupIntro)}</p>
      <h3>The itinerary</h3>
      <ol class="plan">${G.pupPlan.map((p) => `<li><b>${esc(p.title)}</b><span>${esc(p.text)}</span></li>`).join("")}</ol>
      ${nextFoot("pup")}`,

    note: () => !state.letterOpen ? `
      <h2 id="sheet-title">Something came in the <em>mail</em></h2>
      <p class="sub">It's sealed with a little gold heart. Go on.</p>
      <button type="button" class="envelope" data-act="envelope" aria-label="Open the envelope">
        <span class="env-back"></span>
        <span class="env-letter"><span>${esc(G.letter.hello)}</span></span>
        <span class="env-front"></span>
        <span class="env-flap"></span>
        <span class="env-seal">♥</span>
      </button>
      <p class="mini-hint">Tap to open</p>
      ${nextFoot("note")}` : `
      <h2 id="sheet-title" class="sr-only">A note</h2>
      <article class="letter">
        <p class="hello">${esc(G.letter.hello)}</p>
        ${G.letter.body.map((p) => `<p>${esc(p)}</p>`).join("")}
        <p class="sign">${G.letter.signoff ? esc(G.letter.signoff) : ""}<span>${esc(G.from)}</span></p>
      </article>
      ${nextFoot("note")}`,

    seal: () => {
      const n = pick.night(), t = pick.table(), a = pick.afternoon(), g = pick.golden();
      const row = (label, val, key, cta = "Choose") =>
        `<dt>${label}</dt><dd>${val ? esc(val) : `<button type="button" class="link-btn" data-open="${key}">${cta} →</button>`}</dd>`;
      const ready = n && t;
      const channels = `
        <button type="button" class="btn btn-gold" data-act="share">Share with ${esc(G.from)}</button>
        <button type="button" class="btn btn-ghost" data-act="copy">Copy it instead</button>`;
      return `
        <h2 id="sheet-title">All <em>done</em></h2>
        <p class="sub">${ready ? `Here's the plan. Share it with ${esc(G.from)} (or copy and text it) and you're done.` : "Almost there. Pick a night and a table to finish your plan."}</p>
        <div class="ticket ${state.sealed ? "is-sealed" : ""}" id="ticket">
          <div class="ticket-main">
            <p class="ticket-kicker">Date night · Admit two</p>
            <p class="ticket-names">${esc(G.couple)}</p>
            <dl>
              ${row("Night", n && fmtLong(n.date), "night")}
              ${row("First", a?.name, "afternoon", "Unwrap")}
              ${row("Then", label("golden"), "golden")}
              ${row("Dinner", label("table"), "table")}
              ${row("After", label("nightcap"), "nightcap")}
              ${state.giftcard ? `<dt>Paid</dt><dd>Dinner's on ${esc(G.from)}</dd>` : ""}
              <dt>Pup</dt><dd>${esc(G.pup)} + ${esc(G.from)}</dd>
            </dl>
          </div>
          <div class="ticket-stub">
            <span class="stub-mon">${n ? esc(fmt(n.date, { month: "short" })) : "Jan"}</span>
            <span class="stub-day">${n ? toDate(n.date).getDate() : "?"}</span>
            <span class="stub-mon">${n ? esc(fmt(n.date, { weekday: "short" })) : "Fri/Sat"}</span>
            <span class="stub-admit">Admit two</span>
          </div>
          <span class="ticket-stamp">Locked in</span>
        </div>
        ${ready ? `<div class="send">${channels}</div>` : ""}
        ${n ? `<p class="countdown">${esc(awayText(n.date).replace("away", "to go"))}</p>` : ""}
        ${G.donePhoto ? `<figure class="done-photo"><img src="${esc(G.donePhoto.src)}" alt="${esc(G.donePhoto.alt || "")}" loading="lazy"></figure>` : ""}`;
    },
  };

  PANELS.restart = () => `
    <h2 id="sheet-title">Start <em>over?</em></h2>
    <p class="sub">This clears every pick and wraps everything back up, so you can open it all again from the very first present.</p>
    <div class="sheet-foot">
      <button type="button" class="btn btn-ghost" data-close>Keep my picks</button>
      <button type="button" class="btn btn-ever" data-act="restart">Start over</button>
    </div>`;

  function openPanel(key) {
    current = key;
    if (place(key) && !(key in pick)) { state.seen[key] = true; save(); }
    $("#sheet-kicker").textContent = place(key)?.kicker || (key === "restart" ? "Start over" : "All done");
    body.classList.add("is-fresh"); // entrance animations only on a fresh open, not on re-renders
    body.innerHTML = PANELS[key]();
    body.scrollTop = 0;
    if (!sheet.open) sheet.showModal();
    refresh();
  }
  function place(key) { return PLACES.find((t) => t.key === key); }
  function rerender() {
    const y = body.scrollTop;
    body.classList.remove("is-fresh");
    body.innerHTML = PANELS[current]();
    body.scrollTop = y;
    refresh();
  }

  document.addEventListener("click", (e) => {
    const goBtn = e.target.closest("[data-go]");
    if (goBtn) {
      if (sheet.open) sheet.close();
      const t = $("#town"), r = t.getBoundingClientRect();
      const offscreen = r.top < 0 || r.bottom > innerHeight;
      if (offscreen) t.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      return setTimeout(() => town.go(goBtn.dataset.go), offscreen && !reduced ? 450 : 0);
    }
    const open = e.target.closest("[data-open]");
    if (open) return openPanel(open.dataset.open);
    if (e.target.closest("[data-close]")) return sheet.close();
    const choice = e.target.closest("[data-pick]");
    if (choice) {
      const { pick: field, id } = choice.dataset;
      state[field] = state[field] === id ? null : id;
      state.sealed = false;
      save(); rerender();
      const picked = body.querySelector(`[data-pick="${field}"][data-id="${id}"]`);
      if (picked) {
        picked.focus({ preventScroll: true });
        if (state[field] === id) {
          (picked.closest(".opt") || picked).classList.add("just");
          const r = (picked.querySelector(".opt-radio, .stamp") || picked).getBoundingClientRect();
          fx.burst(r.left + r.width / 2, r.top + r.height / 2, 44);
          clearTimeout(openPanel.back);
          const opt = LISTS[field]?.().find((o) => o.id === id);
          if (opt?.custom) { // "your pick": stay here so they can type where
            body.querySelector(`[data-custom="${field}"]`)?.focus();
          } else { // let the stamp/check land, then straight back to the park
            openPanel.back = setTimeout(() => { if (sheet.open && current === field) sheet.close(); }, reduced ? 300 : 950);
          }
        }
      }
      return;
    }
    const sug = e.target.closest("[data-suggest]");
    if (sug) { // a "recommended" pick: fill it in, then back to the park like any other choice
      const f = sug.dataset.suggest, input = body.querySelector(`[data-custom="${f}"]`);
      state.custom = { ...state.custom, [f]: sug.dataset.val };
      state.kbbq = KBBQ_LINES.length; state.sealed = false; save();
      if (input) input.value = sug.dataset.val;
      body.querySelectorAll(".suggest").forEach((b) => b.classList.toggle("is-on", b === sug));
      fx.burst(...centerOf(sug), 36);
      renderBar(); renderList();
      clearTimeout(openPanel.back);
      openPanel.back = setTimeout(() => { if (sheet.open) sheet.close(); }, reduced ? 300 : 900);
      return;
    }
    const units = e.target.closest("[data-units]");
    if (units) { state.units = units.dataset.units; save(); return rerender(); }
    const act = e.target.closest("[data-act]");
    if (act) return ACTIONS[act.dataset.act]();
  });
  // Typing a "your pick" spot: save as they type (no re-render, so the cursor stays put); Enter heads back.
  // The joke: the first three keystrokes for dinner all turn into "KBBQ"; the third admits it's a bit.
  document.addEventListener("input", (e) => {
    const f = e.target.dataset?.custom;
    if (!f) return;
    if (f === "table" && (state.kbbq || 0) < KBBQ_LINES.length) {
      state.kbbq = (state.kbbq || 0) + 1;
      e.target.value = "KBBQ";
      e.target.select(); // the next keystroke replaces it (and trips the next KBBQ)
      const hint = e.target.parentElement.querySelector(".opt-custom-hint");
      hint.textContent = KBBQ_LINES[state.kbbq - 1];
      hint.classList.remove("pop"); void hint.offsetWidth; hint.classList.add("pop");
      e.target.classList.remove("kbbq"); void e.target.offsetWidth; e.target.classList.add("kbbq");
    }
    state.custom = { ...state.custom, [f]: e.target.value };
    state.sealed = false; save(); renderBar(); renderList();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.dataset?.custom) { e.preventDefault(); sheet.close(); }
  });
  $("#bar-btn").addEventListener("click", () => {
    if (!(allPicked() && !state.giftcard)) return openPanel("seal");
    const t = $("#town");
    t.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    setTimeout(() => town.go("after"), reduced ? 0 : 450);
  });
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); }); // backdrop tap
  sheet.addEventListener("close", () => {
    const from = current;
    current = null; refresh();
    // The moment the last pick lands, the locked spot opens up.
    if (allPicked() && !state.announced && !state.giftcard) {
      state.announced = true; save();
      setTimeout(() => town.announce("after", "Wait… one more present!"), reduced ? 0 : 450);
    } else if (place(from)) {
      const n = nextUp();
      if (n && n !== "after") setTimeout(() => town.hint(n, `Next stop: ${place(n).title}!`), reduced ? 0 : 350);
    }
  });

  /* ── Sending the RSVP ───────────────────────────────────── */
  function message() {
    const n = pick.night(), t = pick.table(), a = pick.afternoon(), g = pick.golden();
    return [
      `Hi ${G.from}! Locking in our Christmas gift 🎁`,
      n && `Night: ${fmtLong(n.date)}`,
      a && `Afternoon: ${a.name}`,
      g && `Golden hour: ${label("golden")}`,
      t && `Dinner: ${label("table")}`,
      pick.nightcap() && `Nightcap: ${label("nightcap")}`,
      state.giftcard && `Dinner: on ${G.from} 💸`,
      `${G.pup} says hi 🐾`,
    ].filter(Boolean).join("\n");
  }
  function seal() {
    state.sealed = true; save();
    $("#ticket")?.classList.add("is-sealed");
    renderBar();
    const r = $("#ticket")?.getBoundingClientRect();
    if (r) fx.burst(r.left + r.width / 2, r.top + r.height / 2, 120);
  }
  function toast(text) {
    let el = $(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); }
    (sheet.open ? sheet : document.body).appendChild(el);
    el.textContent = text;
    el.classList.add("is-on");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("is-on"), 2200);
  }

  const ACTIONS = {
    restart() {
      const keep = { unlocked: true, muted: state.muted };
      for (const k of Object.keys(state)) delete state[k];
      Object.assign(state, DEFAULTS(), keep); save();
      sheet.close();
      town.reset();
      $("#gift").classList.remove("is-opening");
      document.body.classList.remove("hub-ready");
      show("gift");
      scrollTo(0, 0);
    },
    unwrap() {
      const mini = $(".mini", body);
      if (!mini || mini.classList.contains("is-unwrapping")) return;
      mini.classList.add("is-unwrapping");
      const r = mini.getBoundingClientRect();
      setTimeout(() => {
        state.afternoon = G.activity.id; state.sealed = false; save();
        rerender();
        $(".reveal", body)?.classList.add("is-new");
        state.unwrapped.afternoon = true; save(); refresh();
        fx.burst(r.left + r.width / 2, r.top + r.height / 3, 130);
      }, reduced ? 0 : 1050);
    },
    envelope() {
      const env = $(".envelope", body);
      if (!env || env.classList.contains("is-open")) return;
      env.classList.add("is-open");
      setTimeout(() => {
        state.letterOpen = true; save();
        rerender();
        $(".letter", body)?.classList.add("is-new");
        const r = $(".letter", body)?.getBoundingClientRect();
        if (r) fx.burst(r.left + r.width / 2, r.top + 60, 60);
      }, reduced ? 0 : 1400);
    },
    async share() {
      const text = message();
      if (navigator.share) {
        try { await navigator.share({ title: "Our date night picks", text }); seal(); return; }
        catch (e) { if (e.name === "AbortError") return; } // they closed the share sheet
      }
      ACTIONS.copy();
    },
    async copy() {
      try { await navigator.clipboard.writeText(message()); }
      catch {
        const ta = Object.assign(document.createElement("textarea"), { value: message() });
        body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
      }
      seal();
      toast(`Copied! Paste it in a text to ${G.from}.`);
    },
  };

  /* ── 4. The last present: lights out, then the gift card ── */
  const stage = $("#stage"), iris = $("#iris");
  let staging = false;
  const maxR = () => Math.hypot(innerWidth, innerHeight);
  const centerOf = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  function irisTo([x, y], from, to, ms) { // a closing/opening circle, like an old cartoon
    return new Promise((done) => {
      iris.hidden = false;
      const t0 = performance.now();
      const frame = (t) => {
        const k = ms ? Math.min(1, (t - t0) / ms) : 1;
        const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const r = from + (to - from) * e;
        const m = `radial-gradient(circle at ${x}px ${y}px, transparent ${r}px, #000 ${r + 1.5}px)`;
        iris.style.webkitMaskImage = m; iris.style.maskImage = m;
        if (k < 1) requestAnimationFrame(frame); else done();
      };
      requestAnimationFrame(frame);
    });
  }
  const mid = () => [innerWidth / 2, innerHeight / 2];

  function renderStage() {
    const t = pick.table(), n = pick.night(), C = G.giftCard;
    $("#gc-title").textContent = C.title;
    $("#gc-for").textContent = C.goodFor || "Good for dinner";
    $("#gc-num").textContent = `•••• ${n ? n.date.slice(5).replace("-", "") : "1225"}`;
    $("#gc-amt").textContent = C.amount || "";
    $("#gc-names").textContent = `For ${fill(G.couple)}`;
    $(".gcard-back span").textContent = G.from.charAt(0);
    $$(".gstamp").forEach((el, i) => {
      const txt = C.stamps[i] || "";
      el.textContent = txt; el.hidden = !txt;
      el.classList.toggle("is-big", txt.length <= 5); // a short stamp like "$$$" reads better big
    });
    const done = !!state.giftcard;
    stage.classList.toggle("is-done", done);
    stage.classList.remove("is-opening", "is-revealed");
    $("#big-gift").classList.remove("is-unwrapping");
    $("#gcard").classList.toggle("is-in", done);
    $$(".gstamp").forEach((s) => s.classList.toggle("is-on", done));
  }
  // Noki walked off the right edge of town; the next page opens with Noki walking in from the left.
  const stageNoki = $("#stage-noki");
  stageNoki.innerHTML = `<svg viewBox="-60 -112 140 120">${town.nokiSVG}</svg>`;
  $(".sw-noki").innerHTML = `<svg viewBox="-60 -112 140 120">${town.nokiSVG}</svg>`;
  $(".noki", $(".sw-noki")).classList.add("walking");
  $(".intro-pup").innerHTML = PUP_SVG;
  const stageNokiWalk = (on) => $(".noki", stageNoki).classList.toggle("walking", on);
  async function openStage(from) {
    if (staging) return;
    staging = true;
    const y = (from || mid())[1];
    await irisTo([innerWidth, y], maxR(), 0, reduced ? 0 : 750);
    renderStage();
    stageNoki.className = "stage-noki";
    stage.hidden = false;
    document.body.classList.add("stage-on");
    void stageNoki.offsetWidth;
    stageNokiWalk(true);
    stageNoki.classList.add("is-in");
    await irisTo([0, innerHeight * 0.6], 0, maxR(), reduced ? 0 : 850);
    iris.hidden = true;
    await wait(700);
    stageNokiWalk(false);
    staging = false;
    (state.giftcard ? $("#stage-done") : $("#big-gift")).focus({ preventScroll: true });
  }
  async function closeStage() {
    if (staging) return;
    staging = true;
    stageNokiWalk(true);
    stageNoki.classList.remove("is-in");
    stageNoki.classList.add("is-out");
    await wait(800);
    await irisTo([0, innerHeight * 0.6], maxR(), 0, reduced ? 0 : 600);
    stage.hidden = true;
    document.body.classList.remove("stage-on");
    stageNokiWalk(false);
    refresh();
    town.returnFromRight(state.giftcard ? "Dinner's covered!" : "");
    await irisTo([innerWidth, town.nokiPoint()[1]], 0, maxR(), reduced ? 0 : 800);
    iris.hidden = true;
    staging = false;
  }
  function slam(i) {
    const s = $(`.gstamp-${i}`), card = $("#gcard");
    s.classList.add("is-on");
    card.classList.remove("thunk"); void card.offsetWidth; card.classList.add("thunk");
    fx.burst(...centerOf(s), 50);
  }
  $("#big-gift").innerHTML = `<span class="mini-lid"><span class="mini-ribbon"></span>${miniBow("bow-stage")}</span><span class="mini-base"><span class="mini-ribbon"></span></span>`;
  $("#big-gift").addEventListener("click", () => {
    const gift = $("#big-gift");
    if (state.giftcard || gift.classList.contains("is-unwrapping")) return;
    const T = reduced ? 0 : 1;
    gift.classList.add("is-unwrapping");
    stage.classList.add("is-opening");
    setTimeout(() => {
      fx.burst(...centerOf(gift), 180);
      stage.classList.add("is-revealed");
      $("#gcard").classList.add("is-in");
    }, 950 * T);
    setTimeout(() => $(".noki", stageNoki).classList.add("hop"), 1200 * T);
    G.giftCard.stamps.forEach((_, i) => setTimeout(() => slam(i + 1), (2400 + i * 800) * T));
    setTimeout(() => {
      state.giftcard = true; save();
      stage.classList.add("is-done");
      renderBar();
      $("#stage-done").focus({ preventScroll: true });
    }, 3800 * T);
  });
  $("#stage-done").addEventListener("click", closeStage);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !stage.hidden && state.giftcard) closeStage(); });

  /* ── Music ──────────────────────────────────────────────── */
  // A playlist: each song plays through, then the next; after the last one it starts over.
  const music = $("#music"), musicUI = $("#music-ui"), musicBtn = $("#music-btn");
  const tracks = G.music?.tracks || [];
  let track = 0, failures = 0;
  function syncMusic() {
    const on = !music.paused;
    musicBtn.classList.toggle("is-playing", on);
    musicBtn.setAttribute("aria-pressed", String(on));
    musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }
  function load(i) {
    track = (i + tracks.length) % tracks.length;
    music.src = tracks[track].src;
    $(".music-title").textContent = tracks[track].title || "";
  }
  function next(play) {
    load(track + 1);
    if (play) music.play().catch(() => {});
  }
  function startMusic() {
    if (!tracks.length || state.muted || !music.paused) return;
    music.play().catch(() => { /* blocked until a tap: the button still works later */ });
  }
  if (tracks.length) {
    music.volume = G.music.volume ?? 0.35;
    load(0);
    music.addEventListener("loadedmetadata", () => { musicUI.hidden = false; failures = 0; });
    music.addEventListener("ended", () => next(true));
    music.addEventListener("error", () => { // a missing file: skip it, and hide the player if none load
      if (++failures >= tracks.length) return (musicUI.hidden = true);
      next(!state.muted && state.unlocked);
    });
    music.addEventListener("play", syncMusic);
    music.addEventListener("pause", syncMusic);
    musicBtn.addEventListener("click", () => {
      state.muted = !music.paused; save();
      state.muted ? music.pause() : music.play().catch(() => {});
    });
    $("#music-skip").addEventListener("click", () => {
      state.muted = false; save();
      next(true);
    });
    // Browsers only allow sound after a tap, so a returning visitor starts it on their first touch.
    const firstTouch = (e) => {
      if (e.target.closest?.("#music-ui")) return;
      removeEventListener("pointerdown", firstTouch); removeEventListener("keydown", firstTouch);
      startMusic();
    };
    if (state.unlocked) { addEventListener("pointerdown", firstTouch); addEventListener("keydown", firstTouch); }
  }

  /* ── Pure-JS SHA-256 fallback (ASCII input only) ────────── */
  function sha256Hex(ascii) {
    const K = [], H = [];
    const frac = (x) => ((x - Math.floor(x)) * 4294967296) >>> 0;
    for (let n = 2, found = 0; found < 64; n++) {
      let prime = true;
      for (let f = 2; f * f <= n; f++) if (n % f === 0) { prime = false; break; }
      if (!prime) continue;
      if (found < 8) H[found] = frac(Math.sqrt(n));
      K[found++] = frac(Math.cbrt(n));
    }
    const bytes = [...ascii].map((c) => c.charCodeAt(0) & 255);
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push(i >= 4 ? 0 : (bitLen >>> (i * 8)) & 255);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    const w = new Array(64);
    for (let off = 0; off < bytes.length; off += 64) {
      for (let t = 0; t < 16; t++) {
        const j = off + t * 4;
        w[t] = (bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3];
      }
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[t] + w[t]) | 0;
        const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      [a, b, c, d, e, f, g, h].forEach((v, i) => (H[i] = (H[i] + v) | 0));
    }
    return H.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("");
  }
  window.__sha256Hex = sha256Hex; // exposed for testing

  /* ── Boot ───────────────────────────────────────────────── */
  $$("[data-bind]").forEach((el) => (el.textContent = fill(G[el.dataset.bind] ?? "")));
  document.title = `Something for ${G.couple}`;
  refresh();
  fetchWeather();
  if (!state.unlocked) show("lock");
  else if (!state.opened) show("gift");
  else enterHub(false);
})();
