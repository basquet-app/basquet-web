/* System pages (404, 500, maintenance, region, sign in), empty states and confirm/processing modals */
XTRA['wrench'] = ['M14.7 6.3a4 4 0 0 0 5 5L21 12.6a6 6 0 0 1-7.6 1.6L6.6 21a2.1 2.1 0 0 1-3-3l6.8-6.8A6 6 0 0 1 12 3.6z'];
XTRA['lock'] = ['M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z', 'M8 11V8a4 4 0 0 1 8 0v3'];

function SysNav() {
  return h('header', { className: 'lp-nav' }, h(B.Logo, { size: 32 }),
    h('nav', { className: 'lp-links' }, ['Baskets', 'How it works', 'Gifting', 'Leaderboard'].map(function (l) { return h('span', { key: l }, l); })),
    h('div', { className: 'lp-nav-cta' }, h(B.Button, { variant: 'tertiary' }, 'Sign in'), h(B.Button, null, 'Get the app')));
}
function Sys(ht, kids, opts) {
  opts = opts || {};
  return h('div', { className: 'sys', style: { height: ht } },
    h('div', { className: 'lp-bd', style: { top: 0, height: '100%' } }, h(B.Backdrop, { intensity: opts.bold ? 'bold' : 'soft' })),
    h('div', { className: 'wrap' }, SysNav(), h('div', { className: 'sys-body', style: { paddingTop: opts.top || 72 } }, kids)),
    h('div', { className: 'sys-foot' }, h('span', null, '© 2026 Basquet'), h('span', null, 'status.basquet.app'), h('span', null, 'help@basquet.app')));
}
function Zero() {
  return h('span', { className: 'sys-zero' },
    h('span', { className: 'sys-ball', style: { width: 46, height: 46, right: -58, bottom: -30, background: 'var(--lime)' } }),
    h('span', { className: 'sys-ball', style: { width: 32, height: 32, right: -94, bottom: -30, background: 'var(--paper)' } }),
    h('span', { className: 'sys-ball glass', style: { width: 22, height: 22, right: -122, bottom: -30 } }));
}
function Btns(kids) { return h('div', { className: 'btn-row', style: { marginTop: 12, justifyContent: 'center' } }, kids); }
function Steps(list) {
  return h('div', { className: 'psteps' }, list.map(function (s, i) {
    return h('div', { key: i, className: 'pstep pstep--' + s[1] }, h('span', { className: 'pstep-dot' }, s[1] === 'done' ? h(B.Icon, { name: 'check', size: 14, strokeWidth: 2.4 }) : null), s[0]);
  }));
}

