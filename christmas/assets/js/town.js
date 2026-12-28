/* ─────────────────────────────────────────────────────────────
   The town: a little explorable snow village (Club Penguin style).
   Click a building (or a present) and Noki walks you there.
   ───────────────────────────────────────────────────────────── */
window.createTown = (opts) => {
  "use strict";
  const { el, places, reduced } = opts;

  const INK = "#13271d";
  const C = {
    cream: "#fbf7ef", stone: "#e9dcc3", stone2: "#d5c5a5", pine: "#2a5541", pineD: "#1d3d2f",
    wood: "#7a5236", woodD: "#5c3d27", gold: "#c8a45d", goldS: "#e3cc94", glow: "#ffd88a",
    teal: "#4f7d8a", ice: "#d4ebee", tan: "#d9a86c", tanD: "#c79558", brown: "#8b5e3c",
  };
  const ink = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

  /* ── Layouts: wide (desktop) and tall (phones) ─────────── */
  const LAYOUTS = {
    wide: {
      name: "wide", W: 1700, H: 900, horizon: 220, ns: 0.95, ls: 0.9, speed: 440,
      start: { x: 760, y: 600 },
      places: {
        night: { x: 300, y: 430, s: 0.8 },
        afternoon: { x: 700, y: 430, s: 0.8 },
        golden: { x: 1110, y: 430, s: 0.8, door: 120 },
        note: { x: 125, y: 615, s: 0.9, door: -56 },
        table: { x: 1180, y: 760, s: 0.8 },
        nightcap: { x: 830, y: 760, s: 0.8 },
        pup: { x: 330, y: 760, s: 0.8, door: -30 },
        after: { x: 1560, y: 780, s: 0.8 },
      },
      trail: ["night", "afternoon", "golden", "table", "nightcap", "pup", "note"],
      branch: ["table", "after", "exit"],
      decor: [
        { t: "tree", x: 600, y: 750, s: 0.75 },
        { t: "snowman", x: 1000, y: 780, s: 0.75 },
        { t: "lamp", x: 480, y: 420, s: 0.85 },
        { t: "lamp", x: 890, y: 420, s: 0.85 },
        { t: "lamp", x: 205, y: 600, s: 0.8 },
      ],
    },
    tall: {
      name: "tall", W: 800, H: 1520, horizon: 130, ns: 1.05, ls: 1.4, speed: 500,
      start: { x: 400, y: 600 },
      places: {
        night: { x: 220, y: 420, s: 0.68 },
        afternoon: { x: 580, y: 420, s: 0.68 },
        golden: { x: 560, y: 760, s: 0.68, door: 120 },
        table: { x: 210, y: 760, s: 0.68 },
        note: { x: 190, y: 1090, s: 0.85, door: -56 },
        nightcap: { x: 580, y: 1090, s: 0.68 },
        pup: { x: 230, y: 1400, s: 0.68, door: -30 },
        after: { x: 620, y: 1400, s: 0.8 },
      },
      trail: ["night", "afternoon", "golden", "table", "note", "nightcap", "pup"],
      branch: ["nightcap", "after", "exit"],
      decor: [
        { t: "tree", x: 450, y: 1400, s: 0.55 },
        { t: "lamp", x: 395, y: 410, s: 0.7 },
        { t: "lamp", x: 330, y: 1080, s: 0.6 },
        { t: "snowman", x: 745, y: 1100, s: 0.55 },
      ],
    },
  };

  // Where each building's present floats (in the building's own coordinates).
  const GIFT_AT = { night: [0, -410], afternoon: [0, -330], golden: [85, -232], table: [0, -262], pup: [-60, -262], note: [0, -176], nightcap: [0, -246], after: [-14, -186] };
  const GIFT_COLORS = { night: [C.cream, C.gold], golden: [C.gold, C.pine], table: [C.pine, C.goldS], pup: [C.cream, C.pine], note: [C.gold, C.cream], nightcap: [C.pineD, C.goldS], after: [C.goldS, C.pine] };
  // Generous click areas (building coordinates) so nothing is fiddly to hit.
  const HIT = {
    night: [-95, -440, 190, 450], afternoon: [-175, -300, 350, 310], golden: [-210, -250, 400, 260],
    table: [-165, -290, 330, 300], pup: [-175, -290, 375, 300], note: [-60, -230, 140, 240], nightcap: [-145, -290, 290, 300], after: [-90, -230, 200, 240],
  };

  /* ── Buildings (drawn around x=0, standing on y=0) ─────── */
  const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" class="win" ${ink}/>`;
  const ridge = (l, top, r, y) => // snow along a triangular roof
    `<path d="M${l} ${y} L${top[0]} ${top[1]} L${r} ${y} L${r - 18} ${y + 6} L${top[0]} ${top[1] + 22} L${l + 18} ${y + 6} Z" fill="${C.cream}" ${ink}/>`;

  const B = {
    night: () => `
      <rect x="-80" y="-150" width="160" height="150" fill="${C.stone2}" ${ink}/>
      <rect x="-62" y="-300" width="124" height="152" fill="${C.stone}" ${ink}/>
      <rect x="-90" y="-160" width="180" height="16" rx="8" fill="${C.cream}" ${ink}/>
      ${win(-62, -118, 26, 36)}${win(36, -118, 26, 36)}
      <path d="M-24 0v-52a24 24 0 0 1 48 0V0z" fill="${C.wood}" ${ink}/>
      <circle cx="12" cy="-26" r="3" fill="${C.goldS}"/>
      <circle cx="0" cy="-226" r="52" fill="${C.gold}" ${ink}/>
      <circle cx="0" cy="-226" r="42" fill="${C.cream}" ${ink}/>
      <text x="0" y="-242" class="t-sm">JAN</text>
      <text x="0" y="-206" class="t-lg">8 · 9</text>
      <path d="M-80 -298 L0 -392 L80 -298 Z" fill="${C.pine}" ${ink}/>
      ${ridge(-80, [0, -392], 80, -298)}
      <rect x="-16" y="-344" width="32" height="26" rx="12" class="win" ${ink}/>
      <circle cx="0" cy="-400" r="8" fill="${C.gold}" ${ink}/>`,

    museum: () => `
      <path d="M-74 -150a74 74 0 0 1 148 0z" fill="${C.teal}" ${ink}/>
      <path d="M-38 -150a38 74 0 0 1 76 0M0 -224v74" fill="none" stroke="${INK}" stroke-width="2.5"/>
      <path d="M-40 -212a74 74 0 0 1 80 0q-7 7-14 1q-6 7-13 1q-6 7-13 1q-6 7-13 1q-6 6-13-2z" fill="${C.cream}" ${ink}/>
      <g class="atom-wrap" transform="translate(0 -262)"><g class="atom">
        <ellipse rx="30" ry="11" fill="none" stroke="${C.gold}" stroke-width="4"/>
        <ellipse rx="30" ry="11" fill="none" stroke="${C.gold}" stroke-width="4" transform="rotate(60)"/>
        <ellipse rx="30" ry="11" fill="none" stroke="${C.gold}" stroke-width="4" transform="rotate(-60)"/>
        <circle r="7" fill="${C.goldS}" ${ink}/>
      </g></g>
      <rect x="-160" y="-150" width="320" height="150" fill="#c6d2cf" ${ink}/>
      <rect x="-170" y="-162" width="340" height="18" rx="9" fill="${C.cream}" ${ink}/>
      ${win(-144, -126, 34, 66)}${win(-96, -126, 34, 66)}${win(62, -126, 34, 66)}${win(110, -126, 34, 66)}
      <rect x="-54" y="-128" width="108" height="26" rx="5" fill="${C.cream}" ${ink}/>
      <text x="0" y="-115" dy=".35em" class="t-xs">SCIENCE</text>
      <rect x="-32" y="-84" width="64" height="84" fill="${C.pine}" ${ink}/>
      <path d="M0 -84V0" stroke="${INK}" stroke-width="3"/>`,

    mystery: () => `
      <rect x="-150" y="-212" width="300" height="212" rx="10" fill="url(#tw-wrap)" ${ink}/>
      <rect x="-24" y="-212" width="48" height="212" fill="${C.goldS}" ${ink}/>
      <rect x="-150" y="-128" width="300" height="46" fill="${C.goldS}" ${ink}/>
      <path d="M0 -212c-20-52-96-60-90-16 4 30 60 26 90 16zm0 0c20-52 96-60 90-16-4 30-60 26-90 16z" fill="${C.goldS}" ${ink}/>
      <path d="M0 -212c-14-30-58-36-56-14 2 14 34 18 56 14zm0 0c14-30 58-36 56-14-2 14-34 18-56 14z" fill="${C.gold}" opacity=".6"/>
      <path d="M-8 -206l-26 54 18-4 8 16 14-58zm16 0l26 54-18-4-8 16-14-58z" fill="${C.gold}" ${ink}/>
      <rect x="-18" y="-230" width="36" height="34" rx="12" fill="${C.goldS}" ${ink}/>
      <text x="-88" y="-160" class="t-q">?</text>
      <text x="88" y="-34" class="t-q">?</text>`,

    golden: () => `
      <ellipse cx="-92" cy="-12" rx="112" ry="28" fill="${C.ice}" ${ink}/>
      <path d="M-170 -16q30-10 62-4M-80 -6q30-8 58 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <path d="M-130 -20q20 14 40 0t40 0" fill="none" stroke="#9cc3ca" stroke-width="2.5" stroke-linecap="round"/>
      <circle class="smoke" cx="132" cy="-206" r="9" fill="#e9efe9"/>
      <circle class="smoke" cx="132" cy="-206" r="9" fill="#e9efe9" style="animation-delay:1s"/>
      <circle class="smoke" cx="132" cy="-206" r="9" fill="#e9efe9" style="animation-delay:2s"/>
      <rect x="120" y="-200" width="26" height="52" fill="${C.stone2}" ${ink}/>
      <rect x="0" y="-120" width="170" height="120" fill="${C.wood}" ${ink}/>
      <path d="M2 -90h166M2 -60h166M2 -30h166" stroke="${C.woodD}" stroke-width="2.5"/>
      <path d="M-18 -116 L85 -192 L188 -116 Z" fill="${C.pine}" ${ink}/>
      ${ridge(-18, [85, -192], 188, -116)}
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const t = i / 8, x = -10 + t * 190, y = -112 + (t < 0.5 ? -t * 2 : -(1 - t) * 2) * 70;
        return `<circle class="bulb" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${i % 2 ? C.glow : C.cream}" style="animation-delay:${(i * 0.23).toFixed(2)}s"/>`;
      }).join("")}
      ${win(20, -92, 44, 36)}
      <path d="M42 -92v36M20 -74h44" stroke="${INK}" stroke-width="2.5"/>
      <rect x="98" y="-76" width="44" height="76" fill="${C.woodD}" ${ink}/>
      <circle cx="132" cy="-38" r="3" fill="${C.goldS}"/>`,

    table: () => `
      <rect x="-150" y="-212" width="300" height="212" fill="${C.pine}" ${ink}/>
      <rect x="-160" y="-226" width="320" height="20" rx="10" fill="${C.cream}" ${ink}/>
      <rect x="-104" y="-198" width="208" height="46" rx="10" fill="${C.cream}" ${ink}/>
      <text x="0" y="-175" dy=".35em" class="t-script">Dinner for two</text>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
        `<path d="M${-140 + i * 35} -140h35v30a17.5 17.5 0 0 1-35 0z" fill="${i % 2 ? C.goldS : C.cream}" ${ink}/>`).join("")}
      ${win(-134, -86, 84, 64)}${win(50, -86, 84, 64)}
      <path d="M-122 -34h60M-92 -34v-8M62 -34h60M92 -34v-8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <ellipse class="flame" cx="-92" cy="-50" rx="3.5" ry="7" fill="#fff3c4"/>
      <ellipse class="flame" cx="92" cy="-50" rx="3.5" ry="7" fill="#fff3c4" style="animation-delay:.4s"/>
      <path d="M-28 0v-74a28 28 0 0 1 56 0V0z" fill="${C.wood}" ${ink}/>
      <circle cx="0" cy="-70" r="12" fill="none" stroke="${C.pineD}" stroke-width="7"/>
      <path d="M-5 -60l5 4 5-4" stroke="${C.gold}" stroke-width="4" fill="none" stroke-linecap="round"/>`,

    pup: () => `
      <rect x="-150" y="-140" width="180" height="140" fill="${C.stone}" ${ink}/>
      <path d="M-170 -136 L-60 -222 L50 -136 Z" fill="${C.wood}" ${ink}/>
      ${ridge(-170, [-60, -222], 50, -136)}
      ${win(-130, -104, 46, 42)}
      <path d="M-107 -104v42M-130 -83h46" stroke="${INK}" stroke-width="2.5"/>
      <rect x="-56" y="-88" width="48" height="88" fill="${C.pine}" ${ink}/>
      <circle cx="-32" cy="-60" r="11" fill="none" stroke="${C.gold}" stroke-width="5"/>
      <circle cx="-16" cy="-40" r="3" fill="${C.goldS}"/>
      <path d="M62 0V-60L106 -98L150 -60V0Z" fill="${C.goldS}" ${ink}/>
      <path d="M48 -56L106 -110L164 -56L150 -48L106 -90L62 -48Z" fill="${C.pine}" ${ink}/>
      <path d="M88 0v-26a18 18 0 0 1 36 0V0z" fill="${INK}"/>
      <rect x="80" y="-80" width="52" height="20" rx="5" fill="${C.cream}" ${ink}/>
      <text x="106" y="-70" dy=".35em" class="t-xs">NOKI</text>
      <path d="M160 0h34l-6-14h-22z" fill="${C.gold}" ${ink}/>`,

    nightcap: () => `
      <rect x="-130" y="-196" width="260" height="196" fill="#2d2a3e" ${ink}/>
      <path d="M-130 -60h260" stroke="#24212f" stroke-width="3"/>
      <rect x="-140" y="-210" width="280" height="20" rx="10" fill="${C.cream}" ${ink}/>
      <rect x="-82" y="-182" width="164" height="46" rx="23" fill="#16131f" stroke="${C.gold}" stroke-width="3"/>
      <text x="-12" y="-159" dy=".35em" class="t-neon">NIGHTCAP</text>
      <g class="neon-glass"><path d="M52 -172h22l-11 13zM63 -159v10M57 -149h12" fill="none" stroke="#f3b6c8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
      <circle cx="-80" cy="-96" r="27" class="win" ${ink}/><path d="M-80 -123v54M-107 -96h54" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="80" cy="-96" r="27" class="win" ${ink}/><path d="M80 -123v54M53 -96h54" stroke="${INK}" stroke-width="2.5"/>
      <path d="M-26 0v-70a26 26 0 0 1 52 0V0z" fill="${C.wood}" ${ink}/>
      <path d="M-8 -112a10 10 0 1 0 12 12a8 8 0 1 1-12-12z" fill="${C.goldS}" ${ink}/>
      <circle cx="16" cy="-36" r="3" fill="${C.goldS}"/>`,

    note: () => `
      <rect x="-6" y="-76" width="12" height="76" fill="${C.wood}" ${ink}/>
      <path d="M-40 -70V-114a40 26 0 0 1 80 0V-70Z" fill="${C.pine}" ${ink}/>
      <path d="M-36 -122a36 22 0 0 1 72 0q-7 6-14 0q-8 7-15 0q-8 7-15 0q-8 7-15 0q-6 6-13-2z" fill="${C.cream}" ${ink}/>
      <g class="env-peek"><rect x="-20" y="-116" width="40" height="24" rx="2" fill="${C.cream}" ${ink}/>
        <path d="M-20 -116l20 13 20-13" fill="none" stroke="${INK}" stroke-width="2.5"/></g>
      <rect x="-28" y="-98" width="56" height="9" rx="4.5" fill="${C.pineD}" ${ink}/>
      <g class="flag"><rect x="40" y="-118" width="6" height="40" fill="${C.woodD}" ${ink}/>
        <path d="M46 -118h26v16h-26z" fill="${C.gold}" ${ink}/></g>`,
  };

  B.after = (st) => {
    const on = st !== "locked";
    return `
      ${on ? `<circle class="halo" cx="-14" cy="-120" r="80" fill="url(#tw-glow)"/>` : ""}
      <rect x="-7" y="-160" width="14" height="160" fill="${C.wood}" ${ink}/>
      <path d="M-74 -150h100l26 22-26 22h-100z" fill="${on ? C.goldS : C.stone2}" ${ink}/>
      <rect x="-78" y="-156" width="108" height="11" rx="5.5" fill="${C.cream}" ${ink}/>
      <text x="-22" y="-128" dy=".35em" class="t-sign">${on ? "This way" : "Not yet"}</text>
      <path d="M-60 -92h76l20 16-20 16h-76z" fill="${on ? C.pine : "#8b978f"}" ${ink}/>
      <text x="-18" y="-76" dy=".35em" class="t-sign t-sign-sm">ONE MORE</text>
      ${on ? "" : `<path d="M-90 -30q45 26 90 0" fill="none" stroke="${C.gold}" stroke-width="5"/>
        <rect x="-96" y="-52" width="10" height="52" rx="4" fill="${C.woodD}" ${ink}/><rect x="-4" y="-52" width="10" height="52" rx="4" fill="${C.woodD}" ${ink}/>`}`;
  };
  const NUDGE = `<g class="nudge"><path d="M-22 -40l16 16-16 16M2 -40l16 16-16 16" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-22 -40l16 16-16 16M2 -40l16 16-16 16" fill="none" stroke="${C.goldS}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const LOCK = `<g class="padlock"><path d="M-13 -40v-9a13 13 0 0 1 26 0v9" fill="none" stroke="${INK}" stroke-width="6"/>
    <path d="M-13 -40v-9a13 13 0 0 1 26 0v9" fill="none" stroke="#9aa59f" stroke-width="2.5"/>
    <rect x="-20" y="-42" width="40" height="32" rx="7" fill="${C.gold}" ${ink}/>
    <circle cy="-29" r="4.5" fill="${INK}"/><rect x="-1.8" y="-28" width="3.6" height="10" rx="1.8" fill="${INK}"/></g>`;

  const DECOR = {
    tree: () => `
      <rect x="-14" y="-32" width="28" height="32" fill="${C.wood}" ${ink}/>
      <path d="M-92 -30 L0 -112 L92 -30 Z" fill="${C.pine}" ${ink}/>
      <path d="M-74 -92 L0 -172 L74 -92 Z" fill="${C.pine}" ${ink}/>
      <path d="M-54 -152 L0 -226 L54 -152 Z" fill="${C.pine}" ${ink}/>
      <path d="M-66 -46q66 30 132-4M-52 -108q52 22 104-4M-34 -164q34 14 68-2" fill="none" stroke="${C.goldS}" stroke-width="4"/>
      ${[[-40, -40], [30, -50], [-20, -100], [34, -112], [0, -66], [-14, -160], [18, -150], [56, -42], [-58, -60]].map(([x, y], i) =>
        `<circle class="orn" cx="${x}" cy="${y}" r="7" fill="${[C.gold, C.cream, C.goldS][i % 3]}" ${ink} style="animation-delay:${(i * 0.31).toFixed(2)}s"/>`).join("")}
      <path class="tree-star" d="M0 -258l8 16 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z" fill="${C.goldS}" ${ink}/>`,
    lamp: () => `
      <circle cx="0" cy="-132" r="46" fill="url(#tw-glow)"/>
      <rect x="-5" y="-120" width="10" height="120" fill="${C.pineD}" ${ink}/>
      <path d="M-15 -120h30l-5-24h-20z" fill="${C.glow}" ${ink}/>
      <path d="M-18 -144h36l-18-12z" fill="${C.pineD}" ${ink}/>
      <path d="M-14 -156h28" stroke="${C.cream}" stroke-width="7" stroke-linecap="round"/>`,
    snowman: () => `
      <circle cx="0" cy="-34" r="34" fill="${C.cream}" ${ink}/>
      <circle cx="0" cy="-92" r="25" fill="${C.cream}" ${ink}/>
      <circle cx="-8" cy="-98" r="3" fill="${INK}"/><circle cx="8" cy="-98" r="3" fill="${INK}"/>
      <path d="M0 -90l16 4-16 4z" fill="#e0a050" ${ink}/>
      <path d="M-24 -70q24 12 48 0l-2 10q-22 10-44 0z" fill="${C.gold}" ${ink}/>
      <path d="M14 -66l8 26-12 0z" fill="${C.gold}" ${ink}/>
      <rect x="-18" y="-140" width="36" height="26" rx="3" fill="${C.pineD}" ${ink}/>
      <rect x="-26" y="-118" width="52" height="8" rx="4" fill="${C.pineD}" ${ink}/>
      <circle cx="0" cy="-40" r="3.5" fill="${INK}"/><circle cx="0" cy="-24" r="3.5" fill="${INK}"/>`,
  };

  /* ── Presents and what pops out of them ─────────────────── */
  const ITEMS = {
    night: `<rect x="-24" y="-58" width="48" height="46" rx="6" fill="${C.cream}" ${ink}/>
      <rect x="-24" y="-58" width="48" height="14" rx="5" fill="${C.pine}" ${ink}/>
      <text x="0" y="-26" dy=".1em" class="t-item">8·9</text>`,
    table: `<path d="M-22 -62h18l-1 14a8 8 0 0 1-16 0zM4 -62h18l-1 14a8 8 0 0 1-16 0z" fill="#fff3c4" ${ink}/>
      <path d="M-13 -40v22M-19 -18h12M13 -40v22M7 -18h12" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M-20 -56h14M6 -56h14" stroke="#b5485a" stroke-width="5" opacity=".75"/>`,
    golden: `<g transform="rotate(-28 0 -38)"><rect x="-4" y="-68" width="9" height="56" rx="4" fill="${C.wood}" ${ink}/>
      <path d="M-4 -66h-20q-8 12 0 26h20z" fill="#c9d3d6" ${ink}/></g>`,
    nightcap: `<path d="M-24 -62h48L0 -34z" fill="${C.goldS}" ${ink}/>
      <path d="M0 -34v18M-12 -16h24" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="12" cy="-64" r="6" fill="#b5485a" ${ink}/>`,
    pup: `<g stroke="${INK}" stroke-width="7"><circle cx="-18" cy="-44" r="8"/><circle cx="-18" cy="-28" r="8"/><circle cx="18" cy="-44" r="8"/><circle cx="18" cy="-28" r="8"/><rect x="-18" y="-42" width="36" height="12"/></g>
      <g fill="${C.cream}"><circle cx="-18" cy="-44" r="8"/><circle cx="-18" cy="-28" r="8"/><circle cx="18" cy="-44" r="8"/><circle cx="18" cy="-28" r="8"/><rect x="-18" y="-42" width="36" height="12"/></g>`,
    after: `<rect x="-28" y="-60" width="56" height="36" rx="6" fill="${C.pine}" ${ink}/><rect x="-20" y="-52" width="12" height="9" rx="2" fill="${C.goldS}"/>`,
    note: `<rect x="-26" y="-56" width="52" height="34" rx="4" fill="${C.cream}" ${ink}/>
      <path d="M-26 -56l26 18 26-18" fill="none" stroke="${INK}" stroke-width="3"/>
      <path d="M0 -26c-10-7-10-14-4-15 3 0 4 2 4 3 0-1 1-3 4-3 6 1 6 8-4 15z" fill="${C.gold}" ${ink}/>`,
  };
  const rays = () => {
    let d = "";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, b = a + 0.16;
      d += `M0 -30L${(Math.cos(a) * 90).toFixed(1)} ${(-30 + Math.sin(a) * 90).toFixed(1)}L${(Math.cos(b) * 90).toFixed(1)} ${(-30 + Math.sin(b) * 90).toFixed(1)}Z`;
    }
    return `<path d="${d}" fill="${C.goldS}" opacity=".55"/>`;
  };
  const present = (key) => {
    const [box, rib] = GIFT_COLORS[key];
    return `<g class="present"><g class="present-bob">
      <g class="rays">${rays()}</g>
      <g class="item">${ITEMS[key]}</g>
      <g class="p-base"><rect x="-26" y="-44" width="52" height="44" rx="5" fill="${box}" ${ink}/><rect x="-6" y="-44" width="12" height="44" fill="${rib}" ${ink}/></g>
      <g class="p-lid"><rect x="-31" y="-58" width="62" height="16" rx="5" fill="${box}" ${ink}/><rect x="-6" y="-58" width="12" height="16" fill="${rib}" ${ink}/>
        <path d="M0 -58c-6-16-26-18-24-6 2 9 16 8 24 6zm0 0c6-16 26-18 24-6-2 9-16 8-24 6z" fill="${rib}" ${ink}/></g>
    </g></g>`;
  };
  const badge = (st) => st === "done"
    ? `<g class="badge"><circle cy="-26" r="22" fill="${C.gold}" ${ink}/><path d="M-10 -26l7 7 13-14" stroke="${C.pineD}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
    : `<g class="badge is-open"><circle cy="-26" r="22" fill="${C.cream}" ${ink}/><text y="-26" dy=".36em" class="t-badge">?</text></g>`;

  /* ── Noki: a white Samoyed puppy, side view, feet at 0,0, facing right ── */
  const FUR = "#fffdf8", FUR_SH = "#e2e7e2";
  // Outline the union of some circles, then fill it: one clean fluffy silhouette.
  const fluff = (circles, fill) =>
    circles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="${INK}"/>`).join("") +
    circles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join("");
  const NOKI = `
    <g class="noki">
      <ellipse cx="4" cy="2" rx="42" ry="8" fill="${INK}" opacity=".16"/>
      <g class="noki-body">
        <g class="leg leg-b"><rect x="-13" y="-30" width="13" height="30" rx="6.5" fill="${FUR_SH}" ${ink}/></g>
        <g class="leg leg-b"><rect x="10" y="-30" width="13" height="30" rx="6.5" fill="${FUR_SH}" ${ink}/></g>
        <g class="leg leg-a"><rect x="-27" y="-30" width="13" height="30" rx="6.5" fill="${FUR}" ${ink}/></g>
        <g class="leg leg-a"><rect x="23" y="-30" width="13" height="30" rx="6.5" fill="${FUR}" ${ink}/></g>
        ${fluff([[-24, -40, 15], [-8, -48, 16], [10, -48, 15], [24, -42, 14], [0, -33, 19], [-20, -31, 13], [18, -31, 13]], FUR)}
        <ellipse cx="2" cy="-26" rx="20" ry="6" fill="${FUR_SH}"/>
        <g class="tail">${fluff([[-30, -56, 12], [-24, -67, 11], [-13, -72, 9], [-4, -69, 6]], FUR)}
          <path d="M-30 -60q4-8 12-10" fill="none" stroke="${FUR_SH}" stroke-width="3" stroke-linecap="round"/></g>
        <g class="noki-head">
          <path d="M20 -74L23 -95L35 -80Z" fill="${FUR_SH}" ${ink}/>
          ${fluff([[32, -62, 19], [20, -50, 12], [40, -48, 10], [24, -72, 9]], FUR)}
          <ellipse cx="50" cy="-56" rx="12" ry="8.5" fill="${FUR}" ${ink}/>
          <ellipse cx="60" cy="-58" rx="4.6" ry="3.8" fill="#1a1512"/>
          <path d="M52 -48.5q2.5 6 5 0z" fill="#ef8f95"/>
          <path d="M48 -50q5 4 11-1" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <ellipse cx="39" cy="-66" rx="3.3" ry="3.9" fill="#1a1512"/><circle cx="40.3" cy="-67.5" r="1.15" fill="#fff"/>
          <ellipse cx="34" cy="-55" rx="5" ry="3" fill="#f2a7a0" opacity=".55"/>
          <path d="M17 -80Q21 -108 49 -104Q63 -100 63 -88L55 -88Q52 -94 46 -94Q49 -86 48 -80Z" fill="${C.pineD}" ${ink}/>
          <rect x="13" y="-87" width="38" height="11" rx="5.5" fill="${C.cream}" ${ink} transform="rotate(-8 32 -81)"/>
          <circle cx="63" cy="-86" r="6.5" fill="${C.cream}" ${ink}/>
          <path d="M28 -78L34 -99L44 -80Z" fill="${FUR}" ${ink}/><path d="M31.6 -81L34.6 -92.5L40 -81Z" fill="#f2c4c0"/>
          <circle cx="25" cy="-41" r="3.6" fill="${C.goldS}" ${ink}/>
        </g>
      </g>
    </g>`;

  /* ── Paw prints in the snow ─────────────────────────────── */
  const NS = "http://www.w3.org/2000/svg";
  const PAW = `<ellipse cx="0" cy="2.2" rx="4.3" ry="3.6"/><circle cx="-4.4" cy="-3.4" r="1.75"/><circle cx="-1.5" cy="-5.8" r="1.75"/><circle cx="1.6" cy="-5.8" r="1.75"/><circle cx="4.5" cy="-3.4" r="1.75"/>`;
  let pawsG = null, pawSide = 1;
  function dropPaw(x, y, angle) {
    if (reduced || !pawsG || y < L.horizon + 20 || x < 0 || x > L.W) return;
    pawSide = -pawSide;
    const off = 6 * L.ns * pawSide;
    const px = x + Math.cos(angle + Math.PI / 2) * off, py = y + Math.sin(angle + Math.PI / 2) * off;
    const g = document.createElementNS(NS, "g");
    g.setAttribute("class", "paw");
    // rotate along the walk, squash vertically for a bit of ground perspective
    g.setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(1 .62) rotate(${(angle * 180 / Math.PI + 90).toFixed(0)}) scale(${(1.3 * L.ns).toFixed(2)})`);
    g.innerHTML = PAW;
    pawsG.appendChild(g);
    if (pawsG.childNodes.length > 120) pawsG.firstChild.remove();
    setTimeout(() => g.remove(), 9000);
  }

  /* ── Render ─────────────────────────────────────────────── */
  let L, svg, nokiG, flipG, nokiEl, bubbleG, bubbleT, bubbleR, pos = null, facing = 1, walkId = 0, goal = null, busy = false, hideT;

  const wave = (W, H, y, amp, n, seed) => {
    const x0 = -W, step = W / n;
    let d = `M${x0} ${H}L${x0} ${y}`;
    for (let i = -n; i < 2 * n; i++) {
      const yy = y + (i % 2 ? amp : -amp) * (0.6 + 0.4 * Math.sin(i * seed));
      d += `Q${(i * step + step / 2).toFixed(0)} ${yy.toFixed(0)} ${((i + 1) * step).toFixed(0)} ${y}`;
    }
    return d + `L${2 * W} ${H}Z`;
  };
  const pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 -92L26 -32H14L36 0H-36L-14 -32H-26Z" fill="#163024"/>
      <path d="M0 -92L12 -64q-6 5-12 0q-6 5-12 0Z" fill="#dfe9e4"/></g>`;

  function scenery() {
    const { W, H, horizon: h } = L;
    const pines = [];
    const n = Math.round(W / 90);
    for (let i = -n; i < 2 * n; i++) {
      const x = (i + 0.5) * (W / n) + Math.sin(i * 7.3) * 18;
      pines.push(pine(x.toFixed(0), h - 8 - (i % 3) * 12, (0.7 + ((i * 37) % 5) / 10).toFixed(2)));
    }
    return `
      <path d="${wave(W, H, h - 70, 40, 5, 1.7)}" fill="#1a3a2d"/>
      ${pines.join("")}
      <path d="${wave(W, H, h - 18, 20, 7, 2.3)}" fill="#b9cbc1"/>
      <path d="${wave(W, H, h, 12, 9, 3.1)}" fill="url(#tw-snow)"/>`;
  }
  const smooth = (pts) => { // Catmull-Rom through the doors, as cubic Béziers
    let d = `M${pts[0].x.toFixed(0)} ${pts[0].y.toFixed(0)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += `C${(p1.x + (p2.x - p0.x) / 6).toFixed(0)} ${(p1.y + (p2.y - p0.y) / 6).toFixed(0)} ${(p2.x - (p3.x - p1.x) / 6).toFixed(0)} ${(p2.y - (p3.y - p1.y) / 6).toFixed(0)} ${p2.x.toFixed(0)} ${p2.y.toFixed(0)}`;
    }
    return d;
  };
  const road = (d, cls = "") => `<g class="road ${cls}">
      <path d="${d}" fill="none" stroke="#cbd9d1" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="#b4c7bc" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 24"/>
    </g>`;
  function trail() {
    return road(smooth(L.trail.map(door))) +
      road(smooth(L.branch.map(door)), `road-branch ${opts.status("after") === "locked" ? "is-locked" : ""}`);
  }
  const door = (key) => {
    if (key === "exit") return { x: L.W + 160, y: L.places.after.y + 12 }; // off the right edge
    const p = L.places[key];
    return { x: p.x + (p.door || 0) * p.s, y: p.y + 12 };
  };

  function placeMarkup(p) {
    const at = L.places[p.key], st = opts.status(p.key);
    const body = p.key === "afternoon"
      ? (st === "new" ? `<g class="mystery">${B.mystery()}</g>` : `<g class="museum">${B.museum()}</g>`)
      : p.key === "after" ? B.after(st) : B[p.key]();
    const marker = st === "locked" ? LOCK
      : p.key === "after" ? (st === "new" ? NUDGE : badge(st))
      : st === "new" ? (p.key === "afternoon" ? "" : present(p.key))
      : badge(st);
    const [hx, hy, hw, hh] = HIT[p.key];
    const [gx, gy] = GIFT_AT[p.key];
    const text = p.title, w = text.length * 11.5 + 76;
    return `<g class="place is-${st}" data-key="${p.key}" tabindex="0" role="button" aria-label="${p.no}. ${text}" transform="translate(${at.x} ${at.y})">
      <g transform="scale(${at.s})"><rect class="hit" x="${hx}" y="${hy}" width="${hw}" height="${hh}" fill="transparent"/><g class="bld">${body}</g><g class="marker" transform="translate(${gx} ${gy})">${marker}</g></g>
      <g class="label" transform="translate(0 ${26 + 20 * L.ls}) scale(${L.ls})">
        <rect class="label-bg" x="${-w / 2}" y="-20" width="${w}" height="40" rx="20" ${ink}/>
        <text class="t-label" x="${-w / 2 + 22}" y="0" dy=".35em"><tspan class="t-no">${p.no}</tspan><tspan dx="10">${text}</tspan></text>
      </g>
    </g>`;
  }
  function placesMarkup() {
    const items = [
      ...places.map((p) => ({ y: L.places[p.key].y, html: placeMarkup(p) })),
      ...L.decor.map((d) => ({ y: d.y, html: `<g class="decor" transform="translate(${d.x} ${d.y}) scale(${d.s})">${DECOR[d.t]()}</g>` })),
    ];
    return items.sort((a, b) => a.y - b.y).map((i) => i.html).join("");
  }

  function render() {
    const next = el.clientWidth < 720 ? LAYOUTS.tall : LAYOUTS.wide;
    const changed = !L || L.name !== next.name;
    L = next;
    if (changed || !pos) pos = { ...L.start };
    el.innerHTML = `
      <svg class="town-svg" viewBox="0 0 ${L.W} ${L.H}" aria-label="A snowy little town. Each building holds a present.">
        <defs>
          <pattern id="tw-wrap" width="48" height="48" patternUnits="userSpaceOnUse">
            <rect width="48" height="48" fill="${C.pineD}"/>
            <path d="M12 6l1.6 4.4L18 12l-4.4 1.6L12 18l-1.6-4.4L6 12l4.4-1.6z" fill="${C.gold}" opacity=".6"/>
            <circle cx="36" cy="34" r="2.2" fill="${C.gold}" opacity=".55"/>
          </pattern>
          <linearGradient id="tw-snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#dbe6e0"/><stop offset="1" stop-color="#f4f2ea"/>
          </linearGradient>
          <radialGradient id="tw-glow"><stop offset="0" stop-color="#ffd88a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd88a" stop-opacity="0"/></radialGradient>
        </defs>
        ${scenery()}
        ${trail()}
        <g class="paws" fill="#a4bbae"></g>
        <g class="places">${placesMarkup()}</g>
        <g class="noki-pos">${`<g class="noki-flip">${NOKI}</g>`}</g>
        <g class="bubble" aria-live="polite"><g class="bubble-in">
          <rect x="0" y="-60" width="0" height="56" rx="20" fill="#fff" ${ink}/>
          <path d="M-12 -6l12 18 10-18" fill="#fff" ${ink}/>
          <path d="M-10 -8h18" stroke="#fff" stroke-width="6"/>
          <text class="t-bubble" x="0" y="-32" dy=".35em"></text>
        </g></g>
      </svg>`;
    svg = el.firstElementChild;
    nokiG = svg.querySelector(".noki-pos");
    flipG = svg.querySelector(".noki-flip");
    nokiEl = svg.querySelector(".noki");
    bubbleG = svg.querySelector(".bubble");
    bubbleT = bubbleG.querySelector("text");
    bubbleR = bubbleG.querySelector("rect");
    pawsG = svg.querySelector(".paws");
    face(facing);
    placeNoki();
    fit();
    svg.addEventListener("click", onClick);
    svg.addEventListener("keydown", (e) => {
      const p = e.target.closest(".place");
      if (p && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); go(p.dataset.key); }
    });
  }

  // Fit the whole park between the heading and the bottom bar.
  function fit() {
    if (!svg) return;
    const natural = el.clientWidth * L.H / L.W;
    const top = el.getBoundingClientRect().top + scrollY;
    const avail = innerHeight - top - 96;
    svg.style.height = `${Math.round(Math.max(340, Math.min(natural, avail)))}px`;
  }

  function update() { // re-draw buildings/markers only; Noki keeps walking
    if (!svg || busy) return;
    svg.querySelector(".places").innerHTML = placesMarkup();
    svg.querySelector(".road-branch")?.classList.toggle("is-locked", opts.status("after") === "locked");
  }

  /* ── Noki movement ──────────────────────────────────────── */
  function face(dir) { facing = dir; flipG.setAttribute("transform", dir < 0 ? "scale(-1 1)" : ""); }
  function placeNoki() {
    nokiG.setAttribute("transform", `translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)}) scale(${L.ns})`);
    bubbleG.setAttribute("transform", `translate(${pos.x.toFixed(1)} ${(pos.y - 112 * L.ns).toFixed(1)}) scale(${L.ls})`);
  }
  function walkTo(x, y, done) {
    const id = ++walkId, from = { ...pos };
    const dist = Math.hypot(x - from.x, y - from.y);
    if (Math.abs(x - from.x) > 4) face(x < from.x ? -1 : 1);
    const dur = reduced ? 0 : Math.max(200, (dist / L.speed) * 1000);
    nokiEl.classList.add("walking");
    const t0 = performance.now(), angle = Math.atan2(y - from.y, x - from.x);
    let last = { ...from }, stride = 0;
    const step = (t) => {
      if (id !== walkId) return;
      const k = dur ? Math.min(1, (t - t0) / dur) : 1;
      const e = k < 1 ? 1 - Math.pow(1 - k, 1.6) : 1;
      pos.x = from.x + (x - from.x) * e;
      pos.y = from.y + (y - from.y) * e;
      stride += Math.hypot(pos.x - last.x, pos.y - last.y); last = { ...pos };
      if (stride > 24 * L.ns) { stride = 0; dropPaw(pos.x, pos.y + 1, angle); }
      placeNoki();
      if (k < 1) requestAnimationFrame(step);
      else { nokiEl.classList.remove("walking"); done && done(); }
    };
    requestAnimationFrame(step);
  }
  function hop() {
    nokiEl.classList.remove("hop"); void el.offsetWidth; nokiEl.classList.add("hop");
  }
  function say(text, ms = 2600) {
    if (!bubbleG) return;
    bubbleT.textContent = text;
    const w = Math.max(70, text.length * 12.5 + 40);
    bubbleR.setAttribute("x", -w / 2); bubbleR.setAttribute("width", w);
    bubbleG.classList.remove("is-on"); void el.offsetWidth; bubbleG.classList.add("is-on");
    clearTimeout(hideT);
    hideT = setTimeout(() => bubbleG.classList.remove("is-on"), ms);
  }

  function toWorld(e) {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }
  function onClick(e) {
    const p = e.target.closest(".place");
    if (p) return go(p.dataset.key);
    if (busy) return;
    const w = toWorld(e);
    if (w.y < L.horizon + 30) return;
    goal = null;
    walkTo(Math.max(40, Math.min(L.W - 40, w.x)), Math.min(L.H - 30, w.y));
  }

  const ARRIVE = {
    night: "A date? For you two?!",
    afternoon: "What's in the giant one?!",
    golden: "Axes? Ice? A nap?",
    table: "Something smells good…",
    pup: "That's my place!",
    note: "Mail for you!",
    nightcap: "One more round?",
  };

  function go(key) {
    if (busy) return;
    goal = key;
    const d = door(key);
    walkTo(d.x, d.y, () => {
      if (goal !== key) return;
      goal = null;
      if (key === "after") return arriveAfter();
      if (opts.status(key) === "new") unwrap(key);
      else { hop(); say("Awoo!", 1400); setTimeout(() => opts.onArrive(key), reduced ? 0 : 280); }
    });
  }

  function arriveAfter() {
    const st = opts.status("after");
    if (st === "locked") { hop(); return say("Not yet! Finish your picks first.", 2600); }
    busy = true;
    say("This way!", 1400);
    const out = door("exit");
    walkTo(out.x, out.y, () => { busy = false; opts.onArrive("after", nokiPoint()); }); // off the edge, onto the next page
  }
  function nokiPoint() {
    const r = nokiG.getBoundingClientRect();
    return [Math.max(0, Math.min(innerWidth, r.left + r.width / 2)), Math.max(0, Math.min(innerHeight, r.top + r.height / 2))];
  }
  function returnFromRight(text) { // walking back in from the next page
    const out = door("exit"), d = door("after");
    pos = { ...out }; face(-1); placeNoki();
    walkTo(d.x - 90, d.y, () => text && say(text, 2600));
  }
  function announce(key, text) {
    update();
    const place = svg.querySelector(`.place[data-key="${key}"]`);
    if (!place) return;
    hop(); say(text, 3200);
    place.classList.add("flash");
    const r = place.querySelector(".marker").getBoundingClientRect();
    opts.burst(r.left + r.width / 2, r.top + r.height / 2, 120);
  }
  function reset() { pos = null; goal = null; walkId++; }
  function hint(key, text) { // point at the next spot: a bubble from Noki and a glow on the building
    say(text, 3000);
    const place = svg?.querySelector(`.place[data-key="${key}"]`);
    if (!place) return;
    place.classList.remove("flash"); void el.offsetWidth; place.classList.add("flash");
  }

  function unwrap(key) {
    busy = true;
    const placeEl = svg.querySelector(`.place[data-key="${key}"]`);
    hop();
    say(ARRIVE[key], 2400);
    const center = (node) => { const r = node.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    const T = reduced ? 0 : 1;

    if (key === "afternoon") {
      const box = placeEl.querySelector(".mystery");
      box.classList.add("shake");
      setTimeout(() => {
        box.classList.add("poof");
        opts.burst(...center(box), 160);
      }, 700 * T);
      setTimeout(() => {
        opts.markUnwrapped(key);
        placeEl.querySelector(".bld").innerHTML = `<g class="museum museum-in">${B.museum()}</g>`;
        placeEl.querySelector(".marker").innerHTML = badge(opts.status(key));
        say("A science museum!", 2200);
      }, 1050 * T);
      setTimeout(() => { busy = false; opts.onArrive(key); }, 2100 * T);
      return;
    }

    const gift = placeEl.querySelector(".present");
    gift.classList.add("shake");
    setTimeout(() => {
      gift.classList.add("pop");
      opts.burst(...center(gift), 90);
    }, 500 * T);
    setTimeout(() => {
      opts.markUnwrapped(key);
      busy = false;
      opts.onArrive(key);
    }, 1500 * T);
  }

  let rt;
  addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      const next = el.clientWidth < 720 ? "tall" : "wide";
      if (L && next !== L.name && !busy) render(); else fit();
    }, 150);
  });

  return { render, update, go, say, announce, hint, nokiPoint, reset, returnFromRight, nokiSVG: NOKI };
};
