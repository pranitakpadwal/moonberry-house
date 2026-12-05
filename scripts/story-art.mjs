// Story art kit for the Moonberry web stories: characters (shared with the Story Maker), backgrounds, props and a tiny scene language.
// Used by scripts/build-web-stories.mjs. A scene looks like:
//   { "bg": "meadow", "things": [ {"k":"bunny","x":120,"y":545,"s":1.7}, {"k":"flower","c":"#E5436F","x":250,"y":540} ], "fx": ["sparkles:8"] }
// Characters: star goose bunny fox owl frog butterfly turtle. Backgrounds: meadow pond forest bedroom rain craft evening.
// Props: flower crayon palette brush paper paintblob heart cloud umbrella rainbow book postcard mailbox tub bubbles notes bed zzz moonbig lamp sparkle qmark cup blanket
// fx: sparkles:N hearts:N stars:N rain:N glow
  function starPts(cx, cy, R, r) { var p = [], i; for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); } return p.join(' '); }
  function eye(x, y, r, look) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff"/><circle cx="' + (x + (look || 0)) + '" cy="' + (y + 0.6) + '" r="' + (r * 0.52) + '" fill="#2E2440"/><circle cx="' + (x + (look || 0) - r * 0.18) + '" cy="' + (y - r * 0.15) + '" r="' + (r * 0.18) + '" fill="#fff"/>'; }
  function mouth(x, y, mood, s) {
    s = s || 1;
    if (mood === 'worried') return '<path d="M' + (x - 6 * s) + ',' + (y + 3 * s) + ' Q' + x + ',' + (y - 3 * s) + ' ' + (x + 6 * s) + ',' + (y + 3 * s) + '" stroke="#7A3B2E" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    if (mood === 'wow') return '<ellipse cx="' + x + '" cy="' + (y + 2 * s) + '" rx="' + 4 * s + '" ry="' + 5 * s + '" fill="#7A3B2E"/>';
    return '<path d="M' + (x - 7 * s) + ',' + y + ' Q' + x + ',' + (y + 8 * s) + ' ' + (x + 7 * s) + ',' + y + '" stroke="#7A3B2E" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  }
  function cheeks(x, y, d) { return '<ellipse cx="' + (x - d) + '" cy="' + y + '" rx="5" ry="3" fill="#FF9FAE" opacity=".6"/><ellipse cx="' + (x + d) + '" cy="' + y + '" rx="5" ry="3" fill="#FF9FAE" opacity=".6"/>'; }
  function brows(x, y, d, mood) { return mood === 'worried' ? '<path d="M' + (x - d - 5) + ',' + (y - 9) + ' L' + (x - d + 4) + ',' + (y - 12) + ' M' + (x + d + 5) + ',' + (y - 9) + ' L' + (x + d - 4) + ',' + (y - 12) + '" stroke="#5B4A2E" stroke-width="2" stroke-linecap="round"/>' : ''; }
  function face(x, y, mood, big) { var d = big || 10; return eye(x - d, y, 5.2) + eye(x + d, y, 5.2) + brows(x, y, d, mood) + cheeks(x, y + 9, d + 5) + mouth(x, y + 11, mood); }

  var CHAR = {
    star: function (m) { return '<polygon points="' + starPts(0, -48, 46, 22) + '" fill="#FFD23F" stroke="#E0A100" stroke-width="2.5" stroke-linejoin="round"/>' + face(0, -50, m, 9); },
    goose: function (m) {
      return '<ellipse cx="-4" cy="-30" rx="34" ry="26" fill="#fff" stroke="#D9D3E6" stroke-width="2"/><path d="M-36,-34 Q-52,-42 -48,-24 Q-40,-28 -36,-24Z" fill="#fff" stroke="#D9D3E6" stroke-width="2"/>' +
        '<ellipse cx="-12" cy="-30" rx="17" ry="12" fill="#EFEAF8" stroke="#D9D3E6" stroke-width="1.5"/><path d="M14,-46 Q24,-70 26,-72" stroke="#fff" stroke-width="15" fill="none" stroke-linecap="round"/>' +
        '<circle cx="28" cy="-72" r="15" fill="#fff" stroke="#D9D3E6" stroke-width="2"/><path d="M40,-72 L56,-68 L40,-62 Z" fill="#FF9A2E" stroke="#D97706" stroke-width="1.5" stroke-linejoin="round"/>' +
        eye(30, -76, 4.6, 1) + (m === 'worried' ? '<path d="M24,-86 L35,-82" stroke="#5B4A2E" stroke-width="2" stroke-linecap="round"/>' : '') + '<ellipse cx="22" cy="-66" rx="4" ry="2.6" fill="#FF9FAE" opacity=".6"/>' +
        '<path d="M-14,-6 L-16,0 M-10,-6 L-12,0 M8,-6 L6,0 M12,-6 L10,0" stroke="#FF9A2E" stroke-width="4" stroke-linecap="round"/>';
    },
    bunny: function (m) {
      return '<ellipse cx="-14" cy="-72" rx="9" ry="26" fill="#fff" stroke="#E7DDF0" stroke-width="2" transform="rotate(-10 -14 -72)"/><ellipse cx="-14" cy="-72" rx="4.5" ry="18" fill="#FFB8CC" transform="rotate(-10 -14 -72)"/>' +
        '<ellipse cx="14" cy="-72" rx="9" ry="26" fill="#fff" stroke="#E7DDF0" stroke-width="2" transform="rotate(10 14 -72)"/><ellipse cx="14" cy="-72" rx="4.5" ry="18" fill="#FFB8CC" transform="rotate(10 14 -72)"/>' +
        '<ellipse cx="0" cy="-24" rx="30" ry="24" fill="#fff" stroke="#E7DDF0" stroke-width="2"/><circle cx="30" cy="-14" r="9" fill="#fff" stroke="#E7DDF0" stroke-width="2"/>' +
        '<circle cx="0" cy="-52" r="26" fill="#fff" stroke="#E7DDF0" stroke-width="2"/>' + face(0, -54, m, 10) + '<ellipse cx="-12" cy="-4" rx="9" ry="4" fill="#fff" stroke="#E7DDF0" stroke-width="2"/><ellipse cx="12" cy="-4" rx="9" ry="4" fill="#fff" stroke="#E7DDF0" stroke-width="2"/>';
    },
    fox: function (m) {
      return '<path d="M26,-22 Q62,-20 56,-58 Q40,-46 30,-36Z" fill="#FF8A3D" stroke="#D9651A" stroke-width="2"/><path d="M50,-50 Q56,-58 56,-58 Q58,-48 52,-42Z" fill="#fff"/>' +
        '<ellipse cx="0" cy="-24" rx="28" ry="23" fill="#FF8A3D" stroke="#D9651A" stroke-width="2"/><ellipse cx="0" cy="-20" rx="15" ry="16" fill="#FFF3E6"/>' +
        '<polygon points="-26,-62 -18,-92 -4,-66" fill="#FF8A3D" stroke="#D9651A" stroke-width="2" stroke-linejoin="round"/><polygon points="26,-62 18,-92 4,-66" fill="#FF8A3D" stroke="#D9651A" stroke-width="2" stroke-linejoin="round"/>' +
        '<circle cx="0" cy="-52" r="26" fill="#FF8A3D" stroke="#D9651A" stroke-width="2"/><path d="M-22,-46 Q0,-26 22,-46 Q10,-38 0,-36 Q-10,-38 -22,-46Z" fill="#FFF3E6"/>' +
        eye(-10, -56, 5, 0) + eye(10, -56, 5, 0) + (m === 'worried' ? '<path d="M-17,-65 L-6,-62 M17,-65 L6,-62" stroke="#5B4A2E" stroke-width="2" stroke-linecap="round"/>' : '') +
        '<ellipse cx="0" cy="-46" rx="4" ry="3" fill="#3A2A2A"/>' + mouth(0, -42, m, .8) + '<path d="M-10,-4 L-10,0 M10,-4 L10,0" stroke="#5B3A2A" stroke-width="5" stroke-linecap="round"/>';
    },
    owl: function (m) {
      return '<ellipse cx="0" cy="-34" rx="30" ry="34" fill="#B98558" stroke="#8B5E34" stroke-width="2"/><ellipse cx="0" cy="-26" rx="19" ry="22" fill="#F2DDC0"/>' +
        '<polygon points="-26,-62 -20,-80 -8,-64" fill="#B98558" stroke="#8B5E34" stroke-width="2"/><polygon points="26,-62 20,-80 8,-64" fill="#B98558" stroke="#8B5E34" stroke-width="2"/>' +
        '<circle cx="-12" cy="-50" r="13" fill="#fff" stroke="#8B5E34" stroke-width="2"/><circle cx="12" cy="-50" r="13" fill="#fff" stroke="#8B5E34" stroke-width="2"/><circle cx="-12" cy="-50" r="6" fill="#2E2440"/><circle cx="12" cy="-50" r="6" fill="#2E2440"/><circle cx="-10" cy="-52" r="2" fill="#fff"/><circle cx="14" cy="-52" r="2" fill="#fff"/>' +
        '<polygon points="-5,-42 5,-42 0,-32" fill="#FF9A2E" stroke="#D97706" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="-26" cy="-28" rx="9" ry="20" fill="#9A6A3E" transform="rotate(10 -26 -28)"/><ellipse cx="26" cy="-28" rx="9" ry="20" fill="#9A6A3E" transform="rotate(-10 26 -28)"/>' +
        '<path d="M-8,-2 L-8,2 M8,-2 L8,2" stroke="#FF9A2E" stroke-width="4" stroke-linecap="round"/>';
    },
    frog: function (m) {
      return '<ellipse cx="0" cy="-22" rx="36" ry="24" fill="#6BCB77" stroke="#3E9A4B" stroke-width="2"/><ellipse cx="0" cy="-14" rx="22" ry="14" fill="#CFF2C8"/>' +
        '<circle cx="-18" cy="-50" r="14" fill="#6BCB77" stroke="#3E9A4B" stroke-width="2"/><circle cx="18" cy="-50" r="14" fill="#6BCB77" stroke="#3E9A4B" stroke-width="2"/>' + eye(-18, -51, 8, 0) + eye(18, -51, 8, 0) +
        '<path d="M-16,-30 Q0,-16 16,-30" stroke="#2F7A3B" stroke-width="3" fill="none" stroke-linecap="round"/>' + (m === 'worried' ? '<path d="M-16,-24 Q0,-34 16,-24" stroke="#2F7A3B" stroke-width="3" fill="none" stroke-linecap="round"/>' : '') + cheeks(0, -26, 22) +
        '<ellipse cx="-26" cy="-2" rx="12" ry="5" fill="#6BCB77" stroke="#3E9A4B" stroke-width="2"/><ellipse cx="26" cy="-2" rx="12" ry="5" fill="#6BCB77" stroke="#3E9A4B" stroke-width="2"/>';
    },
    butterfly: function (m) {
      return '<ellipse cx="-24" cy="-52" rx="22" ry="26" fill="#FF8FB1" stroke="#D9547E" stroke-width="2" transform="rotate(-20 -24 -52)"/><ellipse cx="24" cy="-52" rx="22" ry="26" fill="#FF8FB1" stroke="#D9547E" stroke-width="2" transform="rotate(20 24 -52)"/>' +
        '<ellipse cx="-18" cy="-24" rx="15" ry="17" fill="#FFD66B" stroke="#E0A100" stroke-width="2" transform="rotate(20 -18 -24)"/><ellipse cx="18" cy="-24" rx="15" ry="17" fill="#FFD66B" stroke="#E0A100" stroke-width="2" transform="rotate(-20 18 -24)"/>' +
        '<circle cx="-26" cy="-54" r="6" fill="#fff" opacity=".8"/><circle cx="26" cy="-54" r="6" fill="#fff" opacity=".8"/><ellipse cx="0" cy="-38" rx="7" ry="26" fill="#6B4E9A" stroke="#4A3470" stroke-width="2"/>' +
        '<path d="M-2,-62 Q-10,-80 -16,-78 M2,-62 Q10,-80 16,-78" stroke="#4A3470" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="-3" cy="-48" r="2.4" fill="#fff"/><circle cx="3" cy="-48" r="2.4" fill="#fff"/><path d="M-3,-42 Q0,-39 3,-42" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    },
    turtle: function (m) {
      return '<ellipse cx="0" cy="-8" rx="38" ry="8" fill="#8BC17A"/><path d="M-38,-12 Q-36,-62 0,-62 Q36,-62 38,-12 Z" fill="#6FA85F" stroke="#427A3A" stroke-width="2"/>' +
        '<path d="M-20,-14 L-12,-40 L12,-40 L20,-14 M-12,-40 L0,-58 L12,-40" stroke="#427A3A" stroke-width="2" fill="none"/><path d="M-12,-40 L-20,-14 M12,-40 L20,-14" stroke="#427A3A" stroke-width="2" fill="none"/>' +
        '<circle cx="46" cy="-30" r="15" fill="#A8D68E" stroke="#427A3A" stroke-width="2"/>' + eye(50, -34, 4.4, 1) + '<path d="M46,-24 Q52,-19 58,-24" stroke="#7A3B2E" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="-22" cy="-4" rx="9" ry="6" fill="#A8D68E" stroke="#427A3A" stroke-width="2"/><ellipse cx="22" cy="-4" rx="9" ry="6" fill="#A8D68E" stroke="#427A3A" stroke-width="2"/>';
    }
  };
  function chr(id, x, y, s, mood, flip, floatUp) {
    return '<g class="chr' + (floatUp ? ' fly' : '') + '" data-c="' + id + '" transform="translate(' + x + ',' + y + ') scale(' + (flip ? -s : s) + ',' + s + ')"><g class="bob">' + CHAR[id](mood) + '</g></g>';
  }

  var UID = 0;
  function nid() { return ++UID; }

// ===== Scene kit: backgrounds, props and a tiny scene language (360x640 portrait pages) =====
const W = 360, H = 640;
let _seed = 1;
const rnd = () => { _seed = (_seed * 9301 + 49297) % 233280; return _seed / 233280; };
const seedWith = (n) => { _seed = (n * 7919) % 233280 || 1; };
let _uid = 0;
const uid = (p) => p + (++_uid);
const NAVY = '#2E2440';
const spark = (x, y, r, c = '#FFE066', o = 1) => `<polygon points="${starPts(x, y, r, r * .42)}" fill="${c}" opacity="${o}"/>`;
const halo = (x, y, r, c = '#FFF2B0', o = .6) => { const i = uid('hl'); return `<defs><radialGradient id="${i}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${i})"/>`; };
const grad = (id, stops, vertical = true) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops.map((s, i) => `<stop offset="${s[0]}" stop-color="${s[1]}"/>`).join('')}</linearGradient>`;
const cloud = (x, y, s = 1, c = '#fff', o = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="${o}"><ellipse cx="0" cy="0" rx="40" ry="14" fill="${c}"/><circle cx="-16" cy="-10" r="14" fill="${c}"/><circle cx="8" cy="-16" r="18" fill="${c}"/><circle cx="26" cy="-6" r="12" fill="${c}"/></g>`;
const starsField = (n, maxY = 380, seed = 9) => { seedWith(seed); return Array.from({ length: n }, () => `<circle cx="${(rnd() * W).toFixed(1)}" cy="${(rnd() * maxY).toFixed(1)}" r="${(0.7 + rnd() * 1.8).toFixed(1)}" fill="#FFF3D6" opacity="${(0.35 + rnd() * 0.65).toFixed(2)}"/>`).join(''); };

// ---- backgrounds ----
const BGS = {
  meadow: () => { const g = uid('g'); seedWith(3); return `<defs>${grad(g, [[0, '#6EC1E8'], [1, '#E6F7FF']])}</defs><rect width="360" height="640" fill="url(#${g})"/>${halo(290, 100, 80)}<circle cx="290" cy="100" r="30" fill="#FFE066" stroke="#F4B400" stroke-width="2.5"/>${cloud(70, 150, 1)}${cloud(240, 215, .8)}<path d="M0,430 Q90,396 190,426 T360,414 L360,640 L0,640Z" fill="#7BD389"/><path d="M0,470 Q120,446 250,470 T360,462 L360,640 L0,640Z" fill="#5BBF6E"/>${Array.from({ length: 14 }, () => { const x = rnd() * 360, y = 520 + rnd() * 110; return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5" fill="${['#FF6F91', '#FFD23F', '#fff', '#B7A3E0'][Math.floor(rnd() * 4)]}"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="1.8" fill="#FFB347"/>`; }).join('')}`; },
  pond: () => { const g = uid('g'), w = uid('g'); return `<defs>${grad(g, [[0, '#1d1647'], [.55, '#3D2E72'], [1, '#8A68B8']])}${grad(w, [[0, '#5A8BDA'], [1, '#2B4C95']])}</defs><rect width="360" height="640" fill="url(#${g})"/>${starsField(70)}${halo(285, 105, 80, '#FFF3C4', .55)}<circle cx="285" cy="105" r="36" fill="#FFF3C4" stroke="#E6C96B" stroke-width="2"/><path d="M0,430 Q90,395 180,425 T360,410 L360,640 L0,640Z" fill="#2E6B4B"/><path d="M0,470 Q120,440 250,470 T360,462 L360,640 L0,640Z" fill="url(#${w})"/><path d="M40,520 q30,-6 60,0 M210,560 q36,-7 72,0 M120,600 q28,-5 56,0" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="258" cy="548" rx="46" ry="12" fill="#4FB286" stroke="#2C7A57" stroke-width="2"/><ellipse cx="90" cy="598" rx="38" ry="10" fill="#4FB286" stroke="#2C7A57" stroke-width="2"/><path d="M0,500 Q70,478 150,496 Q190,508 200,540 L200,640 L0,640Z" fill="#37805A" stroke="#256045" stroke-width="2"/>`; },
  forest: () => { const g = uid('g'); seedWith(5); return `<defs>${grad(g, [[0, '#9FE0A0'], [.5, '#3FA867'], [1, '#1F6B45']])}</defs><rect width="360" height="640" fill="url(#${g})"/>${halo(180, 60, 200, '#FFFBC8', .55)}${[[30, 0], [330, 1], [120, 2], [250, 3]].map((p) => `<rect x="${p[0] - 14}" y="${60 + p[1] * 20}" width="28" height="580" fill="#6B4A2A" stroke="#4A3018" stroke-width="3"/>`).join('')}${Array.from({ length: 14 }, (_, i) => `<ellipse cx="${(rnd() * 360).toFixed(0)}" cy="${(60 + rnd() * 300).toFixed(0)}" rx="26" ry="11" fill="${i % 2 ? '#4FB86B' : '#2F9556'}" stroke="#1F6B45" stroke-width="2" opacity=".92"/>`).join('')}<path d="M0,540 Q120,500 240,536 T360,520 L360,640 L0,640Z" fill="#2A7A48"/>`; },
  bedroom: () => { const g = uid('g'), f = uid('g'); return `<defs>${grad(g, [[0, '#2A2063'], [1, '#4B3A8A']])}${grad(f, [[0, '#8A6240'], [1, '#5E4128']])}</defs><rect width="360" height="640" fill="url(#${g})"/><rect x="40" y="110" width="150" height="190" rx="10" fill="#10113A" stroke="#E8D9A8" stroke-width="6"/><path d="M115,110 V300 M40,205 H190" stroke="#E8D9A8" stroke-width="5"/>${starsField(14, 300, 4).replace(/cx="([\d.]+)" cy="([\d.]+)"/g, (m, a, b) => `cx="${46 + (+a / 360) * 138}" cy="${116 + (+b / 380) * 178}"`)}<circle cx="150" cy="156" r="22" fill="#FFF3C4"/>${halo(150, 156, 70, '#FFF3C4', .35)}<rect x="0" y="470" width="360" height="170" fill="url(#${f})"/><rect x="0" y="466" width="360" height="8" fill="#3A2A18"/><ellipse cx="180" cy="580" rx="150" ry="34" fill="#5B4A9A" opacity=".7"/>`; },
  rain: () => { const g = uid('g'); seedWith(11); return `<defs>${grad(g, [[0, '#8FA6BF'], [1, '#D8E4EE']])}</defs><rect width="360" height="640" fill="url(#${g})"/>${cloud(70, 110, 1.4, '#9AA9BB')}${cloud(250, 90, 1.6, '#8896AB')}${cloud(170, 190, 1.2, '#A9B6C6')}<path d="M0,450 Q100,426 200,448 T360,440 L360,640 L0,640Z" fill="#6FB27A"/><path d="M0,500 Q120,478 250,500 T360,492 L360,640 L0,640Z" fill="#58A066"/><ellipse cx="80" cy="590" rx="50" ry="10" fill="#6FA8D8" opacity=".8"/><ellipse cx="270" cy="610" rx="44" ry="9" fill="#6FA8D8" opacity=".8"/>${Array.from({ length: 44 }, () => { const x = rnd() * 360, y = 200 + rnd() * 380; return `<path d="M${x.toFixed(0)},${y.toFixed(0)} l-4,14" stroke="#5B86B8" stroke-width="2" stroke-linecap="round" opacity=".7"/>`; }).join('')}`; },
  craft: () => { const g = uid('g'); return `<defs>${grad(g, [[0, '#FFE9C7'], [1, '#FFF6E5']])}</defs><rect width="360" height="640" fill="url(#${g})"/><path d="M0,0 V470 M40,0 V470 M80,0 V470 M120,0 V470 M160,0 V470 M200,0 V470 M240,0 V470 M280,0 V470 M320,0 V470" stroke="#FFD9A3" stroke-width="10" opacity=".35"/><rect x="200" y="90" width="120" height="150" rx="8" fill="#BFE0F5" stroke="#B88A5A" stroke-width="6"/><path d="M260,90 V240 M200,165 H320" stroke="#B88A5A" stroke-width="4"/><path d="M215,120 l-6,16 M240,110 l-6,16 M280,125 l-6,16 M300,112 l-6,16" stroke="#5B86B8" stroke-width="2.5" stroke-linecap="round"/><rect x="0" y="500" width="360" height="140" fill="#C98F55"/><rect x="0" y="494" width="360" height="12" fill="#A66E3A"/>`; },
  evening: () => { const g = uid('g'), f = uid('g'); return `<defs>${grad(g, [[0, '#3A2E7A'], [.6, '#7A4F9A'], [1, '#E08A5A']])}${grad(f, [[0, '#6B4A7A'], [1, '#3F2A55']])}</defs><rect width="360" height="640" fill="#4B3A7A"/><rect x="30" y="100" width="170" height="210" rx="10" fill="url(#${g})" stroke="#E8D9A8" stroke-width="6"/><path d="M115,100 V310 M30,205 H200" stroke="#E8D9A8" stroke-width="5"/><circle cx="150" cy="230" r="26" fill="#FFB36B" opacity=".9"/><rect x="0" y="480" width="360" height="160" fill="url(#${f})"/><ellipse cx="180" cy="590" rx="160" ry="36" fill="#E5736F" opacity=".5"/><g><rect x="272" y="270" width="8" height="170" fill="#8A6A3A"/><path d="M240,270 L312,270 L296,222 L256,222Z" fill="#FFD66B" stroke="#C98A00" stroke-width="3" stroke-linejoin="round"/></g>${halo(276, 260, 130, '#FFD66B', .5)}`; }
};

// ---- props ----
const P = {
  flower: (o) => { const c = o.c || '#E5436F'; return `<path d="M0,0 V70" stroke="#3E9A4B" stroke-width="6" stroke-linecap="round"/><path d="M0,50 q-24,-4 -26,-22 q22,2 26,22Z" fill="#6BCB77" stroke="#2F7A3B" stroke-width="2"/><g transform="translate(0,-8)">${Array.from({ length: 6 }, (_, i) => `<ellipse cx="0" cy="-17" rx="9" ry="16" fill="${c}" stroke="${NAVY}" stroke-width="2" transform="rotate(${i * 60})"/>`).join('')}<circle r="8" fill="#FFE9A8" stroke="${NAVY}" stroke-width="2"/></g>`; },
  crayon: (o) => `<rect x="-6" y="-34" width="12" height="52" rx="3" fill="${o.c || '#FF5A5F'}" stroke="${NAVY}" stroke-width="2"/><polygon points="-6,-34 6,-34 0,-48" fill="${o.c || '#FF5A5F'}" stroke="${NAVY}" stroke-width="2" stroke-linejoin="round"/><rect x="-6" y="-14" width="12" height="9" fill="#fff" opacity=".6"/>`,
  palette: () => `<path d="M-60,0 C-70,-40 -20,-60 30,-50 C80,-40 80,20 40,40 C10,52 -10,30 -30,34 C-50,38 -58,22 -60,0Z" fill="#F7EAD2" stroke="${NAVY}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="-30" cy="6" rx="8" ry="6" fill="#FBFAF4" stroke="${NAVY}" stroke-width="2.5"/>${[[-18, -30, '#E5436F'], [8, -38, '#FFD23F'], [34, -30, '#4D8FE0'], [48, -4, '#6BCB77'], [30, 18, '#9B6FD9']].map((a) => `<circle cx="${a[0]}" cy="${a[1]}" r="9" fill="${a[2]}" stroke="${NAVY}" stroke-width="2"/>`).join('')}`,
  brush: (o) => `<rect x="-4" y="-70" width="8" height="70" rx="4" fill="#C9A06B" stroke="${NAVY}" stroke-width="2.5"/><rect x="-5" y="0" width="10" height="16" fill="#C9CED8" stroke="${NAVY}" stroke-width="2.5"/><path d="M-5,16 Q0,44 5,16Z" fill="${o.c || '#5B8FC4'}" stroke="${NAVY}" stroke-width="2.5" stroke-linejoin="round"/>`,
  paper: (o) => `<rect x="-60" y="-80" width="120" height="160" rx="4" fill="#fff" stroke="${NAVY}" stroke-width="3"/><path d="M-36,-30 q18,-34 36,0 t36,0 M-40,10 q20,-30 40,0 t40,0 M-30,48 q14,-24 30,0 t30,0" stroke="${o.c || '#E5436F'}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>`,
  paintblob: (o) => `<ellipse cx="0" cy="0" rx="${o.r || 40}" ry="${(o.r || 40) * .8}" fill="${o.c || '#FF5A5F'}" opacity=".88" stroke="${NAVY}" stroke-width="2.5"/><ellipse cx="${-(o.r || 40) * .3}" cy="${-(o.r || 40) * .3}" rx="${(o.r || 40) * .22}" ry="${(o.r || 40) * .12}" fill="#fff" opacity=".6"/>`,
  heart: (o) => `<path d="M0,26 C-50,-6 -26,-42 0,-16 C26,-42 50,-6 0,26Z" fill="${o.c || '#FF6F91'}" stroke="${NAVY}" stroke-width="2.4" stroke-linejoin="round"/>`,
  cloud: (o) => cloud(0, 0, 1, o.c || '#fff'),
  umbrella: (o) => `<path d="M-52,0 Q-52,-52 0,-56 Q52,-52 52,0 Q36,-12 26,0 Q13,-12 0,0 Q-13,-12 -26,0 Q-36,-12 -52,0Z" fill="${o.c || '#FF5A5F'}" stroke="${NAVY}" stroke-width="3" stroke-linejoin="round"/><path d="M0,-56 V50 Q0,64 -14,60" stroke="${NAVY}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  rainbow: (o) => { const cols = (o.cols || ['#FF5A5F', '#FF9A5A', '#FFD23F', '#4FB286', '#6EC1E8', '#9B6FD9']); return cols.map((c, i) => { const r = 150 - i * 13; return `<path d="M${-r},0 A${r},${r} 0 0 1 ${r},0" fill="none" stroke="${c}" stroke-width="13"/>`; }).join(''); },
  book: (o) => o.open ? `<path d="M-60,0 L0,10 L60,0 L60,-70 L0,-60 L-60,-70Z" fill="#fff" stroke="${NAVY}" stroke-width="3" stroke-linejoin="round"/><path d="M0,-60 V10" stroke="${NAVY}" stroke-width="3"/><path d="M-48,-48 h36 M-48,-34 h36 M-48,-20 h30 M12,-48 h36 M12,-34 h36 M12,-20 h30" stroke="#B8C4D8" stroke-width="3" stroke-linecap="round"/>` : `<rect x="-36" y="-56" width="72" height="56" rx="5" fill="${o.c || '#6EA8DC'}" stroke="${NAVY}" stroke-width="3"/><rect x="-36" y="-56" width="12" height="56" fill="#00000026"/><circle cx="6" cy="-28" r="12" fill="#FFE066" stroke="${NAVY}" stroke-width="2"/>`,
  postcard: () => `<rect x="-62" y="-42" width="124" height="84" rx="6" fill="#FFF6E5" stroke="${NAVY}" stroke-width="3"/><path d="M8,-30 V30" stroke="#C9B28A" stroke-width="2"/><rect x="30" y="-34" width="24" height="28" fill="#6EC1E8" stroke="${NAVY}" stroke-width="2"/><path d="M-50,-14 q10,-12 20,0 t20,0 M-50,6 h50 M-50,20 h40" stroke="#E5436F" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  mailbox: () => `<rect x="-5" y="0" width="10" height="70" fill="#8A6A3A"/><path d="M-34,0 L-34,-40 Q0,-70 34,-40 L34,0Z" fill="#E5436F" stroke="${NAVY}" stroke-width="3" stroke-linejoin="round"/><rect x="-14" y="-22" width="28" height="6" rx="3" fill="#2B2236"/><rect x="34" y="-34" width="6" height="30" fill="#FFD23F" stroke="${NAVY}" stroke-width="2"/>`,
  tub: () => `<path d="M-70,-30 H70 L58,18 Q50,34 30,34 H-30 Q-50,34 -58,18Z" fill="#fff" stroke="${NAVY}" stroke-width="3" stroke-linejoin="round"/><rect x="-62" y="-36" width="124" height="10" rx="5" fill="#E6F2FF" stroke="${NAVY}" stroke-width="2.5"/><rect x="-44" y="34" width="10" height="12" fill="#C9CED8"/><rect x="34" y="34" width="10" height="12" fill="#C9CED8"/>${[[-30, -44, 14], [-6, -52, 18], [20, -46, 14], [42, -40, 10]].map((b) => `<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="#fff" stroke="#9AD7FF" stroke-width="2.5"/>`).join('')}`,
  bubbles: (o) => { seedWith(o.seed || 2); return Array.from({ length: o.n || 8 }, () => `<circle cx="${(rnd() * 80 - 40).toFixed(0)}" cy="${(rnd() * -120).toFixed(0)}" r="${(4 + rnd() * 9).toFixed(0)}" fill="#fff" fill-opacity=".35" stroke="#9AD7FF" stroke-width="2"/>`).join(''); },
  notes: (o) => `<g fill="${o.c || '#FFE066'}" stroke="${NAVY}" stroke-width="2"><ellipse cx="-26" cy="14" rx="9" ry="7"/><rect x="-18" y="-34" width="4" height="48" stroke="none"/><ellipse cx="14" cy="26" rx="9" ry="7"/><rect x="22" y="-24" width="4" height="50" stroke="none"/><path d="M-18,-34 L26,-24 V-14 L-18,-24Z"/></g>`,
  bed: () => `<rect x="-90" y="-30" width="180" height="60" rx="10" fill="#7A5A3A" stroke="${NAVY}" stroke-width="3"/><rect x="-96" y="-84" width="14" height="114" rx="6" fill="#6B4A2A" stroke="${NAVY}" stroke-width="3"/><rect x="82" y="-60" width="14" height="90" rx="6" fill="#6B4A2A" stroke="${NAVY}" stroke-width="3"/><rect x="-82" y="-46" width="164" height="40" rx="14" fill="#7FB8E8" stroke="${NAVY}" stroke-width="3"/><path d="M-30,-46 V-6 M10,-46 V-6 M50,-46 V-6" stroke="#fff" stroke-width="3" opacity=".6"/><rect x="-80" y="-62" width="52" height="24" rx="12" fill="#fff" stroke="${NAVY}" stroke-width="3"/>`,
  zzz: () => `<g font-family="Baloo,sans-serif" font-weight="800" fill="#fff" opacity=".9"><text x="0" y="0" font-size="30">z</text><text x="18" y="-24" font-size="24">z</text><text x="32" y="-44" font-size="18">z</text></g>`,
  moonbig: (o) => `${halo(0, 0, (o.r || 40) * 2, '#FFF3C4', .5)}<circle r="${o.r || 40}" fill="#FFF3C4" stroke="#E6C96B" stroke-width="2.5"/><circle cx="${-(o.r || 40) * .3}" cy="${-(o.r || 40) * .2}" r="${(o.r || 40) * .16}" fill="#F3DCA4"/><circle cx="${(o.r || 40) * .3}" cy="${(o.r || 40) * .3}" r="${(o.r || 40) * .1}" fill="#F3DCA4"/>`,
  lamp: () => `<rect x="-4" y="-10" width="8" height="90" fill="#8A6A3A"/><path d="M-36,-10 L36,-10 L22,-60 L-22,-60Z" fill="#FFD66B" stroke="#C98A00" stroke-width="3" stroke-linejoin="round"/>${halo(0, -30, 110, '#FFD66B', .5)}`,
  sparkle: (o) => spark(0, 0, o.r || 10, o.c || '#FFE066'),
  qmark: () => `<text x="0" y="0" text-anchor="middle" font-family="Baloo,sans-serif" font-weight="800" font-size="64" fill="#FFE066" stroke="#3D2E72" stroke-width="3" paint-order="stroke">?</text>`,
  cup: () => `<path d="M-22,-30 H22 L16,10 H-16Z" fill="#FFF6E5" stroke="${NAVY}" stroke-width="3" stroke-linejoin="round"/><path d="M22,-24 q18,2 12,18 q-4,8 -14,6" stroke="${NAVY}" stroke-width="3" fill="none"/><path d="M-8,-40 q-6,-10 0,-18 M6,-40 q-6,-10 0,-18" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`,
  blanket: () => `<path d="M-80,0 Q-60,-44 0,-40 Q60,-44 80,0 Z" fill="#FF9FBF" stroke="${NAVY}" stroke-width="3"/><path d="M-50,-8 q10,-24 20,0 M-10,-10 q10,-24 20,0 M30,-8 q10,-24 20,0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`
};

