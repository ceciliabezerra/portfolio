/* =========================================================
   MELHORIAS (dez/2026): interações da primeira dobra e do menu.
   Tudo respeita "reduzir movimento": mostra direto o estado final.
   ========================================================= */
(function () {
  'use strict';
  var raiz = document.documentElement;
  var reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  raiz.classList.add('js');

  /* ---------- Entrada em sequência (título → foto → botões) ---------- */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { raiz.classList.add('pronto'); });
  });

  /* ---------- Logo animado e menu que encolhe ao rolar ---------- */
  var topo = document.querySelector('header.top');
  var logo = document.querySelector('.logo');
  var encolhido = false;

  function absorver(inicio, ponto) {
    if (!logo) return;
    logo.style.setProperty('--inicio', inicio);
    logo.style.setProperty('--ponto', ponto);
    logo.classList.add('be');
  }
  // Ao abrir: o nome completo se apresenta e vira "Cecília Be."
  if (reduzido) absorver('0s', '0s'); else absorver('1.3s', '.7s');

  function aoRolar() {
    var deveEncolher = window.scrollY > 120;
    if (deveEncolher === encolhido) return;
    encolhido = deveEncolher;
    if (topo) topo.classList.toggle('encolhido', encolhido);
    if (!logo || reduzido) return;
    if (encolhido) {
      absorver('.35s', '0s');           // ao rolar: o menu encolhe e o nome vira a marca
    } else {
      logo.classList.remove('be');      // de volta ao topo: o nome completo reaparece
    }
  }

  /* ---------- Barra de progresso ---------- */
  var barra = document.querySelector('.progresso span');
  var agendado = false;
  function atualizar() {
    agendado = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (barra) barra.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    aoRolar();
  }
  window.addEventListener('scroll', function () {
    if (!agendado) { agendado = true; requestAnimationFrame(atualizar); }
  }, { passive: true });
  // na carga, não dispara a reabertura do nome: só registra o estado
  encolhido = window.scrollY > 120;
  if (topo) topo.classList.toggle('encolhido', encolhido);
  if (barra) atualizar();

  /* ---------- Expressão que alterna no título (a cada 2,6 s) ---------- */
  var itens = document.querySelectorAll('.giro__item');
  if (itens.length > 1 && !reduzido) {
    var atual = 0;
    setInterval(function () {
      var sai = itens[atual];
      atual = (atual + 1) % itens.length;
      var entra = itens[atual];
      sai.classList.remove('ativo');
      sai.classList.add('saindo');
      entra.classList.remove('saindo');
      entra.classList.add('ativo');
      setTimeout(function () { sai.classList.remove('saindo'); }, 520);
    }, 2600);
  }

  /* ---------- Cartão do canal: pessoas chegando + 20 → 90 mil ---------- */
  var canal = document.querySelector('[data-canal]');
  var contador = canal && canal.querySelector('[data-contador]');
  var tocando = false;
  function tocarCanal() {
    if (!canal || reduzido || tocando) return;
    tocando = true;
    canal.classList.remove('tocando');
    void canal.offsetWidth; // reinicia as animações do CSS
    canal.classList.add('tocando');
    var t0 = performance.now(), dur = 1600;
    (function passo(t) {
      var p = Math.min(1, (t - t0) / dur);
      if (contador) contador.textContent = Math.round(20 + 70 * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(passo); else setTimeout(function () { tocando = false; }, 600);
    })(t0);
  }
  if (canal && !reduzido) {
    if (contador) contador.textContent = '20';
    // roda quando o cartão aparece na tela (uma vez) e de novo ao passar o mouse ou tocar
    if ('IntersectionObserver' in window) {
      var olho = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) { if (e.isIntersecting) { tocarCanal(); olho.disconnect(); } });
      }, { threshold: .6 });
      olho.observe(canal);
    } else tocarCanal();
    canal.addEventListener('pointerenter', tocarCanal);
  }

  /* ---------- Resumo em 30 s ---------- */
  var resumo = document.getElementById('resumo');
  if (!resumo) return;
  var painel = resumo.querySelector('.resumo__painel');
  var aviso = resumo.querySelector('.resumo__aviso');
  var menuCelular = document.querySelector('.mobile-menu');
  var ultimoFoco = null;

  function focaveis() {
    return Array.prototype.filter.call(painel.querySelectorAll('a[href], button:not([disabled])'), function (el) {
      return el.offsetParent !== null;
    });
  }
  function abrir() {
    ultimoFoco = document.activeElement;
    if (menuCelular) menuCelular.open = false;
    resumo.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { resumo.classList.add('aberto'); painel.focus(); });
    });
  }
  function fechar() {
    resumo.classList.remove('aberto');
    document.body.style.overflow = '';
    setTimeout(function () { resumo.hidden = true; }, reduzido ? 0 : 450);
    if (ultimoFoco && ultimoFoco.offsetParent !== null) ultimoFoco.focus();
  }
  document.querySelectorAll('[data-abrir-resumo]').forEach(function (b) { b.addEventListener('click', abrir); });
  resumo.querySelectorAll('[data-fechar-resumo]').forEach(function (b) { b.addEventListener('click', fechar); });
  document.addEventListener('keydown', function (e) {
    if (resumo.hidden) return;
    if (e.key === 'Escape') { fechar(); return; }
    if (e.key === 'Tab') { // foco preso dentro do painel
      var lista = focaveis();
      if (!lista.length) return;
      var primeiro = lista[0], ultimo = lista[lista.length - 1];
      if (e.shiftKey && (document.activeElement === primeiro || document.activeElement === painel)) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
    }
  });

  var copiar = resumo.querySelector('[data-copiar]');
  if (copiar) copiar.addEventListener('click', function () {
    var email = copiar.getAttribute('data-copiar');
    function ok() {
      copiar.textContent = 'E-mail copiado ✓';
      aviso.textContent = 'E-mail copiado ✓';
      setTimeout(function () { copiar.textContent = 'Copiar e-mail'; aviso.textContent = ''; }, 3000);
    }
    function antigo() {
      var t = document.createElement('textarea');
      t.value = email; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (e) { aviso.textContent = email; }
      document.body.removeChild(t);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(email).then(ok, antigo);
    else antigo();
  });
})();
