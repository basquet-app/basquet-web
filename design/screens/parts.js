/* Shared parts and demo data for the Basquet screens. Plain script: works in the browser and in node (SSR). */
var B = window.Basquet, h = React.createElement;
window.BQ_SCREENS = [];
function screen(id, page, title, w, ht, render) { window.BQ_SCREENS.push({ id: id, page: page, title: title, w: w, h: ht, render: render }); }

/* deterministic price walk */
function walk(n, seed, drift, start) {
  var v = start || 100, out = [], s = seed;
  for (var i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; v = v * (1 + drift + (s / 233280 - 0.5) * 0.045); out.push(+v.toFixed(2)); }
  return out;
}

/* ---------- data ---------- */
function alloc(list) { return list.map(function (p, i) { return { label: p[0], weight: p[1], color: i < 6 ? i + 1 : 'other' }; }); }
var BK = {
  chip: { name: 'Chip Kings', desc: 'The six companies that design, make and print the world’s chips.', curator: { name: 'Basquet', handle: 'basquet' }, allocation: alloc([['NVDA', 30], ['TSM', 22], ['AVGO', 18], ['AMD', 15], ['ASML', 10], ['INTC', 5]]), returnPct: 38.2, period: '1Y', tags: [{ label: 'Curated', tone: 'accent' }], spark: walk(40, 5, 0.004) },
  coffee: { name: 'Coffee & Code', desc: 'What developers spend on: cloud, laptops and caffeine.', curator: { name: 'Nia Okafor', handle: 'niabuilds' }, allocation: alloc([['MSFT', 30], ['AMZN', 25], ['AAPL', 25], ['SBUX', 20]]), returnPct: 12.06, period: '6M', spark: walk(40, 11, 0.002) },
  stream: { name: 'Streaming Wars', desc: 'Who wins your evenings: shows, music and the boxes they play on.', curator: { name: 'Leo Park', handle: 'leowatches' }, allocation: alloc([['NFLX', 40], ['DIS', 30], ['SPOT', 30]]), returnPct: -2.15, period: '6M', spark: walk(40, 23, -0.0006) },
  big7: { name: 'Big Tech Seven', desc: 'The seven companies that move the market most, in one basket.', curator: { name: 'Basquet', handle: 'basquet' }, allocation: alloc([['AAPL', 16], ['MSFT', 16], ['NVDA', 16], ['GOOGL', 14], ['AMZN', 14], ['META', 12], ['TSLA', 12]]), returnPct: 24.6, period: '1Y', tags: [{ label: 'Curated', tone: 'accent' }], spark: walk(40, 31, 0.003) },
  grid: { name: 'Green Grid', desc: 'Solar, batteries and the utilities wiring them up.', curator: { name: 'Ama Mensah', handle: 'amabuilds' }, allocation: alloc([['TSLA', 30], ['NEE', 25], ['FSLR', 25], ['ENPH', 20]]), returnPct: 9.4, period: '1Y', spark: walk(40, 41, 0.0015) },
  rails: { name: 'Fintech Rails', desc: 'The pipes your money moves through, from cards to crypto.', curator: { name: 'Basquet', handle: 'basquet' }, allocation: alloc([['V', 25], ['MA', 25], ['COIN', 20], ['PYPL', 15], ['HOOD', 15]]), returnPct: 31.8, period: '1Y', tags: [{ label: 'Curated', tone: 'accent' }], spark: walk(40, 53, 0.0035) },
  ai: { name: 'AI Picks & Shovels', desc: 'The chips, clouds and power behind every model.', curator: { name: 'Rohan Mehta', handle: 'rohanbuys' }, allocation: alloc([['NVDA', 30], ['MSFT', 25], ['VRT', 20], ['ANET', 15], ['CEG', 10]]), returnPct: 51.8, period: '1Y', spark: walk(40, 61, 0.005) }
};
function basketCard(key, extra) {
  var b = BK[key];
  return h(B.BasketCard, Object.assign({ key: key, name: b.name, description: b.desc, curator: b.curator, allocation: b.allocation, returnPct: b.returnPct, period: b.period, tags: b.tags, sparkline: b.spark, onClick: function () {} }, extra || {}));
}
var ME = { name: 'Nia Okafor', handle: 'niabuilds' };
var POSTS = [
  { author: { name: 'Nia Okafor', handle: 'niabuilds' }, time: '2h', action: 'Bought', subject: { type: 'basket', name: 'Chip Kings' }, body: 'Every AI model trains on these six companies’ chips. Adding $25 a week until the cycle turns.', reactions: [{ emoji: '🔥', count: 24, mine: true, label: 'Fire' }, { emoji: '🧠', count: 9, label: 'Big brain' }, { emoji: '💎', count: 3, label: 'Diamond hands' }] },
  { author: { name: 'Leo Park', handle: 'leowatches' }, time: '5h', action: 'Copied', subject: { type: 'basket', name: 'Coffee & Code' }, body: 'Cloud plus coffee is the most honest thesis I’ve read all week. Copied it at $10.', reactions: [{ emoji: '🔥', count: 11, label: 'Fire' }, { emoji: '🧠', count: 4, label: 'Big brain' }] },
  { author: { name: 'Ama Mensah', handle: 'amabuilds' }, time: '1d', action: 'Bought', subject: { type: 'stock', name: 'First Solar' }, body: 'Small position, long horizon. Panels get cheaper every year and someone has to make them.', reactions: [{ emoji: '🔥', count: 7, label: 'Fire' }, { emoji: '💎', count: 2, label: 'Diamond hands' }] }
];
function post(i, extra) { return h(B.ThesisPost, Object.assign({ key: 'p' + i }, POSTS[i], { onReact: function () {}, onReport: function () {}, onBlock: function () {} }, extra || {})); }
var LEADERS = [
  { rank: 1, name: 'Sofia Reyes', handle: 'sofiainvests', basketName: 'AI Picks & Shovels', returnPct: 64.2 },
  { rank: 2, name: 'Rohan Mehta', handle: 'rohanbuys', basketName: 'AI Picks & Shovels', returnPct: 51.8 },
  { rank: 3, name: 'Kenji Sato', handle: 'kenjisato', basketName: 'Fintech Rails', returnPct: 39.5 },
  { rank: 4, name: 'Ama Mensah', handle: 'amabuilds', basketName: 'Green Grid', returnPct: 31.2 },
  { rank: 5, name: 'Leo Park', handle: 'leowatches', basketName: 'Streaming Wars', returnPct: 27.9 },
  { rank: 6, name: 'Priya Nair', handle: 'priyanair', basketName: 'Big Tech Seven', returnPct: 24.6 }
];
function leader(r, extra) { return h(B.LeaderboardRow, Object.assign({ key: 'l' + r.rank, period: 'Season' }, r, extra || {})); }
var HOLD = [
  { ticker: 'NVDA', name: 'NVIDIA', color: 1, shares: '24.312', price: 182.4, change: 2.31 },
  { ticker: 'TSM', name: 'Taiwan Semiconductor', color: 2, shares: '12.807', price: 214.07, change: -0.84 },
  { ticker: 'AVGO', name: 'Broadcom', color: 3, shares: '6.552', price: 341.9, change: 1.12 },
  { ticker: 'AMD', name: 'AMD', color: 4, shares: '11.129', price: 168.2, change: 0.48 },
  { ticker: 'MSFT', name: 'Microsoft', color: 5, shares: '4.210', price: 498.35, change: 0.62 }
];
function stockRow(s, extra) { return h(B.StockRow, Object.assign({ key: s.ticker, card: true, onClick: function () {} }, s, extra || {})); }

