// Rekenhulp voor de prijzen van Bridgeview en Harborlight. Beide apps hebben dezelfde prijzen.
(function () {
  // Het hele team betaalt de prijs van zijn trap, maar nooit meer dan een groter team; zoals Pricing.cs in het licentiebeheer.
  var BANDS = [[1, 5, 32], [6, 25, 29], [26, 100, 26]], MAX = 100;
  var nl = document.documentElement.lang === 'nl';
  var fmt = new Intl.NumberFormat(nl ? 'nl-NL' : 'en-IE', { maximumFractionDigits: 0 });
  var T = nl
    ? { year: 'per jaar, exclusief btw', avg: 'gemiddeld € {0} per gebruiker', ask: 'Meer dan 100 gebruikers: vraag ons om een prijs.', none: 'Vul het aantal gebruikers in.', seat: 'Ongeveer € {0} per jaar, exclusief btw', cap: ', maar nooit meer dan {0} gebruikers' }
    : { year: 'per year, excluding VAT', avg: 'on average € {0} per user', ask: 'More than 100 users: ask us for a price.', none: 'Enter the number of users.', seat: 'About € {0} per year, excluding VAT', cap: ', but never more than {0} users' };
  function f(t, v) { return t.replace('{0}', v); }
  function price(n) {
    var band = BANDS.filter(function (b) { return n <= b[1]; })[0];
    var list = n * band[2], total = list, capped = null;
    BANDS.forEach(function (b) { if (b[0] > n && b[0] * b[2] < total) { total = b[0] * b[2]; capped = b[0]; } });
    var how = n + ' × € ' + band[2];
    if (capped) how += ' = € ' + fmt.format(list) + f(T.cap, capped);
    return { total: total, how: how };
  }
  function users(input) { var n = Math.floor(Number(input.value)); return isFinite(n) ? n : 0; }

  var input = document.getElementById('calc-users'), total = document.getElementById('calc-total'), how = document.getElementById('calc-how');
  function calc() {
    var n = users(input);
    if (n < 1) { total.textContent = '–'; how.textContent = T.none; return; }
    if (n > MAX) { total.textContent = '–'; how.textContent = T.ask; return; }
    var p = price(n);
    total.innerHTML = '';
    total.appendChild(document.createTextNode('€ ' + fmt.format(p.total)));
    var small = document.createElement('small'); small.textContent = T.year + ' · ' + f(T.avg, (p.total / n).toFixed(2).replace('.', nl ? ',' : '.'));
    total.appendChild(small);
    how.textContent = p.how;
  }
  if (input) { input.addEventListener('input', calc); calc(); }

  var seats = document.querySelector('input[name="seats"]'), seatPrice = document.getElementById('seat-price');
  function seat() {
    var n = users(seats);
    seatPrice.textContent = n < 1 ? '' : n > MAX ? T.ask : f(T.seat, fmt.format(price(n).total));
  }
  if (seats && seatPrice) { seats.addEventListener('input', seat); seat(); }
})();
