#!/usr/bin/env node
// Publishes Moonberry web stories from content/stories/*.json (like the blog: a story goes live on its date).
//
//   node scripts/build-web-stories.mjs            publish every story whose date is <= today (India time)
//   TODAY=2026-12-10 node scripts/build-web-stories.mjs
//   node scripts/build-web-stories.mjs --check    validate every story file, write nothing
//   STORY_OUT=/some/dir node scripts/build-web-stories.mjs   render into another folder (preview; leaves the site alone)
//   FORCE=1 ...                                   re-render stories that are already published
//
// A story is "scheduled" until its date arrives. Max MAX_PER_DAY stories may share a date.
// Needs Playwright + Chromium to draw the pictures (the publish workflow installs them).

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { sceneInner, CHAR, BGS, P, FX } from './story-art.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://themoonberryhouse.com';
const MAX_PER_DAY = 2;
const HOME_COUNT = 6;
const CHECK_ONLY = process.argv.includes('--check');
const OUT_DIR = process.env.STORY_OUT ? path.resolve(process.env.STORY_OUT) : path.join(ROOT, 'web-stories');
const TOUCH_SITE = !process.env.STORY_OUT;
const FORCE = !!process.env.FORCE;
const TODAY = process.env.TODAY || new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fail = (m) => { console.error('::error::' + m); process.exitCode = 1; };

// ---------- themes ----------
const THEMES = {
  night: { font: 'Baloo 2', fontlink: 'family=Baloo+2:wght@700;800', card: 'rgba(27,15,61,.84)', text: '#fff6e0', accent: '#ffe9b8', accent2: '#ff9a3d', cta: '#ff9a3d', ctatext: '#2b1450', ring: 'rgba(255,233,160,.9)', ringglow: 'rgba(255,200,90,.7)', bg: ['#1b0f3d', '#4B2A7A'], poster: '#FFF6E0' },
  sunny: { font: 'Baloo 2', fontlink: 'family=Baloo+2:wght@700;800', card: 'rgba(14,58,96,.86)', text: '#ffffff', accent: '#ffe066', accent2: '#ff8a3d', cta: '#ff8a3d', ctatext: '#3a1204', ring: 'rgba(255,255,255,.9)', ringglow: 'rgba(255,255,255,.6)', bg: ['#6EC1E8', '#FFE9A8'], poster: '#FFFFFF' },
  safari: { font: 'Baloo 2', fontlink: 'family=Baloo+2:wght@700;800', card: 'rgba(70,38,10,.86)', text: '#fff6e0', accent: '#ffe08a', accent2: '#ffb347', cta: '#ffb347', ctatext: '#3a1c04', ring: 'rgba(255,255,255,.9)', ringglow: 'rgba(255,255,255,.6)', bg: ['#F4954A', '#7A3F18'], poster: '#FFF6E0' }
};
const ALLOWED_ANIM = new Set(['drop', 'fade-in', 'fly-in-bottom', 'fly-in-left', 'fly-in-right', 'fly-in-top', 'pulse', 'rotate-in-left', 'rotate-in-right', 'twirl-in', 'whoosh-in-left', 'whoosh-in-right', 'pan-left', 'pan-right', 'pan-down', 'pan-up', 'zoom-in', 'zoom-out']);

