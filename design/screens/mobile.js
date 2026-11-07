/* Mobile app screens (390 x 844) */
var MW = 390, MH = 844;

function homeScreen() {
  return Phone({ backdrop: 520, tab: 'home', children: [
    AppBar(h(B.Logo, { key: 'l', size: 28 }), null, h('div', { key: 'r', className: 'appbar-end' }, IconBtn('bell', 'Notifications'), h(B.Avatar, { name: ME.name, size: 44 }))),
    h(B.PortfolioHeader, { key: 'ph', value: 24087.83, change: 4511.65, changePct: 18.73, period: 'This year', hideable: true }),
    h(B.ActionRow, { key: 'ar', items: [{ icon: 'plus', label: 'Buy' }, { icon: 'arrow-down-left', label: 'Deposit' }, { icon: 'gift', label: 'Gift' }, { icon: 'swap', label: 'Rebalance' }] }),
    h('div', { key: 'yb', className: 'stack' }, SecHead('Your baskets', 'See all'), h('div', { className: 'hrow' }, basketCard('chip'), basketCard('coffee', { tone: 'accent' }))),
    h('div', { key: 'hd', className: 'stack-8' }, SecHead('Holdings', 'See all'), stockRow(HOLD[0]), stockRow(HOLD[1]))
  ] });
}

screen('m-welcome', 'Mobile app', '01 Welcome', MW, MH, function () {
  return Phone({ backdrop: 844, bold: true, bodyStyle: { height: '100%', paddingBottom: 48 }, children: [
    h('div', { key: 'top', className: 'row', style: { justifyContent: 'center', paddingTop: 12 } }, h(B.Logo, { size: 30 })),
    h('div', { key: 'art', style: { position: 'relative', height: 286, marginTop: 4 } },
      h('div', { style: { position: 'absolute', left: 0, top: 0, width: 232 } }, basketCard('coffee', { tone: 'inverse', description: null, sparkline: null, curator: null })),
      h('div', { style: { position: 'absolute', right: 0, top: 86, width: 236 } }, basketCard('chip', { description: null, sparkline: null, tone: 'accent', tags: null, curator: null }))),
    h('div', { key: 'copy', className: 'stack', style: { marginTop: 'auto' } },
      h('h1', { className: 'page-title' }, 'Baskets of stocks,', h('br'), h('span', { className: 'dim' }, 'from $5.')),
      h('p', { className: 'lead' }, 'Buy curated baskets of tokenized stocks on Base, or build your own. Share them, gift them, copy friends.')),
    h('div', { key: 'form', className: 'stack' },
      h(B.TextField, { label: 'Email', placeholder: 'you@example.com', type: 'email', prefix: Ico('mail', 18) }),
      h(B.Button, { size: 'lg', block: true }, 'Continue with email'),
      h('p', { className: 'small center' }, 'Your wallet is created when you sign in. No seed phrase to write down.'))
  ] });
});

screen('m-code', 'Mobile app', '02 Check your email', MW, MH, function () {
  return Phone({ dock: h(B.Button, { size: 'lg', block: true }, 'Verify'), children: [
    AppBar(Back(), null, null),
    h('div', { key: 't', className: 'stack', style: { marginTop: 8 } }, h('h1', { className: 'big-title' }, 'Check your email'), h('p', { className: 'lead' }, 'We sent a 6-digit code to nia@hey.com.')),
    h('div', { key: 'c', className: 'code' }, ['4', '8', '2', '9', '', ''].map(function (d, i) { return h('div', { key: i, className: 'code-box' + (i === 4 ? ' code-box--on' : '') }, d); })),
    h('p', { key: 'r', className: 'small' }, 'Didn’t get it? Resend in 0:24'),
    h('div', { key: 'n', className: 'glass r-md pad-16 row', style: { marginTop: 12 } }, h('span', { className: 'list-icon' }, Ico('shield', 20)), h('p', { className: 'small grow' }, 'Basquet will never ask for your code. Only type it here.'))
  ] });
});

