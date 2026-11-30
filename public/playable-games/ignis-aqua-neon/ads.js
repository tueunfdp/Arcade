/* Module publicitaire réutilisable pour tous vos jeux (API Google Ad Placement, H5 Games Ads). */
(function () {
  'use strict';
  var CONFIG = {
    client: '',        // votre identifiant, ex. 'ca-pub-1234567890123456' (vide = aucune pub)
    test: true,        // true = fausses pubs de test. Mettre false à la mise en ligne.
    every: 3,          // une pub entre niveaux tous les 3 niveaux
    frequency: '120s'  // intervalle moyen minimal demandé à Google
  };

  var loaded = false, count = 0, busy = false;
  window.adsbygoogle = window.adsbygoogle || [];
  function push(o) { window.adsbygoogle.push(o); }

  if (CONFIG.client) {
    var s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CONFIG.client;
    s.setAttribute('data-ad-client', CONFIG.client);
    s.setAttribute('data-ad-frequency-hint', CONFIG.frequency);
    if (CONFIG.test) s.setAttribute('data-adbreak-test', 'on');
    s.onload = function () { loaded = true; push({ preloadAdBreaks: 'on', sound: 'on' }); };
    document.head.appendChild(s);
  }

  // Fenêtre de consentement avant une pub récompensée
  function ask(text, yes, no) {
    var box = document.createElement('div');
    box.id = 'ad-prompt';
    box.style.cssText = 'position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.75);font-family:system-ui,sans-serif';
    var card = document.createElement('div');
    card.style.cssText = 'background:#12082a;color:#fff;border:1px solid #00f0ff;border-radius:12px;padding:24px;max-width:320px;text-align:center';
    var p = document.createElement('p');
    p.textContent = text;
    card.appendChild(p);
    [['Regarder la pub', yes], ['Non merci', no]].forEach(function (pair) {
      var b = document.createElement('button');
      b.textContent = pair[0];
      b.style.cssText = 'margin:16px 6px 0;padding:10px 16px;border-radius:8px;border:1px solid #ff2bd6;background:#1d0d40;color:#fff;cursor:pointer';
      b.onclick = function () { box.remove(); pair[1](); };
      card.appendChild(b);
    });
    box.appendChild(card);
    document.body.appendChild(box);
  }

  // hooks : { pause(), resume(), unavailable() }
  window.GameAds = {
    get busy() { return busy; },

    // Pub entre deux niveaux. next() est toujours appelé, même sans pub.
    between: function (hooks, next) {
      count++;
      if (!loaded || count % CONFIG.every !== 0) return next();
      busy = true;
      var done = false, showing = false;
      function finish() {
        if (done) return;
        done = true; busy = false;
        if (showing) hooks.resume();
        next();
      }
      var timer = setTimeout(function () { if (!showing) finish(); }, 2000);
      push({
        type: 'next', name: 'niveau_suivant',
        beforeAd: function () { if (done) return; showing = true; clearTimeout(timer); hooks.pause(); },
        adBreakDone: finish
      });
    },

    // Pub récompensée. grant() seulement si la pub est vue en entier.
    reward: function (name, text, hooks, grant) {
      if (!CONFIG.client) return grant();           // pubs non configurées : récompense directe
      if (!loaded) return hooks.unavailable();      // script bloqué ou pas encore chargé
      if (busy) return;
      busy = true;
      var done = false, offered = false, viewed = false, paused = false;
      function finish() {
        if (done) return;
        done = true; busy = false;
        if (paused) hooks.resume();
        if (viewed) grant();
        else if (!offered) hooks.unavailable();
      }
      var timer = setTimeout(function () { if (!offered) finish(); }, 2000);
      function pause() { if (!paused) { paused = true; hooks.pause(); } }
      push({
        type: 'reward', name: name,
        beforeReward: function (showAd) {
          if (done) return;
          offered = true; clearTimeout(timer); pause();
          ask(text, showAd, finish);
        },
        beforeAd: pause,
        adViewed: function () { viewed = true; },
        adDismissed: function () { viewed = false; },
        adBreakDone: finish
      });
    }
  };
})();