/* ---------- web system pages ---------- */
screen('w-404', 'Web app', '404 · Page not found', WW, 1240, function () {
  return Sys(1240, [
    h('div', { key: 'c', className: 'sys-code' }, '4', Zero(), h('span', { style: { marginLeft: 120 } }, '4')),
    h('h1', { key: 't', className: 'sys-title', style: { marginTop: 24 } }, 'This basket is empty'),
    h('p', { key: 'p', className: 'sys-text' }, 'The page you’re after was moved, sold, or never existed. Here’s where the good stuff is.'),
    Btns([h(B.Button, { key: 'h', size: 'lg', icon: 'home' }, 'Back to home'), h(B.Button, { key: 'e', size: 'lg', variant: 'tertiary', icon: 'search' }, 'Explore baskets')]),
    h('div', { key: 'k', className: 'sys-kicker', style: { marginTop: 56 } }, 'Popular this week'),
    h('div', { key: 'g', className: 'sys-cards' }, ['chip', 'ai', 'coffee'].map(function (k) { return h('div', { key: k }, basketCard(k, { description: null })); }))
  ], { bold: true, top: 48 });
});
screen('w-500', 'Web app', '500 · Something broke', WW, WH, function () {
  return Sys(WH, [
    h('span', { key: 's', className: 'status status--err status--lg' }, Ico('alert', 38)),
    h('span', { key: 'k', className: 'err-kicker' }, 'Error 500'),
    h('h1', { key: 't', className: 'sys-title' }, 'Something broke on our side'),
    h('p', { key: 'p', className: 'sys-text' }, 'Your money and baskets are safe on Base. We’ve been alerted and are fixing it now.'),
    Btns([h(B.Button, { key: 'r', size: 'lg', icon: 'repeat' }, 'Try again'), h(B.Button, { key: 's', size: 'lg', variant: 'tertiary' }, 'Check status')]),
    h('div', { key: 'id', className: 'sys-kicker', style: { marginTop: 24, textTransform: 'none', letterSpacing: 0, fontWeight: 500 } }, 'Ref: 7f3a-91c2 · share this if you contact support')
  ], { top: 150 });
});
screen('w-maintenance', 'Web app', 'Maintenance', WW, WH, function () {
  return Sys(WH, [
    h('span', { key: 's', className: 'status status--info status--lg' }, Ico('wrench', 36)),
    h('span', { key: 'k', className: 'sys-kicker' }, 'Scheduled upgrade'),
    h('h1', { key: 't', className: 'sys-title' }, 'Back in about 20 minutes'),
    h('p', { key: 'p', className: 'sys-text' }, 'We’re upgrading trading. Your baskets keep tracking the market, and weekly buys will run as soon as we’re back.'),
    h('div', { key: 'pr', className: 'sys-progress', style: { marginTop: 8 } }, h('span')),
    h('div', { key: 'eta', className: 'sys-kicker', style: { textTransform: 'none', letterSpacing: 0, fontWeight: 500 } }, 'Started 2:00 PM · Done around 2:30 PM ET'),
    Btns([h(B.Button, { key: 'n', size: 'lg', variant: 'tertiary', icon: 'bell' }, 'Notify me when it’s back')])
  ], { top: 130 });
});
screen('w-region', 'Web app', 'Not available in your region', WW, WH, function () {
  return Sys(WH, [
    h('span', { key: 's', className: 'status status--warn status--lg' }, Ico('globe', 36)),
    h('span', { key: 'k', className: 'sys-kicker' }, 'Not available yet'),
    h('h1', { key: 't', className: 'sys-title' }, 'Basquet isn’t in your country yet'),
    h('p', { key: 'p', className: 'sys-text' }, 'Tokenized stocks aren’t offered where you are right now. Leave your email and we’ll tell you the day we launch there.'),
    h('div', { key: 'f', className: 'row', style: { gap: 10, width: 460, marginTop: 8, alignItems: 'flex-end' } }, h('div', { className: 'grow' }, h(B.TextField, { label: 'Email', placeholder: 'you@example.com' })), h(B.Button, { size: 'lg' }, 'Notify me')),
    h('div', { key: 'n', className: 'sys-kicker', style: { textTransform: 'none', letterSpacing: 0, fontWeight: 500, marginTop: 8 } }, 'Detected: United Kingdom · Not right? Contact support')
  ], { top: 130 });
});
screen('w-signin', 'Web app', 'Sign in', WW, WH, function () {
  return Sys(WH, [
    h('div', { key: 'a', className: 'glass auth-card' },
      h('h1', { className: 'big-title' }, 'Sign in to Basquet'), h('p', { className: 'lead', style: { marginTop: -6 } }, 'Use your email. We’ll send a 6-digit code, no password needed.'),
      h(B.TextField, { label: 'Email', defaultValue: 'nia@hey.com' }),
      h(B.Button, { size: 'lg', block: true }, 'Send code'),
      h('div', { className: 'or-line' }, 'or'),
      h(B.Button, { size: 'lg', block: true, variant: 'secondary' }, AppleLogo(18), 'Continue with Apple'),
      h(B.Button, { size: 'lg', block: true, variant: 'tertiary', icon: 'wallet' }, 'Connect a Base wallet'),
      h('p', { className: 'toast-sub', style: { textAlign: 'center', marginTop: 4 } }, 'By continuing you agree to the Terms and Privacy Policy.'))
  ], { top: 60 });
});

