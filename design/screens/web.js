/* Web app screens (1440 wide) and Base mini app frames (424 x 695) */
var WW = 1440, WH = 960;
var NAV = [['home', 'Home', 'home'], ['baskets', 'Baskets', 'basket'], ['feed', 'Feed', 'users'], ['ask', 'Ask', 'sparkle'], ['portfolio', 'Portfolio', 'pie'], ['leaders', 'Leaderboard', 'trophy'], ['gifts', 'Gifts', 'gift']];

function Sidebar(active) {
  return h('aside', { className: 'side' },
    h('div', { className: 'side-logo' }, h(B.Logo, { size: 28 })),
    h('nav', { className: 'nav', 'aria-label': 'Main' }, NAV.map(function (n) {
      return h('div', { key: n[0], className: 'nav-item' + (n[0] === active ? ' nav-item--on' : '') }, h(B.Icon, { name: n[2], size: 20 }), n[1]);
    })),
    h('div', { className: 'stack-8' }, h('span', { className: 'nav-label' }, 'Your baskets'),
      ['chip', 'coffee', 'big7'].map(function (k) { return h('div', { key: k, className: 'nav-item' }, Spheres(BK[k].allocation.slice(0, 2), 22), BK[k].name); })),
    h('div', { className: 'side-foot' },
      h('div', { className: 'glass side-card' }, h('span', { className: 'list-title' }, 'Gift your first basket'), h('span', { className: 'small' }, 'Send $5 of any basket. New friends get a wallet when they claim.'), h(B.Button, { size: 'sm', variant: 'secondary', icon: 'gift' }, 'Send a gift')),
      h('div', { className: 'me' }, h(B.Avatar, { name: ME.name, size: 36 }), h('div', { className: 'grow' }, h('div', { className: 'list-title', style: { fontSize: 14, lineHeight: '18px' } }, ME.name), h('div', { className: 'list-sub' }, '@niabuilds')), h('span', { className: 'chev' }, h(B.Icon, { name: 'more', size: 18 })))));
}
function TopBar(title, extra) {
  return h('div', { className: 'top' }, typeof title === 'string' ? h('h1', { className: 'top-title' }, title) : title,
    h('div', { className: 'top-search' }, h(B.TextField, { 'aria-label': 'Search', placeholder: 'Search baskets and stocks', prefix: h(B.Icon, { name: 'search', size: 18 }) })),
    IconBtn('bell', 'Notifications'), extra || h(B.Button, { variant: 'secondary', icon: 'arrow-down-left' }, 'Deposit'));
}
function Web(o) {
  return h('div', { className: 'scr scr--web', style: o.height ? { height: o.height } : null },
    o.backdrop ? h('div', { className: 'bd-fill', style: { left: 248, height: '100%' } }, h(B.Backdrop, {})) : null,
    h('div', { className: 'web' }, Sidebar(o.active), h('main', { className: 'main' }, TopBar(o.title, o.topExtra), h('div', { className: 'wbody' }, o.children))));
}
function Panel(title, end, kids, extra) {
  return h('section', Object.assign({ className: 'glass panel' }, extra || {}), title ? h('div', { className: 'panel-head' }, h('h2', { className: 'panel-title' }, title), end || null) : null, kids);
}
function HoldTable(rows) {
  return h('div', { className: 'table' },
    h('div', { className: 'trow trow--head' }, h('span', null, 'STOCK'), h('span', { className: 'tnum', style: { fontWeight: 600 } }, 'PRICE'), h('span', { className: 'tnum', style: { fontWeight: 600 } }, '24H'), h('span', { className: 'tnum', style: { fontWeight: 600 } }, 'SHARES'), h('span', { className: 'tnum', style: { fontWeight: 600 } }, 'VALUE')),
    rows.map(function (s) {
      return h('div', { key: s.ticker, className: 'trow' },
        h('span', { className: 'tname' }, h(B.StockIcon, { ticker: s.ticker, color: s.color, size: 36 }), h('span', null, h('span', { style: { display: 'block' } }, s.name), h('span', { className: 'list-sub bq-ticker' }, s.ticker))),
        h('span', { className: 'tnum' }, B.format.usd(s.price)), h('span', { className: 'tnum' }, h(B.Delta, { value: s.change, size: 'sm' })), h('span', { className: 'tnum' }, s.shares),
        h('span', { className: 'tnum' }, h(B.Money, { value: s.price * parseFloat(s.shares) })));
    }));
}