// ---------- load + validate ----------
function loadStories() {
  const dir = path.join(ROOT, 'content/stories');
  if (!fs.existsSync(dir)) return [];
  const list = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) {
    try { list.push({ file: f, ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }); }
    catch (e) { fail(`${f}: not valid JSON (${e.message})`); }
  }
  return list;
}
function validate(s) {
  const p = [];
  const w = (m) => p.push(`${s.file}: ${m}`);
  if (!/^[a-z0-9-]+$/.test(s.slug || '')) w('slug must be lowercase letters, numbers and dashes');
  if (s.file && s.slug && s.file !== s.slug + '.json') w(`file name must be ${s.slug}.json`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s.date || '')) w('date must be YYYY-MM-DD');
  if (!THEMES[s.theme]) w('theme must be one of ' + Object.keys(THEMES).join(', '));
  for (const k of ['title', 'tag', 'blurb', 'desc', 'subtitle']) if (!s[k]) w(`missing ${k}`);
  if (!Array.isArray(s.title_lines) || s.title_lines.length < 1 || s.title_lines.length > 2) w('title_lines must have 1 or 2 lines');
  if (!Array.isArray(s.pages) || s.pages.length !== 15) w(`needs exactly 15 pages (page 1 is the title scene), has ${s.pages && s.pages.length}`);
  if (!s.end || !s.end.line || !s.end.button || !s.end.button.text || !s.end.button.url) w('end needs line and button {text,url}');
  (s.pages || []).forEach((pg, i) => {
    if (i > 0) {
      if (!pg.text) w(`page ${i + 1}: missing text`);
      else if (pg.text.trim().split(/\s+/).length > 32) w(`page ${i + 1}: more than 32 words (too long for a story card)`);
    }
    if (/[—]/.test(pg.text || '')) w(`page ${i + 1}: contains an em dash`);
    if (!pg.scene || !BGS[pg.scene.bg]) w(`page ${i + 1}: unknown background "${pg.scene && pg.scene.bg}"`);
    for (const t of (pg.scene && pg.scene.things) || []) if (!CHAR[t.k] && !P[t.k]) w(`page ${i + 1}: unknown item "${t.k}"`);
    for (const f of (pg.scene && pg.scene.fx) || []) if (!FX[String(f).split(':')[0]]) w(`page ${i + 1}: unknown fx "${f}"`);
  });
  for (const k of ['title', 'blurb', 'desc', 'subtitle']) if (/[—]/.test(s[k] || '')) w(`${k} contains an em dash`);
  return p;
}

// ---------- AMP markup ----------
const anim = (name, dur, delay) => `animate-in="${name}"${dur ? ` animate-in-duration="${dur}"` : ''}${delay ? ` animate-in-delay="${delay}"` : ''}`;
const wrap = (inner, name = 'fly-in-bottom', dur = '0.7s', delay) => `<div ${anim(name, dur, delay)}>${inner}</div>`;
const linkUrl = (u) => (u.startsWith('/') ? SITE + u : u);