/* ---------- icons not in the set ---------- */
function svg(w, ht, vb, kids, extra) { return h('svg', Object.assign({ width: w, height: ht, viewBox: vb, 'aria-hidden': true }, extra || {}), kids); }
function strokeSvg(size, paths) {
  return svg(size, size, '0 0 24 24', paths.map(function (d, i) { return h('path', { key: i, d: d }); }), { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' });
}
var XTRA = {
  'chevron-left': ['M15 6l-6 6 6 6'],
  'mail': ['M4.5 5.5h15A1.5 1.5 0 0 1 21 7v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7a1.5 1.5 0 0 1 1.5-1.5z', 'M3.5 7l8.5 6 8.5-6'],
  'card': ['M4.5 5.5h15A1.5 1.5 0 0 1 21 7v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7a1.5 1.5 0 0 1 1.5-1.5z', 'M3 10h18', 'M7 15h3'],
  'shield': ['M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z', 'M9 12l2.2 2.2L15.5 10'],
  'globe': ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M3.5 9h17', 'M3.5 15h17', 'M12 3c2.5 2.6 3.5 5.6 3.5 9s-1 6.4-3.5 9c-2.5-2.6-3.5-5.6-3.5-9s1-6.4 3.5-9z'],
  'clock': ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 7v5l3.5 2'],
  'flag': ['M5 21V4.5', 'M5 4.5h11.5l-2 4 2 4H5'],
  'log-out': ['M15 4.5h3A1.5 1.5 0 0 1 19.5 6v12a1.5 1.5 0 0 1-1.5 1.5h-3', 'M10 16.5 14.5 12 10 7.5', 'M14.5 12H4.5'],
  'help': ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6', 'M12 17v.01'],
  'sliders': ['M4 7h10', 'M18 7h2', 'M4 17h4', 'M12 17h8', 'M16 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', 'M10 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  'menu': ['M4 8h16', 'M4 16h16'],
  'x-logo': []
};
function XIcon(size) { return svg(size || 16, size || 16, '0 0 24 24', [h('path', { key: 0, d: 'M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z', fill: 'currentColor' })]); }
function Ico(name, size) { return XTRA[name] ? strokeSvg(size || 20, XTRA[name]) : h(B.Icon, { name: name, size: size || 20 }); }
function AppleLogo(size) { return svg(size || 18, size || 18, '0 0 24 24', [h('path', { key: 0, fill: 'currentColor', d: 'M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.3.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.2zM14 5.2c.7-.9 1.2-2 1-3.2-1 .1-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z' })]); }
function PlayLogo(size) { return svg(size || 18, size || 18, '0 0 24 24', [h('path', { key: 0, fill: 'currentColor', d: 'M4.5 2.8 13.6 12l-9.1 9.2c-.3-.2-.5-.6-.5-1V3.8c0-.4.2-.8.5-1zm10.2 10.3 2.3 2.3-10.4 5.9 8.1-8.2zm3.6-3.6 2.4 1.4c.8.5.8 1.7 0 2.2l-2.4 1.4-2.6-2.5 2.6-2.5zM6.6 2.7 17 8.6l-2.3 2.3-8.1-8.2z' })]); }

/* ---------- device chrome ---------- */
function StatusBar() {
  return h('div', { className: 'sb' }, h('span', null, '9:41'),
    h('div', { className: 'sb-icons' },
      svg(18, 12, '0 0 18 12', [0, 1, 2, 3].map(function (i) { return h('rect', { key: i, x: i * 5, y: 9 - i * 3, width: 3, height: 3 + i * 3, rx: 1, fill: 'currentColor' }); })),
      svg(16, 12, '0 0 16 12', [h('path', { key: 0, fill: 'currentColor', d: 'M8 11.6 5.7 9.3a3.3 3.3 0 0 1 4.6 0z' }), h('path', { key: 1, fill: 'currentColor', d: 'M3.5 7.1a6.4 6.4 0 0 1 9 0l-1.3 1.3a4.5 4.5 0 0 0-6.4 0z' }), h('path', { key: 2, fill: 'currentColor', d: 'M1.2 4.8a9.6 9.6 0 0 1 13.6 0l-1.3 1.3a7.8 7.8 0 0 0-11 0z' })]),
      svg(27, 13, '0 0 27 13', [h('rect', { key: 0, x: 0.5, y: 0.5, width: 22, height: 12, rx: 3.6, fill: 'none', stroke: 'currentColor', opacity: 0.4 }), h('rect', { key: 1, x: 2, y: 2, width: 19, height: 9, rx: 2.2, fill: 'currentColor' }), h('path', { key: 2, d: 'M24.5 4.4v4.2c.9-.3 1.5-1.1 1.5-2.1s-.6-1.8-1.5-2.1z', fill: 'currentColor', opacity: 0.45 })])));
}
function IconBtn(icon, label, extra) { return h(B.Button, Object.assign({ variant: 'tertiary', icon: icon, 'aria-label': label }, extra || {})); }
function Back(label) { return h('button', { type: 'button', className: 'bq-btn bq-btn--tertiary bq-btn--md bq-btn--icon', 'aria-label': label || 'Back' }, Ico('chevron-left', 20)); }
function AppBar(left, mid, right) {
  return h('div', { className: 'appbar' }, left || h('span', { className: 'appbar-spacer' }), mid != null ? h('div', { className: 'appbar-mid' }, mid) : null, right || h('span', { className: 'appbar-spacer' }));
}
function SecHead(title, link) { return h('div', { className: 'sec-head' }, h('h2', { className: 'sec-title' }, title), link ? h('span', { className: 'link' }, link) : null); }
function Spheres(items, size) {
  return h('div', { className: 'spheres' }, items.map(function (a, i) { return h(B.StockIcon, { key: a.label + i, ticker: a.label, color: a.color, size: Math.max(20, (size || 34) - i * 3) }); }));
}
function Radio(on) { return h('span', { className: 'radio' + (on ? ' radio--on' : '') }, on ? h(B.Icon, { name: 'check', size: 14, strokeWidth: 2.2 }) : null); }
function Switch(on) { return h('span', { className: 'switch' + (on ? ' switch--on' : ''), role: 'switch', 'aria-checked': !!on }, h('span', { className: 'switch-knob' })); }
function ListRow(icon, title, sub, end, key) {
  return h('div', { className: 'list-row', key: key || title }, icon ? h('span', { className: 'list-icon' }, typeof icon === 'string' ? Ico(icon, 20) : icon) : null,
    h('div', { className: 'grow' }, h('div', { className: 'list-title' }, title), sub ? h('div', { className: 'list-sub' }, sub) : null),
    end === undefined ? h('span', { className: 'chev' }, Ico('chevron-right', 18)) : end);
}

/* Line chart with explicit width (SSR-safe), using the system's chart classes */
var chartId = 0;
function LineChart(vals, w, ht, opts) {
  opts = opts || {};
  var pad = 14, min = Math.min.apply(null, vals), max = Math.max.apply(null, vals), n = vals.length;
  var pts = vals.map(function (v, i) { return [i / (n - 1) * w, pad + (1 - (v - min) / ((max - min) || 1)) * (ht - pad * 2)]; });
  var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
  for (var i = 1; i < n; i++) {
    var p0 = pts[i - 2] || pts[i - 1], p1 = pts[i - 1], p2 = pts[i], p3 = pts[i + 1] || p2;
    var c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6, c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
  }
  var gid = 'lc' + (++chartId), last = pts[n - 1], mx = opts.markerAt != null ? pts[Math.round(opts.markerAt * (n - 1))] : last;
  return h('div', { className: 'bq-chart-plot', style: { width: w, height: ht } },
    h('svg', { className: 'bq-chart-svg', width: w, height: ht, viewBox: '0 0 ' + w + ' ' + ht, role: 'img', 'aria-label': opts.label || 'Value over time' },
      h('defs', null, h('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 }, h('stop', { offset: '0%', className: 'bq-chart-stop-a' }), h('stop', { offset: '100%', className: 'bq-chart-stop-b' }))),
      [0.25, 0.5, 0.75].map(function (f) { return h('line', { key: f, className: 'bq-chart-grid', x1: 0, x2: w, y1: Math.round(ht * f) + 0.5, y2: Math.round(ht * f) + 0.5 }); }),
      h('path', { className: 'bq-chart-area', d: d + ' L' + w + ' ' + ht + ' L0 ' + ht + ' Z', fill: 'url(#' + gid + ')' }),
      h('path', { className: 'bq-chart-line', d: d }),
      opts.marker === false ? null : h('line', { className: 'bq-chart-cursor', x1: mx[0], x2: mx[0], y1: 0, y2: ht }),
      opts.marker === false ? null : h('circle', { className: 'bq-chart-dot', cx: mx[0], cy: mx[1], r: 5 })),
    opts.tip && opts.marker !== false ? h('div', { className: 'bq-chart-tip', style: { left: Math.min(Math.max(mx[0], 44), w - 44), top: mx[1] } }, opts.tip) : null);
}

/* Screen frames */
function Phone(o) {
  return h('div', { className: 'scr scr--phone' },
    o.backdrop ? h('div', { className: 'bd-fill', style: { height: '100%' } }, h(B.Backdrop, { intensity: o.bold ? 'bold' : 'soft' })) : null,
    h(StatusBar),
    h('div', { className: 'ph' }, h('div', { className: 'ph-body' + (o.tight ? ' ph-body--tight' : ''), style: o.bodyStyle }, o.children)),
    o.tab ? h('div', { className: 'tb-wrap' }, h(B.TabBar, { defaultActive: o.tab })) : null,
    o.dock ? h('div', { className: 'dock' }, o.dock) : null,
    h('div', { className: 'hi' }));
}
