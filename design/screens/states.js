/* Success and error screens, modals, toasts, and the component states sheet */
XTRA['alert'] = ['M10.3 4.6a2 2 0 0 1 3.4 0l7.6 13a2 2 0 0 1-1.7 3H4.4a2 2 0 0 1-1.7-3z', 'M12 9.5V14', 'M12 17.2v.01'];
XTRA['wifi-off'] = ['M3 3l18 18', 'M8.5 16.4a5 5 0 0 1 7 0', 'M5 12.9a10 10 0 0 1 4.2-2.4', 'M14.8 10.5a10 10 0 0 1 4.2 2.4', 'M2 9.3a15 15 0 0 1 4-2.5', 'M10.5 5.6A15 15 0 0 1 22 9.3', 'M12 20h.01'];
function baseOf(id) { return window.BQ_SCREENS.filter(function (s) { return s.id === id; })[0].render(); }
function Status(kind, icon, lg) { return h('span', { className: 'status status--' + kind + (lg ? ' status--lg' : '') }, Ico(icon, lg ? 38 : kind === 'ok' ? 32 : 30)); }
function ErrRows(rows) { return h('div', { className: 'err-box' }, rows.map(function (r, i) { return h('div', { key: i, className: 'err-row' }, h('span', null, r[0]), h('span', { className: r[2] ? 'neg' : null }, r[1])); })); }
function Over(w, ht, baseId, kids) { return h('div', { className: 'ovl', style: { width: w, height: ht } }, baseOf(baseId), h('div', { className: 'scrim' }), kids); }
function Notice(kind, title, sub) {
  return h('div', { className: 'toast' + (kind === 'err' ? ' toast--err' : '') }, h('span', { className: 'toast-icon status--' + kind }, Ico(kind === 'ok' ? 'check' : 'alert', 18)),
    h('div', { className: 'grow' }, h('div', { className: 'toast-title' }, title), sub ? h('div', { className: 'toast-sub' }, sub) : null),
    h('span', { className: 'chev' }, Ico('x', 16)));
}