screen('w-home', 'Web app', 'Home', WW, WH, function () {
  return Web({ active: 'home', backdrop: 560, title: 'Good morning, Nia', children: h('div', { className: 'wgrid' },
    h('div', { className: 'wcol' },
      Panel(null, null, [
        h('div', { key: 'h', className: 'row-between', style: { alignItems: 'flex-start' } }, h(B.PortfolioHeader, { value: 24087.83, change: 4511.65, changePct: 18.73, period: 'This year', hideable: true }), h(B.SegmentedControl, { label: 'Range', options: ['1M', '6M', '1Y', 'All'], defaultValue: '1Y' })),
        h('div', { key: 'c', style: { margin: '4px 0 20px' } }, LineChart(walk(80, 7, 0.0035, 19500), 694, 170, { tip: '$24,087.83' })),
        h('div', { key: 'b', className: 'btn-row' }, h(B.Button, { icon: 'plus' }, 'Buy'), h(B.Button, { variant: 'secondary', icon: 'arrow-down-left' }, 'Deposit'), h(B.Button, { variant: 'tertiary', icon: 'gift' }, 'Gift'), h(B.Button, { variant: 'tertiary', icon: 'swap' }, 'Rebalance'))
      ]),
      h('div', { className: 'stack' }, SecHead('Your baskets', 'See all'), h('div', { className: 'g3' }, basketCard('chip', { description: null }), basketCard('coffee', { tone: 'accent', description: null }), basketCard('big7', { description: null })))),
    h('div', { className: 'wcol' },
      Panel('Top this season', h('span', { className: 'link' }, 'See all'), h('div', { className: 'list' }, LEADERS.slice(0, 5).map(function (r) { return leader(r, { period: '' }); }))),
      post(0))) });
});

screen('w-explore', 'Web app', 'Baskets', WW, WH, function () {
  return Web({ active: 'baskets', title: 'Baskets', children: h('div', { className: 'stack', style: { gap: 20 } },
    h('div', { className: 'row-between' }, h(B.SegmentedControl, { label: 'Basket type', options: ['Curated', 'Trending', 'Community', 'Yours'], defaultValue: 'Curated' }), h('div', { className: 'btn-row' }, h(B.Button, { variant: 'tertiary', icon: 'grid' }, 'Sort: Best 1Y'), h(B.Button, { icon: 'plus' }, 'Build your own'))),
    h('div', { className: 'g3' }, basketCard('big7', { tone: 'inverse' }), basketCard('chip'), basketCard('ai'), basketCard('rails'), basketCard('coffee', { tone: 'accent' }), basketCard('grid'))) });
});

