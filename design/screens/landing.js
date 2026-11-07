/* Landing page: desktop (1440) and mobile (390) */
var FAQ = [
  ['What is a tokenized stock?', 'A token on Base that tracks the price of a share. Basquet buys them for you and shows them like any other holding.'],
  ['Do I need a crypto wallet?', 'No. Sign in with email and Basquet creates your wallet for you. There’s no seed phrase to write down.'],
  ['How much does it cost?', 'Baskets start at $5. Basquet covers the network fees, so every buy is gas-free.'],
  ['Can I sell any time?', 'Yes. Sell a whole basket or a single stock whenever you like, and the money lands in your balance.'],
  ['What happens when I gift a basket?', 'They get a link. One tap claims it, and new friends get a wallet on the way in.'],
  ['Is Basquet financial advice?', 'No. Baskets, the feed and Ask help you explore, but you decide what to buy. Investing involves risk.']
];
var TRUST = [['zap', 'Gas-free on Base', 'Basquet covers the network fees, so $5 buys $5.'], ['shield', 'No seed phrases', 'Sign in with email. Your wallet is created for you.'], ['clock', 'Start in a minute', 'From sign-in to your first basket in three taps.']];
function Store(kind) {
  return h('span', { className: 'store' }, kind === 'ios' ? AppleLogo(24) : PlayLogo(22),
    h('span', null, h('span', { className: 'store-small', style: { display: 'block' } }, kind === 'ios' ? 'Download on the' : 'Get it on'), h('span', { className: 'store-big' }, kind === 'ios' ? 'App Store' : 'Google Play')));
}
function Kick(t) { return h('div', { className: 'kicker' }, t); }
function Faq(q, a, open) { return h('div', { key: q, className: 'glass faq-item' }, h('div', { className: 'faq-q' }, q, h('span', { className: 'chev' }, h(B.Icon, { name: open ? 'x' : 'plus', size: 20 }))), open ? h('p', { className: 'faq-a' }, a) : null); }
function Toast(avatar, text) { return h('div', { className: 'glass row', style: { padding: '10px 18px 10px 10px', borderRadius: 999, gap: 10 } }, h(B.Avatar, { name: avatar, size: 34 }), h('span', { style: { fontSize: 14, fontWeight: 600 } }, text)); }