/* ---------- mobile ---------- */
screen('m-gift-sent', 'Mobile app', '18 Gift sent', MW, MH, function () {
  return Phone({ backdrop: 1, bold: true, dock: [h(B.Button, { key: 's', size: 'lg', block: true, icon: 'share' }, 'Share gift link'), h(B.Button, { key: 'd', variant: 'ghost', size: 'lg', block: true }, 'Done')], children: [
    AppBar(null, null, IconBtn('x', 'Close')),
    h('div', { key: 'ok', className: 'stack', style: { alignItems: 'center', textAlign: 'center', marginTop: 8 } }, Status('ok', 'check'), h('h1', { className: 'big-title' }, 'Gift sent to @leowatches'), h('p', { className: 'lead' }, 'We’ll let you know when Leo claims it. If it isn’t claimed in 30 days, the $25 comes back to you.')),
    h(B.GiftCard, { key: 'g', from: 'niabuilds', to: 'leowatches', amount: 25, basketName: 'Chip Kings', colors: [1, 2, 3], message: 'Happy birthday! Your first basket is on me.', status: 'pending' })
  ] });
});
screen('m-funds-added', 'Mobile app', '19 Funds added (sheet)', MW, MH, function () {
  return Over(MW, MH, 'm-home', h('div', { className: 'sheet' }, h('span', { className: 'sheet-handle' }), Status('ok', 'check'),
    h('h2', { className: 'status-title' }, '$100 added'), h('p', { className: 'status-text' }, 'Your balance is now $240.50. It’s ready to buy any basket.'),
    h('div', { className: 'receipt' }, h('div', { className: 'receipt-row' }, h('span', null, 'Paid with'), h('span', null, 'Apple Pay')), h('div', { className: 'receipt-row' }, h('span', null, 'Fee'), h('span', null, '$0.00'))),
    h('div', { className: 'sheet-actions' }, h(B.Button, { size: 'lg', block: true }, 'Buy a basket'), h(B.Button, { size: 'lg', block: true, variant: 'ghost' }, 'Done'))));
});
screen('m-low-balance', 'Mobile app', '20 Not enough balance', MW, MH, function () {
  return Phone({ dock: [h(B.Button, { key: 'a', size: 'lg', block: true, icon: 'plus' }, 'Add $110 to buy'), h(B.Button, { key: 'b', size: 'lg', block: true, disabled: true }, 'Buy for $250')], children: [
    AppBar(Back(), 'Buy Chip Kings', null),
    h(B.AmountInput, { key: 'a', defaultValue: '250', quick: [5, 25, 100, 250], balance: 140.5, label: 'Amount' }),
    h(B.SegmentedControl, { key: 's', label: 'Frequency', block: true, options: [{ value: 'once', label: 'One time' }, { value: 'weekly', label: 'Weekly' }, { value: 'monthly', label: 'Monthly' }], defaultValue: 'once' }),
    h('div', { key: 'p', className: 'glass r-md list' }, ListRow('wallet', 'Basquet balance', '$140.50 available', h('span', { className: 'radio radio--on' }, h(B.Icon, { name: 'check', size: 14, strokeWidth: 2.2 })), 'bal'))
  ] });
});
screen('m-pay-failed', 'Mobile app', '21 Payment failed (sheet)', MW, MH, function () {
  return Over(MW, MH, 'm-deposit', h('div', { className: 'sheet sheet--err' }, h('span', { className: 'err-bar' }), h('span', { className: 'sheet-handle' }), Status('err', 'x', true),
    h('span', { className: 'err-kicker' }, 'Payment failed'),
    h('h2', { className: 'err-title' }, 'Apple Pay didn’t go through'), h('p', { className: 'status-text' }, 'Your bank declined the payment. Nothing was charged.'),
    ErrRows([['Amount', '$100.00'], ['Reason', 'Declined by bank', 1], ['Charged', '$0.00']]),
    h('div', { className: 'sheet-actions' }, h(B.Button, { size: 'lg', block: true }, 'Try again'), h(B.Button, { size: 'lg', block: true, variant: 'secondary', icon: 'card' }, 'Use a debit card'), h(B.Button, { size: 'lg', block: true, variant: 'ghost' }, 'Cancel'))));
});
screen('m-offline', 'Mobile app', '22 You’re offline', MW, MH, function () {
  return Phone({ dock: h(B.Button, { size: 'lg', block: true, icon: 'repeat' }, 'Try again'), bodyStyle: { height: '100%' }, children: [
    AppBar(h(B.Logo, { key: 'l', size: 28 }), null, null),
    h('div', { key: 'e', className: 'empty', style: { flex: 1, paddingBottom: 120 } }, Status('warn', 'wifi-off'), h('h1', { className: 'status-title' }, 'You’re offline'), h('p', { className: 'status-text' }, 'Your baskets are safe. We’ll refresh prices as soon as you’re back online.'))
  ] });
});
screen('m-gift-claimed', 'Mobile app', '23 Gift already claimed', MW, MH, function () {
  return Phone({ backdrop: 1, dock: [h(B.Button, { key: 'e', size: 'lg', block: true }, 'Explore baskets'), h(B.Button, { key: 'h', variant: 'ghost', size: 'lg', block: true }, 'Get help')], bodyStyle: { height: '100%' }, children: [
    AppBar(null, null, IconBtn('x', 'Close')),
    h('div', { key: 'e', className: 'empty', style: { flex: 1, paddingBottom: 170 } }, Status('warn', 'gift'), h('h1', { className: 'status-title' }, 'This gift was already claimed'), h('p', { className: 'status-text' }, 'Each gift link works once. Ask @niabuilds to send a new one, or start your own basket from $5.'))
  ] });
});

