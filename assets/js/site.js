(function () {
  // ---- mobile nav ----
  var t = document.querySelector('.nav-toggle'), n = document.getElementById('site-nav');
  if (t && n) t.addEventListener('click', function () {
    var o = n.classList.toggle('open'); t.setAttribute('aria-expanded', o); t.textContent = o ? 'Close' : 'Menu';
  });

  // ---- gentle reveal ----
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  } else els.forEach(function (e) { e.classList.add('in'); });

  // ---- simple tooltips for charts ----
  document.querySelectorAll('.chart-card').forEach(function (card) {
    var tip = card.querySelector('.tooltip'); if (!tip) return;
    card.querySelectorAll('[data-tip]').forEach(function (g) {
      function show(ev) {
        tip.innerHTML = g.getAttribute('data-tip'); tip.style.opacity = 1;
        var r = card.getBoundingClientRect(), b = g.getBoundingClientRect();
        var x = (ev && ev.clientX ? ev.clientX : b.left + b.width / 2) - r.left;
        tip.style.left = Math.min(Math.max(x - 110, 8), r.width - 250) + 'px';
        tip.style.top = (b.top - r.top - tip.offsetHeight - 10) + 'px';
      }
      g.addEventListener('mousemove', show); g.addEventListener('focus', show);
      g.addEventListener('mouseleave', function () { tip.style.opacity = 0; });
      g.addEventListener('blur', function () { tip.style.opacity = 0; });
    });
  });

  // ---- appreciation constellation ----
  var con = document.querySelector('.constellation');
  if (con) {
    var card = con.querySelector('.thanks-card');
    var nodes = con.querySelectorAll('.node');
    function pick(node) {
      nodes.forEach(function (x) { x.classList.remove('on'); });
      con.querySelectorAll('.link').forEach(function (l) { l.classList.remove('on'); });
      node.classList.add('on');
      var l = con.querySelector('.link[data-k="' + node.dataset.k + '"]'); if (l) l.classList.add('on');
      card.innerHTML = '<span class="label">' + node.dataset.role + '</span><h3>' + node.dataset.name + '</h3><p>' + node.dataset.note + '</p>';
    }
    nodes.forEach(function (node) {
      node.addEventListener('click', function () { pick(node); });
      node.addEventListener('mouseenter', function () { pick(node); });
      node.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(node); } });
    });
  }

  // ---- research atlas ----
  var atlas = document.querySelector('.atlas');
  if (atlas && window.STATES) {
    var S = window.STATES, TH = window.THEMES;
    var panel = atlas.querySelector('.atlas-panel');
    var indexHTML = panel.innerHTML;
    var paths = atlas.querySelectorAll('.st');
    var labels = atlas.querySelectorAll('.st-label');
    var active = null;

    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

    function setActive(ab) {
      active = ab;
      paths.forEach(function (p) {
        p.classList.toggle('is-active', p.dataset.st === ab);
        p.setAttribute('aria-pressed', p.dataset.st === ab);
      });
      labels.forEach(function (l) { l.classList.toggle('on', l.dataset.st === ab); });
    }

    function render(ab) {
      var s = S[ab]; setActive(ab);
      var facts = s.facts.map(function (f) { return '<div><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></div>'; }).join('');
      var cases = s.cases.map(function (c, i) {
        return '<details class="case"' + (i === 0 ? ' open' : '') + '><summary><span class="n">0' + (i + 1) + '</span><span class="t">' + esc(c.t) +
          '</span><span class="pm" aria-hidden="true">+</span></summary><div class="body"><div class="tags">' +
          c.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div><p>' + esc(c.body) +
          '</p><p class="caveat"><b>Caveats.</b> ' + esc(c.caveat) + '</p></div></details>';
      }).join('');
      panel.innerHTML =
        '<article class="memo" aria-live="polite">' +
        (s.photo ? '<figure class="memo-photo"><img src="' + s.photo.src + '" alt="' + esc(s.photo.cap) + '"><figcaption><span>' + esc(s.photo.cap) + '</span><a href="' + s.photo.url + '" target="_blank" rel="noopener">' + esc(s.photo.by) + '</a></figcaption></figure>' : '') +
        '<div class="memo-head"><span class="label">State memo &middot; ' + ab + '</span><button class="back" type="button">&larr; All states</button></div>' +
        '<h3>' + esc(s.name) + '</h3><p class="tagline">' + esc(s.tagline) + '</p>' +
        '<div class="facts">' + facts + '</div>' +
        '<h4>Policy context</h4><p class="policy">' + esc(s.policy) + '</p>' +
        '<h4>Case studies &middot; ' + s.cases.length + '</h4>' + cases +
        '<div class="actions"><a class="btn solid" href="' + s.pdf + '" target="_blank" rel="noopener">Open the full memo (PDF) ' +
        '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3h8v8M13 3 3 13"/></svg></a></div>' +
        '</article>';
      panel.scrollTop = 0;
      panel.querySelector('.back').addEventListener('click', reset);
      if (window.innerWidth < 900) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#' + s.name.toLowerCase());
    }

    function bindIndex() {
      panel.querySelectorAll('[data-open]').forEach(function (b) {
        b.addEventListener('click', function () { render(b.dataset.open); });
      });
    }
    function reset() {
      panel.innerHTML = indexHTML; setActive(null); bindIndex();
      if (history.replaceState) history.replaceState(null, '', location.pathname);
    }
    bindIndex();

    paths.forEach(function (p) {
      p.addEventListener('click', function () { render(p.dataset.st); });
      p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); render(p.dataset.st); } });
    });

    // theme filter
    var note = document.querySelector('.theme-note');
    var chips = document.querySelectorAll('.themes .chip');
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var on = c.getAttribute('aria-pressed') !== 'true';
        chips.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        var th = on ? c.dataset.theme : null;
        if (on) c.setAttribute('aria-pressed', 'true');
        var hits = [];
        paths.forEach(function (p) {
          var has = th && S[p.dataset.st].themes.indexOf(th) > -1;
          p.classList.toggle('is-theme', !!has);
          p.classList.toggle('is-dim', !!th && !has);
          if (has) hits.push(S[p.dataset.st].name);
        });
        note.textContent = th ? TH[th].note + ' Appears in: ' + hits.join(', ') + '.' : '';
      });
    });

    // deep link: #texas
    var h = location.hash.replace('#', '');
    Object.keys(S).forEach(function (k) { if (S[k].name.toLowerCase() === h) render(k); });
  }
})();