screen('lp-desktop', 'Landing page', 'Landing · Desktop', 1440, 5531, function () {
  return h('div', { className: 'lp lp--desk' },
    h('div', { className: 'lp-bd', style: { top: 0, height: '100%' } }, h(B.Backdrop, { intensity: 'bold' })),
    h('div', { className: 'wrap' },
      h('header', { className: 'lp-nav' }, h(B.Logo, { size: 32 }),
        h('nav', { className: 'lp-links' }, ['Baskets', 'How it works', 'Gifting', 'Leaderboard', 'FAQ'].map(function (l) { return h('span', { key: l }, l); })),
        h('div', { className: 'lp-nav-cta' }, h(B.Button, { variant: 'tertiary' }, 'Open web app'), h(B.Button, null, 'Get the app'))),
      h('section', { className: 'lp-hero' },
        h('div', null,
          h('span', { className: 'eyebrow' }, h('span', { className: 'eyebrow-dot' }, 'New'), 'Built for Stocks Maxxing on Base'),
          h('h1', { className: 'h1' }, 'Baskets of stocks.', h('br'), h('span', { className: 'dim' }, 'From $5.')),
          h('p', { className: 'lp-lead' }, 'Buy a whole theme in one tap: curated baskets of tokenized stocks, or one you build yourself. Share it, gift it, or copy what your friends own.'),
          h('div', { className: 'cta-row' }, h(B.Button, { size: 'lg' }, 'Start with $5'), h(B.Button, { size: 'lg', variant: 'secondary' }, 'Explore baskets')),
          h('div', { className: 'trust' }, ['Gas-free', 'No seed phrase', 'Sell any time'].map(function (t) { return h('span', { key: t, className: 'trust-item' }, h('span', { className: 'trust-tick' }, h(B.Icon, { name: 'check', size: 13, strokeWidth: 2.2 })), t); }))),
        h('div', { className: 'hero-art' },
          h('div', { className: 'device' }, h('div', { className: 'device-screen' }, homeScreen())),
          h('div', { className: 'float', style: { right: -24, top: 150 } }, Toast('Leo Park', '@leowatches copied Coffee & Code')),
          h('div', { className: 'float', style: { left: -64, top: 560, width: 300 } }, h(B.GiftCard, { from: 'niabuilds', amount: 25, basketName: 'Chip Kings', colors: [1, 2, 3], status: 'ready', claimLabel: 'Claim gift' }))))),
    h('section', { className: 'wrap lp-sec' },
      Kick('How it works'), h('h2', { className: 'h2' }, 'Three taps to a whole theme.'),
      h('div', { className: 'steps' },
        h('div', { className: 'glass step' }, h('span', { className: 'step-num' }, '1'), h('h3', { className: 'step-title' }, 'Pick a basket'), h('p', { className: 'step-text' }, 'Curated by Basquet, or built by people you follow. Every basket shows what’s inside and how it has done.'),
          h('div', { className: 'step-art glass-2 r-md list' }, ['chip', 'big7', 'ai'].map(function (k) { var b = BK[k]; return ListRow(Spheres(b.allocation.slice(0, 2), 26), b.name, b.allocation.length + ' stocks', h(B.Delta, { value: b.returnPct, size: 'sm', period: b.period }), k); }))),
        h('div', { className: 'glass step' }, h('span', { className: 'step-num' }, '2'), h('h3', { className: 'step-title' }, 'Buy from $5'), h('p', { className: 'step-text' }, 'One tap, no gas, no broker account. Buy once, or set it to buy every week.'),
          h('div', { className: 'step-art glass-2 r-md', style: { padding: '8px 0 16px' } }, h(B.AmountInput, { defaultValue: '25', quick: [5, 25, 100], label: 'Amount' }))),
        h('div', { className: 'glass step' }, h('span', { className: 'step-num' }, '3'), h('h3', { className: 'step-title' }, 'Share, gift or copy'), h('p', { className: 'step-text' }, 'Post why you bought, send a basket to a friend, or copy one in a tap.'),
          h('div', { className: 'step-art share-mini' }, h('div', { className: 'share-mini-top' }, h('span', null, 'Chip Kings'), h(B.Logo, { size: 16 })), h('div', { className: 'share-mini-ret' }, '↑ 38.20%'), h('div', { className: 'share-mini-top' }, h('span', null, '@niabuilds · 1Y return'), h('span', null, 'basquet.app')))))),
    h('section', { className: 'wrap lp-sec', style: { paddingTop: 20 } },
      h('div', { className: 'row-between', style: { alignItems: 'flex-end' } }, h('div', null, Kick('Baskets'), h('h2', { className: 'h2' }, 'What people are buying')), h(B.Button, { variant: 'tertiary', iconRight: 'chevron-right' }, 'See all baskets')),
      h('div', { className: 'baskets-grid' }, basketCard('big7', { tone: 'inverse' }), basketCard('chip'), basketCard('ai'), basketCard('coffee', { tone: 'accent' }))),
    h('section', { className: 'wrap lp-sec', style: { paddingTop: 20 } },
      Kick('More than buying'), h('h2', { className: 'h2' }, 'Investing is better with friends.'),
      h('div', { className: 'bento' },
        h('div', { className: 'glass tile span-7', style: { minHeight: 440 } }, h('h3', { className: 'tile-title' }, 'Gift stocks like a gift card'), h('p', { className: 'tile-text' }, 'Send $5 or more of any basket to an X handle or email. If they’re new, the gift brings them in.'),
          h('div', { style: { position: 'absolute', right: 32, bottom: 32, width: 360 } }, h(B.GiftCard, { from: 'niabuilds', to: 'leowatches', amount: 25, basketName: 'Chip Kings', colors: [1, 2, 3], message: 'Happy birthday! Your first basket is on me.', status: 'pending' }))),
        h('div', { className: 'glass tile span-5' }, h('h3', { className: 'tile-title' }, 'Ask before you buy'), h('p', { className: 'tile-text' }, 'Plain answers about any basket, stock or your own portfolio.'),
          h('div', { className: 'ask-demo', style: { marginTop: 8 } }, h(B.AskBubble, { role: 'user' }, 'Is Chip Kings risky?'), h(B.AskBubble, { role: 'assistant', note: 'Not financial advice.' }, 'It swings more than the market because all six stocks ride the same chip cycle. Starting small and buying weekly smooths that out.'))),
        h('div', { className: 'glass tile span-5' }, h('h3', { className: 'tile-title' }, 'See why people buy'), h('p', { className: 'tile-text' }, 'Short theses from people you follow, with reactions instead of hype.'), h('div', { style: { marginTop: 8 } }, post(1))),
        h('div', { className: 'glass tile span-7' }, h('div', { className: 'row-between' }, h('h3', { className: 'tile-title' }, 'Climb the season leaderboard'), h(B.Tag, { icon: 'trophy' }, 'Ends Dec 5')), h('p', { className: 'tile-text' }, 'Every basket is ranked by return. Top curators get featured, and everyone can copy them.'),
          h('div', { className: 'list', style: { marginTop: 8 } }, LEADERS.slice(0, 3).map(function (r) { return leader(r); }))))),
    h('section', { className: 'wrap', style: { paddingBottom: 110 } },
      h('div', { className: 'g3' }, TRUST.map(function (t) { return h('div', { key: t[1], className: 'glass r-lg', style: { padding: 28, display: 'flex', flexDirection: 'column', gap: 12 } }, h('span', { className: 'list-icon', style: { width: 48, height: 48 } }, Ico(t[0], 22)), h('h3', { className: 'step-title', style: { fontSize: 22, lineHeight: '28px' } }, t[1]), h('p', { className: 'step-text' }, t[2])); }))),
    h('section', { className: 'wrap lp-sec', style: { paddingTop: 0 } },
      Kick('FAQ'), h('h2', { className: 'h2' }, 'Questions, answered.'),
      h('div', { className: 'faq' }, FAQ.map(function (f, i) { return Faq(f[0], f[1], i < 2); }))),
    h('section', { className: 'wrap' },
      h('div', { className: 'band' }, h('div', null, h('h2', { className: 'band-title' }, 'Start with $5.'), h('p', { className: 'band-sub' }, 'Pick a basket, buy it in one tap and share it with friends. Gas-free, on Base.')),
        h('div', { className: 'stack', style: { alignItems: 'flex-end' } }, h('div', { className: 'row' }, Store('ios'), Store('android')), h('span', { className: 'btn-line' }, 'Open the web app')))),
    h('footer', { className: 'wrap' },
      h('div', { className: 'foot' },
        h('div', { className: 'stack' }, h(B.Logo, { size: 30 }), h('p', { className: 'small', style: { maxWidth: 300 } }, 'Baskets of tokenized stocks on Base. Buy, share, gift and copy, from $5.'), h('div', { className: 'row', style: { gap: 8 } }, IconBtn('send', 'Telegram'), h('span', { className: 'bq-btn bq-btn--tertiary bq-btn--md bq-btn--icon' }, XIcon(18)))),
        [['Product', ['Baskets', 'Gifting', 'Ask', 'Leaderboard', 'Web app']], ['Learn', ['Tokenized stocks', 'Baskets 101', 'Fees', 'Security']], ['Company', ['About', 'Press kit', 'Terms', 'Privacy']]].map(function (c) {
          return h('div', { key: c[0] }, h('div', { className: 'foot-h' }, c[0]), c[1].map(function (l) { return h('div', { key: l, className: 'foot-l' }, l); }));
        })),
      h('div', { className: 'legal' }, h('span', { style: { maxWidth: 820 } }, 'Investing involves risk, including loss of the money you put in. Past returns don’t guarantee future results. Nothing on Basquet is financial advice. Tokenized stocks aren’t available in every country.'), h('span', null, '© 2026 Basquet'))));
});