/* ---------- web in-app ---------- */
screen('w-empty', 'Web app', 'Empty · New portfolio', WW, WH, function () {
  return Web({ active: 'portfolio', title: 'Portfolio', children: h('section', { className: 'glass panel empty', style: { height: 720 } },
    h('span', { className: 'status status--info status--lg' }, h(B.Icon, { name: 'basket', size: 36 })),
    h('h2', { className: 'err-title' }, 'Your first basket starts at $5'), h('p', { className: 'status-text' }, 'Pick a theme you believe in. We split your money across every stock in it, gas-free.'),
    h('div', { className: 'btn-row', style: { marginTop: 8 } }, h(B.Button, { variant: 'tertiary', icon: 'plus' }, 'Add funds'), h(B.Button, { icon: 'search' }, 'Explore baskets')),
    h('div', { className: 'sys-cards', style: { width: 960, marginTop: 40 } }, ['chip', 'grid', 'stream'].map(function (k) { return h('div', { key: k }, basketCard(k, { description: null })); }))) });
});
screen('w-modal-sell', 'Web app', 'Modal · Confirm sell', WW, WH, function () {
  return Over(WW, WH, 'w-portfolio', h('div', { className: 'dialog' }, h('span', { className: 'dialog-close' }, IconBtn('x', 'Close', { size: 'sm' })),
    h('span', { className: 'status status--warn' }, Ico('alert', 30)),
    h('h2', { className: 'status-title' }, 'Sell all of Chip Kings?'), h('p', { className: 'status-text' }, 'We’ll sell all 6 stocks at market price and move the cash to your balance. Your weekly buy stops too.'),
    h('div', { className: 'receipt' }, h('div', { className: 'receipt-row' }, h('span', null, 'You’ll get about'), h('span', null, '$312.40')), h('div', { className: 'receipt-row' }, h('span', null, 'Gain since you bought'), h('span', { style: { color: 'var(--up)' } }, '+$37.40')), h('div', { className: 'receipt-row' }, h('span', null, 'Weekly buy'), h('span', null, 'Stops'))),
    h('div', { className: 'dialog-actions' }, h(B.Button, { size: 'lg', variant: 'tertiary' }, 'Keep it'), h(B.Button, { size: 'lg', variant: 'danger' }, 'Sell all'))));
});
screen('w-modal-processing', 'Web app', 'Modal · Processing', WW, WH, function () {
  return Over(WW, WH, 'w-basket', h('div', { className: 'dialog' }, h('span', { className: 'spinner' }),
    h('h2', { className: 'status-title' }, 'Buying Chip Kings'), h('p', { className: 'status-text' }, 'This takes a few seconds. You can close this, and we’ll let you know when it’s done.'),
    Steps([['Payment confirmed · $25.00', 'done'], ['Splitting across 6 stocks', 'now'], ['Settling on Base', 'todo']]),
    h('div', { className: 'dialog-actions' }, h(B.Button, { size: 'lg', variant: 'tertiary' }, 'Close'))));
});
screen('w-modal-session', 'Web app', 'Modal · Session expired', WW, WH, function () {
  return Over(WW, WH, 'w-home', h('div', { className: 'dialog' },
    h('span', { className: 'status status--warn' }, Ico('lock', 30)),
    h('h2', { className: 'status-title' }, 'Signed out for your safety'), h('p', { className: 'status-text' }, 'You’ve been away for a while. Sign in again to keep trading.'),
    h('div', { style: { alignSelf: 'stretch', textAlign: 'left' } }, h(B.TextField, { label: 'Email', defaultValue: 'nia@hey.com' })),
    h('div', { className: 'dialog-actions' }, h(B.Button, { size: 'lg', variant: 'tertiary' }, 'Not you?'), h(B.Button, { size: 'lg' }, 'Send code'))));
});