// ---- fx ----
const FX = {
  sparkles: (n, sd) => { seedWith(sd || 3); return Array.from({ length: n }, () => spark(14 + rnd() * 332, 30 + rnd() * 330, 4 + rnd() * 6, '#FFE066', .6 + rnd() * .4)).join(''); },
  hearts: (n, sd) => { seedWith(sd || 4); return Array.from({ length: n }, () => `<g transform="translate(${(30 + rnd() * 300).toFixed(0)},${(120 + rnd() * 220).toFixed(0)}) scale(${(.3 + rnd() * .4).toFixed(2)})">${P.heart({ c: ['#FF6F91', '#FFD66B', '#6EC1E4'][Math.floor(rnd() * 3)] })}</g>`).join(''); },
  stars: (n, sd) => starsField(n, 360, sd || 9),
  rain: (n, sd) => { seedWith(sd || 6); return Array.from({ length: n }, () => `<path d="M${(rnd() * 360).toFixed(0)},${(120 + rnd() * 420).toFixed(0)} l-4,14" stroke="#5B86B8" stroke-width="2" stroke-linecap="round" opacity=".7"/>`).join(''); },
  glow: (n, sd, c) => `<circle cx="180" cy="430" r="190" fill="${c || '#FFE9A0'}" opacity=".16"/>`
};

function sceneInner(scene) {
  const bgf = BGS[scene.bg] || BGS.meadow;
  let out = bgf();
  for (const t of (scene.things || [])) {
    const k = t.k, x = t.x ?? 180, y = t.y ?? 540, s = t.s ?? 1;
    if (CHAR[k]) { out += chr(k, x, y, s, t.mood || 'happy', !!t.flip, !!t.fly); continue; }
    if (P[k]) { out += `<g transform="translate(${x},${y}) rotate(${t.rot || 0}) scale(${t.flip ? -s : s},${s})">${P[k](t)}</g>`; continue; }
    throw new Error('unknown scene item: ' + k);
  }
  for (const f of (scene.fx || [])) { const [name, n, sd, c] = String(f).split(':'); if (!FX[name]) throw new Error('unknown fx: ' + f); out += FX[name](+n || 8, +sd || 3, c); }
  return out;
}
const sceneSvg = (scene) => `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 360 640">${sceneInner(scene)}</svg>`;

export { sceneInner, sceneSvg, CHAR, BGS, P, FX, W, H };