screen('lp-mobile', 'Landing page', 'Landing · Mobile', 390, 6003, function () {
  return h('div', { className: 'lp lp--mob' },
    h('div', { className: 'lp-bd', style: { top: 0, height: '100%' } }, h(B.Backdrop, { intensity: 'bold' })),
    h('div', { className: 'wrap-m' },
      h('header', { className: 'lp-nav', style: { height: 72 } }, h(B.Logo, { size: 28 }), h('div', { className: 'row', style: { gap: 8 } }, h(B.Button, { size: 'sm' }, 'Get the app'), h('span', { className: 'bq-btn bq-btn--tertiary bq-btn--md bq-btn--icon' }, Ico('menu', 20)))),
      h('section', { style: { paddingTop: 20 } },
        h('span', { className: 'eyebrow' }, h('span', { className: 'eyebrow-dot' }, 'New'), 'Built for Stocks Maxxing'),
        h('h1', { className: 'h1-m' }, 'Baskets of stocks.', h('br'), h('span', { className: 'dim' }, 'From $5.')),
        h('p', { className: 'lp-lead-m' }, 'Buy a whole theme in one tap. Share it, gift it, or copy what your friends own.'),
        h('div', { className: 'stack', style: { marginTop: 28 } }, h(B.Button, { size: 'lg', block: true }, 'Start with $5'), h(B.Button, { size: 'lg', variant: 'secondary', block: true }, 'Explore baskets')),
        h('div', { className: 'trust', style: { gap: 16, marginTop: 24 } }, ['Gas-free', 'No seed phrase', 'Sell any time'].map(function (t) { return h('span', { key: t, className: 'trust-item' }, h('span', { className: 'trust-tick' }, h(B.Icon, { name: 'check', size: 13, strokeWidth: 2.2 })), t); })),
        h('div', { style: { position: 'relative', height: 470, marginTop: 36 } },
          h('div', { style: { position: 'absolute', left: 0, top: 0, width: 300 } }, basketCard('chip')),
          h('div', { style: { position: 'absolute', right: 0, top: 250, width: 270 } }, h(B.GiftCard, { from: 'niabuilds', amount: 25, basketName: 'Chip Kings', colors: [1, 2, 3], status: 'ready', claimLabel: 'Claim gift' })))),
      h('section', { className: 'lp-sec-m' }, Kick('How it works'), h('h2', { className: 'h2-m' }, 'Three taps to a whole theme.'),
        h('div', { className: 'steps-m' }, [['1', 'Pick a basket', 'Curated by Basquet, or built by people you follow.'], ['2', 'Buy from $5', 'One tap, no gas. Buy once, or every week.'], ['3', 'Share, gift or copy', 'Post why you bought, or send a basket to a friend.']].map(function (s) {
          return h('div', { key: s[0], className: 'glass step-m' }, h('span', { className: 'step-num' }, s[0]), h('h3', { className: 'tile-title-m' }, s[1]), h('p', { className: 'step-text' }, s[2]));
        }))),
      h('section', { className: 'lp-sec-m', style: { paddingTop: 0 } }, Kick('Baskets'), h('h2', { className: 'h2-m' }, 'What people are buying'),
        h('div', { className: 'stack', style: { marginTop: 28 } }, basketCard('big7', { tone: 'inverse' }), basketCard('ai'), h(B.Button, { variant: 'tertiary', block: true, size: 'lg' }, 'See all baskets'))),
      h('section', { className: 'lp-sec-m', style: { paddingTop: 0 } }, Kick('More than buying'), h('h2', { className: 'h2-m' }, 'Investing is better with friends.'),
        h('div', { className: 'stack', style: { marginTop: 28, gap: 14 } },
          h('div', { className: 'glass tile-m' }, h('h3', { className: 'tile-title-m' }, 'Gift stocks like a gift card'), h('p', { className: 'step-text' }, 'Send $5 or more of any basket to an X handle or email.'), h(B.GiftCard, { from: 'niabuilds', to: 'leowatches', amount: 25, basketName: 'Chip Kings', colors: [1, 2, 3], status: 'pending' })),
          h('div', { className: 'glass tile-m' }, h('h3', { className: 'tile-title-m' }, 'Ask before you buy'), h('div', { className: 'ask-demo' }, h(B.AskBubble, { role: 'user' }, 'Is Chip Kings risky?'), h(B.AskBubble, { role: 'assistant', note: 'Not financial advice.' }, 'It swings more than the market. Starting small and buying weekly smooths that out.'))),
          h('div', { className: 'glass tile-m' }, h('div', { className: 'row-between' }, h('h3', { className: 'tile-title-m' }, 'Season leaderboard'), h(B.Tag, { icon: 'trophy' }, 'Dec 5')), h('div', { className: 'list' }, LEADERS.slice(0, 3).map(function (r) { return leader(r, { period: '' }); }))))),
      h('section', { className: 'lp-sec-m', style: { paddingTop: 0 } }, h('div', { className: 'stack', style: { gap: 14 } }, TRUST.map(function (t) { return h('div', { key: t[1], className: 'glass r-md row', style: { padding: 18 } }, h('span', { className: 'list-icon' }, Ico(t[0], 20)), h('div', { className: 'grow' }, h('div', { className: 'list-title' }, t[1]), h('div', { className: 'list-sub' }, t[2]))); }))),
      h('section', { className: 'lp-sec-m', style: { paddingTop: 0 } }, Kick('FAQ'), h('h2', { className: 'h2-m' }, 'Questions, answered.'), h('div', { className: 'stack', style: { marginTop: 24 } }, FAQ.slice(0, 4).map(function (f, i) { return Faq(f[0], f[1], i === 0); }))),
      h('section', null, h('div', { className: 'band-m' }, h('h2', { className: 'band-title-m' }, 'Start with $5.'), h('p', { className: 'band-sub', style: { marginTop: 0 } }, 'Pick a basket, buy it in one tap and share it with friends.'), h('div', { className: 'stack' }, Store('ios'), Store('android')))),
      h('footer', null,
        h('div', { className: 'foot-m' }, h('div', { className: 'stack' }, h(B.Logo, { size: 28 }), h('p', { className: 'small' }, 'Baskets of tokenized stocks on Base.')),
          h('div', { className: 'g2' }, [['Product', ['Baskets', 'Gifting', 'Ask', 'Leaderboard']], ['Company', ['About', 'Press kit', 'Terms', 'Privacy']]].map(function (c) { return h('div', { key: c[0] }, h('div', { className: 'foot-h' }, c[0]), c[1].map(function (l) { return h('div', { key: l, className: 'foot-l' }, l); })); }))),
        h('div', { className: 'legal-m' }, h('span', null, 'Investing involves risk, including loss of the money you put in. Past returns don’t guarantee future results. Nothing on Basquet is financial advice.'), h('span', null, '© 2026 Basquet')))));
});