screen('w-basket', 'Web app', 'Basket', WW, 1180, function () {
  var b = BK.chip;
  var names = { NVDA: 'NVIDIA', TSM: 'Taiwan Semiconductor', AVGO: 'Broadcom', AMD: 'AMD', ASML: 'ASML', INTC: 'Intel' };
  var prices = { NVDA: [182.4, 2.31], TSM: [214.07, -0.84], AVGO: [341.9, 1.12], AMD: [168.2, 0.48], ASML: [978.55, -0.31], INTC: [24.18, 1.9] };
  return Web({ active: 'baskets', height: 1180, backdrop: 600, title: h('div', { className: 'row' }, Back(), h('span', { className: 'small' }, 'Baskets / Curated')), children: h('div', { className: 'wgrid' },
    h('div', { className: 'wcol' },
      h('div', { className: 'stack' }, h('div', { className: 'row' }, Spheres(b.allocation, 44), h('span', { className: 'grow' }), h(B.Tag, { tone: 'accent' }, 'Curated'), h(B.Tag, { icon: 'zap' }, 'Gas-free'), IconBtn('share', 'Share basket'), IconBtn('copy', 'Copy basket')),
        h('h1', { className: 'page-title', style: { fontSize: 48, lineHeight: '52px' } }, b.name), h('p', { className: 'lead', style: { maxWidth: 560 } }, b.desc),
        h('div', { className: 'row', style: { gap: 8 } }, h(B.Avatar, { name: 'Basquet', size: 24 }), h('span', { className: 'small' }, 'Made by @basquet · 2,481 holders · Rebalanced every quarter'))),
      Panel(null, null, [h('div', { key: 'h', className: 'row-between' }, h(B.Delta, { value: 38.2, size: 'lg', period: 'Past 1Y' }), h(B.SegmentedControl, { label: 'Range', options: ['1M', '6M', '1Y'], defaultValue: '1Y' })), h('div', { key: 'c', style: { marginTop: 12 } }, LineChart(walk(90, 5, 0.0045), 694, 220, { tip: 'Today' }))]),
      Panel('What’s inside', h('span', { className: 'small' }, '6 stocks · weights reset every quarter'), [
        h('div', { key: 'a', style: { marginBottom: 12 } }, h(B.AllocationBar, { items: b.allocation, legend: false })),
        h('div', { key: 't', className: 'table' }, b.allocation.map(function (a) {
          return h('div', { key: a.label, className: 'trow', style: { gridTemplateColumns: 'minmax(0, 2.2fr) 1fr 1fr 90px' } }, h('span', { className: 'tname' }, h(B.StockIcon, { ticker: a.label, color: a.color, size: 34 }), h('span', null, h('span', { style: { display: 'block' } }, names[a.label]), h('span', { className: 'list-sub bq-ticker' }, a.label))),
            h('span', { className: 'tnum' }, B.format.usd(prices[a.label][0])), h('span', { className: 'tnum' }, h(B.Delta, { value: prices[a.label][1], size: 'sm' })), h('span', { className: 'tnum' }, h('span', { className: 'pct-pill' }, a.weight + '%')));
        }))])),
    h('div', { className: 'wcol' },
      Panel(null, null, [
        h(B.SegmentedControl, { key: 's', label: 'Order type', block: true, options: ['Buy', 'Sell'], defaultValue: 'Buy' }),
        h('div', { key: 'a', style: { margin: '0 -8px' } }, h(B.AmountInput, { defaultValue: '25', quick: [5, 25, 100], balance: 140.5, label: 'Amount' })),
        h(B.SegmentedControl, { key: 'f', label: 'Frequency', block: true, options: [{ value: 'once', label: 'Once' }, { value: 'w', label: 'Weekly' }, { value: 'm', label: 'Monthly' }], defaultValue: 'once' }),
        h('div', { key: 'p', className: 'glass-2 r-md list', style: { margin: '16px 0' } }, ListRow('wallet', 'Basquet balance', '$140.50 available', h('span', { className: 'link' }, 'Change'), 'bal')),
        h('div', { key: 'b', className: 'stack' }, h(B.Button, { size: 'lg', block: true }, 'Buy for $25'), h(B.Button, { variant: 'secondary', size: 'lg', block: true, icon: 'gift' }, 'Gift this basket')),
        h('p', { key: 'n', className: 'small center', style: { marginTop: 14 } }, 'Gas-free. Not financial advice.')
      ], { style: { display: 'flex', flexDirection: 'column', gap: 4 } }),
      post(0))) });
});