/* ---------- web ---------- */
screen('w-modal-bought', 'Web app', 'Modal · Bought', WW, WH, function () {
  return Over(WW, WH, 'w-home', h('div', { className: 'dialog' }, h('span', { className: 'dialog-close' }, IconBtn('x', 'Close', { size: 'sm' })), Status('ok', 'check'),
    h('h2', { className: 'status-title' }, 'You own Chip Kings'), h('p', { className: 'status-text' }, '$25.00 bought across 6 stocks. Your next $25 goes in Monday.'),
    h('div', { className: 'receipt' }, h('div', { className: 'receipt-row' }, h('span', null, 'Amount'), h('span', null, '$25.00')), h('div', { className: 'receipt-row' }, h('span', null, 'Repeats'), h('span', null, 'Every Monday')), h('div', { className: 'receipt-row' }, h('span', null, 'Network fee'), h('span', null, '$0.00 · Gas-free'))),
    h('div', { className: 'dialog-actions' }, h(B.Button, { size: 'lg', variant: 'secondary' }, XIcon(16), 'Share to X'), h(B.Button, { size: 'lg' }, 'Done'))));
});
screen('w-modal-failed', 'Web app', 'Modal · Order failed', WW, 1180, function () {
  return Over(WW, 1180, 'w-basket', h('div', { className: 'dialog dialog--err' }, h('span', { className: 'err-bar' }), h('span', { className: 'dialog-close' }, IconBtn('x', 'Close', { size: 'sm' })), Status('err', 'alert', true),
    h('span', { className: 'err-kicker' }, 'Order stopped'),
    h('h2', { className: 'err-title' }, 'Your order didn’t go through'), h('p', { className: 'status-text' }, 'Prices moved more than your 2% limit while you were buying, so we stopped it. Nothing was charged.'),
    ErrRows([['You tried', '$25.00 of Chip Kings'], ['Price moved', '+2.4%', 1], ['Your limit', '2.0%'], ['Charged', '$0.00']]),
    h('div', { className: 'dialog-actions' }, h(B.Button, { size: 'lg', variant: 'tertiary' }, 'Cancel'), h(B.Button, { size: 'lg' }, 'Try at today’s price'))));
});
screen('w-toasts', 'Web app', 'Toasts', WW, WH, function () {
  return h('div', { className: 'ovl', style: { width: WW, height: WH } }, baseOf('w-portfolio'),
    h('div', { className: 'toast-stack' }, Notice('ok', 'Bought $25 of Chip Kings', 'Spread across 6 stocks. Gas-free.'), Notice('ok', 'Gift sent to @leowatches', 'We’ll tell you when it’s claimed.'), Notice('err', 'Couldn’t rebalance Coffee & Code', 'Markets are moving fast. Try again in a minute.')));
});
screen('w-error', 'Web app', 'Error · Couldn’t load', WW, WH, function () {
  return Web({ active: 'portfolio', title: 'Portfolio', children: h('section', { className: 'glass panel panel--err empty', style: { height: 720 } }, Status('err', 'alert', true), h('span', { className: 'err-kicker' }, 'Error 503'),
    h('h2', { className: 'err-title' }, 'We couldn’t load your portfolio'), h('p', { className: 'status-text' }, 'Your money is safe. This is on our side, and we’re on it.'),
    h('div', { className: 'btn-row', style: { marginTop: 8 } }, h(B.Button, { variant: 'tertiary' }, 'Check status'), h(B.Button, { icon: 'repeat' }, 'Try again'))) });
});

