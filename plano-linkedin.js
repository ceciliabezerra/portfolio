/* Case · Planejamento do LinkedIn e da newsletter: movimento e interação */
(function () {
  var raiz = document.documentElement;
  var caso = document.querySelector('.plano');
  if (!caso) return;
  raiz.classList.add('pl-ok');

  var calmo = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var fmt = function (n) { return n.toLocaleString('pt-BR'); };

  /* Contagem dos números da abertura */
  function contar(el) {
    var alvo = +el.getAttribute('data-contar');
    if (calmo.matches) { el.textContent = fmt(alvo); return; }
    var t0 = performance.now(), dur = 2000;
    function passo(t) {
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(Math.round(alvo * e));
      if (k < 1) requestAnimationFrame(passo);
    }
    el.textContent = '0';
    requestAnimationFrame(passo);
  }

  /* Entra quando aparece na tela */
  var alvos = caso.querySelectorAll('.pl-anim, .pl-selo');
  function mostrar(el) {
    el.classList.add('visto');
    el.querySelectorAll('[data-contar]').forEach(function (n) { setTimeout(function () { contar(n); }, 250); });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { mostrar(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    alvos.forEach(function (el) { io.observe(el); });
  } else {
    alvos.forEach(mostrar);
  }

  /* Peças em leque: toque mostra o tema */
  var temas = [
    { img: '../../assets/plano-linkedin/newsletter-11.webp', tipo: 'NEWSLETTER', data: 'Nº 11 · 14/01/2027', titulo: 'Caixa cheia. Quem ainda abre?', ideia: 'Uma base de e-mail menor e ativa vale mais que uma grande e parada.' },
    { img: '../../assets/plano-linkedin/newsletter-13.webp', tipo: 'NEWSLETTER', data: 'Nº 13 · 11/02/2027', titulo: 'Fim da folia. Quais marcas ficaram?', ideia: 'No Carnaval, aparecer muito não garante que a marca seja lembrada.' },
    { img: '../../assets/plano-linkedin/carrossel-regua.webp', tipo: 'CARROSSEL', data: '9 páginas · 18/02/2027', titulo: 'Antes de ligar uma régua de e-mail: 7 itens para revisar', ideia: 'Sete itens para conferir antes de ativar uma automação de e-mail.' }
  ];
  var pecas = caso.querySelectorAll('.pl-peca');
  var painel = caso.querySelector('.pl-detalhe');
  pecas.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var i = +btn.getAttribute('data-peca'), t = temas[i];
      pecas.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      if (!painel) return;
      painel.querySelector('[data-det="img"]').src = t.img;
      ['tipo', 'data', 'titulo', 'ideia'].forEach(function (k) { painel.querySelector('[data-det="' + k + '"]').textContent = t[k]; });
      painel.classList.remove('troca'); void painel.offsetWidth; painel.classList.add('troca');
      var r = painel.getBoundingClientRect(), h = window.innerHeight;
      if (r.top < 0 || r.top > h * 0.6) painel.scrollIntoView({ behavior: calmo.matches ? 'auto' : 'smooth', block: 'center' });
    });
  });

  /* Carrossel de trechos: setas, pontos e deslizar */
  var trilho = caso.querySelector('.pl-carrossel__trilho');
  var janela = caso.querySelector('.pl-carrossel__janela');
  var pontos = caso.querySelector('.pl-pontinhos');
  if (trilho && pontos) {
    var slides = trilho.children, tot = slides.length, atual = 0;
    for (var i = 0; i < tot; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Ir para o trecho ' + (i + 1));
      b.innerHTML = '<span></span>';
      (function (k) { b.addEventListener('click', function () { ir(k); }); })(i);
      pontos.appendChild(b);
    }
    function ir(k) {
      atual = (k + tot) % tot;
      trilho.style.transform = 'translateX(-' + (atual * 100) + '%)';
      Array.prototype.forEach.call(pontos.children, function (p, j) { p.setAttribute('aria-current', j === atual ? 'true' : 'false'); });
      Array.prototype.forEach.call(slides, function (s, j) { s.setAttribute('aria-hidden', j === atual ? 'false' : 'true'); });
    }
    caso.querySelectorAll('.pl-seta').forEach(function (s) {
      s.addEventListener('click', function () { ir(atual + (+s.getAttribute('data-dir'))); });
    });
    var x0 = null;
    janela.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    janela.addEventListener('touchend', function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) ir(atual + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
    ir(0);
  }
})();
