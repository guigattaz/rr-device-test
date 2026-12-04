// Route Referrals, the home page (since 2026-11-16, the V6-B): nav, pips, the hero's film and the counts, plus its parts:
// the math's trade and size (its number counting), the gift's card, How it works' phone and its four steps. Our own file: the home page runs no inline script.
(function () {
  var root = document.documentElement, doc = document;
  var nav = doc.getElementById('nav');   // the bar at a phone's foot left on 2026-12-03 (his note: the hero's button sits in the page)
  // A browser driven by a program (our tests, Lighthouse, robots) is not a visitor: it is not counted. A name, nothing else.
  // Our own devices aren't either (version B, 2026-11-23): opened once with ?internal=1 (and ?internal=0 to undo), kept there.
  var ours = false;
  try {
    var mark = location.search.match(/[?&]internal=([01])\b/);
    if (mark) { if (mark[1] === '1') localStorage.setItem('rr-internal', '1'); else localStorage.removeItem('rr-internal'); }
    ours = localStorage.getItem('rr-internal') === '1';
  } catch (e) { /* nothing kept: counted */ }
  function count(n) { if (ours || navigator.webdriver || /bot\b|crawl|spider|lighthouse/i.test(navigator.userAgent)) return; try { navigator.sendBeacon('/e', new URLSearchParams({ n: n })); } catch (e) {} }
  // where a visit came from, as one word of a fixed list (its link's utm_source, else the site it came from): never the address
  function cameFrom() {
    var q = location.search, get = function (k) { var m = q.match(new RegExp('[?&]' + k + '=([^&#]*)')); try { return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')).toLowerCase() : ''; } catch (e) { return ''; } };
    var src = get('utm_source'), ref = '';
    try { ref = doc.referrer ? new URL(doc.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) { /* none */ }
    if (/mail/.test(get('utm_medium'))) return 'email';
    if (!src && /[?&](gclid|gbraid|wbraid)=/.test(q)) return 'google';
    if (!src && ref && (ref === location.hostname || /(^|\.)routereferrals\.com$/.test(ref))) return 'ours';
    var at = src || ref;
    if (!at) return /[?&]fbclid=/.test(q) ? 'facebook' : /[?&]ttclid=/.test(q) ? 'tiktok' : 'direct';
    var known = [['email', /mail|outlook|newsletter/], ['ai', /chatgpt|openai|perplexity|claude|gemini|copilot/], ['google', /google/],
      ['search', /bing|duckduckgo|yahoo|ecosia|brave|baidu|yandex/], ['facebook', /facebook|^fb$|^fb\.|\.fb\./], ['instagram', /instagram|^ig$/], ['tiktok', /tiktok/],
      ['youtube', /youtube|youtu\.be/], ['linkedin', /linkedin|lnkd/], ['reddit', /reddit/], ['nextdoor', /nextdoor/], ['x', /^(x|x\.com|t\.co)$|twitter/]];
    for (var i = 0; i < known.length; i++) if (known[i][1].test(at)) return known[i][0];
    return 'other';
  }
  // once a tab: a reload, or a way back from his setup, isn't another visit, nor another time a section was reached
  function once(n) { try { if (sessionStorage.getItem('rr-' + n)) return false; sessionStorage.setItem('rr-' + n, '1'); } catch (e) { /* counted */ } count(n); return true; }
  if (once('view')) count('src-' + cameFrom());
  // every button goes straight to Stripe's checkout (since 2026-11-25): what he tried in the math rides in its address, so his
  // setup opens on it, and our own visits say so (own=1), so his own start isn't counted as a visitor's
  var go = { trade: '', size: '' };
  function goLinks() {
    var q = (go.trade ? ['trade=' + go.trade, 'size=' + go.size] : []).concat(ours ? ['own=1'] : []);
    [].forEach.call(doc.querySelectorAll('a[href^="/checkout"]'), function (a) { a.setAttribute('href', '/checkout' + (q.length ? '?' + q.join('&') : '')); });
  }
  goLinks();

  function onScroll() {
    nav.classList.toggle('is-scrolled', scrollY > 8);
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // the small viewport, the screen with Safari's bars showing (100svh, home.css): what flow() below asks whether a row fits.
  // The bars hide and show as he scrolls and the window's height changes with them, so asking the window flipped a row
  // between moving and swiping on a small iPhone, and its section grew and shrank under his thumb (ponytail audit 2026-11-20 #1)
  var STEP = 220;   // px of page per card of What you get's row (flow, below); set before the rows are built, which size it at once
  var smallest = doc.createElement('div'); smallest.className = 'flow__small'; smallest.setAttribute('aria-hidden', 'true'); doc.body.appendChild(smallest);
  // under each row that goes sideways on a phone, one pip per card, the one in view lit
  [].forEach.call(doc.querySelectorAll('.tiles3:not(.today6), .own'), function (row) {
    var p = doc.createElement('div'), n = row.children.length; p.className = 'pips'; p.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < n; i++) p.appendChild(doc.createElement('i'));
    row.parentNode.insertBefore(p, row.nextSibling);
    function mark() {
      var x = row.getBoundingClientRect().left + parseFloat(getComputedStyle(row).paddingLeft), best = 0, d = 1e9;
      [].forEach.call(row.children, function (k, i) { var dx = Math.abs(k.getBoundingClientRect().left - x); if (dx < d) { d = dx; best = i; } });
      [].forEach.call(p.children, function (k, i) { k.classList.toggle('is-on', i === best); });
    }
    row.addEventListener('scroll', mark, { passive: true }); mark();
    if (row.classList.contains('own')) flow(row, p);   // only What you get's nine tiles (his choice B, 2026-11-21: one standout per page)
  });
  // On a phone, scrolling down takes What you get's row along (his ask 2026-11-20: "whoever scrolls sees every card, without
  // having to drag the row"; since 2026-11-21 How it starts, three cards, is a row to swipe). The row holds in the middle of the screen while its cards pass. They pass
  // one at a time and at once: sliding with the scroll felt heavy (his review 2026-11-21), so every STEP px of the page the
  // next card takes the middle of the screen, "as if he had pressed the arrow key". The row is only ever at a card's own place.
  // A swipe still works. Not with less motion asked for, nor when the row is taller than the screen: there it stays a row to swipe.
  function flow(row, pips) {
    var track = doc.createElement('div'), pin = doc.createElement('div'), places = [], on = false, raf = 0, at = -1;
    track.className = 'flow'; pin.className = 'flow__pin';
    row.parentNode.insertBefore(track, row); track.appendChild(pin); pin.appendChild(row); pin.appendChild(pips);
    function move() {
      raf = 0; if (!on) return;
      var done = (parseFloat(pin.style.top) || 0) - track.getBoundingClientRect().top, i = Math.max(0, Math.min(places.length - 1, Math.floor(done / STEP + .5)));
      if (i === at) return;   // only when the card changes: a swipe of his own is left alone until then
      at = i; row.scrollTo({ left: places[i], behavior: 'instant' });
    }
    function size() {
      var room = innerHeight, h = pin.offsetHeight, max = row.scrollWidth - row.clientWidth, r = row.getBoundingClientRect();
      on = innerWidth <= 720 && root.classList.contains('anim') && max > 8 && h + 24 <= (smallest.offsetHeight || innerHeight);
      // each card's place: the row's scroll that puts it in the middle (the first and the last at the row's two ends)
      places = [].map.call(row.children, function (k) { var c = k.getBoundingClientRect(); return Math.round(Math.max(0, Math.min(max, c.left - r.left + row.scrollLeft - (row.clientWidth - c.width) / 2))); });
      if (places.length) { places[0] = 0; places[places.length - 1] = max; }
      track.classList.toggle('is-on', on);
      track.style.height = on ? (h + STEP * (places.length - 1)) + 'px' : '';
      pin.style.top = on ? Math.round((room - h) / 2) + 'px' : '';
      at = -1; move();
    }
    addEventListener('scroll', function () { if (on && !raf) raf = requestAnimationFrame(move); }, { passive: true });
    addEventListener('resize', size); addEventListener('load', size); size();
  }

  // the math: his trade, then his size and his rate (his rule, 2026-11-28: revenue, never minus the gift or the thank-you;
  // the rate is his, 1 in 20 to start). New customers are his customers over the rate, rounded down; the money is a year of
  // each one, against the program's first 30 days ($97: his call on going live, one new customer closes in them and pays the
  // year). At the written size and 1 in 20 every number is the one in the page.
  var size = doc.getElementById('m-size'), sizeOut = doc.getElementById('m-size-out'), calcs = doc.querySelectorAll('.calc6');
  var evens = doc.querySelectorAll('.even6'), rate = doc.getElementById('m-rate'), rateOut = doc.getElementById('m-rate-out');
  var rateOf = doc.getElementById('m-rate-of'), rateV = doc.getElementById('m-rate-v');
  // his audit ask (2026-11-28, "he only has 20, it must follow"): the rate is a count OF his customers, so it can never ask for
  // more of them than he has. At least one (his premise: one closes in the first 30 days), at most one in five, one in twenty
  // to start. When his customers change the count keeps the share he chose
  var share = .05;
  function most(n) { return Math.max(1, Math.floor(n / 5)); }
  function follow(n) { rate.max = most(n); rate.value = Math.min(most(n), Math.max(1, Math.floor(n * share + 1e-9))); }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  var say = doc.getElementById('m-say'), rolling = 0;
  // the big number counts from where it was to where it is (a third of a second); with less motion it is simply set
  function roll(el, to) {
    var from = +el.textContent.replace(/,/g, '') || 0; cancelAnimationFrame(rolling);
    if (!root.classList.contains('anim') || from === to) { el.textContent = fmt(to); return; }
    var t0 = performance.now();
    (function step(t) { var k = Math.min(1, (t - t0) / 350); el.textContent = fmt(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) rolling = requestAnimationFrame(step); })(t0);
  }
  function active() { return [].filter.call(calcs, function (c) { return !c.hidden; })[0]; }
  // what he tries here goes with the button (the first month, 2026-11-21): his setup opens on his trade and size. Only once he
  // has used the math; untouched, the button carries nothing made up
  function carry() {
    var c = active(); if (!c) return;
    go.trade = c.getAttribute('data-trade'); go.size = size.value; goLinks();
  }
  // his price (his ok via Growth RR, 2026-11-29: the ChatGPT audit): a year of one new customer at the price he types, his
  // trade's typical one to start (a season of lawns, a year of pest plans, twelve months of a pool)
  var price = doc.getElementById('m-price'), pricePer = doc.getElementById('m-price-per');
  function yearOf(c) { return +c.dataset.price * +c.dataset.mult; }
  var WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
  // the green card: what one customer at his price pays for against $97 a month, and how many pay the whole year (counted in
  // months, so the year's cost is never written, here or on the page: his rule of 2026-11-28)
  function even(c) {
    var t = c.getAttribute('data-trade'), e = [].filter.call(evens, function (x) { return x.getAttribute('data-trade') === t; })[0];
    if (!e) return;
    var months = yearOf(c) / 97, m = Math.floor(months + 1e-9), need = Math.ceil(12 / months - 1e-9);
    e.querySelector('.even6__big').textContent = 'One new customer pays for ' + (m >= 12 ? 'the whole year' : m >= 6 ? 'half the year' : m + ' month' + (m === 1 ? '' : 's')) + '.';
    e.querySelector('.even6__sub').textContent = m >= 12 ? 'Every one after that is new revenue on your route.' : (WORDS[need] || need) + ' pay for the whole year.';
    var f = e.querySelector('.even6__fact'); f.textContent = f.textContent.replace(/\$[\d,]+ a /, '$' + fmt(+c.dataset.price) + ' a ');
  }
  function scale(c, n) {
    var won = +rate.value, rev = won * yearOf(c);
    var put = { base: fmt(n), won: fmt(won), s: won === 1 ? '' : 's', rev: fmt(rev), price: fmt(+c.dataset.price) };
    [].forEach.call(c.querySelectorAll('[data-k]'), function (x) { if (x.getAttribute('data-k') !== 'rev') x.textContent = put[x.getAttribute('data-k')]; });
    roll(c.querySelector('[data-k="rev"]'), rev);
    say.textContent = '+$' + put.rev + ' a year, from ' + put.won + ' new customer' + put.s + ' at your price.';
    rateOut.textContent = put.won; rateOf.textContent = put.base; rateV.textContent = won === 1 ? 'sends' : 'send';
    rate.setAttribute('aria-valuetext', put.won + ' of ' + put.base + ' customers');
    sizeOut.textContent = fmt(n);
  }
  [].forEach.call(doc.querySelectorAll('.seg6 [data-trade]'), function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-trade');
      [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      [].forEach.call(calcs, function (c) { c.hidden = c.getAttribute('data-trade') !== t; });
      [].forEach.call(evens, function (e) { e.hidden = e.getAttribute('data-trade') !== t; });
      var c = active(); size.value = c.dataset.base; follow(+c.dataset.base); scale(c, +c.dataset.base);
      if (price) { price.min = c.dataset.min; price.max = c.dataset.max; price.value = c.dataset.price; pricePer.textContent = 'a ' + c.dataset.per; }
      count('trade-' + t); carry();
    });
  });
  if (size) size.addEventListener('input', function () { follow(+size.value); scale(active(), +size.value); carry(); });
  if (rate) rate.addEventListener('input', function () { share = +rate.value / +size.value; scale(active(), +size.value); });
  // his price: only a whole number in his trade's range counts; anything else (empty, zero, a typo) leaves the last one
  if (price) price.addEventListener('input', function () {
    var c = active(), v = Math.round(+price.value);
    if (!price.value || !(v >= +c.dataset.min && v <= +c.dataset.max)) return;
    c.dataset.price = v; even(c); scale(c, +size.value);
  });

  // version C, stage C3 (2026-11-24): the gift picked shows its card. The three are in the page, so this only shows and hides
  // (never an address: the Worker rewrites them). The two hidden ones wait for the first card to load, then load too
  var pv = doc.querySelector('.pv6');
  if (pv) {
    var cards = pv.querySelectorAll('.pv6__card img'), pvSay = doc.getElementById('pv6-say');
    var warm = function () { [].forEach.call(cards, function (i) { i.loading = 'eager'; }); };
    if (cards[0].complete) warm(); else cards[0].addEventListener('load', warm);
    [].forEach.call(pv.querySelectorAll('.pick6 button'), function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-card');
        [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        [].forEach.call(cards, function (i) { i.hidden = i.getAttribute('data-card') !== k; });
        pvSay.textContent = 'The card now shows ' + b.firstChild.nodeValue + '.';
        once('gift-try');
      });
    });
  }

  // How it works since version C, stage C4 (2026-11-24): one phone, four steps; since round 2 (his list #3) each step a short film
  // of the app (scenes/films.py). While on screen the open step's film plays and its bar fills with it (held while the film loads
  // or rests, its time the film's own); the film's end (or the bar's) opens the next, after the fourth the first. A touch of a step,
  // an arrow key or a tap on the phone (its left third back, elsewhere on) jumps there and the steps go on from it (his list of
  // 2026-11-24 #1: they used to stop and wait, and he feared visitors would miss the rest); a step done keeps its bar full on a
  // phone. A phone that plays no film by itself (Low Power Mode) gets the stills at the films' pace. The pause stops all of it; off
  // screen it rests; with less motion nothing plays by itself (a step he touches still plays once: he asked for it)
  (function (hw) {   // its own scope: the page's script has its own seen, show and at
    if (!hw) return;
    var items = [].slice.call(hw.querySelectorAll('.hw6__steps li')), screens = hw.querySelectorAll('.hw6__sc'), caps = hw.querySelectorAll('.hw6__cap p');
    var films = [].map.call(screens, function (s) { return s.querySelector('video'); });
    var pp = hw.querySelector('.hw6__pp'), at = 0, touched = false, seen = false, away = true, moving = root.classList.contains('anim');
    var run = function () {
      var go = !away && !hw.classList.contains('is-paused') && (hw.classList.contains('is-auto') || touched);
      films.forEach(function (v, k) {
        if (!v) return;
        if (k === at && go) { var p = v.play(); if (p && p.catch) p.catch(function (e) { if (k === at && !(e && e.name === 'AbortError')) hw.classList.add('is-still'); }); }
        else if (!v.paused) v.pause();
      });
    };
    var time = function () {   // the bar's time is its film's; data-dur until the film says how long it is
      var v = films[at]; hw.style.setProperty('--dur', (v && v.duration > 0 && isFinite(v.duration) ? v.duration : items[at].getAttribute('data-dur')) + 's');
    };
    var show = function (i) {
      at = (i + items.length) % items.length; time();
      items.forEach(function (li, k) { var b = li.querySelector('button'); li.classList.toggle('is-on', k === at); li.classList.toggle('is-done', k < at); if (k === at) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      [].forEach.call(screens, function (s, k) { s.classList.toggle('is-on', k === at); });
      [].forEach.call(caps, function (p, k) { p.classList.toggle('is-on', k === at); });
      hw.classList.remove('is-playing');
      var v = films[at]; if (v) { try { v.currentTime = 0; } catch (e) {} }
      run();
    };
    films.forEach(function (v, k) {
      if (!v) return;
      v.addEventListener('loadedmetadata', function () { if (k === at && !hw.classList.contains('is-playing')) time(); });
      v.addEventListener('playing', function () { if (k === at) { hw.classList.remove('is-still'); hw.classList.add('is-playing'); } });
      ['pause', 'waiting', 'ended'].forEach(function (n) { v.addEventListener(n, function () { if (k === at) hw.classList.remove('is-playing'); }); });
      v.addEventListener('ended', function () { if (k === at && hw.classList.contains('is-auto')) show(at + 1); });
    });
    var hand = function (i) {
      if (!touched) { touched = true; count('steps-open'); }
      hw.classList.remove('is-paused'); pp.setAttribute('aria-label', 'Pause the steps');
      if (moving) { hw.classList.add('is-auto'); pp.hidden = false; } else { hw.classList.remove('is-auto'); pp.hidden = true; }
      show(i);
    };
    var paused = function (p) { hw.classList.toggle('is-paused', p); pp.setAttribute('aria-label', p ? 'Play the steps' : 'Pause the steps'); run(); };
    hw.addEventListener('animationend', function (e) { if (e.animationName === 'hw6-fill' && hw.classList.contains('is-auto')) show(at + 1); });
    items.forEach(function (li, k) {
      var b = li.querySelector('button');
      b.addEventListener('click', function () { hand(k); });
      b.addEventListener('keydown', function (e) {
        var to = e.key === 'ArrowRight' ? k + 1 : e.key === 'ArrowLeft' ? k - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : -1;
        if (to < 0 || to >= items.length) return;
        e.preventDefault(); hand(to); items[to].querySelector('button').focus();
      });
    });
    hw.querySelector('.hw6__dv').addEventListener('click', function (e) {
      var r = this.getBoundingClientRect(), to = e.clientX - r.left < r.width / 3 ? at - 1 : at + 1;
      if (to >= 0 && to < items.length) hand(to);
    });
    pp.addEventListener('click', function () { paused(!hw.classList.contains('is-paused')); });
    show(0);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) {
      away = !e[0].isIntersecting; hw.classList.toggle('is-away', away);
      if (!away && !seen) { seen = true; if (moving && !touched) { hw.classList.add('is-auto'); pp.hidden = false; } }
      run();
    }, { threshold: .35 }).observe(hw);
  })(doc.getElementById('hw6'));

  // the film (above the line below, so it plays in a browser without IntersectionObserver too; ponytail audit 2026-11-29 #14): our button starts it, then the player's own controls take over; counted once each: played, half, the end
  // the cover and its play button both start it. The cover stays until the film's first frame is on screen ('playing'), the
  // play turning while it loads: on 'play' it left at once, and the player's poster showed in the wait (his note of 2026-12-03:
  // "social proof shows first, before it runs"). The poster is the film's own first frame since then.
  var fv = doc.getElementById('film-v'), fp = doc.getElementById('film-play'), fc = doc.getElementById('film-cover'), fb = doc.getElementById('film-box'), half = false;
  if (fv && fp) {
    fv.controls = false;   // ours until it plays (the player's own would sit on the cover); without the script they stay
    // on a phone the film opens full screen (his ask, 2026-12-04). Android: the page's full screen, turned on its side where the
    // browser lets it (out: the back gesture or the player's button). The iPhone has no full screen for pages: a film without
    // playsinline plays only in its own full-screen player there (out: a swipe down or Done). Tablets and computers: in the box.
    var phone = function () { return !!(window.matchMedia && matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) <= 600); };
    var full = function () {
      if (!phone()) return;
      if (doc.fullscreenEnabled && fv.requestFullscreen) {
        var f = fv.requestFullscreen(); if (f && f.then) f.then(function () { var o = screen.orientation; if (o && o.lock) o.lock('landscape').catch(function () {}); }, function () {});
      } else if (fv.webkitEnterFullscreen) { fv.removeAttribute('playsinline'); fv.playsInline = false; }
    };
    var go = function () { full(); fb.classList.add('is-loading'); var p = fv.play(); if (p && p.catch) p.catch(function () { fb.classList.remove('is-loading'); }); };
    fp.addEventListener('click', go); if (fc) fc.addEventListener('click', go);
    fv.addEventListener('playing', function () { fb.classList.remove('is-loading'); fb.classList.add('is-playing'); if (fc) fc.hidden = true; fv.controls = true; });
    fv.addEventListener('play', function () { count('film-play'); }, { once: true });
    fv.addEventListener('timeupdate', function () { if (!half && fv.duration && fv.currentTime > fv.duration / 2) { half = true; count('film-half'); } });
    // the end (his note of 2026-12-03: the card that asked over its last frame was too busy): the box as a visitor first finds it,
    // the cover and its play button over the film's start, out of full screen; a play from there goes as the first did
    fv.addEventListener('ended', function () {
      if (doc.fullscreenElement && doc.exitFullscreen) doc.exitFullscreen().catch(function () {});
      if (fv.webkitDisplayingFullscreen && fv.webkitExitFullscreen) fv.webkitExitFullscreen();   // the iPhone's own player
      fv.controls = false; fb.classList.remove('is-playing', 'is-loading'); if (fc) fc.hidden = false;
      try { fv.currentTime = 0; } catch (e) {}
    });
    fv.addEventListener('ended', function () { count('film-end'); }, { once: true });
  }
  if (!('IntersectionObserver' in window)) { root.classList.remove('anim'); return; }
  // the neighbor's sales page rolls only while its card is on screen, from its top the first time (his ask, 2026-11-28)
  [].forEach.call(doc.querySelectorAll('.ownb-site'), function (card) {
    new IntersectionObserver(function (e) { card.classList.toggle('is-on', e[0].isIntersecting); }, { threshold: .4 }).observe(card);
  });
  // the Pricing link goes to the price at once (user audit 2026-11-17 #7: on his iPhone the smooth scroll over ~11,000 px stopped in the
  // questions); a second look a moment later corrects any shift from a picture that loaded on the way
  doc.addEventListener('click', function (e) {
    var go = e.target.closest && e.target.closest('a[href="#start"]'), form = doc.getElementById('start');
    if (!go || !form) return;
    e.preventDefault();
    // the price card's top; on a screen too short to hold the card down to its button, far enough for the button to show
    function land() {
      var pad = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0, top = form.getBoundingClientRect().top + scrollY - pad, btn = form.querySelector('.startgo');
      if (btn) top = Math.max(top, btn.getBoundingClientRect().bottom + scrollY + 16 - innerHeight);
      window.scrollTo({ top: top, behavior: 'instant' });
    }
    land(); setTimeout(land, 350);
    try { history.replaceState(null, '', '#start'); } catch (x) {}
  });
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.btn-primary, a.btn-quiet');
    if (a) count('cta-' + (a.closest('.nav') ? 'nav' : a.classList.contains('btn-quiet') ? 'mid' : 'hero'));
  });
  var seen = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { once('seen-' + x.target.id); seen.unobserve(x.target); } }); }, { rootMargin: '0px 0px -40% 0px' });   // reached: its top past 60% of the screen (version C: a section taller than four screens never showed a quarter of itself)
  ['results', 'today', 'how', 'built', 'math', 'price', 'faq', 'start'].forEach(function (id) { var s = doc.getElementById(id); if (s) seen.observe(s); });

})();