/* ---------- states sheet ---------- */
function Grid(cols, head, rows) {
  var tpl = { gridTemplateColumns: '160px repeat(' + cols + ', minmax(0, 1fr))' };
  return h('div', { className: 'st-grid' },
    h('div', { className: 'st-row st-head', style: tpl }, [''].concat(head).map(function (t, i) { return h('div', { key: i, className: 'st-cell' }, h('span', { className: 'st-label' }, t.toUpperCase())); })),
    rows.map(function (r, i) { return h('div', { key: i, className: 'st-row', style: tpl }, h('div', { className: 'st-cell' }, h('span', { className: 'list-title', style: { fontSize: 14 } }, r[0])), r[1].map(function (c, j) { return h('div', { key: j, className: 'st-cell' }, c); })); }));
}
function Btn(v, cls, extra) { return h(B.Button, Object.assign({ variant: v, className: cls || undefined }, extra || {}), v === 'danger' ? 'Sell all' : v === 'secondary' ? 'Sell' : v === 'primary' ? 'Buy' : v === 'ghost' ? 'Learn more' : 'Copy'); }
function Seg(label, cls, on) { return h('button', { type: 'button', className: 'bq-seg-opt' + (cls ? ' ' + cls : ''), 'aria-checked': !!on, role: 'radio' }, label); }
function Chip(label, cls, on) { return h('button', { type: 'button', className: 'bq-chip' + (cls ? ' ' + cls : ''), 'aria-pressed': !!on }, label); }
function Tab(cls, on) { return h('button', { type: 'button', className: 'bq-tab' + (cls ? ' ' + cls : ''), 'aria-current': on ? 'page' : undefined }, h(B.Icon, { name: 'basket', size: 22 })); }
function Nav(cls, on) { return h('div', { className: 'nav-item' + (cls ? ' ' + cls : '') + (on ? ' nav-item--on' : ''), style: { width: 190 } }, h(B.Icon, { name: 'basket', size: 20 }), 'Baskets'); }
screen('states', 'States', 'States · Components', 1440, 2900, function () {
  var types = ['primary', 'secondary', 'tertiary', 'ghost', 'danger'];
  return h('div', { className: 'scr states', style: { height: 'auto' } },
    h('h1', { className: 'states-h' }, 'Interaction states'), h('p', { className: 'states-sub' }, 'Every control in default, hover, pressed, keyboard focus and disabled. Hover lifts glass one step (glass-2 to glass-3) and lime to lime-strong; focus is a 2px gap and a 2px lime ring.'),
    h('div', { className: 'st-group' }, h('h2', { className: 'st-title' }, 'Buttons'), Grid(6, ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Loading'], types.map(function (t) {
      return [t.charAt(0).toUpperCase() + t.slice(1), [Btn(t), Btn(t, 'is-hover'), Btn(t, 'is-pressed'), Btn(t, 'is-focus'), Btn(t, null, { disabled: true }), Btn(t, null, { loading: true })]];
    }).concat([['Icon button', [IconBtn('share', 'Share'), IconBtn('share', 'Share', { className: 'is-hover' }), IconBtn('share', 'Share', { className: 'is-pressed' }), IconBtn('share', 'Share', { className: 'is-focus' }), IconBtn('share', 'Share', { disabled: true }), h('span')]]]))),
    h('div', { className: 'st-group' }, h('h2', { className: 'st-title' }, 'Selection'), Grid(4, ['Default', 'Hover', 'Selected', 'Focus'], [
      ['Range pill', [Seg('6M'), Seg('6M', 'is-hover'), Seg('6M', null, true), Seg('6M', 'is-focus')]],
      ['Amount chip', [Chip('$25'), Chip('$25', 'is-hover'), Chip('$25', null, true), Chip('$25', 'is-focus')]],
      ['Tab bar tab', [Tab(), Tab('is-hover'), Tab(null, true), Tab('is-focus')]],
      ['Sidebar item', [Nav(), Nav('is-hover'), Nav(null, true), Nav('is-focus')]],
      ['Reaction', [h('button', { type: 'button', className: 'bq-react' }, '🔥 24'), h('button', { type: 'button', className: 'bq-react is-hover' }, '🔥 24'), h('button', { type: 'button', className: 'bq-react', 'aria-pressed': true }, '🔥 25'), h('button', { type: 'button', className: 'bq-react is-focus', style: { boxShadow: 'var(--focus-ring)' } }, '🔥 24')]]
    ])),
    h('div', { className: 'st-group' }, h('h2', { className: 'st-title' }, 'Inputs'), Grid(4, ['Default', 'Focus', 'Error', 'Disabled'], [
      ['Text field', [h(B.TextField, { label: 'To', placeholder: 'Email or X handle' }), h('div', { className: 'is-focus' }, h(B.TextField, { label: 'To', defaultValue: '@leow' })), h(B.TextField, { label: 'To', defaultValue: '@leo', error: 'No Basquet or X account with that name.' }), h(B.TextField, { label: 'To', defaultValue: '@leowatches', disabled: true })]]
    ])),
    h('div', { className: 'st-group' }, h('h2', { className: 'st-title' }, 'Cards and rows'), Grid(2, ['Default', 'Hover'], [
      ['Stock row', [h('div', { style: { width: 420 } }, stockRow(HOLD[0])), h('div', { className: 'is-hover', style: { width: 420 } }, stockRow(HOLD[0]))]],
      ['Menu item', [h('div', { className: 'bq-menu', style: { position: 'static' } }, h('button', { className: 'bq-menu-item' }, 'Report post'), h('button', { className: 'bq-menu-item bq-menu-item--danger' }, 'Block @niabuilds')), h('div', { className: 'bq-menu', style: { position: 'static' } }, h('button', { className: 'bq-menu-item is-hover' }, 'Report post'), h('button', { className: 'bq-menu-item bq-menu-item--danger' }, 'Block @niabuilds'))]],
      ['Basket card', [h('div', { style: { width: 300 } }, basketCard('chip', { description: null })), h('div', { className: 'is-hover', style: { width: 300 } }, basketCard('chip', { description: null }))]]
    ])),
    h('div', { className: 'st-group' }, h('h2', { className: 'st-title' }, 'Feedback'), h('div', { className: 'row', style: { gap: 16, alignItems: 'flex-start' } }, Notice('ok', 'Bought $25 of Chip Kings', 'Spread across 6 stocks. Gas-free.'), Notice('err', 'Couldn’t send gift', 'Check your connection and try again.'))));
});
