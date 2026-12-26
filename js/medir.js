/* MEDIÇÃO DO UPSELL/DOWNSELL (só Indecfy, nada vai para a Meta).
   Manda etapas para a tela "Funil do Quiz" com o nome "upsell-reiki". Não conta page view nem Initiate Checkout. */
(function () {
  try {
    if (navigator.webdriver || /[?&]preview=1/.test(location.search)) return;
    var down = document.body.dataset.key === 'reiki_down_v1';
    var vid = null;
    try {
      vid = localStorage.getItem('indecfy_vid');
      if (!vid) { vid = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); localStorage.setItem('indecfy_vid', vid); }
    } catch (e) { vid = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
    // de onde veio (aparece no filtro de anúncio do funil)
    var o = /[?&]ocu=1/.test(location.search) ? 'cartao 1 clique' : /mycartpanda\.com/.test(document.referrer) ? 'checkout (pagina de obrigado)' : 'e-mail ou link direto';
    var sent = {};
    function step(n, name) {
      if (sent[n]) return; sent[n] = 1;
      try {
        var b = JSON.stringify({ t: 'qs', url: 'https://upsell-reiki/', vid: 'up-' + vid, step: n, name: name, utm_content: o });
        if (!(navigator.sendBeacon && navigator.sendBeacon('https://indecfy.vercel.app/api/track', new Blob([b], { type: 'text/plain' }))))
          fetch('https://indecfy.vercel.app/api/track', { method: 'POST', body: b, keepalive: true, mode: 'no-cors' });
      } catch (e) {}
    }
    function start() {
      step(down ? 9 : 1, down ? 'Abriu o downsell' : 'Abriu o upsell');
      var v = document.getElementById('vsl'), un = document.getElementById('unmute'), of = document.getElementById('offer'), heard = false;
      if (un) un.addEventListener('click', function () { heard = true; if (!down) step(2, 'Tocou para ouvir o vídeo'); });
      if (v && !down) v.addEventListener('timeupdate', function () {
        if (!heard) return;
        var t = v.currentTime;
        if (t >= 30) step(3, 'Assistiu 30 s');
        if (t >= 60) step(4, 'Assistiu 1 min');
        if (t >= 120) step(5, 'Assistiu 2 min');
      });
      function seen() { if (of && !of.hidden && !down) step(6, 'Viu a oferta'); }
      if (of && window.MutationObserver) new MutationObserver(seen).observe(of, { attributes: true, attributeFilter: ['hidden'] });
      seen();
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('[data-checkout],[data-go]') : null;
        if (!a) return;
        if (a.hasAttribute('data-checkout')) step(down ? 10 : 7, down ? 'Clicou em comprar o downsell' : 'Clicou em comprar o upsell');
        else step(down ? 11 : 8, down ? 'Recusou o downsell' : 'Recusou o upsell');
      }, true);
    }
    // só conta quando a página está visível de verdade
    if (document.visibilityState === 'visible') start();
    else document.addEventListener('visibilitychange', function f() { if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', f); start(); } });
  } catch (e) {}
})();
