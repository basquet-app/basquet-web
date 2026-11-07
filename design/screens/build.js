// Renders every Basquet screen to a self-contained static HTML file (for preview and Figma import).
// usage: node build.js <genDir> <screensDir> <outDir> <componentsDir> <tokens.css>
process.env.NODE_ENV = 'production';
const fs = require('fs'), path = require('path');
const [GEN, SRC, OUT, DS, TOKENS] = process.argv.slice(2);
const React = require(path.join(GEN, 'node_modules/react'));
const RDS = require(path.join(GEN, 'node_modules/react-dom/server'));
global.window = { React }; global.React = React;
const run = (file) => (0, eval)(fs.readFileSync(file, 'utf8'));
run(path.join(DS, 'bundle.js'));
for (const f of ['parts.js', 'mobile.js', 'web.js', 'landing.js', 'states.js', 'pages.js']) { const p = path.join(SRC, f); if (fs.existsSync(p)) run(p); }

const FONT = 'https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..700&display=swap';
const bundleCss = fs.readFileSync(path.join(DS, 'bundle.css'), 'utf8').replace(/^@import[^;]+;\s*/m, '');
const css = [fs.readFileSync(TOKENS, 'utf8'), bundleCss, fs.readFileSync(path.join(SRC, 'screens.css'), 'utf8')].join('\n');
fs.mkdirSync(OUT, { recursive: true });
const done = [];
for (const s of window.BQ_SCREENS) {
  let body;
  try { body = RDS.renderToStaticMarkup(s.render()); } catch (e) { console.log('FAIL', s.id, e.message); continue; }
  const doc = '<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=' + s.w + '">' +
    '<title>' + s.title + '</title><script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async></script><link rel="stylesheet" href="' + FONT + '"><style>' + css +
    '\nhtml,body{margin:0;padding:0;background:var(--canvas);}body{width:' + s.w + 'px;}</style></head><body>' + body + '</body></html>';
  fs.writeFileSync(path.join(OUT, s.id + '.html'), doc);
  done.push(s);
}
// overview gallery (preview only)
const pages = [...new Set(done.map(s => s.page))];
const gal = '<!doctype html><html><head><meta charset="utf-8"><title>Basquet screens</title><style>body{margin:0;padding:32px;background:#1b1b1b;color:#ddd;font:14px Inter,system-ui,sans-serif}h2{margin:40px 0 16px;font-size:18px}.g{display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start}.f{display:flex;flex-direction:column;gap:8px}.f iframe{border:0;display:block;background:#000}</style></head><body>' +
  pages.map(p => '<h2>' + p + '</h2><div class="g">' + done.filter(s => s.page === p).map(s => {
    const z = s.w > 1000 ? 0.4 : 0.5;
    return '<div class="f"><span>' + s.title + '</span><div style="width:' + Math.round(s.w * z) + 'px;height:' + Math.round(s.h * z) + 'px;overflow:hidden"><iframe src="' + s.id + '.html" width="' + s.w + '" height="' + s.h + '" style="zoom:' + z + '"></iframe></div></div>';
  }).join('') + '</div>').join('') + '</body></html>';
fs.writeFileSync(path.join(OUT, 'index.html'), gal);
fs.writeFileSync(path.join(OUT, 'screens.json'), JSON.stringify(done.map(s => ({ id: s.id, page: s.page, title: s.title, w: s.w, h: s.h })), null, 1));
console.log('built', done.length, 'screens:', pages.map(p => p + ' ' + done.filter(s => s.page === p).length).join(', '));
