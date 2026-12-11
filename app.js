/* QR z gaju — one page, two languages, no account. */
(function () {
  'use strict';

  var UI = {
    el: {
      brand: 'Κρήτη · Ελιά',
      kicker: 'Από τον ελαιώνα στο μπουκάλι',
      welcome: 'Σκανάρατε το μπουκάλι. Αυτός είναι ο ελαιώνας που έβγαλε το λάδι.',
      factsArea: 'Έκταση',
      factsTrees: 'Δέντρα',
      factsVariety: 'Ποικιλία',
      factsAltitude: 'Υψόμετρο',
      harvestTitle: 'Η σοδειά 2026',
      harvestWhen: 'Συγκομιδή',
      harvestMethod: 'Τρόπος',
      harvestMill: 'Ελαιουργείο',
      harvestTemp: 'Θερμοκρασία',
      harvestYield: 'Παραγωγή',
      groveTitle: 'Ο ελαιώνας',
      tasteTitle: 'Η γεύση',
      acidity: 'Οξύτητα',
      buyTitle: 'Πού θα το βρείτε',
      price: 'Τιμή',
      contactTitle: 'Ο παραγωγός',
      call: 'Τηλεφωνήστε',
      whatsapp: 'WhatsApp',
      email: 'Email',
      map: 'Χάρτης',
      waText: 'Γεια σας, σκανάρα το μπουκάλι σας.',
      foot: 'Χωρίς λογαριασμό. Χωρίς εφαρμογή. Τα στοιχεία τα δίνει ο παραγωγός.',
      demo: 'Δείγμα σελίδας — τα στοιχεία είναι εικονικά.',
      code: 'Κωδικός'
    },
    en: {
      brand: 'Crete · Olive',
      kicker: 'From the grove to the bottle',
      welcome: 'You scanned the bottle. This is the grove that made the oil.',
      factsArea: 'Area',
      factsTrees: 'Trees',
      factsVariety: 'Variety',
      factsAltitude: 'Altitude',
      harvestTitle: 'The 2026 harvest',
      harvestWhen: 'Harvest',
      harvestMethod: 'Method',
      harvestMill: 'Mill',
      harvestTemp: 'Temperature',
      harvestYield: 'Yield',
      groveTitle: 'The grove',
      tasteTitle: 'The taste',
      acidity: 'Acidity',
      buyTitle: 'Where to buy',
      price: 'Price',
      contactTitle: 'The producer',
      call: 'Call',
      whatsapp: 'WhatsApp',
      email: 'Email',
      map: 'Map',
      waText: 'Hello, I scanned your bottle.',
      foot: 'No account. No app. The producer provides the details.',
      demo: 'Demo page — the details are fictional.',
      code: 'Code'
    }
  };

  var MONTHS = {
    el: ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ', 'Μάι', 'Ιούν', 'Ιούλ', 'Αύγ', 'Σεπ', 'Οκτ', 'Νοε', 'Δεκ'],
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  };

  var params = new URLSearchParams(location.search);
  var data = window.GROVES || {};
  var grove = data[params.get('grove')] || data.armeni;
  var lang = 'el';

  try {
    var saved = localStorage.getItem('qrg_lang');
    if (saved === 'el' || saved === 'en') lang = saved;
    else if ((navigator.language || '').toLowerCase().indexOf('el') !== 0) lang = 'en';
  } catch (e) {}

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function num(n) {
    return String(n).replace('.', lang === 'el' ? ',' : '.');
  }

  function date(iso) {
    var d = new Date(iso + 'T12:00:00');
    return d.getDate() + ' ' + MONTHS[lang][d.getMonth()] + ' ' + d.getFullYear();
  }

  function phone(raw) {
    var d = raw.replace(/\D/g, '');
    if (d.length === 12 && d.slice(0, 2) === '30') {
      return '+' + d.slice(0, 2) + ' ' + d.slice(2, 5) + ' ' + d.slice(5, 8) + ' ' + d.slice(8);
    }
    return raw;
  }

  function fact(label, value) {
    return '<div class="fact"><span>' + esc(label) + '</span><strong>' + esc(value) + '</strong></div>';
  }

  function row(label, value) {
    return '<div class="row"><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>';
  }

  function render() {
    var t = UI[lang];
    var g = grove;
    var tel = g.contact.phone.replace(/\s/g, '');
    var wa = 'https://wa.me/' + tel.replace(/\D/g, '') + '?text=' + encodeURIComponent(t.waText);

    document.documentElement.lang = lang;
    document.title = g.name[lang] + ' — ' + g.village[lang];
    document.getElementById('brand').textContent = t.brand;

    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });

    var html =
      '<section class="hero">' +
        '<img src="grove.jpg" alt="' + esc(g.name[lang]) + '" onerror="this.remove()">' +
        '<div class="hero-text">' +
          '<p class="kicker">' + esc(t.kicker) + '</p>' +
          '<h1>' + esc(g.name[lang]) + '</h1>' +
          '<p class="place">' + esc(g.village[lang]) + '</p>' +
        '</div>' +
      '</section>' +
      '<div class="wrap">' +
        '<p class="lead">' + esc(t.welcome) + '</p>' +
        '<section class="facts">' +
          fact(t.factsArea, num(g.area) + (lang === 'el' ? ' εκτάρια' : ' hectares')) +
          fact(t.factsTrees, String(g.trees)) +
          fact(t.factsVariety, g.variety[lang]) +
          fact(t.factsAltitude, g.altitude + (lang === 'el' ? ' μ.' : ' m')) +
        '</section>' +
        '<section class="card">' +
          '<h2>' + esc(t.harvestTitle) + '</h2>' +
          '<dl class="rows">' +
            row(t.harvestWhen, date(g.harvest.from) + ' – ' + date(g.harvest.to)) +
            row(t.harvestMethod, g.harvest.method[lang]) +
            row(t.harvestMill, g.harvest.mill[lang]) +
            row(t.harvestTemp, g.harvest.temp + ' °C') +
            row(t.harvestYield, g.harvest.litres + (lang === 'el' ? ' λίτρα' : ' litres')) +
          '</dl>' +
        '</section>' +
        '<section class="card">' +
          '<h2>' + esc(t.groveTitle) + '</h2>' +
          '<p>' + esc(g.story[lang]) + '</p>' +
        '</section>' +
        '<section class="card">' +
          '<h2>' + esc(t.tasteTitle) + '</h2>' +
          '<ul class="chips">' + g.taste[lang].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<p class="muted">' + esc(t.acidity) + ': ' + num(g.acidity) + ' %</p>' +
        '</section>' +
        '<section class="card">' +
          '<h2>' + esc(t.buyTitle) + '</h2>' +
          '<ul class="shops">' + g.shops[lang].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<p class="price"><span>' + esc(t.price) + '</span> ' + esc(g.price) + '</p>' +
        '</section>' +
        '<section class="card contact">' +
          '<h2>' + esc(t.contactTitle) + '</h2>' +
          '<p class="who">' + esc(g.producer[lang]) + '</p>' +
          '<p class="tel">' + esc(phone(g.contact.phone)) + '</p>' +
          '<div class="actions">' +
            '<a class="btn primary" href="tel:' + esc(tel) + '">' + esc(t.call) + '</a>' +
            '<a class="btn" href="' + esc(wa) + '" target="_blank" rel="noopener">' + esc(t.whatsapp) + '</a>' +
            '<a class="btn" href="mailto:' + esc(g.contact.email) + '">' + esc(t.email) + '</a>' +
          '</div>' +
          '<a class="map" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(g.map) + '" target="_blank" rel="noopener">' +
            esc(t.map) + ' ↗</a>' +
        '</section>' +
      '</div>';

    document.getElementById('page').innerHTML = html;
    document.getElementById('foot').innerHTML =
      '<p>' + esc(t.foot) + '</p>' +
      '<p class="muted">' + esc(t.code) + ': ' + esc(g.id) + ' · ' + esc(t.demo) + '</p>';
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.dataset.lang;
      try { localStorage.setItem('qrg_lang', lang); } catch (e) {}
      render();
    });
  });

  render();
})();
