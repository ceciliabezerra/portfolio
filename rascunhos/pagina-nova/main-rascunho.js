/* Portfólio Cecília Bezerra — interações do menu e da primeira dobra */
(function () {
  'use strict';

  var raiz = document.documentElement;
  var reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  raiz.classList.add('js');

  /* ---------- Entrada em sequência (título → foto → botões) ---------- */
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { raiz.classList.add('pronto'); });
  });

  /* ---------- Dia / Noite (lembrado no navegador do visitante) ---------- */
  var botoesModo = document.querySelectorAll('[data-modo-btn]');
  var metaCor = document.querySelector('meta[name="theme-color"]');

  function aplicarModo(modo, salvar) {
    raiz.setAttribute('data-modo', modo);
    botoesModo.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-modo-btn') === modo));
    });
    if (metaCor) metaCor.setAttribute('content', getComputedStyle(raiz).getPropertyValue('--bg').trim());
    if (salvar) {
      try { localStorage.setItem('modo', modo); } catch (e) {}
    }
  }
  aplicarModo(raiz.getAttribute('data-modo') || 'dia', false);
  botoesModo.forEach(function (b) {
    b.addEventListener('click', function () { aplicarModo(b.getAttribute('data-modo-btn'), true); });
  });

  /* ---------- Menu compacto ---------- */
  var menu = document.getElementById('menu');
  var botaoMenu = document.querySelector('.menu-btn');

  function fecharMenu() {
    menu.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
    botaoMenu.setAttribute('aria-label', 'Abrir menu');
  }
  botaoMenu.addEventListener('click', function () {
    var abrir = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abrir);
    botaoMenu.setAttribute('aria-expanded', String(abrir));
    botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a, button')) fecharMenu();
  });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('aberto') && !e.target.closest('.topo')) fecharMenu();
  });

  /* ---------- Barra de progresso ---------- */
  var barra = document.querySelector('.progresso span');
  var agendado = false;
  function atualizarProgresso() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
    agendado = false;
  }
  window.addEventListener('scroll', function () {
    if (!agendado) { agendado = true; requestAnimationFrame(atualizarProgresso); }
  }, { passive: true });
  atualizarProgresso();

  /* ---------- Palavra alternando no título ---------- */
  var palavras = ['a pessoa certa', 'a hora certa', 'o canal certo'];
  var palavra = document.querySelector('.titulo__palavra');
  if (palavra && !reduzido) {
    var i = 0;
    setInterval(function () {
      palavra.classList.remove('entra-p');
      palavra.classList.add('sai');
      setTimeout(function () {
        i = (i + 1) % palavras.length;
        palavra.textContent = palavras[i];
        palavra.classList.remove('sai');
        void palavra.offsetWidth; // reinicia a animação
        palavra.classList.add('entra-p');
      }, 500);
    }, 2600);
  }

  /* ---------- Resumo em 30 s ---------- */
  var resumo = document.getElementById('resumo');
  var painel = resumo.querySelector('.resumo__painel');
  var aviso = resumo.querySelector('.resumo__aviso');
  var ultimoFoco = null;

  function focaveis() {
    return Array.prototype.filter.call(
      painel.querySelectorAll('a[href], button:not([disabled])'),
      function (el) { return el.offsetParent !== null; }
    );
  }
  function abrirResumo() {
    ultimoFoco = document.activeElement;
    resumo.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () {
      resumo.classList.add('aberto');
      painel.focus();
    });
  }
  function fecharResumo() {
    resumo.classList.remove('aberto');
    document.body.style.overflow = '';
    setTimeout(function () { resumo.hidden = true; }, reduzido ? 0 : 400);
    if (ultimoFoco) ultimoFoco.focus();
  }
  document.querySelectorAll('[data-abrir-resumo]').forEach(function (b) {
    b.addEventListener('click', abrirResumo);
  });
  resumo.querySelectorAll('[data-fechar-resumo]').forEach(function (b) {
    b.addEventListener('click', fecharResumo);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!resumo.hidden) fecharResumo();
      else if (menu.classList.contains('aberto')) { fecharMenu(); botaoMenu.focus(); }
    }
    if (e.key === 'Tab' && !resumo.hidden) {
      var lista = focaveis();
      if (!lista.length) return;
      var primeiro = lista[0], ultimo = lista[lista.length - 1];
      if (e.shiftKey && (document.activeElement === primeiro || document.activeElement === painel)) {
        e.preventDefault(); ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault(); primeiro.focus();
      }
    }
  });

  /* Copiar e-mail */
  var botaoCopiar = resumo.querySelector('[data-copiar]');
  botaoCopiar.addEventListener('click', function () {
    var email = botaoCopiar.getAttribute('data-copiar');
    function ok() {
      aviso.textContent = 'E-mail copiado ✓';
      setTimeout(function () { aviso.textContent = ''; }, 3000);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(ok, copiarAntigo);
    } else { copiarAntigo(); }
    function copiarAntigo() {
      var t = document.createElement('textarea');
      t.value = email; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (e) { aviso.textContent = email; }
      document.body.removeChild(t);
    }
  });
})();
