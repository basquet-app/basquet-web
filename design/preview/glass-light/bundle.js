/* @ds-bundle: {"format":4,"namespace":"Basquet","components":[{"name":"Button"},{"name":"ActionRow"},{"name":"Icon"},{"name":"Logo"},{"name":"Surface"},{"name":"Backdrop"},{"name":"Tag"},{"name":"Delta"},{"name":"Avatar"},{"name":"StockIcon"},{"name":"SegmentedControl"},{"name":"TextField"},{"name":"AmountInput"},{"name":"AllocationBar"},{"name":"PerformanceChart"},{"name":"BarChart"},{"name":"StockRow"},{"name":"BasketCard"},{"name":"PortfolioHeader"},{"name":"LeaderboardRow"},{"name":"ThesisPost"},{"name":"GiftCard"},{"name":"AskBubble"},{"name":"TabBar"},{"name":"ShareCard"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  // helpers
  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(' ');
  }
  function omit(props, keys) {
    var o = Object.assign({}, props);
    keys.forEach(function (k) { delete o[k]; });
    return o;
  }
  var usdFmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function formatUsd(n) { return usdFmt.format(n); }
  function formatPct(n, digits) {
    var d = digits == null ? 2 : digits;
    return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toFixed(d) + '%';
  }
  function direction(n) { return n > 0 ? 'up' : n < 0 ? 'down' : 'flat'; }
  function hash(str) {
    var x = 0, s = String(str || '');
    for (var i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) >>> 0;
    return x;
  }
  function tint(str) { return 'bq-tint-' + ((hash(str) % 4) + 1); }
  function stockColor(ticker, color) {
    if (color === 'other') return 'other';
    if (color) return ((Number(color) - 1) % 6) + 1;
    return (hash(ticker) % 6) + 1;
  }
  function initials(name) {
    var parts = String(name || '?').replace(/^@/, '').trim().split(/\s+/);
    return ((parts[0] || '?')[0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
  }
  function at(handle) { return handle ? '@' + String(handle).replace(/^@/, '') : ''; }
  function cleanId(id) { return String(id).replace(/[^a-zA-Z0-9_-]/g, ''); }

  // a smooth line through points (Catmull-Rom as cubic Bezier)
  function smoothPath(pts) {
    if (pts.length < 2) return '';
    var f = function (v) { return v.toFixed(1); };
    var d = 'M' + f(pts[0][0]) + ' ' + f(pts[0][1]);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ' C' + [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]].map(f).join(' ');
    }
    return d;
  }
  function scalePoints(values, w, hgt, pad) {
    if (!values.length) return [];
    var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
    if (max === min) max = min + 1;
    return values.map(function (v, i) {
      return [values.length < 2 ? 0 : (i / (values.length - 1)) * w, pad + (1 - (v - min) / (max - min)) * (hgt - pad * 2)];
    });
  }
  // a four-point sparkle centred on x, y
  function star(x, y, r) {
    var k = r * 0.26;
    return 'M' + x + ' ' + (y - r) + 'Q' + (x + k) + ' ' + (y - k) + ' ' + (x + r) + ' ' + y +
      'Q' + (x + k) + ' ' + (y + k) + ' ' + x + ' ' + (y + r) +
      'Q' + (x - k) + ' ' + (y + k) + ' ' + (x - r) + ' ' + y +
      'Q' + (x - k) + ' ' + (y - k) + ' ' + x + ' ' + (y - r) + 'Z';
  }

  // Money: dollars at full strength, cents dimmed
  function Money(props) {
    var parts = formatUsd(Number(props.value) || 0).split('.');
    return h('span', { className: cx('bq-money', props.className) }, parts[0], h('span', { className: 'bq-cents' }, '.' + parts[1]));
  }

  // Icon: 24px stroke icons drawn for Basquet in a Lucide-like style
  var ICONS = {
    home: ['M4 10.5V19a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-8.5a1.5 1.5 0 0 0-.6-1.2l-6.5-4.9a1.5 1.5 0 0 0-1.8 0L4.6 9.3a1.5 1.5 0 0 0-.6 1.2z', 'M10 20.5V17a2 2 0 0 1 4 0v3.5'],
    basket: ['M3 10h18', 'M4.6 10l1.3 8.2A2 2 0 0 0 7.9 20h8.2a2 2 0 0 0 2-1.8L19.4 10', 'M8 10V8.5a4 4 0 0 1 8 0V10'],
    sparkle: ['M10.5 6c.7 4.2 2.8 6.8 7.5 7.5-4.7.7-6.8 3.3-7.5 7.5-.7-4.2-2.8-6.8-7.5-7.5 4.7-.7 6.8-3.3 7.5-7.5z', 'M18 2.5c.3 1.6 1 2.3 2.5 2.5-1.5.2-2.2.9-2.5 2.5-.3-1.6-1-2.3-2.5-2.5 1.5-.2 2.2-.9 2.5-2.5z'],
    pie: ['M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5z', 'M13.5 3a7.5 7.5 0 0 1 7.5 7.5h-7.5z'],
    users: ['M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M2.5 20.5a6.5 6.5 0 0 1 13 0', 'M15.5 4.3a3.5 3.5 0 0 1 0 6.4', 'M17.5 14.4a6.5 6.5 0 0 1 4 6.1'],
    gift: ['M4.5 8h15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z', 'M5 12v7.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V12', 'M12 8v13', 'M12 8H8.5a2.25 2.25 0 1 1 0-4.5C11 3.5 12 8 12 8z', 'M12 8h3.5a2.25 2.25 0 1 0 0-4.5C13 3.5 12 8 12 8z'],
    plus: ['M12 5v14', 'M5 12h14'],
    'trend-up': ['M3 17 9 11l4 4 8-8', 'M15 7h6v6'],
    'trend-down': ['M3 7l6 6 4-4 8 8', 'M15 17h6v-6'],
    'arrow-up': ['M12 19V5', 'M6 11l6-6 6 6'],
    'arrow-down': ['M12 5v14', 'M6 13l6 6 6-6'],
    'arrow-up-right': ['M7 17 17 7', 'M8 7h9v9'],
    'arrow-down-left': ['M17 7 7 17', 'M16 17H7V8'],
    swap: ['M7 4 3 8l4 4', 'M3 8h14', 'M17 20l4-4-4-4', 'M21 16H7'],
    more: [{ c: [5, 12, 1.6] }, { c: [12, 12, 1.6] }, { c: [19, 12, 1.6] }],
    share: ['M4 14v4.5A2.5 2.5 0 0 0 6.5 21h11a2.5 2.5 0 0 0 2.5-2.5V14', 'M12 3.5V15', 'M7.5 8 12 3.5 16.5 8'],
    bell: ['M6 9.5a6 6 0 0 1 12 0c0 3.6.9 5.8 1.9 7.1.4.5 0 1.4-.7 1.4H4.8c-.7 0-1.1-.9-.7-1.4C5.1 15.3 6 13.1 6 9.5z', 'M10.2 20.5a2 2 0 0 0 3.6 0'],
    search: ['M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z', 'M20.5 20.5 16 16'],
    check: ['M5 12.5l4.5 4.5L19 7'],
    x: ['M6 6l12 12', 'M18 6 6 18'],
    repeat: ['M17 2l3 3-3 3', 'M4 11V9a4 4 0 0 1 4-4h12', 'M7 22l-3-3 3-3', 'M20 13v2a4 4 0 0 1-4 4H4'],
    zap: ['M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z'],
    trophy: ['M7 4h10v5a5 5 0 0 1-10 0z', 'M7 6H4.5v1a4 4 0 0 0 3.2 3.9', 'M17 6h2.5v1a4 4 0 0 1-3.2 3.9', 'M12 14v4', 'M9 18h6a1 1 0 0 1 1 1v2H8v-2a1 1 0 0 1 1-1z'],
    book: ['M12 6.5C10.5 5.2 8.5 4.5 6 4.5H3.5v13H6c2.5 0 4.5.7 6 2 1.5-1.3 3.5-2 6-2h2.5v-13H18c-2.5 0-4.5.7-6 2z', 'M12 6.5v13'],
    wallet: ['M17.5 9V6.5A1.5 1.5 0 0 0 16 5H6.5A2.5 2.5 0 0 0 4 7.5', 'M4 7.5v10A2.5 2.5 0 0 0 6.5 20H19a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5z', { c: [16, 14.5, 1.2] }],
    send: ['M21 3 10 14', 'M21 3l-7 18-4-7-7-4z'],
    'chevron-right': ['M9 6l6 6-6 6'],
    copy: ['M10 8.5h8.5a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-8.5a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2z', 'M5.5 15.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8.5a2 2 0 0 1 2 2'],
    eye: ['M2.5 12C4.5 7.8 8 5.5 12 5.5s7.5 2.3 9.5 6.5c-2 4.2-5.5 6.5-9.5 6.5S4.5 16.2 2.5 12z', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
    'eye-off': ['M3 3l18 18', 'M10.6 5.6A9 9 0 0 1 12 5.5c4 0 7.5 2.3 9.5 6.5a14 14 0 0 1-2.9 3.9', 'M6.7 6.9C4.9 8.1 3.5 9.8 2.5 12c2 4.2 5.5 6.5 9.5 6.5a9.5 9.5 0 0 0 4.4-1.1', 'M9.9 9.9a3 3 0 0 0 4.2 4.2'],
    grid: ['M5.5 4h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5z', 'M15.5 4h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5z', 'M5.5 14h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5z', 'M15.5 14h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5v-3a1.5 1.5 0 0 1 1.5-1.5z']
  };
  function Icon(props) {
    var size = props.size || 20, title = props.title;
    var rest = omit(props, ['name', 'size', 'title', 'strokeWidth', 'className']);
    var parts = ICONS[props.name] || [];
    return h('svg', Object.assign({
      width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: props.strokeWidth || 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
      role: title ? 'img' : undefined, 'aria-hidden': title ? undefined : true
    }, rest, { className: cx('bq-icon', props.className) }),
      title ? h('title', null, title) : null,
      parts.map(function (p, i) {
        return typeof p === 'string' ? h('path', { key: i, d: p }) : h('circle', { key: i, cx: p.c[0], cy: p.c[1], r: p.c[2], fill: 'currentColor', stroke: 'none' });
      }));
  }
  Icon.names = Object.keys(ICONS);

  // Logo: a bowl holding three stocks, largest first
  function Mark(props) {
    return h('svg', { className: 'bq-logo-mark', viewBox: '0 0 48 48', width: props.size, height: props.size, 'aria-hidden': true },
      h('path', { className: 'bq-logo-bowl', d: 'M6 22.5h36a18 18 0 0 1-36 0z' }),
      h('circle', { className: 'bq-logo-ball bq-logo-ball--1', cx: 14.5, cy: 14.5, r: 6.5 }),
      h('circle', { className: 'bq-logo-ball bq-logo-ball--2', cx: 27, cy: 16, r: 5 }),
      h('circle', { className: 'bq-logo-ball bq-logo-ball--3', cx: 37, cy: 17.5, r: 3.5 }),
      h('path', { className: 'bq-logo-spark', d: star(42, 7, 4.5) }));
  }
  function Logo(props) {
    var size = props.size || 32, variant = props.variant || 'lockup', label = props.label || 'Basquet';
    if (variant === 'icon') {
      return h('span', { className: cx('bq-logo', 'bq-logo--icon', props.className), role: 'img', 'aria-label': label, style: { width: size, height: size } },
        h(Mark, { size: Math.round(size * 0.7) }));
    }
    return h('span', { className: cx('bq-logo', 'bq-logo--' + variant, props.className), role: 'img', 'aria-label': label },
      h(Mark, { size: size }),
      variant === 'lockup' ? h('span', { className: 'bq-logo-word', style: { fontSize: Math.round(size * 0.8) } }, 'basquet') : null);
  }

  // Surface: the card material (frosted glass or paper, depending on the skin)
  function Surface(props) {
    var variant = props.variant || 'regular';
    var rest = omit(props, ['as', 'variant', 'radius', 'padding', 'className', 'style', 'children']);
    return h(props.as || 'div', Object.assign({}, rest, {
      className: cx('bq-surface', 'bq-surface--' + variant, (variant === 'accent' || variant === 'inverse') && 'bq-tone-' + variant, 'bq-r-' + (props.radius || 'lg'), props.className),
      style: Object.assign({ padding: props.padding == null ? 20 : props.padding }, props.style)
    }), props.children);
  }

  // Backdrop: the ground behind cards (a glow for glass, confetti for paper)
  // confetti sits in the edge bands so it never lands on text: [x%, y%, colour slot] and [x%, y%, size, colour slot]
  var DOTS = [[22, 5, 0], [38, 3, 2], [72, 9, 1], [86, 30, 0], [3, 32, 1], [97, 70, 2], [30, 97, 0], [64, 95, 1], [48, 99, 2], [6, 62, 0], [78, 98, 2], [2, 90, 1], [55, 7, 1], [16, 95, 2]];
  var SPARKS = [[95, 9, 9, 0], [99, 50, 6, 1], [90, 96, 7, 2], [62, 3, 5, 1], [2, 5, 6, 2]];
  function Confetti(props) {
    var c = props.colors;
    return h('div', { className: 'bq-confetti', 'aria-hidden': true },
      DOTS.map(function (d, i) { return h('span', { key: 'd' + i, className: 'bq-dot bq-fill-' + c[d[2] % c.length], style: { left: d[0] + '%', top: d[1] + '%' } }); }),
      SPARKS.map(function (s, i) {
        var px = Math.round(s[2] * 3.2);
        return h('svg', { key: 's' + i, className: 'bq-spark', viewBox: '-12 -12 24 24', width: px, height: px, style: { left: s[0] + '%', top: s[1] + '%' } },
          h('path', { className: 'bq-sfill-' + c[s[3] % c.length], d: star(0, 0, 10) }));
      }));
  }
  function Backdrop(props) {
    var colors = (props.colors && props.colors.length ? props.colors : [1, 2, 3]).map(function (c) { return stockColor('', c); });
    var layer = h('div', { className: cx('bq-backdrop-layer', 'bq-backdrop-layer--' + (props.pattern || 'none'), props.intensity === 'bold' && 'bq-backdrop-layer--bold'), 'aria-hidden': true },
      h('span', { className: 'bq-blob bq-blob--1' }),
      h('span', { className: 'bq-blob bq-blob--2 bq-fill-' + colors[0] }),
      h('span', { className: 'bq-blob bq-blob--3 bq-fill-' + (colors[1] || colors[0]) }),
      h(Confetti, { colors: colors }));
    if (props.children == null) return layer;
    return h('div', { className: cx('bq-backdrop', props.className), style: props.style }, layer, props.children);
  }

  // Button
  function Button(props) {
    var variant = props.variant || 'primary', size = props.size || 'md';
    var rest = omit(props, ['variant', 'size', 'loading', 'block', 'icon', 'iconRight', 'children', 'className']);
    var iconOnly = props.icon && props.children == null;
    var iconSize = size === 'sm' ? 16 : 20;
    return h('button', Object.assign({ type: 'button' }, rest, {
      disabled: props.disabled || props.loading,
      'aria-busy': props.loading ? true : undefined,
      className: cx('bq-btn', 'bq-btn--' + variant, 'bq-btn--' + size, props.block && 'bq-btn--block', iconOnly && 'bq-btn--icon', props.className)
    }),
      props.loading ? h('span', { className: 'bq-spin', 'aria-hidden': true }) : (props.icon ? h(Icon, { name: props.icon, size: iconSize }) : null),
      props.children,
      props.iconRight && !props.loading ? h(Icon, { name: props.iconRight, size: iconSize }) : null);
  }

  // ActionRow: the quick actions under a balance
  function ActionRow(props) {
    return h('div', { className: cx('bq-actions', props.className), role: 'group', 'aria-label': props.label || 'Quick actions' },
      (props.items || []).map(function (it) {
        return h('button', { key: it.label, type: 'button', className: 'bq-action', onClick: it.onClick },
          h('span', { className: 'bq-action-icon' }, h(Icon, { name: it.icon, size: 20 })),
          h('span', { className: 'bq-action-label' }, it.label));
      }));
  }

  // Tag
  function Tag(props) {
    return h('span', { className: cx('bq-tag', 'bq-tag--' + (props.tone || 'neutral'), props.className) },
      props.icon ? h(Icon, { name: props.icon, size: 14 }) : null, props.children);
  }

  // Delta: a signed change with an arrow, never colour alone
  function Delta(props) {
    var v = Number(props.value) || 0, dir = direction(v);
    var words = (dir === 'up' ? 'Up ' : dir === 'down' ? 'Down ' : 'Unchanged ') + Math.abs(v).toFixed(2) + '%' + (props.period ? ', ' + props.period : '');
    var text = props.amount != null ? (v < 0 ? '−' : '+') + formatUsd(Math.abs(props.amount)) + ' (' + formatPct(v) + ')' : formatPct(v);
    return h('span', { className: cx('bq-delta', 'bq-delta--' + dir, 'bq-delta--' + (props.size || 'md'), props.pill && 'bq-delta--pill', props.className) },
      h('span', { className: 'bq-sr' }, words),
      h('span', { className: 'bq-delta-arrow', 'aria-hidden': true }, dir === 'up' ? '↑' : dir === 'down' ? '↓' : '–'),
      h('span', { 'aria-hidden': true }, text),
      props.period ? h('span', { className: 'bq-delta-period', 'aria-hidden': true }, props.period) : null);
  }

  // Avatar
  function Avatar(props) {
    var size = props.size || 40, label = props.name || props.handle || '';
    return h('span', {
      className: cx('bq-avatar', !props.src && tint(label), props.className),
      style: { width: size, height: size, fontSize: Math.round(size * 0.4) },
      role: 'img', 'aria-label': label
    }, props.src ? h('img', { src: props.src, alt: '' }) : initials(label));
  }

  // StockIcon: a stock as a coloured ball
  function StockIcon(props) {
    var size = props.size || 40, k = stockColor(props.ticker, props.color);
    var letter = props.letter === false ? null : String(props.ticker || '?').charAt(0);
    return h('span', {
      className: cx('bq-stock-icon', 'bq-fill-' + k, props.className), 'aria-hidden': true,
      style: { width: size, height: size, fontSize: Math.round(size * 0.42) }
    }, letter ? h('span', { className: 'bq-stock-icon-letter' }, letter) : null);
  }

  // SegmentedControl
  function SegmentedControl(props) {
    var opts = (props.options || []).map(function (o) { return typeof o === 'string' ? { value: o, label: o } : o; });
    var inner = React.useState(props.defaultValue != null ? props.defaultValue : (opts[0] && opts[0].value));
    var value = props.value != null ? props.value : inner[0];
    function pick(v) { if (props.value == null) inner[1](v); if (props.onChange) props.onChange(v); }
    function onKey(e) {
      var i = opts.findIndex(function (o) { return o.value === value; });
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); pick(opts[(i + 1) % opts.length].value); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); pick(opts[(i - 1 + opts.length) % opts.length].value); }
    }
    return h('div', { role: 'radiogroup', 'aria-label': props.label, className: cx('bq-seg', props.block && 'bq-seg--block', props.className), onKeyDown: onKey },
      opts.map(function (o) {
        var on = o.value === value;
        return h('button', { key: o.value, type: 'button', role: 'radio', 'aria-checked': on, tabIndex: on ? 0 : -1, className: 'bq-seg-opt', onClick: function () { pick(o.value); } }, o.label);
      }));
  }

  // TextField
  function TextField(props) {
    var autoId = React.useId();
    var id = props.id || autoId, hintId = id + '-hint';
    var rest = omit(props, ['label', 'hint', 'error', 'prefix', 'suffix', 'className', 'id']);
    var msg = props.error || props.hint;
    return h('div', { className: cx('bq-field', props.error && 'bq-field--error', props.className) },
      props.label ? h('label', { className: 'bq-field-label', htmlFor: id }, props.label) : null,
      h('div', { className: 'bq-field-box' },
        props.prefix ? h('span', { className: 'bq-field-affix' }, props.prefix) : null,
        h('input', Object.assign({ id: id, className: 'bq-field-input', 'aria-invalid': props.error ? true : undefined, 'aria-describedby': msg ? hintId : undefined }, rest)),
        props.suffix ? h('span', { className: 'bq-field-affix' }, props.suffix) : null),
      msg ? h('span', { id: hintId, className: 'bq-field-hint' }, msg) : null);
  }

  // AmountInput: the big number on buy, sell, gift and deposit
  function AmountInput(props) {
    var autoId = React.useId();
    var id = props.id || autoId;
    var inner = React.useState(props.defaultValue != null ? String(props.defaultValue) : '');
    var value = props.value != null ? String(props.value) : inner[0];
    function set(v) {
      var clean = String(v).replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1').replace(/^(\d*\.\d{0,2}).*$/, '$1');
      if (props.value == null) inner[1](clean);
      if (props.onChange) props.onChange(clean);
    }
    var quick = props.quick || [5, 25, 100];
    var n = parseFloat(value) || 0;
    var min = props.min != null ? props.min : 1;
    var hint = null, isErr = false;
    if (props.balance != null && n > props.balance) { hint = 'That’s more than your ' + formatUsd(props.balance) + ' balance. Lower the amount or add funds.'; isErr = true; }
    else if (value !== '' && n < min) { hint = 'The minimum is ' + formatUsd(min) + '.'; isErr = true; }
    else if (props.note) hint = props.note;
    else if (props.balance != null) hint = formatUsd(props.balance) + ' available';
    return h('div', { className: cx('bq-amount', props.className) },
      h('label', { className: 'bq-amount-label', htmlFor: id }, props.label || 'Amount'),
      h('div', { className: 'bq-amount-display' },
        h('span', { className: 'bq-amount-currency', 'aria-hidden': true }, '$'),
        h('input', {
          id: id, className: 'bq-amount-input', inputMode: 'decimal', autoComplete: 'off', placeholder: '0', value: value,
          style: { width: Math.max(1, value.length || 1) + 0.2 + 'ch' },
          'aria-invalid': isErr || undefined, 'aria-describedby': hint ? id + '-hint' : undefined,
          onChange: function (e) { set(e.target.value); }
        })),
      h('div', { className: 'bq-amount-chips' },
        quick.map(function (q) {
          return h('button', { key: q, type: 'button', className: 'bq-chip', 'aria-pressed': n === q, onClick: function () { set(String(q)); } }, '$' + q);
        })),
      hint ? h('p', { id: id + '-hint', className: cx('bq-amount-hint', isErr && 'bq-amount-hint--error') }, hint) : null);
  }

  // AllocationBar
  function AllocationBar(props) {
    var items = props.items || [];
    var total = items.reduce(function (s, it) { return s + (Number(it.weight) || 0); }, 0) || 1;
    var colorOf = function (it, i) { return it.color ? stockColor('', it.color) : (i % 6) + 1; };
    var pct = function (it) { var p = it.weight / total * 100; return p.toFixed(p < 10 ? 1 : 0) + '%'; };
    return h('div', { className: cx('bq-alloc', props.className) },
      h('div', { className: 'bq-alloc-bar', style: { height: props.height || 10 }, role: 'img', 'aria-label': items.map(function (it) { return it.label + ' ' + pct(it); }).join(', ') },
        items.map(function (it, i) { return h('span', { key: it.label, className: 'bq-alloc-seg bq-fill-' + colorOf(it, i), style: { flexGrow: it.weight, flexBasis: 0 } }); })),
      props.legend === false ? null : h('ul', { className: 'bq-alloc-legend' },
        items.map(function (it, i) {
          return h('li', { key: it.label, className: 'bq-alloc-item' },
            h('span', { className: 'bq-alloc-dot bq-fill-' + colorOf(it, i) }),
            h('span', { className: 'bq-alloc-name' }, it.label),
            h('span', { className: 'bq-alloc-pct' }, pct(it)));
        })));
  }

  // Sparkline: a small trend line for cards
  function Sparkline(props) {
    var vals = props.values || [], W = 200, H = props.height || 48;
    var change = vals.length > 1 ? vals[vals.length - 1] - vals[0] : 0;
    return h('svg', { className: cx('bq-sparkline', 'bq-chart--' + direction(change), props.className), viewBox: '0 0 ' + W + ' ' + H, preserveAspectRatio: 'none', 'aria-hidden': true, style: { height: H } },
      h('path', { className: 'bq-chart-line', d: smoothPath(scalePoints(vals, W, H, 4)), vectorEffect: 'non-scaling-stroke' }));
  }

  // PerformanceChart: value over 1M / 6M / 1Y with a marker on today
  function PerformanceChart(props) {
    var ranges = props.ranges || Object.keys(props.series || {});
    var inner = React.useState(props.defaultRange || ranges[ranges.length > 1 ? 1 : 0]);
    var range = props.range != null ? props.range : inner[0];
    var ref = React.useRef(null);
    var wState = React.useState(320), w = wState[0];
    var gid = 'bqg' + cleanId(React.useId());
    React.useLayoutEffect(function () {
      var el = ref.current; if (!el) return;
      function measure() { wState[1](el.clientWidth || 320); }
      measure();
      if (typeof ResizeObserver === 'undefined') return;
      var ro = new ResizeObserver(measure); ro.observe(el);
      return function () { ro.disconnect(); };
    }, []);
    var vals = (props.series && props.series[range]) || [];
    var H = props.height || 168, pad = 16;
    var pts = scalePoints(vals, w, H, pad);
    var line = smoothPath(pts);
    var area = pts.length ? line + ' L' + w + ' ' + H + ' L0 ' + H + ' Z' : '';
    var change = vals.length > 1 ? (vals[vals.length - 1] / vals[0] - 1) * 100 : 0;
    var dir = direction(change);
    var last = pts[pts.length - 1];
    var fmt = props.formatValue || formatUsd;
    return h('div', { className: cx('bq-chart', 'bq-chart--' + dir, props.className) },
      h('div', { className: 'bq-chart-head' }, h(Delta, { value: change, period: range === 'ALL' ? 'All time' : 'Past ' + range })),
      h('div', { ref: ref, className: 'bq-chart-plot' },
        h('svg', { className: 'bq-chart-svg', width: w, height: H, viewBox: '0 0 ' + w + ' ' + H, role: 'img', 'aria-label': (props.label || 'Value') + ', past ' + range + ': ' + formatPct(change) },
          h('defs', null, h('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 },
            h('stop', { offset: '0%', className: 'bq-chart-stop-a' }), h('stop', { offset: '100%', className: 'bq-chart-stop-b' }))),
          [0.25, 0.5, 0.75].map(function (f) { return h('line', { key: f, className: 'bq-chart-grid', x1: 0, x2: w, y1: Math.round(H * f) + 0.5, y2: Math.round(H * f) + 0.5 }); }),
          h('path', { className: 'bq-chart-area', d: area, fill: 'url(#' + gid + ')' }),
          h('path', { className: 'bq-chart-line', d: line }),
          last ? h('line', { className: 'bq-chart-cursor', x1: last[0] - 0.5, x2: last[0] - 0.5, y1: last[1], y2: H }) : null,
          last ? h('circle', { className: 'bq-chart-halo', cx: last[0], cy: last[1], r: 11 }) : null,
          last ? h('circle', { className: 'bq-chart-dot', cx: last[0], cy: last[1], r: 5 }) : null,
          last ? h('path', { className: 'bq-chart-spark', d: star(last[0] - 16, last[1] - 16, 6) }) : null),
        last && props.marker !== false ? h('span', {
          className: cx('bq-chart-tip', last[1] < 48 && 'bq-chart-tip--below'),
          style: { left: Math.min(Math.max(last[0], 48), w - 48), top: last[1] }
        }, fmt(vals[vals.length - 1])) : null),
      ranges.length > 1 ? h(SegmentedControl, {
        label: 'Time range', options: ranges, value: range, className: 'bq-chart-ranges',
        onChange: function (r) { if (props.range == null) inner[1](r); if (props.onRangeChange) props.onRangeChange(r); }
      }) : null);
  }

  // BarChart: paired bars per period, the first series quiet, the second highlighted
  function BarChart(props) {
    var data = props.data || [];
    var max = Math.max.apply(null, data.map(function (d) { return Math.max(d.a || 0, d.b || 0); }).concat([1]));
    var pct = function (v) { return Math.max(4, (v || 0) / max * 100) + '%'; };
    var legend = props.legend || [];
    return h('div', { className: cx('bq-bars', props.className) },
      h('div', { className: 'bq-bars-plot', style: { height: props.height || 120 }, role: 'img', 'aria-label': props.label || data.map(function (d) { return d.label + ' ' + (d.a || 0) + (d.b != null ? ' and ' + d.b : ''); }).join(', ') },
        data.map(function (d, i) {
          return h('div', { key: i, className: 'bq-bars-group' },
            h('span', { className: 'bq-bar bq-bar--a', style: { height: pct(d.a) } }),
            d.b != null ? h('span', { className: 'bq-bar bq-bar--b', style: { height: pct(d.b) } }) : null);
        })),
      h('div', { className: 'bq-bars-labels', 'aria-hidden': true }, data.map(function (d, i) { return h('span', { key: i }, d.label); })),
      legend.length ? h('div', { className: 'bq-bars-legend' },
        h('span', { className: 'bq-bars-key bq-bars-key--a' }, legend[0]),
        legend[1] ? h('span', { className: 'bq-bars-key bq-bars-key--b' }, legend[1]) : null) : null);
  }

  // StockRow
  function StockRow(props) {
    var meta = [h('span', { key: 't', className: 'bq-ticker' }, props.ticker)];
    if (props.weight != null) meta.push(h('span', { key: 'w' }, ' · ' + props.weight + '% of basket'));
    if (props.shares != null) meta.push(h('span', { key: 's' }, ' · ' + props.shares + ' shares'));
    var body = [
      h(StockIcon, { key: 'i', ticker: props.ticker, color: props.color, size: 44 }),
      h('span', { key: 'b', className: 'bq-stock-main' },
        h('span', { className: 'bq-stock-name' }, props.name),
        h('span', { className: 'bq-stock-meta' }, meta)),
      h('span', { key: 'e', className: 'bq-stock-end' },
        props.price != null ? h('span', { className: 'bq-stock-price' }, formatUsd(props.price)) : null,
        props.change != null ? h(Delta, { value: props.change, size: 'sm' }) : null),
      props.trailing ? h('span', { key: 't' }, props.trailing) : null
    ];
    var cls = cx('bq-stock', props.card && 'bq-stock--card', props.className);
    return props.onClick ? h('button', { type: 'button', className: cls, onClick: props.onClick }, body) : h('div', { className: cls }, body);
  }

  // BasketCard
  function BasketCard(props) {
    var alloc = props.allocation || [];
    var tickers = props.tickers || alloc.map(function (a) { return a.label; });
    var colorOf = function (a, i) { return a && a.color ? stockColor('', a.color) : (i % 6) + 1; };
    var top = alloc.length ? alloc.slice(0, 4) : tickers.slice(0, 4).map(function (t) { return { label: t, weight: 1 }; });
    var maxW = Math.max.apply(null, top.map(function (a) { return a.weight || 1; }).concat([1]));
    var extra = tickers.length - top.length;
    var tone = props.tone || 'default';
    var c = props.curator;
    var body = h('div', { key: 'body', className: 'bq-basket-body' },
      h('div', { className: 'bq-basket-top' },
        h('div', { className: 'bq-spheres' },
          top.map(function (a, i) { return h(StockIcon, { key: a.label, ticker: a.label, color: colorOf(a, i), size: Math.round(24 + 16 * Math.sqrt((a.weight || 1) / maxW)), letter: false }); }),
          extra > 0 ? h('span', { className: 'bq-spheres-more' }, '+' + extra) : null),
        props.tags && props.tags.length ? h('div', { className: 'bq-basket-tags' }, props.tags.map(function (t) { return typeof t === 'string' ? h(Tag, { key: t }, t) : h(Tag, Object.assign({ key: t.label }, t), t.label); })) : null),
      h('div', { className: 'bq-basket-text' },
        h('h3', { className: 'bq-basket-name' }, props.name),
        props.description ? h('p', { className: 'bq-basket-desc' }, props.description) : null),
      props.sparkline ? h(Sparkline, { values: props.sparkline, height: 52, className: 'bq-basket-spark' }) : null,
      c ? h('div', { className: 'bq-curator' }, h(Avatar, { name: c.name, handle: c.handle, src: c.avatar, size: 22 }), at(c.handle) || c.name) : null,
      h('div', { className: 'bq-basket-foot' },
        h('div', { className: 'bq-basket-ret' },
          h('span', { className: 'bq-basket-ret-label' }, (props.period || '1Y') + ' return'),
          h(Delta, { value: props.returnPct || 0, size: 'lg' })),
        h('span', { className: 'bq-basket-min' }, 'Min ' + formatUsd(props.minAmount != null ? props.minAmount : 5).replace('.00', '') + ' · ' + tickers.length + ' stocks')));
    var paper = props.paper ? ((Number(props.paper) - 1) % 6) + 1 : (hash(props.name) % 6) + 1;
    var cls = cx('bq-basket', 'bq-tone-' + tone, 'bq-paper-' + paper, props.className);
    var kids = [tone === 'default' ? h(Backdrop, { key: 'bd', colors: top.map(colorOf).slice(0, 3) }) : null, body];
    return props.onClick ? h('button', { type: 'button', className: cls, onClick: props.onClick }, kids) : h('article', { className: cls }, kids);
  }

  // PortfolioHeader
  function PortfolioHeader(props) {
    var hid = React.useState(!!props.defaultHidden);
    var hidden = props.hidden != null ? props.hidden : hid[0];
    function toggle() { if (props.hidden == null) hid[1](!hidden); if (props.onToggleHidden) props.onToggleHidden(!hidden); }
    return h('div', { className: cx('bq-port', props.className) },
      h('div', { className: 'bq-port-label' }, props.label || 'Total balance',
        props.hideable === false ? null : h('button', { type: 'button', className: 'bq-port-eye', 'aria-label': hidden ? 'Show balance' : 'Hide balance', 'aria-pressed': hidden, onClick: toggle }, h(Icon, { name: hidden ? 'eye-off' : 'eye', size: 18 }))),
      h('p', { className: 'bq-port-value' }, hidden ? '$••••••' : h(Money, { value: props.value })),
      props.changePct != null && !hidden ? h('div', { className: 'bq-port-change' },
        h(Delta, { value: props.changePct, amount: props.change, pill: true }),
        h('span', { className: 'bq-port-period' }, props.period || 'Today')) : null);
  }

  // LeaderboardRow
  function LeaderboardRow(props) {
    return h('div', { className: cx('bq-lb', props.you && 'bq-lb--you', props.className) },
      h('span', { className: cx('bq-lb-rank', props.rank <= 3 && 'bq-lb-rank--top'), 'aria-label': 'Rank ' + props.rank }, props.rank),
      h(Avatar, { name: props.name, handle: props.handle, src: props.avatar, size: 40 }),
      h('div', { className: 'bq-lb-main' },
        h('div', { className: 'bq-lb-name' }, at(props.handle) || props.name, props.you ? h(Tag, { tone: 'accent' }, 'You') : null),
        props.basketName ? h('div', { className: 'bq-lb-sub' }, props.basketName) : null),
      h(Delta, { value: props.returnPct || 0, period: props.period }));
  }

  // ThesisPost: why someone bought, with reactions, report and block
  function ThesisPost(props) {
    var a = props.author || {};
    var rx = React.useState(props.reactions || []);
    var menu = React.useState(false);
    var handle = at(a.handle);
    function react(i) {
      var next = rx[0].map(function (r, j) { return j === i ? Object.assign({}, r, { mine: !r.mine, count: r.count + (r.mine ? -1 : 1) }) : r; });
      rx[1](next);
      if (props.onReact) props.onReact(next[i]);
    }
    var subject = props.subject || {};
    return h('article', { className: cx('bq-post', props.className) },
      h('header', { className: 'bq-post-head' },
        h(Avatar, { name: a.name, handle: a.handle, src: a.avatar, size: 40 }),
        h('div', { className: 'bq-post-who' },
          h('span', { className: 'bq-post-name' }, a.name || handle),
          h('span', { className: 'bq-post-meta' }, [handle, props.time].filter(Boolean).join(' · '))),
        h(Button, { variant: 'ghost', size: 'sm', icon: 'more', 'aria-label': 'Post options', 'aria-haspopup': 'menu', 'aria-expanded': menu[0], onClick: function () { menu[1](!menu[0]); } })),
      menu[0] ? h('div', { className: 'bq-menu', role: 'menu' },
        h('button', { type: 'button', role: 'menuitem', className: 'bq-menu-item', onClick: function () { menu[1](false); if (props.onReport) props.onReport(); } }, 'Report post'),
        h('button', { type: 'button', role: 'menuitem', className: 'bq-menu-item bq-menu-item--danger', onClick: function () { menu[1](false); if (props.onBlock) props.onBlock(); } }, 'Block ' + (handle || 'user'))) : null,
      subject.name ? h('span', { className: 'bq-post-action' },
        h(Icon, { name: subject.type === 'stock' ? 'trend-up' : 'basket', size: 16 }),
        (props.action || 'Bought') + ' ', h('strong', null, subject.name)) : null,
      h('p', { className: 'bq-post-body' }, props.body),
      h('div', { className: 'bq-reactions' },
        rx[0].map(function (r, i) {
          return h('button', { key: r.emoji, type: 'button', className: 'bq-react', 'aria-pressed': !!r.mine, 'aria-label': r.label ? r.label + ', ' + r.count : undefined, onClick: function () { react(i); } },
            h('span', { 'aria-hidden': true }, r.emoji), r.count);
        })),
      h('footer', { className: 'bq-post-foot' }, props.disclaimer || 'Not financial advice. Posts are members’ own views.'));
  }

  // GiftCard
  function GiftCard(props) {
    var status = props.status || 'ready';
    var what = props.basketName || props.ticker || 'stocks';
    return h('article', { className: cx('bq-gift', 'bq-tone-accent', props.className) },
      h(Backdrop, { colors: props.colors || [1, 2, 3] }),
      h('div', { className: 'bq-gift-top' }, h(Logo, { variant: 'mark', size: 28 }), h('span', { className: 'bq-gift-eyebrow' }, props.eyebrow || 'A gift for you')),
      h('p', { className: 'bq-gift-amount' }, h(Money, { value: props.amount || 0 })),
      h('p', { className: 'bq-gift-line' }, (at(props.from) || 'Someone') + ' sent you ' + formatUsd(props.amount || 0) + ' of ', h('strong', null, what), '.'),
      props.message ? h('p', { className: 'bq-gift-msg' }, '“' + props.message + '”') : null,
      h('div', { className: 'bq-gift-actions' },
        status === 'ready' ? h(Button, { variant: 'secondary', size: 'lg', icon: 'gift', onClick: props.onClaim }, props.claimLabel || 'Claim gift') : null,
        status === 'claimed' ? h('span', { className: 'bq-gift-status' }, h(Icon, { name: 'check', size: 16 }), 'Claimed. It’s in your portfolio.') : null,
        status === 'pending' ? h('span', { className: 'bq-gift-status' }, 'Waiting for ' + (at(props.to) || 'them') + ' to claim') : null));
  }

  // AskBubble
  function AskBubble(props) {
    var isUser = props.role === 'user';
    return h('div', { className: cx('bq-ask', isUser ? 'bq-ask--user' : 'bq-ask--assistant', props.className) },
      isUser ? null : h('span', { className: 'bq-ask-avatar', 'aria-hidden': true }, h(Icon, { name: 'sparkle', size: 16 })),
      h('div', { className: 'bq-ask-col' },
        h('div', { className: 'bq-ask-bubble' }, props.children),
        props.note ? h('span', { className: 'bq-ask-note' }, props.note) : null));
  }

  // TabBar
  var DEFAULT_TABS = [
    { key: 'home', label: 'Home', icon: 'home' },
    { key: 'baskets', label: 'Baskets', icon: 'basket' },
    { key: 'feed', label: 'Feed', icon: 'users' },
    { key: 'ask', label: 'Ask', icon: 'sparkle' },
    { key: 'portfolio', label: 'Portfolio', icon: 'pie' }
  ];
  function TabBar(props) {
    var items = props.items || DEFAULT_TABS;
    var inner = React.useState(props.defaultActive || items[0].key);
    var active = props.active != null ? props.active : inner[0];
    return h('nav', { className: cx('bq-tabbar', props.className), 'aria-label': 'Main' },
      items.map(function (it) {
        return h('button', {
          key: it.key, type: 'button', className: 'bq-tab', 'aria-current': it.key === active ? 'page' : undefined,
          onClick: function () { if (props.active == null) inner[1](it.key); if (props.onChange) props.onChange(it.key); }
        }, h('span', { className: 'bq-tab-pill' }, h(Icon, { name: it.icon, size: 22 })), h('span', { className: 'bq-tab-label' }, it.label));
      }));
  }

  // ShareCard: the 1200 x 630 image a basket shares as
  function ShareCard(props) {
    var v = Number(props.returnPct) || 0, dir = direction(v);
    var alloc = props.allocation || (props.tickers || []).map(function (t) { return { label: t, weight: 1 }; });
    var top = alloc.slice(0, 6);
    var maxW = Math.max.apply(null, top.map(function (a) { return a.weight || 1; }).concat([1]));
    var handle = at(props.handle) || props.name;
    return h('div', { className: cx('bq-share', props.className), 'data-theme': props.theme, role: 'img', 'aria-label': props.basketName + ' by ' + handle + ': ' + formatPct(v, 1) + ' ' + (props.period || '1Y') },
      h(Backdrop, { colors: top.slice(0, 3).map(function (a, i) { return a.color || i + 1; }), intensity: 'bold' }),
      h('div', { className: 'bq-share-top' },
        h(Logo, { variant: 'lockup', size: 44 }),
        h('span', { className: 'bq-share-who' }, h(Avatar, { name: props.name, handle: props.handle, src: props.avatar, size: 40 }), handle)),
      h('div', { className: 'bq-share-mid' },
        h('h2', { className: 'bq-share-name' }, props.basketName),
        h('div', { className: cx('bq-share-ret', 'bq-share-ret--' + dir) },
          h('span', { className: 'bq-share-arrow', 'aria-hidden': true }, dir === 'up' ? '↑' : dir === 'down' ? '↓' : '–'),
          formatPct(v, 1),
          h('span', { className: 'bq-share-period' }, props.period || '1Y'))),
      h('div', { className: 'bq-share-foot' },
        h('div', { className: 'bq-spheres' }, top.map(function (a, i) { return h(StockIcon, { key: a.label, ticker: a.label, color: a.color || i + 1, size: Math.round(40 + 32 * Math.sqrt((a.weight || 1) / maxW)), letter: false }); })),
        h('span', { className: 'bq-share-note' }, props.footer || 'Tokenized stocks on Base')));
  }

  var api = {
    Button: Button, ActionRow: ActionRow, Icon: Icon, Logo: Logo, Surface: Surface, Backdrop: Backdrop,
    Tag: Tag, Delta: Delta, Avatar: Avatar, StockIcon: StockIcon, SegmentedControl: SegmentedControl,
    TextField: TextField, AmountInput: AmountInput, AllocationBar: AllocationBar, PerformanceChart: PerformanceChart,
    BarChart: BarChart, StockRow: StockRow, BasketCard: BasketCard, PortfolioHeader: PortfolioHeader, LeaderboardRow: LeaderboardRow,
    ThesisPost: ThesisPost, GiftCard: GiftCard, AskBubble: AskBubble, TabBar: TabBar, ShareCard: ShareCard,
    Money: Money, format: { usd: formatUsd, pct: formatPct }
  };
  window.Basquet = Object.assign(window.Basquet || {}, api);
})();