screen('w-portfolio', 'Web app', 'Portfolio', WW, WH, function () {
  var rows = [['chip', 12480.20, 38.2, 52], ['coffee', 6903.40, 12.06, 29], ['big7', 4704.23, 24.6, 19]];
  return Web({ active: 'portfolio', backdrop: 480, title: 'Portfolio', topExtra: h(B.Button, { icon: 'plus' }, 'Buy'), children: h('div', { className: 'wgrid' },
    h('div', { className: 'wcol' },
      Panel(null, null, h('div', { className: 'row-between', style: { alignItems: 'flex-end' } },
        h('div', { className: 'stack-8' }, h('span', { className: 'small' }, 'Total value'), h('div', { className: 'bq-port-value' }, h(B.Money, { value: 24087.83 })), h(B.Delta, { value: 18.73, amount: 4511.65, period: 'This year', pill: true })),
        h('div', { className: 'btn-row' }, h(B.Button, { variant: 'tertiary', icon: 'swap' }, 'Rebalance'), h(B.Button, { variant: 'secondary' }, 'Sell')))),
      Panel('Baskets', h('span', { className: 'small' }, '3 baskets'), h('div', { className: 'table' },
        h('div', { className: 'trow trow--head' }, h('span', null, 'BASKET'), h('span', { className: 'tnum', style: { fontWeight: 600 } }, 'VALUE'), h('span', { className: 'tnum', style: { fontWeight: 600 } }, 'RETURN'), h('span', { className: 'tnum', style: { fontWeight: 600 } }, 'WEIGHT'), h('span', null)),
        rows.map(function (r) {
          var b = BK[r[0]];
          return h('div', { key: r[0], className: 'trow' }, h('span', { className: 'tname' }, Spheres(b.allocation.slice(0, 3), 30), h('span', null, h('span', { style: { display: 'block' } }, b.name), h('span', { className: 'list-sub' }, b.allocation.length + ' stocks'))),
            h('span', { className: 'tnum' }, h(B.Money, { value: r[1] })), h('span', { className: 'tnum' }, h(B.Delta, { value: r[2], size: 'sm', period: b.period })), h('span', { className: 'tnum' }, r[3] + '%'),
            h('span', { style: { textAlign: 'right' } }, h(B.Button, { size: 'sm', variant: 'tertiary' }, 'Manage')));
        }))),
      Panel('Recurring buys', h('span', { className: 'link' }, 'New recurring buy'), h('div', { className: 'list' }, ListRow('repeat', '$25 every Monday · Chip Kings', 'Next buy Nov 10 · 12 buys so far', h(B.Button, { size: 'sm', variant: 'tertiary' }, 'Pause'), 'r1')))),
    h('div', { className: 'wcol' },
      Panel('By stock', null, h(B.AllocationBar, { items: alloc([['NVDA', 24], ['MSFT', 14], ['TSM', 12], ['AAPL', 11], ['AVGO', 9], ['Other', 30]]).map(function (a, i) { return i === 5 ? Object.assign(a, { color: 'other' }) : a; }), legend: true })),
      Panel('Activity', null, h('div', { className: 'list' },
        ListRow('plus', 'Bought Chip Kings', 'Today · $25.00 · Recurring', null, 'a1'),
        ListRow('gift', 'Gift sent to @leowatches', 'Yesterday · $25.00 · Waiting to claim', null, 'a2'),
        ListRow('arrow-down-left', 'Added funds', 'Nov 4 · $100.00 · Apple Pay', null, 'a3'),
        ListRow('swap', 'Rebalanced Coffee & Code', 'Nov 1 · 4 trades · Gas-free', null, 'a4'))))) });
});

screen('w-feed', 'Web app', 'Feed', WW, WH, function () {
  return Web({ active: 'feed', title: 'Feed', children: h('div', { className: 'wgrid' },
    h('div', { className: 'wcol' },
      h(B.SegmentedControl, { label: 'Feed', options: ['Following', 'Everyone', 'Top this week'], defaultValue: 'Following' }),
      h('div', { className: 'glass r-md pad-16 row' }, h(B.Avatar, { name: ME.name, size: 40 }), h('span', { className: 'grow composer-text' }, 'Why did you buy? Share your thesis…'), h(B.Button, { size: 'sm' }, 'Post')),
      post(0), post(1)),
    h('div', { className: 'wcol' },
      Panel('Top this season', h('span', { className: 'link' }, 'See all'), h('div', { className: 'list' }, LEADERS.slice(0, 4).map(function (r) { return leader(r, { period: '' }); }))),
      Panel('Trending baskets', null, h('div', { className: 'list' }, ['ai', 'rails', 'grid'].map(function (k) { var b = BK[k]; return ListRow(Spheres(b.allocation.slice(0, 2), 24), b.name, '@' + b.curator.handle, h(B.Delta, { value: b.returnPct, size: 'sm', period: b.period }), k); }))))) });
});

