// Het menu, de subbalk en de footer van alle pagina's, in het Engels en Nederlands.
// build-nl.js zet ze tussen de markeringen <!-- HEADER --> en <!-- FOOTER --> in elke pagina.

const T = {
  en: {
    home: 'BedrockDock, home', top: 'BedrockDock, back to top', menu: 'Main menu', sections: 'On this page',
    products: 'Products', approach: 'Approach', support: 'Support', contact: 'Contact',
    it: 'For IT management', thuis: 'For home',
    hl: 'Notifier for Zabbix', bv: 'Connection manager for Windows', hu: 'Home sustainability check', sw: 'Vegetable garden planner',
    about: 'Our own apps and tools, built on solid ground.',
    help: 'Bridgeview manual', helpHl: 'Harborlight manual', onep: '1Password guide',
    privBv: 'Bridgeview privacy', privHl: 'Harborlight privacy', all: 'All support', write: 'Send a message',
    why: 'Why', how: 'How it works', care: 'Security', status: 'Where we are', compare: 'Free or licensed', prices: 'Prices', editions: 'Free and Pro',
    license: 'Request a license', download: 'Download',
  },
  nl: {
    home: 'BedrockDock, home', top: 'BedrockDock, naar boven', menu: 'Hoofdmenu', sections: 'Op deze pagina',
    products: 'Producten', approach: 'Aanpak', support: 'Support', contact: 'Contact',
    it: 'Voor IT-beheer', thuis: 'Voor thuis',
    hl: 'Notifier for Zabbix', bv: 'Verbindingsmanager voor Windows', hu: 'Duurzaamheidscheck voor je huis', sw: 'Moestuinplanner',
    about: 'Eigen apps en tools, op vaste grond gebouwd.',
    help: 'Handleiding Bridgeview', helpHl: 'Handleiding Harborlight', onep: 'Handleiding 1Password',
    privBv: 'Privacy Bridgeview', privHl: 'Privacy Harborlight', all: 'Alle support', write: 'Stuur een bericht',
    why: 'Waarom', how: 'Zo werkt het', care: 'Veiligheid', status: 'Waar we staan', compare: 'Gratis of licentie', prices: 'Prijzen', editions: 'Gratis en Pro',
    license: 'Licentie aanvragen', download: 'Downloaden',
  },
};

const ICON = {
  harborlight: '<svg viewBox="-3.8 -2.9 47.6 47.6" aria-hidden="true"><rect x="-3.8" y="-2.9" width="47.6" height="47.6" rx="10.5" fill="#0B3C49"/><path d="M16 14h8l3 20H13z" fill="#2FA4B5"/><path d="M15 20h10v3H15zM14 27h12v3H14z" fill="#0B3C49"/><rect x="16" y="8" width="8" height="6" rx="1" fill="#F2A31B"/><path d="M15 8l5-6 5 6z" fill="#2FA4B5"/><path d="M5 37q3.5-3 7 0t7 0 7 0 7 0" fill="none" stroke="#2FA4B5" stroke-width="2" stroke-linecap="round"/></svg>',
  bridgeview: '<svg viewBox="-3.26 -3.26 46.52 46.52" aria-hidden="true"><rect x="-3.26" y="-3.26" width="46.52" height="46.52" rx="10.2" fill="#0B3C49"/><path d="M3 5h34l-1.69 9H4.69z" fill="#2FA4B5"/><path d="M4.69 14h30.62L34 21H6z" fill="#13808E"/><circle cx="31.2" cy="10.2" r="2.2" fill="#F2A31B"/><path d="M3 5h34l-3 16H6zM14.33 5l1 16M25.67 5l-1 16" fill="none" stroke="#C9E0E4" stroke-width="1.7" stroke-linejoin="round"/><path d="M20 21.5v18M11 30.5h18M13.64 24.14l12.72 12.72M26.36 24.14L13.64 36.86" fill="none" stroke="#F2A31B" stroke-width="1.7" stroke-linecap="round"/><circle cx="20" cy="30.5" r="6.5" fill="none" stroke="#F2A31B" stroke-width="2.2"/><circle cx="20" cy="30.5" r="2" fill="#F2A31B"/></svg>',
  huislast: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="8.8" fill="#143D2C"/><path d="M7 20L20 8.5 33 20" fill="none" stroke="#5FC49A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 20.5V32h18V20.5" fill="none" stroke="#5FC49A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M21.5 16.5l-5 7h3.6l-1.4 5.5 5.3-7.5h-3.7z" fill="#F2C21B"/></svg>',
  sowly: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="8.8" fill="#E7F4E8"/><path d="M20 32V18" stroke="#2F8F46" stroke-width="3" stroke-linecap="round"/><path d="M20 21C12 22 7 17 6.500 10 14.500 9.500 19.500 13.500 20 21z" fill="#57B84F"/><path d="M20 18c.3-6.500 5-11 13-11 .3 7.500-5 12-13 11z" fill="#2F8F46"/><path d="M10 32h20" stroke="#7A5238" stroke-width="4" stroke-linecap="round"/></svg>',
};

