// 1. Zet het menu en de footer uit partials.js in alle Engelse pagina's.
// 2. Maakt de Nederlandse pagina's in nl/ uit de Engelse HTML en de NL-teksten in het script onderaan.
// Gebruik: node tools/build-nl.js   (vanuit de hoofdmap van de site)
// Pas nooit de bestanden in nl/ zelf aan: die worden bij elke run overschreven.

const fs = require('fs');
const path = require('path');
const partials = require('./partials');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://bedrockdock.com';

const PAGES = [
  { file: 'index.html', url: '/', nlUrl: '/nl/', alt: '../', dict: (src) => evalDict(src, /var T = (\{[\s\S]*?\n  \});/).nl },
  { file: 'harborlight.html', url: '/harborlight.html', nlUrl: '/nl/harborlight.html', alt: '../harborlight.html', dict: (src) => evalDict(src, /var NL = (\{[\s\S]*?\n  \});/) },
  { file: 'bridgeview.html', url: '/bridgeview.html', nlUrl: '/nl/bridgeview.html', alt: '../bridgeview.html', dict: (src) => evalDict(src, /var NL = (\{[\s\S]*?\n  \});/) },
  { file: 'harborlight-privacy.html', url: '/harborlight-privacy.html', nlUrl: '/nl/harborlight-privacy.html', alt: '../harborlight-privacy.html', dict: (src) => evalDict(src, /var NL = (\{[\s\S]*?\n  \});/) },
  { file: 'bridgeview-privacy.html', url: '/bridgeview-privacy.html', nlUrl: '/nl/bridgeview-privacy.html', alt: '../bridgeview-privacy.html', dict: (src) => evalDict(src, /var NL = (\{[\s\S]*?\n  \});/) },
  { file: 'bridgeview-1password.html', url: '/bridgeview-1password.html', nlUrl: '/nl/bridgeview-1password.html', alt: '../bridgeview-1password.html', dict: (src) => evalDict(src, /var NL = (\{[\s\S]*?\n  \});/) },
  { file: 'bridgeview-help.html', url: '/bridgeview-help.html', nlUrl: '/nl/bridgeview-help.html', alt: '../bridgeview-help.html', dict: (src) => evalDict(src, /var NL = (\{[\s\S]*?\n  \});/) },
  { file: 'harborlight-help.html', url: '/harborlight-help.html', nlUrl: '/nl/harborlight-help.html', alt: '../harborlight-help.html', dict: (src) => evalDict(src, /var NL = (\{[\s\S]*?\n  \});/) },
  { file: 'support.html', url: '/support.html', nlUrl: '/nl/support.html', alt: '../support.html', dict: (src) => evalDict(src, /var NL = (\{[\s\S]*?\n  \});/) },
];

function evalDict(src, re) {
  const m = src.match(re);
  if (!m) throw new Error('Woordenlijst niet gevonden');
  return Function('return ' + m[1])();
}

const escText = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => escText(s).replace(/"/g, '&quot;');

// Vervangt alles tussen <!-- HEADER --> en <!-- /HEADER -->, en hetzelfde voor FOOTER.
function fill(html, file, lang) {
  const eol = html.includes('\r\n') ? '\r\n' : '\n';
  for (const [name, make] of [['HEADER', partials.header], ['FOOTER', partials.footer]]) {
    const re = new RegExp('<!-- ' + name + ' -->[\\s\\S]*?<!-- /' + name + ' -->');
    if (!re.test(html)) throw new Error(file + ': markering ' + name + ' ontbreekt');
    const block = '<!-- ' + name + ' -->\n' + make(file, lang) + '\n<!-- /' + name + ' -->';
    html = html.replace(re, () => block.replace(/\n/g, eol));
  }
  return html;
}

function build(page) {
  const source = path.join(ROOT, page.file);
  const before = fs.readFileSync(source, 'utf8');
  let html = fill(before, page.file, 'en');
  if (html !== before) fs.writeFileSync(source, html);
  html = fill(html, page.file, 'nl');
  const nl = page.dict(html);
  const missing = new Set();
  const get = (k) => { if (nl[k] === undefined) { missing.add(k); return null; } return nl[k]; };

  // Teksten van elementen met data-i18n (alleen platte tekst, geen geneste tags).
  html = html.replace(/(<(\w+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (all, open, tag, key, text, close) => {
    const v = get(key); return v === null ? all : open + escText(v) + close;
  });
  // alt- en aria-label-attributen.
  html = html.replace(/<[^>]*\sdata-i18n-(alt|aria)="([^"]+)"[^>]*>/g, (el, kind, key) => {
    const v = get(key); if (v === null) return el;
    const attr = kind === 'alt' ? 'alt' : 'aria-label';
    return el.replace(new RegExp('\\s' + attr + '="[^"]*"'), ' ' + attr + '="' + escAttr(v) + '"');
  });

  // Kop van de pagina.
  const title = get('title'), desc = get('desc');
  html = html
    .replace('<html lang="en">', '<html lang="nl">')
    .replace(/<title>[^<]*<\/title>/, '<title>' + escText(title) + '</title>')
    .replace(/(<meta name="description" content=")[^"]*"/, '$1' + escAttr(desc) + '"')
    .replace(/(<meta property="og:title" content=")[^"]*"/, '$1' + escAttr(title) + '"')
    .replace(/(<meta property="og:description" content=")[^"]*"/, '$1' + escAttr(desc) + '"')
    .replace('<meta property="og:locale" content="en_US">', '<meta property="og:locale" content="nl_NL">')
    .replace('<meta property="og:locale:alternate" content="nl_NL">', '<meta property="og:locale:alternate" content="en_US">')
    .replace('<link rel="canonical" href="' + SITE + page.url + '">', '<link rel="canonical" href="' + SITE + page.nlUrl + '">')
    .replace('<meta property="og:url" content="' + SITE + page.url + '">', '<meta property="og:url" content="' + SITE + page.nlUrl + '">')
    .replace(SITE + '/img/og-home.png', SITE + '/img/og-home-nl.png')
    // Microsoft Store in het Nederlands.
    .replace(/(href="https:\/\/apps\.microsoft\.com\/detail\/\w+)\?hl=en-US"/g, '$1?hl=nl-NL&amp;gl=NL"')
    .replace(/("downloadUrl": "https:\/\/apps\.microsoft\.com\/detail\/\w+)"/, '$1?hl=nl-NL&gl=NL"');

  if (nl['og.alt']) html = html.replace(/(<meta property="og:image:alt" content=")[^"]*"/, '$1' + escAttr(nl['og.alt']) + '"');

  // Paden: afbeeldingen, stijl en script staan een map hoger, de taalknop wijst terug naar Engels.
  html = html
    .replace(/(src|href)="(img|css|js|fonts)\//g, '$1="../$2/')
    .replace(/data-alt="[^"]*"/, 'data-alt="' + page.alt + '"')
    .replace('data-lang="nl" aria-pressed="false"', 'data-lang="nl" aria-pressed="true"')
    .replace('data-lang="en" aria-pressed="true"', 'data-lang="en" aria-pressed="false"');

  html = html.replace(/<!doctype html>\r?\n/, '<!doctype html>\n<!-- Gemaakt door tools/build-nl.js uit ../' + page.file + '. Niet hier aanpassen. -->\n');

  fs.mkdirSync(path.join(ROOT, 'nl'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'nl', page.file), html);
  console.log('nl/' + page.file + (missing.size ? '  (geen vertaling voor: ' + [...missing].join(', ') + ')' : ''));
}

PAGES.forEach(build);