screen('m-start5', 'Mobile app', '03 Start with $5', MW, MH, function () {
  var picks = [['chip', true], ['big7', false], ['coffee', false]];
  return Phone({ backdrop: 420, dock: [h('div', { key: 'n', className: 'row', style: { justifyContent: 'center', gap: 8 } }, h(B.Tag, { icon: 'zap' }, 'Gas-free'), h('span', { className: 'small' }, 'Pay with Apple Pay or card')), h(B.Button, { key: 'b', size: 'lg', block: true }, 'Buy for $5')], children: [
    AppBar(null, null, h(B.Button, { key: 's', variant: 'ghost', size: 'sm' }, 'Skip')),
    h('div', { key: 't', className: 'stack' }, h('h1', { className: 'page-title' }, 'Start with $5'), h('p', { className: 'lead' }, 'Pick one basket to start. You can buy more, sell or gift it any time.')),
    h('div', { key: 'p', className: 'stack' }, picks.map(function (p) {
      var b = BK[p[0]];
      return h('div', { key: p[0], className: 'glass r-md pad-16 row' + (p[1] ? ' picked' : '') }, Spheres(b.allocation.slice(0, 3), 32),
        h('div', { className: 'grow' }, h('div', { className: 'list-title' }, b.name), h('div', { className: 'list-sub' }, b.allocation.length + ' stocks · ', h(B.Delta, { value: b.returnPct, size: 'sm', period: b.period }))), Radio(p[1]));
    }))
  ] });
});

screen('m-home', 'Mobile app', '04 Home', MW, MH, homeScreen);

screen('m-explore', 'Mobile app', '05 Baskets', MW, MH, function () {
  return Phone({ tab: 'baskets', children: [
    AppBar(h('h1', { key: 't', className: 'page-title' }, 'Baskets'), null, IconBtn('search', 'Search baskets')),
    h(B.SegmentedControl, { key: 's', label: 'Basket type', options: ['Curated', 'Trending', 'Community', 'Yours'], defaultValue: 'Curated' }),
    basketCard('big7', { tone: 'inverse' }),
    h('div', { key: 'b', className: 'glass r-md list' }, ListRow('plus', 'Build your own basket', 'Pick up to 10 stocks and set the weights')),
    basketCard('rails'),
    basketCard('chip')
  ] });
});

screen('m-basket', 'Mobile app', '06 Basket', MW, MH, function () {
  var b = BK.chip;
  return Phone({ backdrop: 460, dock: h('div', { className: 'dock-row' }, h(B.Button, { variant: 'secondary', size: 'lg', icon: 'gift' }, 'Gift'), h(B.Button, { size: 'lg' }, 'Buy')), children: [
    AppBar(Back(), null, h('div', { key: 'r', className: 'appbar-end' }, IconBtn('share', 'Share basket'), IconBtn('more', 'More'))),
    h('div', { key: 'h', className: 'stack' },
      h('div', { className: 'row-between' }, Spheres(b.allocation, 38), h('div', { className: 'row', style: { gap: 6 } }, h(B.Tag, { tone: 'accent' }, 'Curated'), h(B.Tag, { icon: 'zap' }, 'Gas-free'))),
      h('h1', { className: 'page-title' }, b.name), h('p', { className: 'lead' }, b.desc),
      h('div', { className: 'row', style: { gap: 8 } }, h(B.Avatar, { name: 'Basquet', size: 24 }), h('span', { className: 'small' }, 'Made by @basquet · 2,481 holders'))),
    h('div', { key: 'c', className: 'stack' },
      h('div', { className: 'row-between' }, h(B.Delta, { value: 38.2, size: 'lg', period: 'Past 1Y' }), h(B.SegmentedControl, { label: 'Range', options: ['1M', '6M', '1Y'], defaultValue: '1Y' })),
      LineChart(walk(64, 5, 0.006), 358, 150, { tip: 'Today' })),
    h('div', { key: 'a', className: 'glass r-lg pad' }, h('div', { className: 'panel-head' }, h('span', { className: 'panel-title' }, 'What’s inside'), h('span', { className: 'small' }, '6 stocks')), h(B.AllocationBar, { items: b.allocation, legend: true }))
  ] });
});

screen('m-buy', 'Mobile app', '07 Buy', MW, MH, function () {
  return Phone({ dock: h(B.Button, { size: 'lg', block: true }, 'Buy $25 every week'), children: [
    AppBar(Back(), 'Buy Chip Kings', null),
    h(B.AmountInput, { key: 'a', defaultValue: '25', quick: [5, 25, 100, 250], balance: 140.5, label: 'Amount', note: 'Gas-free. Spread across 6 stocks by weight.' }),
    h(B.SegmentedControl, { key: 's', label: 'Frequency', block: true, options: [{ value: 'once', label: 'One time' }, { value: 'weekly', label: 'Weekly' }, { value: 'monthly', label: 'Monthly' }], defaultValue: 'weekly' }),
    h('p', { key: 'n', className: 'small center' }, 'Next buy Monday, Nov 10. Pause or cancel any time.'),
    h('div', { key: 'p', className: 'glass r-md list' }, ListRow('wallet', 'Basquet balance', '$140.50 available', h('span', { className: 'radio radio--on' }, h(B.Icon, { name: 'check', size: 14, strokeWidth: 2.2 })), 'bal'), ListRow(AppleLogo(18), 'Apple Pay', 'Top up as you buy', Radio(false), 'ap'))
  ] });
});