screen('w-ask', 'Web app', 'Ask', WW, WH, function () {
  return Web({ active: 'ask', title: h('div', { className: 'row' }, h('span', { className: 'bq-ask-avatar', style: { width: 40, height: 40 } }, h(B.Icon, { name: 'sparkle', size: 20 })), h('h1', { className: 'top-title' }, 'Ask')), children: h('div', { className: 'wgrid' },
    h('div', { className: 'wcol', style: { minHeight: 760, position: 'relative' } },
      h(B.AskBubble, { role: 'user' }, 'How is Chip Kings different from Big Tech Seven?'),
      h(B.AskBubble, { role: 'assistant', note: 'Ask can be wrong. Not financial advice.' }, 'Chip Kings holds only chip makers, so it rises and falls with one industry. Big Tech Seven spreads across phones, search, cloud, social and cars.', h('br'), h('br'), 'Over the past year Chip Kings returned 38.20% and Big Tech Seven 24.60%, but Chip Kings swung about twice as hard on the way. Many people hold a broad basket first and add a focused one on top.'),
      h(B.AskBubble, { role: 'user' }, 'Set up $10 a week into Big Tech Seven'),
      h(B.AskBubble, { role: 'assistant' }, 'Here’s the plan: $10 every Monday into Big Tech Seven, from your Basquet balance. Confirm it in the next step.'),
      h('div', { className: 'chips' }, ['What’s inside Big Tech Seven?', 'Show my returns this month', 'Explain tokenized stocks'].map(function (t) { return h('span', { key: t, className: 'prompt' }, t); })),
      h('div', { style: { position: 'absolute', left: 0, right: 0, bottom: 0 } }, h('div', { className: 'glass composer', style: { padding: '10px 10px 10px 22px' } }, h('span', { className: 'composer-text' }, 'Ask about any basket or stock'), h('span', { className: 'send' }, h(B.Icon, { name: 'arrow-up', size: 20 }))))),
    h('div', { className: 'wcol' }, Panel('In this chat', null, h('div', { className: 'stack' }, basketCard('big7', { description: null, tone: 'inverse' }))), h('p', { className: 'small' }, 'Ask explains baskets, stocks and your portfolio. It can’t place trades without you confirming.'))) });
});