/* ---------- mobile ---------- */
screen('m-404', 'Mobile app', '24 Link not found', MW, MH, function () {
  return Phone({ backdrop: 1, dock: [h(B.Button, { key: 'e', size: 'lg', block: true, icon: 'search' }, 'Explore baskets'), h(B.Button, { key: 'h', variant: 'ghost', size: 'lg', block: true }, 'Go home')], bodyStyle: { height: '100%' }, children: [
    AppBar(Back(), null, null),
    h('div', { key: 'e', className: 'empty', style: { flex: 1, paddingBottom: 170 } },
      h('div', { className: 'sys-code', style: { fontSize: 120, gap: 8 } }, '4', h('span', { className: 'sys-zero', style: { width: 80, height: 104, borderWidth: 18 } }), '4'),
      h('h1', { className: 'status-title', style: { marginTop: 12 } }, 'This basket is empty'), h('p', { className: 'status-text' }, 'That link was deleted or never existed. The basket may have been made private by its creator.'))
  ] });
});
screen('m-empty', 'Mobile app', '25 Empty portfolio', MW, MH, function () {
  return Phone({ tab: 'portfolio', bodyStyle: { height: '100%' }, children: [
    AppBar(null, 'Portfolio', IconBtn('plus', 'Add funds')),
    h('div', { key: 'e', className: 'empty', style: { paddingTop: 40 } },
      h('span', { className: 'status status--info status--lg' }, h(B.Icon, { name: 'basket', size: 36 })),
      h('h1', { className: 'status-title' }, 'Your first basket starts at $5'), h('p', { className: 'status-text' }, 'Pick a theme you believe in. We split your money across every stock in it.'),
      h(B.Button, { size: 'lg', icon: 'search', style: { marginTop: 4 } }, 'Explore baskets')),
    h('div', { key: 's', style: { marginTop: 28 } }, SecHead('Popular this week')),
    h('div', { key: 'c' }, basketCard('chip', { description: null }))
  ] });
});
screen('m-processing', 'Mobile app', '26 Order processing (sheet)', MW, MH, function () {
  return Over(MW, MH, 'm-buy', h('div', { className: 'sheet' }, h('span', { className: 'sheet-handle' }), h('span', { className: 'spinner' }),
    h('h2', { className: 'status-title' }, 'Buying Chip Kings'), h('p', { className: 'status-text' }, 'A few seconds. You can close this and keep browsing.'),
    Steps([['Payment confirmed · $25.00', 'done'], ['Splitting across 6 stocks', 'now'], ['Settling on Base', 'todo']]),
    h('div', { className: 'sheet-actions' }, h(B.Button, { size: 'lg', block: true, variant: 'tertiary' }, 'Close'))));
});
screen('m-sell', 'Mobile app', '27 Confirm sell (sheet)', MW, MH, function () {
  return Over(MW, MH, 'm-portfolio', h('div', { className: 'sheet' }, h('span', { className: 'sheet-handle' }), h('span', { className: 'status status--warn' }, Ico('alert', 30)),
    h('h2', { className: 'status-title' }, 'Sell all of Chip Kings?'), h('p', { className: 'status-text' }, 'We’ll sell all 6 stocks at market price. Your weekly buy stops too.'),
    h('div', { className: 'receipt' }, h('div', { className: 'receipt-row' }, h('span', null, 'You’ll get about'), h('span', null, '$312.40')), h('div', { className: 'receipt-row' }, h('span', null, 'Gain'), h('span', { style: { color: 'var(--up)' } }, '+$37.40'))),
    h('div', { className: 'sheet-actions' }, h(B.Button, { size: 'lg', block: true, variant: 'danger' }, 'Sell all'), h(B.Button, { size: 'lg', block: true, variant: 'ghost' }, 'Keep it'))));
});
screen('m-region', 'Mobile app', '28 Not available here', MW, MH, function () {
  return Phone({ backdrop: 1, dock: h(B.Button, { size: 'lg', block: true, icon: 'bell' }, 'Notify me at launch'), bodyStyle: { height: '100%' }, children: [
    AppBar(h(B.Logo, { key: 'l', size: 28 }), null, null),
    h('div', { key: 'e', className: 'empty', style: { flex: 1, paddingBottom: 120 } }, h('span', { className: 'status status--warn status--lg' }, Ico('globe', 36)),
      h('h1', { className: 'status-title' }, 'Not in your country yet'), h('p', { className: 'status-text' }, 'Tokenized stocks aren’t offered where you are right now. We’ll tell you the day we launch there.'),
      h('span', { className: 'toast-sub' }, 'Detected: United Kingdom'))
  ] });
});
screen('m-maintenance', 'Mobile app', '29 Maintenance', MW, MH, function () {
  return Phone({ dock: h(B.Button, { size: 'lg', block: true, variant: 'tertiary', icon: 'bell' }, 'Notify me when it’s back'), bodyStyle: { height: '100%' }, children: [
    AppBar(h(B.Logo, { key: 'l', size: 28 }), null, null),
    h('div', { key: 'e', className: 'empty', style: { flex: 1, paddingBottom: 120 } }, h('span', { className: 'status status--info status--lg' }, Ico('wrench', 36)),
      h('h1', { className: 'status-title' }, 'Back in about 20 minutes'), h('p', { className: 'status-text' }, 'We’re upgrading trading. Your baskets keep tracking the market.'),
      h('div', { className: 'sys-progress', style: { width: 240, marginTop: 6 } }, h('span')))
  ] });
});
screen('m-error-generic', 'Mobile app', '30 Something broke', MW, MH, function () {
  return Phone({ dock: [h(B.Button, { key: 'r', size: 'lg', block: true, icon: 'repeat' }, 'Try again'), h(B.Button, { key: 'h', variant: 'ghost', size: 'lg', block: true }, 'Contact support')], bodyStyle: { height: '100%' }, children: [
    AppBar(Back(), null, null),
    h('div', { key: 'e', className: 'empty', style: { flex: 1, paddingBottom: 170 } }, Status('err', 'alert', true), h('span', { className: 'err-kicker' }, 'Error 500'),
      h('h1', { className: 'err-title' }, 'Something broke on our side'), h('p', { className: 'status-text' }, 'Your money is safe on Base. We’ve been alerted and are fixing it.'),
      h('span', { className: 'toast-sub' }, 'Ref: 7f3a-91c2'))
  ] });
});