function storyHtml(s) {
  const th = THEMES[s.theme], base = `${SITE}/web-stories/${s.slug}/`;
  const pages = s.pages.map((pg, i) => {
    const n = i + 1;
    let card;
    if (i === 0) {
      const [l1, l2] = s.title_lines;
      const h1 = l2 ? `${esc(l1)}<span${l2.length > 14 ? ' class="sm"' : ''}>${esc(l2)}</span>` : esc(l1);
      card = wrap(`<h1 class="title">${h1}</h1>`, 'fly-in-bottom', '0.9s') + wrap(`<p class="sub">${esc(s.subtitle)}</p>`, 'fade-in', null, '0.6s') + wrap('<p class="hint">Tap to turn the page</p>', 'fade-in', null, '1.4s');
    } else card = wrap(`<p class="line">${esc(pg.text)}</p>`);
    const ring = pg.ring ? '<amp-story-grid-layer template="vertical" class="ringlayer"><div class="ring"></div></amp-story-grid-layer>' : '';
    const alt = pg.alt || (i === 0 ? `Illustration for ${s.title}` : `Illustration: ${pg.text}`);
    return `  <amp-story-page id="p${n}">
    <amp-story-grid-layer template="fill"><amp-img src="page-${n}.jpg" width="720" height="1280" layout="responsive" alt="${esc(alt)}"></amp-img></amp-story-grid-layer>
    <amp-story-grid-layer template="vertical" class="top"><div class="card">${card}</div></amp-story-grid-layer>
    ${ring}
  </amp-story-page>`;
  });
  const e = s.end, more = e.more || { text: 'More web stories', url: '/web-stories/' };
  const cover = e.cover ? `<amp-img class="cover" src="${SITE}/assets/books/${e.cover.file}" width="${e.cover.w}" height="${e.cover.h}" layout="responsive" alt="${esc(e.cover.alt)}" animate-in="zoom-in" animate-in-delay="0.4s" animate-in-duration="0.8s"></amp-img>` : '';
  pages.push(`  <amp-story-page id="p16">
    <amp-story-grid-layer template="fill"><amp-img src="page-16.jpg" width="720" height="1280" layout="responsive" alt="Starry background"></amp-img></amp-story-grid-layer>
    <amp-story-grid-layer template="vertical" class="end">
      ${wrap(`<p class="line big">${esc(e.line)}</p>`)}
      ${cover}
      ${wrap(`<a class="cta" href="${linkUrl(e.button.url)}" target="_blank">${esc(e.button.text)}</a>`, 'fly-in-bottom', '0.7s', '0.8s')}
      <a class="more" href="${linkUrl(more.url)}" target="_blank">${esc(more.text)}</a>
    </amp-story-grid-layer>
    <amp-story-page-outlink layout="nodisplay"><a href="${linkUrl(e.button.url)}">${esc(e.button.text)}</a></amp-story-page-outlink>
  </amp-story-page>`);
  const css = `
    amp-story{font-family:'${th.font}',system-ui,sans-serif;color:${th.text}}
    amp-story-grid-layer.top{align-content:start;padding:44px 20px 0}
    amp-story-grid-layer.end{align-content:center;padding:30px 28px}
    amp-story-grid-layer.ringlayer{align-content:start;padding-top:${s.ringtop || '98%'};justify-items:center}
    .card{background:${th.card};border-radius:26px;padding:16px 18px;text-align:center}
    .line{margin:0;font-size:25px;line-height:1.28;font-weight:700;color:${th.text}}
    .line.big{font-size:27px;font-weight:800;margin-bottom:12px}
    .title{margin:0;font-size:40px;line-height:1.1;font-weight:800;color:${th.accent}}
    .title span{display:block;font-size:50px;color:${th.accent2}}
    .title span.sm{font-size:34px;margin:4px 0}
    .sub{margin:10px 0 0;font-size:22px;font-weight:700;color:${th.text}}
    .hint{margin:10px 0 0;font-size:16px;font-weight:700;opacity:.8}
    .ring{width:44%;padding-bottom:44%;border-radius:50%;border:7px solid ${th.ring};box-shadow:0 0 30px ${th.ringglow};animation:breathe 8s ease-in-out infinite}
    @keyframes breathe{0%,100%{transform:scale(.55);opacity:.55}50%{transform:scale(1.35);opacity:1}}
    .cover{width:46%;margin:0 auto;border-radius:10px}
    .cta{display:block;text-align:center;background:${th.cta};color:${th.ctatext};font-size:24px;font-weight:800;text-decoration:none;border-radius:999px;padding:14px 18px;margin:12px 0 6px}
    .more{display:block;text-align:center;color:${th.accent};font-size:18px;font-weight:700;text-decoration:underline;padding:6px}
  `;
  return `<!doctype html>
<html amp lang="en">
<head>
  <meta charset="utf-8">
  <title>${esc(s.title)} | Web Story | The Moonberry House</title>
  <link rel="canonical" href="${base}">
  <meta name="viewport" content="width=device-width,minimum-scale=1,initial-scale=1">
  <meta name="description" content="${esc(s.desc)}">
  <meta property="og:title" content="${esc(s.title)}">
  <meta property="og:description" content="${esc(s.desc)}">
  <meta property="og:image" content="${base}poster-portrait.jpg">
  <meta property="og:type" content="article">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="icon" type="image/svg+xml" href="${SITE}/favicon.svg">
  <style amp-boilerplate>body{-webkit-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-moz-animation:-amp-start 8s steps(1,end) 0s 1 normal both;-ms-animation:-amp-start 8s steps(1,end) 0s 1 normal both;animation:-amp-start 8s steps(1,end) 0s 1 normal both}@-webkit-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-moz-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-ms-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@-o-keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}@keyframes -amp-start{from{visibility:hidden}to{visibility:visible}}</style><noscript><style amp-boilerplate>body{-webkit-animation:none;-moz-animation:none;-ms-animation:none;animation:none}</style></noscript>
  <script async src="https://cdn.ampproject.org/v0.js"></script>
  <script async custom-element="amp-story" src="https://cdn.ampproject.org/v0/amp-story-1.0.js"></script>
  <link href="https://fonts.googleapis.com/css2?${th.fontlink}&display=swap" rel="stylesheet">
  <style amp-custom>${css}</style>
</head>
<body>
<amp-story standalone
  title="${esc(s.title)}"
  publisher="The Moonberry House"
  publisher-logo-src="${SITE}/apple-touch-icon.png"
  poster-portrait-src="${base}poster-portrait.jpg"
  poster-square-src="${base}poster-square.jpg">
${pages.join('\n')}
</amp-story>
</body>
</html>
`;
}
// guard against the mistakes Google rejected before
function lintHtml(slug, html) {
  const p = [];
  if (/<(p|h1|a)\s[^>]*animate-in/.test(html)) p.push('animate-in on p/h1/a (only allowed on wrapper divs and images)');
  for (const m of html.matchAll(/animate-in="([^"]*)"/g)) if (!ALLOWED_ANIM.has(m[1])) p.push('invalid animate-in value ' + m[1]);
  if (/\sstyle="/.test(html)) p.push('inline style attribute');
  if (html.includes('!important')) p.push('!important in CSS');
  if ((html.match(/<amp-story-page /g) || []).length !== 16) p.push('page count is not 16');
  if (/—/.test(html)) p.push('em dash');
  return p.map((x) => `${slug}: ${x}`);
}

// ---------- drawing ----------
function posterSvg(s, w, h, vb, titleY, shift) {
  const th = THEMES[s.theme], [a, b] = s.title_lines;
  const t = (txt, y, size, fill) => `<text x="${vb[0] / 2}" y="${y}" font-size="${size}" fill="${fill}" stroke="#00000066" stroke-width="2.5" paint-order="stroke">${esc(txt)}</text>`;
  const big = (a || '').length > 12 ? 38 : 44, big2 = (b || '').length > 12 ? 38 : 50;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${vb[0]} ${vb[1]}"><g transform="translate(0,${shift})">${sceneInner(s.pages[0].scene)}</g><g font-family="Baloo,sans-serif" font-weight="800" text-anchor="middle">${t(a, titleY, big, th.poster)}${b ? t(b, titleY + 50, big2, th.accent) : ''}${t(s.subtitle.length > 30 ? s.tag : s.subtitle, titleY + (b ? 86 : 40), 18, th.poster)}</g></svg>`;
}
function endScene(s) {
  const bg = THEMES[s.theme].bg;
  const g = 'e16';
  seedStars();
  return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient></defs><rect width="360" height="640" fill="url(#${g})"/>${FX.stars(60, 5)}${FX.sparkles(14, 8)}`;
}
const seedStars = () => {};

async function renderStory(browser, s, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const font = fs.readFileSync(path.join(ROOT, 'fonts/baloo-500-800-latin.woff2')).toString('base64');
  const fontCss = `@font-face{font-family:'Baloo';font-weight:800;src:url(data:font/woff2;base64,${font}) format('woff2');}`;
  const page = await browser.newPage();
  const shot = async (svg, w, h, file) => {
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<html><body style="margin:0"><style>${fontCss}</style>${svg}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(outDir, file), type: 'jpeg', quality: 84 });
  };
  for (let i = 0; i < 15; i++) await shot(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 360 640">${sceneInner(s.pages[i].scene)}</svg>`, 720, 1280, `page-${i + 1}.jpg`);
  await shot(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 360 640">${endScene(s)}</svg>`, 720, 1280, 'page-16.jpg');
  await shot(posterSvg(s, 640, 853, [360, 480], 64, -120), 640, 853, 'poster-portrait.jpg');
  await shot(posterSvg(s, 640, 640, [360, 360], 52, -150), 640, 640, 'poster-square.jpg');
  await page.close();
  const html = storyHtml(s);
  const bad = lintHtml(s.slug, html);
  if (bad.length) { bad.forEach(fail); return false; }
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  return true;
}

// ---------- site pages: list, hub, home ----------
const card = (s) => `<a class="ws-card" href="/web-stories/${s.slug}/"><span class="ws-img"><img src="/web-stories/${s.slug}/poster-portrait.jpg" alt="Cover of the web story ${esc(s.title)}" width="640" height="853" loading="lazy"></span><span class="ws-body"><span class="ws-tag">${esc(s.tag)} · ${s.pages || 16} pages</span><span class="ws-title">${esc(s.title)}</span><span class="ws-text">${esc(s.blurb)}</span><span class="ws-go">Open the story</span></span></a>`;
function updateSite(published) {
  const listPath = path.join(ROOT, 'content/web-stories.json');
  const existing = JSON.parse(fs.readFileSync(listPath, 'utf8'));
  const bySlug = new Map(existing.map((x) => [x.slug, x]));
  for (const s of published) bySlug.set(s.slug, { slug: s.slug, title: s.title, date: s.date, tag: s.tag, blurb: s.blurb, pages: 16 });
  const all = [...bySlug.values()].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const write = (rel, text) => { const f = path.join(ROOT, rel); if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== text) { fs.writeFileSync(f, text); return true; } return false; };
  let changed = write('content/web-stories.json', JSON.stringify(all, null, 2) + '\n');
  // hub page: all stories + ItemList schema
  let hub = read('web-stories/index.html');
  hub = hub.replace(/<div class="ws-grid">.*?<\/div>/s, () => `<div class="ws-grid">${all.map(card).join('')}</div>`);
  hub = hub.replace(/<script type="application\/ld\+json">\s*(.*?)\s*<\/script>/s, (m, j) => {
    const g = JSON.parse(j);
    for (const n of g['@graph']) if (n['@type'] === 'ItemList') n.itemListElement = all.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/web-stories/${s.slug}/`, name: s.title }));
    return '<script type="application/ld+json">\n' + JSON.stringify(g, null, 2).replace(/<\//g, '<\\/') + '\n</script>';
  });
  changed = write('web-stories/index.html', hub) || changed;
  // home page: the newest few
  let home = read('index.html');
  home = home.replace(/(<section class="band" id="webstories".*?<div class="ws-grid">).*?(<\/div>)/s, (m, a, b) => a + all.slice(0, HOME_COUNT).map(card).join('') + b);
  changed = write('index.html', home) || changed;
  return { total: all.length, changed };
}

// ---------- main ----------
const stories = loadStories();
let problems = 0;
for (const s of stories) for (const m of validate(s)) { fail(m); problems++; }
const perDay = {};
for (const s of stories.filter((x) => !x.draft)) perDay[s.date] = (perDay[s.date] || 0) + 1;
for (const [d, n] of Object.entries(perDay)) if (n > MAX_PER_DAY) { fail(`${d}: ${n} stories on one day (max ${MAX_PER_DAY})`); problems++; }
if (CHECK_ONLY) {
  console.log(`checked ${stories.length} stories, ${problems} problems`);
  process.exit(problems ? 1 : 0);
}
if (problems) { console.error('Fix the problems above, then run again. Nothing was published.'); process.exit(1); }

const live = stories.filter((s) => !s.draft && s.date <= TODAY);
const scheduled = stories.filter((s) => !s.draft && s.date > TODAY);
const toRender = live.filter((s) => FORCE || !fs.existsSync(path.join(OUT_DIR, s.slug, 'index.html')));
console.log(`today ${TODAY}: ${live.length} stories due, ${toRender.length} to publish now, ${scheduled.length} scheduled${scheduled.length ? ' (next ' + scheduled.map((s) => s.date).sort()[0] + ')' : ''}`);

if (toRender.length) {
  const require = createRequire(import.meta.url);
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  for (const s of toRender) {
    const ok = await renderStory(browser, s, path.join(OUT_DIR, s.slug));
    console.log(ok ? `  published ${s.slug}` : `  FAILED ${s.slug}`);
  }
  await browser.close();
}
if (TOUCH_SITE) {
  const r = updateSite(live.filter((s) => fs.existsSync(path.join(OUT_DIR, s.slug, 'index.html'))));
  console.log(`web-stories list: ${r.total} stories${r.changed ? ' (site pages updated)' : ''}`);
}