screen('w-gift', 'Web app', 'Send a gift', WW, WH, function () {
  return Web({ active: 'gifts', backdrop: 520, title: 'Send a gift', children: h('div', { className: 'wgrid', style: { gridTemplateColumns: 'minmax(0, 1fr) 460px' } },
    Panel(null, null, h('div', { className: 'stack', style: { gap: 20 } },
      h('div', { className: 'stack-8' }, h('span', { className: 'small' }, 'What to gift'), h('div', { className: 'g3' }, [['chip', true], ['big7', false], ['coffee', false]].map(function (p) { var b = BK[p[0]]; return h('div', { key: p[0], className: 'glass-2 r-md pad-16 stack-8' + (p[1] ? ' picked' : '') }, h('div', { className: 'row-between' }, Spheres(b.allocation.slice(0, 3), 28), Radio(p[1])), h('span', { className: 'list-title' }, b.name), h(B.Delta, { value: b.returnPct, size: 'sm', period: b.period })); }))),
      h('div', { className: 'stack-8' }, h('span', { className: 'small' }, 'Amount'), h('div', { className: 'chips' }, [5, 10, 25, 50, 100].map(function (v) { return h('button', { key: v, type: 'button', className: 'bq-chip', 'aria-pressed': v === 25 }, '$' + v); }))),
      h('div', { className: 'g2' }, h(B.TextField, { label: 'To', defaultValue: '@leowatches', hint: 'Email or X handle. New to Basquet? The gift invites them.' }), h(B.TextField, { label: 'From', defaultValue: '@niabuilds' })),
      h(B.TextField, { label: 'Message', defaultValue: 'Happy birthday! Your first basket is on me.' }),
      h('div', { className: 'row-between' }, h('span', { className: 'small' }, 'Paid from your balance. Gas-free.'), h(B.Button, { size: 'lg', icon: 'gift' }, 'Send $25 gift')))),
    h('div', { className: 'wcol' }, h(B.GiftCard, { from: 'niabuilds', to: 'leowatches', amount: 25, basketName: 'Chip Kings', colors: [1, 2, 3], message: 'Happy birthday! Your first basket is on me.', status: 'pending', eyebrow: 'Preview' }),
      Panel('How gifts work', null, h('div', { className: 'list' }, ListRow('send', 'You send it', 'By X handle or email', null, 'g1'), ListRow('mail', 'They claim it', 'One tap. New friends get a wallet.', null, 'g2'), ListRow('pie', 'It’s theirs', 'They can hold, sell or add to it', null, 'g3'))))) });
});

screen('w-create', 'Web app', 'Build a basket', WW, WH, function () {
  var picked = alloc([['NVDA', 30], ['MSFT', 25], ['VRT', 20], ['ANET', 15], ['CEG', 10]]);
  var names = { NVDA: 'NVIDIA', MSFT: 'Microsoft', VRT: 'Vertiv', ANET: 'Arista Networks', CEG: 'Constellation Energy' };
  var results = [['AMD', 'AMD', 168.2, 0.48, 4], ['AVGO', 'Broadcom', 341.9, 1.12, 3], ['SMCI', 'Super Micro Computer', 41.6, -2.4, 6], ['ORCL', 'Oracle', 212.3, 0.9, 5], ['MU', 'Micron', 118.4, 1.6, 2]];
  return Web({ active: 'baskets', title: 'New basket', children: h('div', { className: 'wgrid', style: { gridTemplateColumns: 'minmax(0, 1fr) 440px' } },
    Panel('Add stocks', h('span', { className: 'small' }, '5 of 10 picked'), [
      h('div', { key: 's', style: { marginBottom: 12 } }, h(B.TextField, { 'aria-label': 'Search stocks', defaultValue: 'chips', prefix: h(B.Icon, { name: 'search', size: 18 }) })),
      h('div', { key: 'c', className: 'chips', style: { marginBottom: 12 } }, ['AI', 'Chips', 'Cloud', 'Energy', 'Payments'].map(function (t, i) { return h('button', { key: t, type: 'button', className: 'bq-chip', 'aria-pressed': i === 1 }, t); })),
      h('div', { key: 'l', className: 'stack-8' }, results.map(function (r) { return h(B.StockRow, { key: r[0], card: true, ticker: r[0], name: r[1], color: r[4], price: r[2], change: r[3], trailing: IconBtn('plus', 'Add ' + r[1], { size: 'sm' }) }); }))]),
    Panel(null, null, h('div', { className: 'stack' },
      h(B.TextField, { label: 'Name', defaultValue: 'AI Picks & Shovels' }),
      h(B.TextField, { label: 'Description', defaultValue: 'The chips, clouds and power behind every model.' }),
      h(B.AllocationBar, { items: picked, legend: false }),
      h('div', { className: 'stack-8' }, picked.map(function (it) { return h('div', { key: it.label, className: 'row', style: { minHeight: 44 } }, h(B.StockIcon, { ticker: it.label, color: it.color, size: 32 }), h('span', { className: 'grow list-title', style: { fontSize: 15 } }, names[it.label]), h('span', { className: 'pct-pill' }, it.weight + '%')); })),
      h('div', { className: 'row-between' }, h('span', { className: 'list-title', style: { fontSize: 15 } }, 'Public basket'), Switch(true)),
      h(B.Button, { size: 'lg', block: true }, 'Create basket')))) });
});