screen('m-bought', 'Mobile app', '08 Bought', MW, MH, function () {
  return Phone({ backdrop: 600, bold: true, dock: [h(B.Button, { key: 'x', size: 'lg', block: true }, XIcon(16), 'Share to X'), h(B.Button, { key: 'd', variant: 'ghost', size: 'lg', block: true }, 'Done')], children: [
    AppBar(null, null, IconBtn('x', 'Close')),
    h('div', { key: 'ok', className: 'stack', style: { alignItems: 'center', textAlign: 'center', marginTop: 12 } }, h('span', { className: 'check-big' }, h(B.Icon, { name: 'check', size: 32, strokeWidth: 2 })), h('h1', { className: 'big-title' }, 'You own Chip Kings'), h('p', { className: 'lead' }, '$25.00 bought across 6 stocks. Your next $25 goes in Monday.')),
    h('div', { key: 'sc', className: 'share-mini' }, h('div', { className: 'share-mini-top' }, h('span', null, 'Chip Kings'), h(B.Logo, { size: 18 })), h('div', { className: 'share-mini-ret' }, '↑ 38.20%'), h('div', { className: 'share-mini-top' }, h('span', null, '@niabuilds · 1Y return'), h('span', null, 'basquet.app'))),
    h('div', { key: 'w', className: 'glass r-md list' }, ListRow('send', 'Say why you bought', 'Post your thesis to the feed'))
  ] });
});

screen('m-create', 'Mobile app', '09 Build a basket', MW, MH, function () {
  var items = alloc([['NVDA', 30], ['MSFT', 25], ['VRT', 20], ['ANET', 15], ['CEG', 10]]);
  var names = { NVDA: 'NVIDIA', MSFT: 'Microsoft', VRT: 'Vertiv', ANET: 'Arista Networks', CEG: 'Constellation Energy' };
  return Phone({ dock: h(B.Button, { size: 'lg', block: true }, 'Create basket'), tight: true, children: [
    AppBar(Back(), 'New basket', null),
    h(B.TextField, { key: 'n', label: 'Name', defaultValue: 'AI Picks & Shovels' }),
    h('div', { key: 'a', className: 'glass r-lg pad stack' }, h('div', { className: 'row-between' }, h('span', { className: 'panel-title' }, '5 stocks'), h('span', { className: 'small' }, '100% allocated')), h(B.AllocationBar, { items: items, legend: false })),
    h('div', { key: 'l', className: 'stack-8' }, items.map(function (it) { return h(B.StockRow, { key: it.label, card: true, ticker: it.label, name: names[it.label], color: it.color, trailing: h('span', { className: 'pct-pill' }, it.weight + '%') }); })),
    h(B.Button, { key: 'add', variant: 'tertiary', icon: 'plus', block: true }, 'Add a stock'),
    h('div', { key: 'p', className: 'glass r-md list' }, ListRow('globe', 'Public', 'Anyone can see and copy it', Switch(true)))
  ] });
});

screen('m-gift', 'Mobile app', '10 Send a gift', MW, MH, function () {
  return Phone({ dock: h(B.Button, { size: 'lg', block: true, icon: 'gift' }, 'Send $25 gift'), tight: true, children: [
    AppBar(Back(), 'Send a gift', null),
    h(B.GiftCard, { key: 'g', from: 'niabuilds', to: 'leowatches', amount: 25, basketName: 'Chip Kings', colors: [1, 2, 3], message: 'Happy birthday! Your first basket is on me.', status: 'pending', eyebrow: 'Preview' }),
    h('div', { key: 'amt', className: 'stack-8' }, h('span', { className: 'small' }, 'Amount'), h('div', { className: 'chips' }, [10, 25, 50, 100].map(function (v) { return h('button', { key: v, type: 'button', className: 'bq-chip', 'aria-pressed': v === 25 }, '$' + v); }))),
    h(B.TextField, { key: 'to', label: 'To', defaultValue: '@leowatches', hint: 'Email or X handle. New to Basquet? The gift invites them.' }),
    h(B.TextField, { key: 'm', label: 'Message', defaultValue: 'Happy birthday! Your first basket is on me.' })
  ] });
});