// Subbalk per productpagina: [sleutel in T, anker].
const SUB = {
  'bridgeview.html': { name: 'Bridgeview', icon: 'bridgeview', cta: ['license', '#license'],
    items: [['why', '#why'], ['how', '#how'], ['care', '#care'], ['status', '#status'], ['compare', '#compare'], ['prices', '#pricing']] },
  'harborlight.html': { name: 'Harborlight', icon: 'harborlight', cta: ['download', 'https://apps.microsoft.com/detail/9N11666V11QB?hl=en-US'],
    items: [['why', '#why'], ['how', '#how'], ['care', '#care'], ['editions', '#editions'], ['status', '#status']] },
};

const TOPIC = { 'bridgeview.html': 'Bridgeview', 'harborlight.html': 'Harborlight' };

const logo = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true"><rect y="80" width="120" height="36" rx="6" fill="#6B7983"/><rect x="12" y="42" width="96" height="34" rx="6" fill="#9FACB4"/><rect x="28" y="4" width="64" height="34" rx="6" fill="#F0620F"/></svg>`;

function header(file, lang) {
  const t = T[lang], isHome = file === 'index.html', home = isHome ? '' : 'index.html';
  const cur = (f) => (f === file ? ' aria-current="page"' : '');
  const brand = `<a class="brand" href="${isHome ? '#top' : 'index.html'}" aria-label="${isHome ? t.top : t.home}">${logo(30)}<span><b>Bedrock</b><i>Dock</i></span></a>`;
  const item = (href, icon, name, sub, current) => `            <a href="${href}"${current || ''}>${ICON[icon]}<span><strong>${name}</strong><small>${sub}</small></span></a>`;
  const contact = home + (TOPIC[file] ? '?topic=' + TOPIC[file] : '') + '#contact';
  const alt = isHome ? 'nl/' : 'nl/' + file;
  const here = SUB[file] ? ' here' : '';

  let out = `<header class="nav">
  <div class="wrap">
    ${brand}
    <nav id="menu" aria-label="${t.menu}">
      <ul class="menu">
        <li>
          <button class="dd-btn${here}" type="button" aria-expanded="false" aria-controls="products">${t.products}<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg></button>
          <div class="dd" id="products">
            <div>
            <p>${t.it}</p>
${item('harborlight.html', 'harborlight', 'Harborlight', t.hl, cur('harborlight.html'))}
${item('bridgeview.html', 'bridgeview', 'Bridgeview', t.bv, cur('bridgeview.html'))}
            </div>
            <div>
            <p>${t.thuis}</p>
${item(home + '#huislast', 'huislast', 'HuisLast', t.hu)}
${item('https://www.sowly.eu', 'sowly', 'Sowly', t.sw)}
            </div>
          </div>
        </li>
        <li><a href="${home}#aanpak">${t.approach}</a></li>
        <li><a href="support.html"${cur('support.html')}>${t.support}</a></li>
        <li class="only-small"><a href="${contact}">${t.contact}</a></li>
      </ul>
    </nav>
    <div class="nav-right">
      <a class="btn ghost small" href="${contact}">${t.contact}</a>
      <div class="lang" role="group" aria-label="Taal / Language" data-alt="${alt}">
        <button type="button" data-lang="nl" aria-pressed="false">NL</button>
        <button type="button" data-lang="en" aria-pressed="true">EN</button>
      </div>
      <button class="menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu">
        <svg class="bars" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        <svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
  </div>
</header>`;

  const s = SUB[file];
  if (s) out += `
<div class="subnav">
  <div class="wrap">
    <a class="subnav-name" href="#top" aria-label="${s.name}">${ICON[s.icon]}<span>${s.name}</span></a>
    <nav aria-label="${t.sections}" style="flex:1;min-width:0">
      <ul>
${s.items.map(([k, h]) => `        <li><a href="${h}">${t[k]}</a></li>`).join('\n')}
      </ul>
    </nav>
    <a class="btn small" href="${s.cta[1]}">${t[s.cta[0]]}</a>
  </div>
</div>`;
  return out;
}

function footer(file, lang) {
  const t = T[lang], home = file === 'index.html' ? '' : 'index.html';
  const li = (href, text) => `          <li><a href="${href}">${text}</a></li>`;
  return `<footer>
  <div class="wrap">
    <div class="foot">
      <div class="foot-about">
        <a class="brand" href="${home || '#top'}" aria-label="${home ? t.home : t.top}">${logo(26)}<span><b>Bedrock</b><i>Dock</i></span></a>
        <p>${t.about}</p>
      </div>
      <div>
        <h2>${t.products}</h2>
        <ul>
${[li('harborlight.html', 'Harborlight'), li('bridgeview.html', 'Bridgeview'), li('https://huislast.nl/', 'HuisLast'), li('https://www.sowly.eu', 'Sowly')].join('\n')}
        </ul>
      </div>
      <div>
        <h2>${t.support}</h2>
        <ul>
${[li('support.html', t.all), li('harborlight-help.html', t.helpHl), li('bridgeview-help.html', t.help), li('bridgeview-1password.html', t.onep)].join('\n')}
        </ul>
      </div>
      <div>
        <h2>BedrockDock</h2>
        <ul>
${[li(home + '#aanpak', t.approach), li(home + '#contact', t.write), li('bridgeview-privacy.html', t.privBv), li('harborlight-privacy.html', t.privHl)].join('\n')}
        </ul>
      </div>
    </div>
    <p class="foot-end">© 2026 BedrockDock</p>
  </div>
</footer>`;
}

module.exports = { header, footer, ICON };