/* Base mini app */
var MINI_W = 424, MINI_H = 695;
function Mini(o) {
  return h('div', { className: 'scr scr--mini' },
    o.backdrop ? h('div', { className: 'bd-fill', style: { height: '100%' } }, h(B.Backdrop, { intensity: o.bold ? 'bold' : 'soft' })) : null,
    h('div', { className: 'mini-frame' }, h('div', { className: 'mini-bar' }, o.bar), h('div', { className: 'mini-body' }, o.children)),
    o.dock ? h('div', { className: 'mini-dock' }, o.dock) : null);
}
screen('mini-home', 'Web app', 'Mini app · Home', MINI_W, MINI_H, function () {
  return Mini({ backdrop: 360, bar: [h(B.Logo, { key: 'l', size: 24 }), h(B.Avatar, { key: 'a', name: ME.name, size: 32 })], dock: [h(B.Button, { key: 'd', variant: 'secondary', size: 'lg' }, 'Deposit'), h(B.Button, { key: 'b', size: 'lg' }, 'Buy')], children: [
    h(B.PortfolioHeader, { key: 'p', value: 24087.83, change: 4511.65, changePct: 18.73, period: 'This year' }),
    SecHead('Popular baskets', 'See all'),
    h('div', { key: 'l', className: 'glass r-lg list' }, ['chip', 'big7', 'ai'].map(function (k) { var b = BK[k]; return ListRow(Spheres(b.allocation.slice(0, 2), 26), b.name, b.allocation.length + ' stocks · from $5', h(B.Delta, { value: b.returnPct, size: 'sm', period: b.period }), k); }))
  ] });
});
screen('mini-buy', 'Web app', 'Mini app · Buy', MINI_W, MINI_H, function () {
  var b = BK.chip;
  return Mini({ backdrop: 320, bar: [Back(), h('span', { key: 't', className: 'appbar-mid' }, b.name), IconBtn('share', 'Share')], dock: h(B.Button, { size: 'lg', block: true }, 'Buy for $25'), children: [
    h('div', { key: 'h', className: 'row-between' }, h('div', { className: 'stack-8' }, Spheres(b.allocation, 30), h(B.Delta, { value: 38.2, size: 'lg', period: 'Past 1Y' })), h(B.Tag, { icon: 'zap' }, 'Gas-free')),
    h('div', { key: 'c' }, LineChart(walk(60, 5, 0.006), 392, 150, { tip: 'Today' })),
    h('div', { key: 'a', className: 'stack-8' }, h('span', { className: 'small' }, 'Amount'), h('div', { className: 'chips' }, [5, 25, 100, 250].map(function (v) { return h('button', { key: v, type: 'button', className: 'bq-chip', 'aria-pressed': v === 25 }, '$' + v); }))),
    h('p', { key: 'n', className: 'small' }, 'Spread across 6 stocks by weight. Not financial advice.')
  ] });
});
screen('mini-gift', 'Web app', 'Mini app · Claim', MINI_W, MINI_H, function () {
  return Mini({ backdrop: 695, bold: true, bar: [h(B.Logo, { key: 'l', size: 24 }), IconBtn('x', 'Close', { size: 'sm' })], children: [
    h('div', { key: 't', className: 'stack center', style: { padding: '12px 0 4px' } }, h('p', { className: 'small' }, 'You got a gift'), h('h1', { className: 'big-title' }, '$25 of Chip Kings')),
    h(B.GiftCard, { key: 'g', from: 'niabuilds', amount: 25, basketName: 'Chip Kings', colors: [1, 2, 3], message: 'Happy birthday! Your first basket is on me.', status: 'ready', claimLabel: 'Claim gift' }),
    h('p', { key: 'n', className: 'small center' }, 'Claiming creates your wallet. It’s free.')
  ] });
});