screen('m-claim', 'Mobile app', '11 Claim a gift', MW, MH, function () {
  var b = BK.chip;
  return Phone({ backdrop: 700, bold: true, children: [
    AppBar(null, null, IconBtn('x', 'Close')),
    h('div', { key: 't', className: 'stack center' }, h('p', { className: 'small' }, 'Hey Leo, you got a gift'), h('h1', { className: 'big-title' }, '$25 of Chip Kings')),
    h(B.GiftCard, { key: 'g', from: 'niabuilds', amount: 25, basketName: 'Chip Kings', colors: [1, 2, 3], message: 'Happy birthday! Your first basket is on me.', status: 'ready', claimLabel: 'Claim gift' }),
    h('div', { key: 'w', className: 'glass r-lg pad stack' }, h('div', { className: 'row' }, Spheres(b.allocation.slice(0, 4), 30), h('span', { className: 'grow' }), h(B.Delta, { value: b.returnPct, size: 'sm', period: '1Y' })), h('p', { className: 'small' }, b.desc), h('p', { className: 'small' }, 'Claiming creates your wallet. It’s free, and you can sell any time.'))
  ] });
});

screen('m-feed', 'Mobile app', '12 Feed', MW, MH, function () {
  return Phone({ tab: 'feed', tight: true, children: [
    AppBar(h('h1', { key: 't', className: 'page-title' }, 'Feed'), null, h(B.Button, { key: 'p', size: 'sm', icon: 'plus' }, 'Post')),
    h(B.SegmentedControl, { key: 's', label: 'Feed', options: ['Following', 'Everyone', 'Top this week'], defaultValue: 'Following' }),
    post(0), post(1), post(2)
  ] });
});

screen('m-leaders', 'Mobile app', '13 Leaderboard', MW, MH, function () {
  return Phone({ backdrop: 380, tight: true, children: [
    AppBar(Back(), 'Leaderboard', IconBtn('share', 'Share')),
    h('div', { key: 's', className: 'glass season' }, h('span', { className: 'season-icon' }, h(B.Icon, { name: 'trophy', size: 22 })), h('div', { className: 'grow' }, h('div', { className: 'list-title' }, 'Stocks Maxxing season'), h('div', { className: 'list-sub' }, 'Ends Dec 5 · Best basket return wins'))),
    h(B.SegmentedControl, { key: 'r', label: 'Period', block: true, options: ['This week', 'Season', 'All time'], defaultValue: 'Season' }),
    h('div', { key: 'l', className: 'list' }, LEADERS.map(function (r) { return leader(r); })),
    leader({ rank: 128, name: 'Nia Okafor', handle: 'niabuilds', basketName: 'Chip Kings', returnPct: 18.7 }, { you: true })
  ] });
});

screen('m-ask', 'Mobile app', '14 Ask', MW, MH, function () {
  return h('div', { className: 'scr scr--phone' }, h(StatusBar),
    h('div', { className: 'ph' }, h('div', { className: 'ph-body' },
      AppBar(h('div', { key: 't', className: 'row', style: { gap: 10 } }, h('span', { className: 'bq-ask-avatar' }, h(B.Icon, { name: 'sparkle', size: 18 })), h('span', { className: 'sec-title' }, 'Ask')), null, IconBtn('plus', 'New chat')),
      h(B.AskBubble, { key: 'u', role: 'user' }, 'Is Chip Kings too risky for a first basket?'),
      h(B.AskBubble, { key: 'a', role: 'assistant', note: 'Ask can be wrong. Not financial advice.' }, 'It moves more than the market. Over the past year it swung about twice as much as Big Tech Seven, because all six stocks ride the same chip cycle.', h('br'), h('br'), 'If that feels like a lot, two things help: start small with $5 to $25, and buy weekly so you average out the swings.'),
      h('div', { key: 'c', className: 'chips' }, ['Compare with Big Tech Seven', 'What’s inside?', 'Set up $10 weekly'].map(function (t) { return h('span', { key: t, className: 'prompt' }, t); })))),
    h('div', { style: { position: 'absolute', left: 16, right: 16, bottom: 118, zIndex: 20 } }, h('div', { className: 'glass composer' }, h('span', { className: 'composer-text' }, 'Ask about any basket or stock'), h('span', { className: 'send' }, h(B.Icon, { name: 'arrow-up', size: 20 })))),
    h('div', { className: 'tb-wrap' }, h(B.TabBar, { defaultActive: 'ask' })), h('div', { className: 'hi' }));
});

