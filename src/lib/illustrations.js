// Hand-built flat illustrations, one per article (keyed by article `key`).
// Used for article covers, cards and social preview images. viewBox 800×500.
const C = {
  cream: "#f6f2ea", paper: "#fffdf8", ink: "#2d3a2e", leaf: "#4f7a3a", leaf2: "#8fb06a",
  ochre: "#e7b34a", terra: "#b5562f", slate: "#2f6f88", sky: "#d7e7ea", wood: "#c58b4e",
  wood2: "#8a5a2b", grey: "#d9d3c5", grey2: "#b9b1a0", white: "#ffffff",
};

const wrap = (bg, body) =>
  `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block"><rect width="800" height="500" fill="${bg}"/>${body}</svg>`;

export const ILLUSTRATIONS = {
  "plug-in-solar": () => wrap(C.sky, `
    <circle cx="660" cy="95" r="52" fill="${C.ochre}"/>
    <g stroke="${C.ochre}" stroke-width="8" stroke-linecap="round">
      <path d="M660 18v18M660 154v18M583 95h18M719 95h18M606 41l12 12M702 137l12 12M606 149l12-12M702 53l12-12"/></g>
    <rect x="70" y="40" width="440" height="460" fill="${C.paper}"/>
    <rect x="110" y="80" width="150" height="150" rx="6" fill="${C.sky}" stroke="${C.grey2}" stroke-width="6"/>
    <path d="M185 80v150M110 155h150" stroke="${C.grey2}" stroke-width="6"/>
    <rect x="300" y="80" width="170" height="240" rx="6" fill="#c4dadf" stroke="${C.grey2}" stroke-width="6"/>
    <rect x="40" y="300" width="500" height="18" rx="4" fill="${C.ink}"/>
    <g fill="${C.ink}">${Array.from({ length: 11 }, (_, i) => `<rect x="${55 + i * 45}" y="318" width="8" height="150"/>`).join("")}</g>
    <rect x="40" y="462" width="500" height="14" rx="4" fill="${C.ink}"/>
    <g transform="translate(75 330) skewY(-4)">
      <rect width="200" height="125" rx="6" fill="#1f3550"/>
      <g stroke="#5f84a8" stroke-width="3">${[40, 80, 120, 160].map((x) => `<path d="M${x} 4v117"/>`).join("")}${[42, 84].map((y) => `<path d="M4 ${y}h192"/>`).join("")}</g>
      <rect x="0" y="0" width="200" height="125" rx="6" fill="none" stroke="${C.white}" stroke-width="4" opacity=".7"/>
    </g>
    <g transform="translate(300 330) skewY(-4)">
      <rect width="200" height="125" rx="6" fill="#1f3550"/>
      <g stroke="#5f84a8" stroke-width="3">${[40, 80, 120, 160].map((x) => `<path d="M${x} 4v117"/>`).join("")}${[42, 84].map((y) => `<path d="M4 ${y}h192"/>`).join("")}</g>
      <rect width="200" height="125" rx="6" fill="none" stroke="${C.white}" stroke-width="4" opacity=".7"/>
    </g>
    <path d="M500 420 C 560 420, 560 300, 620 300" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <rect x="612" y="270" width="64" height="64" rx="12" fill="${C.white}" stroke="${C.ink}" stroke-width="5"/>
    <circle cx="634" cy="302" r="6" fill="${C.ink}"/><circle cx="654" cy="302" r="6" fill="${C.ink}"/>
    <path d="M700 230 l-22 40 h20 l-14 36" fill="none" stroke="${C.ochre}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="640" y="400" width="70" height="60" rx="6" fill="${C.terra}"/>
    <path d="M675 400 c-30-40 -10-70 0-90 c10 20 30 50 0 90z" fill="${C.leaf}"/>
    <path d="M675 400 c-40-20 -50-50 -45-70 c20 10 45 35 45 70z" fill="${C.leaf2}"/>`),

  "wallbox-install": () => wrap(C.cream, `
    <rect x="0" y="0" width="800" height="380" fill="#ece5d6"/>
    <g stroke="#ddd3bf" stroke-width="3">${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${40 + i * 40}h800"/>`).join("")}</g>
    <rect x="0" y="380" width="800" height="120" fill="${C.grey}"/>
    <rect x="0" y="380" width="800" height="10" fill="${C.grey2}"/>
    <rect x="90" y="120" width="120" height="170" rx="18" fill="${C.ink}"/>
    <rect x="110" y="145" width="80" height="44" rx="8" fill="#1d2a1e"/>
    <circle cx="150" cy="167" r="10" fill="${C.leaf2}"/>
    <path d="M150 210 l-14 26 h14 l-9 24" fill="none" stroke="${C.ochre}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M150 290 C 150 380, 300 400, 380 330" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
    <g transform="translate(330 225)">
      <path d="M40 120 C 40 70, 90 40, 170 36 L300 36 C 350 36, 380 70, 400 100 L 410 120 C 420 125, 420 150, 410 160 L 20 160 C 10 150, 10 128, 40 120z" fill="${C.slate}"/>
      <path d="M110 46 L 165 46 L 165 100 L 80 100 C 85 75, 95 56, 110 46z" fill="${C.sky}"/>
      <path d="M185 46 L 295 46 C 325 48, 345 70, 360 100 L 185 100z" fill="${C.sky}"/>
      <circle cx="100" cy="165" r="38" fill="${C.ink}"/><circle cx="100" cy="165" r="16" fill="${C.grey2}"/>
      <circle cx="330" cy="165" r="38" fill="${C.ink}"/><circle cx="330" cy="165" r="16" fill="${C.grey2}"/>
      <rect x="40" y="108" width="22" height="12" rx="4" fill="${C.ochre}"/>
    </g>
    <g transform="translate(610 70)">
      <rect width="130" height="70" rx="35" fill="${C.paper}" stroke="${C.ink}" stroke-width="5"/>
      <rect x="20" y="20" width="76" height="30" rx="6" fill="none" stroke="${C.ink}" stroke-width="5"/>
      <rect x="22" y="22" width="54" height="26" rx="4" fill="${C.leaf}"/>
      <rect x="98" y="28" width="10" height="14" rx="3" fill="${C.ink}"/>
    </g>`),

  "heating-costs": () => wrap(C.cream, `
    <rect x="480" y="50" width="250" height="260" rx="8" fill="#c7dbe2" stroke="${C.paper}" stroke-width="14"/>
    <path d="M605 50v260M480 180h250" stroke="${C.paper}" stroke-width="10"/>
    <g fill="${C.white}">${[[520, 90], [580, 140], [650, 100], [700, 160], [540, 230], [620, 250], [690, 230], [560, 290]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join("")}</g>
    <path d="M480 290 h250" stroke="${C.white}" stroke-width="24" opacity=".8"/>
    <rect x="60" y="250" width="380" height="170" rx="16" fill="${C.paper}" stroke="${C.grey2}" stroke-width="5"/>
    <g fill="${C.white}" stroke="${C.grey2}" stroke-width="4">${Array.from({ length: 8 }, (_, i) => `<rect x="${82 + i * 44}" y="268" width="32" height="134" rx="12"/>`).join("")}</g>
    <rect x="60" y="420" width="16" height="40" fill="${C.grey2}"/><rect x="424" y="420" width="16" height="40" fill="${C.grey2}"/>
    <g transform="translate(440 300)">
      <rect x="0" y="12" width="26" height="22" fill="${C.grey2}"/>
      <circle cx="58" cy="23" r="34" fill="${C.white}" stroke="${C.ink}" stroke-width="6"/>
      <text x="58" y="35" font-family="Georgia,serif" font-size="34" font-weight="700" text-anchor="middle" fill="${C.terra}">3</text>
    </g>
    <g fill="none" stroke="${C.terra}" stroke-width="7" stroke-linecap="round" opacity=".85">
      <path d="M140 225 c-15-20 15-35 0-55 s15-35 0-55"/><path d="M250 225 c-15-20 15-35 0-55 s15-35 0-55"/><path d="M360 225 c-15-20 15-35 0-55 s15-35 0-55"/>
    </g>
    <rect x="0" y="460" width="800" height="40" fill="${C.wood}"/>
    <g transform="translate(600 360)">
      <rect width="70" height="80" rx="10" fill="${C.ochre}"/>
      <path d="M70 18 h14 a18 18 0 0 1 0 36 h-14" fill="none" stroke="${C.ochre}" stroke-width="10"/>
      <path d="M22 -10 c-8-12 8-18 0-30M46 -10 c-8-12 8-18 0-30" fill="none" stroke="${C.grey2}" stroke-width="5" stroke-linecap="round"/>
    </g>`),

  "raised-bed": () => wrap("#e8efe0", `
    <circle cx="690" cy="80" r="46" fill="${C.ochre}"/>
    <rect x="0" y="430" width="800" height="70" fill="${C.leaf2}"/>
    <g transform="translate(130 150)">
      <rect x="0" y="0" width="540" height="290" fill="${C.wood2}"/>
      <rect x="18" y="16" width="504" height="70" fill="#5a3b22"/>
      <rect x="18" y="86" width="504" height="55" fill="#7a5233"/>
      <rect x="18" y="141" width="504" height="55" fill="#9d8a3f"/>
      <rect x="18" y="196" width="504" height="78" fill="#7d6a4c"/>
      <g fill="#4a3018">${Array.from({ length: 14 }, (_, i) => `<circle cx="${40 + i * 36}" cy="${35 + (i % 3) * 14}" r="${3 + (i % 2) * 2}"/>`).join("")}</g>
      <g fill="#b37a3a">${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${45 + i * 42}" cy="${108 + (i % 2) * 14}" rx="14" ry="5" transform="rotate(${i % 2 ? 20 : -20} ${45 + i * 42} ${108 + (i % 2) * 14})"/>`).join("")}</g>
      <g fill="${C.leaf}">${Array.from({ length: 12 }, (_, i) => `<ellipse cx="${40 + i * 42}" cy="${165 + (i % 2) * 10}" rx="12" ry="5"/>`).join("")}</g>
      <g stroke="#5c4a2f" stroke-width="6" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => `<path d="M${40 + i * 62} ${222 + (i % 2) * 18} l${30} ${i % 2 ? -14 : 14}"/>`).join("")}</g>
      <rect x="0" y="0" width="18" height="290" fill="${C.wood}"/><rect x="522" y="0" width="18" height="290" fill="${C.wood}"/>
      <rect x="-10" y="-8" width="560" height="20" rx="4" fill="${C.wood}"/>
    </g>
    <g transform="translate(130 150)">
      ${[90, 220, 350, 470].map((x, i) => `
        <path d="M${x} 16 v-${50 + i * 10}" stroke="${C.leaf}" stroke-width="6"/>
        <ellipse cx="${x - 18}" cy="${-20 - i * 6}" rx="22" ry="11" fill="${C.leaf}" transform="rotate(-30 ${x - 18} ${-20 - i * 6})"/>
        <ellipse cx="${x + 18}" cy="${-35 - i * 6}" rx="22" ry="11" fill="${C.leaf2}" transform="rotate(30 ${x + 18} ${-35 - i * 6})"/>
        ${i % 2 === 0 ? `<circle cx="${x}" cy="${-40 - i * 10}" r="14" fill="${C.terra}"/>` : ""}`).join("")}
    </g>`),

  "bathroom-mould": () => wrap("#e4ecee", `
    <g stroke="#cbd8db" stroke-width="3">${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${i * 50}h800"/>`).join("")}${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 50} 0v500"/>`).join("")}</g>
    <rect x="470" y="40" width="220" height="200" rx="8" fill="#bcd6dd" stroke="${C.paper}" stroke-width="12"/>
    <path d="M470 40 l-60 30 v200 l60 -30" fill="${C.paper}" opacity=".9"/>
    <g fill="none" stroke="${C.slate}" stroke-width="7" stroke-linecap="round" opacity=".8">
      <path d="M560 120 c40-10 60 10 100 0"/><path d="M560 160 c40-10 60 10 100 0"/>
      <path d="M640 110 l20 10 -20 10M640 150 l20 10 -20 10"/>
    </g>
    <path d="M130 40 v70 a30 30 0 0 0 30 30 h40" fill="none" stroke="${C.grey2}" stroke-width="12" stroke-linecap="round"/>
    <path d="M190 125 h70 l-12 30 h-46z" fill="${C.grey2}"/>
    <g fill="#9fc3cc">${Array.from({ length: 10 }, (_, i) => `<rect x="${200 + (i % 5) * 12}" y="${175 + Math.floor(i / 5) * 40 + (i % 2) * 12}" width="4" height="18" rx="2"/>`).join("")}</g>
    <rect x="80" y="330" width="380" height="120" rx="24" fill="${C.paper}" stroke="${C.grey2}" stroke-width="6"/>
    <rect x="80" y="440" width="380" height="60" fill="${C.grey}"/>
    <g transform="translate(560 290)">
      <circle cx="80" cy="80" r="78" fill="${C.paper}" stroke="${C.ink}" stroke-width="8"/>
      <path d="M30 105 A 56 56 0 0 1 130 105" fill="none" stroke="${C.grey}" stroke-width="12" stroke-linecap="round"/>
      <path d="M30 105 A 56 56 0 0 1 96 46" fill="none" stroke="${C.leaf}" stroke-width="12" stroke-linecap="round"/>
      <text x="80" y="128" font-family="Georgia,serif" font-size="30" font-weight="700" text-anchor="middle" fill="${C.ink}">55%</text>
    </g>`),

  "laminate-flooring": () => wrap(C.cream, `
    <rect x="0" y="0" width="800" height="200" fill="#ece5d6"/>
    <rect x="0" y="190" width="800" height="16" fill="${C.paper}"/>
    <path d="M0 206 L800 206 L800 500 L0 500z" fill="#d9b07a"/>
    ${Array.from({ length: 7 }, (_, r) => {
      const y = 206 + r * 44, off = (r * 137) % 260;
      return `<path d="M0 ${y}h800" stroke="#b98a52" stroke-width="3"/>` +
        Array.from({ length: 5 }, (_, k) => `<path d="M${off + k * 260} ${y}v44" stroke="#b98a52" stroke-width="3"/>`).join("") +
        `<g fill="#c99a62" opacity=".5">${Array.from({ length: 4 }, (_, k) => `<path d="M${(off + 40 + k * 200) % 800} ${y + 14}c40-6 80 6 120 0" stroke="#c99a62" stroke-width="2" fill="none"/>`).join("")}</g>`;
    }).join("")}
    <g transform="translate(480 120) rotate(-14)">
      <rect width="250" height="44" rx="3" fill="#e2bd8a" stroke="#b98a52" stroke-width="3"/>
      <path d="M250 14 h10 v16 h-10" fill="#e2bd8a" stroke="#b98a52" stroke-width="3"/>
      <path d="M30 20c40-6 80 6 120 0" stroke="#c99a62" stroke-width="2" fill="none"/>
    </g>
    <g transform="translate(150 70) rotate(-25)">
      <rect x="0" y="40" width="20" height="150" rx="8" fill="${C.wood2}"/>
      <rect x="-40" y="0" width="100" height="56" rx="14" fill="${C.ink}"/>
    </g>
    <g fill="${C.terra}"><path d="M30 210 l24 0 l-12 40z"/><path d="M760 210 l24 0 l-12 40z"/></g>
    <rect x="0" y="196" width="800" height="12" fill="${C.paper}" stroke="${C.grey2}" stroke-width="2"/>`),
  "balcony-storage": () => wrap(C.sky, `
    <circle cx="680" cy="90" r="48" fill="${C.ochre}"/>
    <rect x="40" y="40" width="380" height="460" fill="${C.paper}"/>
    <rect x="80" y="80" width="140" height="140" rx="6" fill="${C.sky}" stroke="${C.grey2}" stroke-width="6"/>
    <path d="M150 80v140M80 150h140" stroke="${C.grey2}" stroke-width="6"/>
    <rect x="20" y="300" width="420" height="16" rx="4" fill="${C.ink}"/>
    <g fill="${C.ink}">${Array.from({ length: 9 }, (_, i) => `<rect x="${35 + i * 46}" y="316" width="8" height="150"/>`).join("")}</g>
    <g transform="translate(55 330) skewY(-4)"><rect width="170" height="110" rx="6" fill="#1f3550"/><g stroke="#5f84a8" stroke-width="3">${[34, 68, 102, 136].map((x) => `<path d="M${x} 4v102"/>`).join("")}<path d="M4 55h162"/></g></g>
    <g transform="translate(240 330) skewY(-4)"><rect width="170" height="110" rx="6" fill="#1f3550"/><g stroke="#5f84a8" stroke-width="3">${[34, 68, 102, 136].map((x) => `<path d="M${x} 4v102"/>`).join("")}<path d="M4 55h162"/></g></g>
    <path d="M430 400 C 480 400, 470 330, 520 330" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(520 210)">
      <rect width="170" height="250" rx="22" fill="${C.white}" stroke="${C.ink}" stroke-width="7"/>
      <rect x="64" y="-16" width="42" height="20" rx="6" fill="${C.ink}"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="24" y="${190 - i * 52}" width="122" height="40" rx="8" fill="${i < 3 ? C.leaf : C.grey}"/>`).join("")}
      <path d="M92 70 l-20 36 h20 l-12 32" fill="none" stroke="${C.ochre}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -40)"/>
    </g>
    <g transform="translate(720 230)" fill="${C.ochre}"><circle r="10"/><circle cx="0" cy="40" r="7" opacity=".7"/><circle cx="0" cy="72" r="5" opacity=".5"/></g>`),

  "ev-charging-costs": () => wrap(C.cream, `
    <rect x="0" y="390" width="800" height="110" fill="${C.grey}"/>
    <g transform="translate(70 120)">
      <rect width="110" height="270" rx="16" fill="${C.slate}"/>
      <rect x="18" y="26" width="74" height="60" rx="8" fill="${C.sky}"/>
      <text x="55" y="66" font-family="Georgia,serif" font-size="26" font-weight="700" text-anchor="middle" fill="${C.ink}">€</text>
      <path d="M55 120 l-14 26 h14 l-9 24" fill="none" stroke="${C.ochre}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M110 200 C 170 200, 170 260, 230 250" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
    </g>
    <g transform="translate(280 250)">
      <path d="M30 100 C 30 60, 70 36, 140 32 L240 32 C 280 32, 305 58, 320 84 L 328 100 C 338 104, 338 124, 328 132 L 16 132 C 8 124, 8 104, 30 100z" fill="${C.leaf}"/>
      <path d="M92 40 L 138 40 L 138 84 L 66 84 C 70 64, 80 48, 92 40z" fill="${C.sky}"/>
      <path d="M155 40 L 240 40 C 265 42, 282 60, 294 84 L 155 84z" fill="${C.sky}"/>
      <circle cx="82" cy="136" r="32" fill="${C.ink}"/><circle cx="82" cy="136" r="13" fill="${C.grey2}"/>
      <circle cx="266" cy="136" r="32" fill="${C.ink}"/><circle cx="266" cy="136" r="13" fill="${C.grey2}"/>
    </g>
    <g transform="translate(560 70)">
      ${[["#3c7a3a", 70, "37"], [C.ochre, 120, "52"], [C.terra, 150, "60"]].map(([c, h, t], i) => `<rect x="${i * 62}" y="${170 - h}" width="46" height="${h}" rx="6" fill="${c}"/><text x="${i * 62 + 23}" y="${160 - h}" font-family="Georgia,serif" font-size="22" font-weight="700" text-anchor="middle" fill="${C.ink}">${t}</text>`).join("")}
      <path d="M-10 172 h200" stroke="${C.ink}" stroke-width="4"/>
      <text x="0" y="200" font-family="system-ui,sans-serif" font-size="15" fill="${C.ink}">🏠</text><text x="62" y="200" font-family="system-ui,sans-serif" font-size="15" fill="${C.ink}">AC</text><text x="124" y="200" font-family="system-ui,sans-serif" font-size="15" fill="${C.ink}">DC</text>
    </g>`),

  "raised-bed-planting": () => wrap("#e8efe0", `
    <circle cx="700" cy="80" r="44" fill="${C.ochre}"/>
    <rect x="0" y="440" width="800" height="60" fill="${C.leaf2}"/>
    <g transform="translate(100 200)">
      <rect x="-12" y="150" width="624" height="110" fill="${C.wood2}"/>
      <rect x="-12" y="150" width="624" height="20" rx="4" fill="${C.wood}"/>
      <rect x="0" y="0" width="600" height="150" fill="#6b4a2c"/>
      <g stroke="#8d6a45" stroke-width="2" stroke-dasharray="6 8"><path d="M200 0v150M400 0v150M0 75h600"/></g>
      <g transform="translate(70 0)"><path d="M0 0 v-120" stroke="${C.leaf}" stroke-width="7"/><path d="M-30 -110 v120 M30 -110 v120" stroke="${C.wood}" stroke-width="5" opacity=".7"/>
        ${[[-22, -90], [20, -70], [-18, -45], [18, -25]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${C.terra}"/>`).join("")}
        <ellipse cx="-16" cy="-60" rx="18" ry="8" fill="${C.leaf}"/><ellipse cx="16" cy="-100" rx="18" ry="8" fill="${C.leaf}"/></g>
      <g transform="translate(150 20)">${[0, 1, 2].map((i) => `<ellipse cx="${i * 18}" cy="-6" rx="10" ry="16" fill="${C.leaf2}"/>`).join("")}</g>
      <g transform="translate(300 40)"><circle r="34" fill="${C.leaf2}"/><circle r="22" fill="${C.leaf}"/><circle cx="90" r="34" fill="${C.leaf2}"/><circle cx="90" r="22" fill="${C.leaf}"/></g>
      <g transform="translate(470 30)"><path d="M0 0 c-60 -10 -80 -60 -40 -90 c10 30 40 50 40 90z" fill="${C.leaf}"/><path d="M0 0 c60 -10 80 -60 40 -90 c-10 30 -40 50 -40 90z" fill="${C.leaf2}"/><ellipse cx="20" cy="-10" rx="30" ry="12" fill="${C.ochre}" transform="rotate(-15 20 -10)"/></g>
      <g transform="translate(40 110)">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${i * 22} 10 v-18" stroke="${C.leaf}" stroke-width="4"/><circle cx="${i * 22}" cy="14" r="7" fill="#c2405a"/>`).join("")}</g>
      <g transform="translate(250 120)">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${i * 20} 0 l-6 -26 M${i * 20} 0 l6 -26" stroke="${C.leaf}" stroke-width="3"/>`).join("")}</g>
      <g transform="translate(560 100)"><circle r="12" fill="${C.ochre}"/><circle cx="-26" cy="18" r="10" fill="${C.terra}"/></g>
    </g>
    <g transform="translate(640 160)"><rect width="110" height="130" rx="8" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="14" y="${18 + i * 26}" width="${50 + (i % 2) * 30}" height="8" rx="4" fill="${[C.terra, C.leaf, C.ochre, C.leaf2][i]}"/>`).join("")}</g>`),

  "wall-mould": () => wrap(C.cream, `
    <rect x="0" y="0" width="800" height="420" fill="#ece5d6"/>
    <rect x="0" y="420" width="800" height="80" fill="${C.wood}"/>
    <rect x="0" y="412" width="800" height="12" fill="${C.paper}"/>
    <rect x="80" y="70" width="210" height="230" rx="8" fill="#c7dbe2" stroke="${C.paper}" stroke-width="14"/>
    <path d="M185 70v230M80 185h210" stroke="${C.paper}" stroke-width="10"/>
    <g fill="#4d5a4c" opacity=".55">${[[300, 60, 9], [318, 84, 6], [296, 96, 5], [330, 58, 4], [312, 112, 4], [60, 330, 7], [74, 350, 5], [52, 360, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
    <g transform="translate(420 140)">
      <rect width="230" height="280" rx="6" fill="${C.wood}"/>
      <rect x="12" y="12" width="98" height="256" rx="4" fill="#d29a5c"/><rect x="120" y="12" width="98" height="256" rx="4" fill="#d29a5c"/>
      <circle cx="100" cy="140" r="5" fill="${C.wood2}"/><circle cx="130" cy="140" r="5" fill="${C.wood2}"/>
    </g>
    <g fill="none" stroke="${C.slate}" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12">
      <path d="M660 180 v220"/><path d="M680 180 v220"/>
    </g>
    <g transform="translate(640 120)"><path d="M0 0 h60" stroke="${C.ink}" stroke-width="4"/><path d="M0 -10 v20 M60 -10 v20" stroke="${C.ink}" stroke-width="4"/><text x="30" y="-16" font-family="system-ui,sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="${C.ink}">5–10 cm</text></g>
    <g transform="translate(150 330)">
      <circle cx="0" cy="0" r="46" fill="${C.paper}" stroke="${C.ink}" stroke-width="6"/>
      <text x="0" y="10" font-family="Georgia,serif" font-size="26" font-weight="700" text-anchor="middle" fill="${C.leaf}">55%</text>
    </g>`),
};

export const illustrationFor = (key) => (ILLUSTRATIONS[key] ? ILLUSTRATIONS[key]() : null);
