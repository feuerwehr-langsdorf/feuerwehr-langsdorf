// Liest termine.txt und baut daraus die Terminliste und den Block "Nächste Veranstaltung".
// Hier muss normalerweise niemand etwas ändern.
(function () {
  // Termine mit diesem Wort am Zeilenende werden oben mit Plakat hervorgehoben
  var HERVORHEBEN = /veranstaltung/i;
  var TAGE = ['So.', 'Mo.', 'Di.', 'Mi.', 'Do.', 'Fr.', 'Sa.'];
  var MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli',
                'August', 'September', 'Oktober', 'November', 'Dezember'];
  var WOCHENTAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  // Erlaubt 29.11.2026, 29.11.26, 2026-11-29
  function parseDate(s) {
    var m = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{2}|\d{4})$/);
    if (m) {
      var y = +m[3]; if (y < 100) y += 2000;
      return new Date(y, +m[2] - 1, +m[1]);
    }
    m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    return null;
  }

  function parse(text) {
    var list = [];
    text.split(/\r?\n/).forEach(function (line) {
      line = line.trim();
      if (!line || line.charAt(0) === '#') return;
      var p = line.split('|').map(function (x) { return x.trim(); });
      var d = parseDate(p[0] || '');
      if (!d || isNaN(d)) { console.warn('termine.txt: Zeile übersprungen:', line); return; }
      var time = (p[1] || '').replace(/\s*uhr$/i, '');
      list.push({
        date: d,
        time: time,
        what: p[2] || '',
        concert: HERVORHEBEN.test(p[3] || '')
      });
    });
    list.sort(function (a, b) {
      return a.date - b.date || a.time.localeCompare(b.time);
    });
    return list;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function render(list) {
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    // Vergangene Termine aus früheren Jahren ausblenden
    list = list.filter(function (t) { return t.date.getFullYear() >= today.getFullYear() || t.date >= today; });

    var box = document.getElementById('dates');
    box.textContent = '';
    if (!list.length) {
      box.appendChild(el('p', null, 'Neue Termine folgen in Kürze.'));
      return;
    }

    var years = {};
    list.forEach(function (t) { years[t.date.getFullYear()] = 1; });
    var showYears = Object.keys(years).length > 1;

    var ul, year;
    list.forEach(function (t) {
      if (!ul || (showYears && t.date.getFullYear() !== year)) {
        year = t.date.getFullYear();
        if (showYears) box.appendChild(el('h3', 'year', String(year)));
        ul = el('ul', 'dates');
        box.appendChild(ul);
      }
      var li = el('li');
      if (t.date < today) li.className = 'past';
      li.appendChild(el('time', null, TAGE[t.date.getDay()] + ' ' + pad(t.date.getDate()) + '.' + pad(t.date.getMonth() + 1) + '.'));
      li.appendChild(el('span', 't', t.time));
      var what = el('span');
      if (t.concert) {
        var i = t.what.indexOf(',');
        what.appendChild(el('strong', null, i > 0 ? t.what.slice(0, i) : t.what));
        if (i > 0) what.appendChild(document.createTextNode(t.what.slice(i)));
      } else {
        what.textContent = t.what;
      }
      li.appendChild(what);
      ul.appendChild(li);
    });

    // Nächste Veranstaltung mit Plakat
    var next = list.filter(function (t) { return t.concert && t.date >= today; })[0];
    if (next) {
      var i = next.what.indexOf(',');
      var title = i > 0 ? next.what.slice(0, i).trim() : next.what;
      var place = i > 0 ? next.what.slice(i + 1).trim() : '';
      document.getElementById('next-title').textContent = title;
      var when = document.getElementById('next-when');
      when.textContent = WOCHENTAGE[next.date.getDay()] + ', ' + next.date.getDate() + '. ' +
        MONATE[next.date.getMonth()] + ' ' + next.date.getFullYear() + (next.time ? ' · ' + next.time + ' Uhr' : '');
      if (place) {
        when.appendChild(document.createElement('br'));
        when.appendChild(document.createTextNode(place.charAt(0).toUpperCase() + place.slice(1)));
      }
      // ?v=… sorgt dafür, dass ein neues Plakat spätestens nach einer Stunde überall erscheint
      var src = 'plakat.jpg?v=' + Math.floor(Date.now() / 3600000);
      var img = document.getElementById('next-poster');
      img.alt = 'Plakat: ' + title;
      img.onerror = function () { document.getElementById('next-poster-link').hidden = true; document.getElementById('next').classList.add('no-poster'); };
      img.src = src;
      document.getElementById('next-poster-link').href = src;
      document.getElementById('next').hidden = false;
    }
  }

  fetch('termine.txt', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (text) { render(parse(text)); })
    .catch(function (e) {
      console.error(e);
      document.getElementById('dates').textContent = 'Die Termine konnten gerade nicht geladen werden.';
    });
})();