screen('m-portfolio', 'Mobile app', '15 Portfolio', MW, MH, function () {
  var rows = [['chip', 12480.20, 38.2], ['coffee', 6903.40, 12.06], ['big7', 4704.23, 24.6]];
  return Phone({ backdrop: 360, tab: 'portfolio', tight: true, children: [
    AppBar(h('h1', { key: 't', className: 'page-title' }, 'Portfolio'), null, IconBtn('sliders', 'Rebalance')),
    h('div', { key: 'v', className: 'stack-8' }, h('span', { className: 'small' }, 'Total value'), h('div', { className: 'bq-port-value' }, h(B.Money, { value: 24087.83 })), h(B.Delta, { value: 18.73, amount: 4511.65, period: 'This year', pill: true })),
    h('div', { key: 'a', className: 'glass r-lg pad' }, h(B.AllocationBar, { items: [{ label: 'Chip Kings', weight: 52, color: 1 }, { label: 'Coffee & Code', weight: 29, color: 2 }, { label: 'Big Tech Seven', weight: 19, color: 3 }], legend: true })),
    h('div', { key: 'b', className: 'glass r-lg list' }, rows.map(function (r) {
      var b = BK[r[0]];
      return ListRow(Spheres(b.allocation.slice(0, 2), 26), b.name, b.allocation.length + ' stocks', h('div', { style: { textAlign: 'right' } }, h('div', { className: 'list-title' }, h(B.Money, { value: r[1] })), h(B.Delta, { value: r[2], size: 'sm' })), r[0]);
    })),
    h('div', { key: 'r', className: 'glass r-md list' }, ListRow('repeat', '$25 every Monday', 'Chip Kings · Next buy Nov 10'))
  ] });
});

screen('m-deposit', 'Mobile app', '16 Add funds', MW, MH, function () {
  return Phone({ dock: h(B.Button, { size: 'lg', block: true }, AppleLogo(18), 'Add $100 with Apple Pay'), children: [
    AppBar(Back(), 'Add funds', null),
    h(B.AmountInput, { key: 'a', defaultValue: '100', quick: [25, 100, 250, 500], label: 'Amount', note: 'Arrives instantly as USDC on Base.' }),
    h('div', { key: 'm', className: 'glass r-md list' },
      ListRow(AppleLogo(18), 'Apple Pay', 'Instant · No fee from Basquet', h('span', { className: 'radio radio--on' }, h(B.Icon, { name: 'check', size: 14, strokeWidth: 2.2 })), 'ap'),
      ListRow('card', 'Debit card', 'Visa or Mastercard', Radio(false), 'card'),
      ListRow('wallet', 'USDC on Base', 'Send from any wallet', Radio(false), 'usdc'))
  ] });
});

screen('m-profile', 'Mobile app', '17 Profile', MW, MH, function () {
  return Phone({ backdrop: 380, children: [
    AppBar(Back(), null, IconBtn('share', 'Share profile')),
    h('div', { key: 'h', className: 'profile-head' }, h(B.Avatar, { name: ME.name, size: 76 }), h('h1', { className: 'big-title' }, ME.name), h('span', { className: 'x-badge' }, XIcon(13), '@niabuilds'), h('p', { className: 'small' }, '3 baskets · 128th this season · Joined Nov 2026')),
    h('div', { key: 'k', className: 'glass r-lg pad kv' }, h('div', null, h('div', { className: 'kv-k' }, 'Baskets'), h('div', { className: 'kv-v' }, '3')), h('div', null, h('div', { className: 'kv-k' }, 'Copied by'), h('div', { className: 'kv-v' }, '41')), h('div', null, h('div', { className: 'kv-k' }, 'Gifts sent'), h('div', { className: 'kv-v' }, '6'))),
    h('div', { key: 'l', className: 'glass r-lg list' },
      ListRow(XIcon(16), 'X account', 'Connected as @niabuilds', h('span', { className: 'small' }, 'On'), 'x'),
      ListRow('bell', 'Notifications', 'Buys, gifts and big moves', Switch(true), 'n'),
      ListRow('repeat', 'Recurring buys', '1 active', undefined, 'r'),
      ListRow('book', 'Learn', 'Short guides to baskets and tokenized stocks', undefined, 'learn'),
      ListRow('log-out', 'Sign out', null, null, 'out'))
  ] });
});
