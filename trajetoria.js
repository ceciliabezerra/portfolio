/* Trajetória: legenda girando em volta da foto e linha do tempo clicável. */
(function () {
  'use strict';
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Legenda em volta da foto ---------- */
  var orbita = document.querySelector('.orbita');
  if (orbita) {
    var giro = orbita.querySelector('.orbita__giro');
    var palavras = [].slice.call(orbita.querySelectorAll('.orbita__palavra'));
    // Ângulo de cada palavra na tela sem rotação; 180 = embaixo da foto.
    var angulos = [300, 180, 60];
    var angulo = 0, parada = false, alvo = null, atual = -1, ultimo = null, quadro = null;
    var VELOCIDADE = 360 / 40000; // uma volta a cada 40 segundos

    var aplicar = function () { giro.style.setProperty('--giro', angulo.toFixed(2) + 'deg'); };
    var anguloPara = function (i) { return ((180 - angulos[i]) % 360 + 360) % 360; };
    var maisProxima = function () {
      var melhor = 0, menor = 999;
      angulos.forEach(function (a, i) {
        var tela = ((a + angulo) % 360 + 360) % 360;
        var dist = Math.abs(tela - 180);
        if (dist < menor) { menor = dist; melhor = i; }
      });
      return melhor;
    };
    var marcar = function (i) {
      atual = i;
      palavras.forEach(function (p) { p.classList.toggle('ativa', Number(p.dataset.i) === i); });
    };
    var irPara = function (i) {
      marcar(i);
      var destino = anguloPara(i);
      var base = ((angulo % 360) + 360) % 360;
      var delta = ((destino - base + 540) % 360) - 180; // caminho mais curto
      alvo = angulo + delta;
      if (calmo.matches) { angulo = alvo; alvo = null; aplicar(); }
      else pedir();
    };
    var passo = function (t) {
      quadro = null;
      var dt = ultimo == null ? 16 : Math.min(t - ultimo, 64);
      ultimo = t;
      if (alvo != null) {
        angulo += (alvo - angulo) * Math.min(1, dt / 120);
        if (Math.abs(alvo - angulo) < 0.05) { angulo = alvo; alvo = null; }
      } else if (!parada) {
        angulo += VELOCIDADE * dt;
      }
      aplicar();
      if (!parada || alvo != null) pedir();
    };
    var pedir = function () { if (!quadro && !document.hidden) quadro = requestAnimationFrame(passo); };
    var parar = function () {
      if (parada) return;
      parada = true; orbita.classList.add('parada'); irPara(maisProxima());
    };
    var seguir = function () {
      if (!parada || orbita.contains(document.activeElement) && orbita.matches(':focus-within')) return;
      parada = false; orbita.classList.remove('parada'); marcar(-1); alvo = null; ultimo = null;
      if (!calmo.matches) pedir();
    };

    orbita.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') parar(); });
    orbita.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') seguir(); });
    orbita.addEventListener('focus', parar);
    orbita.addEventListener('blur', function () { parada = true; seguir(); });
    // Toque ou clique: para e passa para a próxima palavra.
    orbita.addEventListener('click', function () {
      if (!parada) { parar(); return; }
      irPara((atual + 1) % angulos.length);
    });
    orbita.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault(); parar(); irPara((atual + 1) % angulos.length);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault(); parar(); irPara((atual + angulos.length - 1) % angulos.length);
      }
    });
    document.addEventListener('visibilitychange', function () { ultimo = null; if (!document.hidden && !parada && !calmo.matches) pedir(); });

    orbita.setAttribute('tabindex', '0');
    orbita.setAttribute('role', 'group');
    orbita.setAttribute('aria-label', 'Foto da Cecília com as palavras marketing, conteúdo e decisões em volta');
    aplicar();
    if (!calmo.matches) pedir(); else { parada = true; orbita.classList.add('parada'); irPara(1); }
  }

  /* ---------- Linha do tempo ---------- */
  var linha = document.querySelector('.linha');
  if (linha) {
    var largo = window.matchMedia('(min-width: 901px)');
    var podeHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    var marcos = [].slice.call(linha.querySelectorAll('.linha__marco'));
    var resumoDe = function (b) { return document.getElementById(b.getAttribute('aria-controls')); };
    var abrir = function (b, foco) {
      marcos.forEach(function (m) {
        var aberto = m === b;
        m.setAttribute('aria-expanded', aberto ? 'true' : 'false');
        var r = resumoDe(m); if (r) r.hidden = !aberto;
      });
      if (foco) b.focus();
    };
    var fechar = function (b) { b.setAttribute('aria-expanded', 'false'); var r = resumoDe(b); if (r) r.hidden = true; };

    marcos.forEach(function (b, i) {
      b.addEventListener('click', function () {
        var aberto = b.getAttribute('aria-expanded') === 'true';
        if (!largo.matches && aberto) { fechar(b); return; } // no celular funciona como sanfona
        abrir(b);
      });
      b.addEventListener('mouseenter', function () { if (largo.matches && podeHover.matches) abrir(b); });
      b.addEventListener('focus', function () { if (largo.matches) abrir(b); });
      b.addEventListener('keydown', function (e) {
        var prox = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') prox = marcos[Math.min(i + 1, marcos.length - 1)];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prox = marcos[Math.max(i - 1, 0)];
        if (e.key === 'Home') prox = marcos[0];
        if (e.key === 'End') prox = marcos[marcos.length - 1];
        if (prox) { e.preventDefault(); prox.focus(); if (!largo.matches) abrir(prox); }
      });
    });
    // No computador sempre há um resumo aberto.
    var garantir = function () {
      if (largo.matches && !marcos.some(function (m) { return m.getAttribute('aria-expanded') === 'true'; })) abrir(marcos[0]);
    };
    if (largo.addEventListener) largo.addEventListener('change', garantir);

    /* "Saiba mais": abre a janela com o detalhamento */
    var dialogo = document.querySelector('.linha__dialogo');
    var origem = null;
    if (dialogo) {
      var titulo = dialogo.querySelector('#linha-dialogo-titulo');
      var quando = dialogo.querySelector('.linha__dialogo-quando');
      var corpo = dialogo.querySelector('.linha__dialogo-corpo');
      var fecharDialogo = function () { if (dialogo.open) dialogo.close(); };
      dialogo.addEventListener('close', function () { corpo.innerHTML = ''; if (origem) origem.focus(); origem = null; });
      dialogo.querySelector('.linha__fechar').addEventListener('click', fecharDialogo);
      dialogo.addEventListener('click', function (e) { if (e.target === dialogo) fecharDialogo(); });

      [].slice.call(document.querySelectorAll('.linha__mais-btn')).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var resumo = btn.closest('.linha__resumo');
          var mais = document.getElementById(btn.dataset.detalhe);
          if (!resumo || !mais) return;
          titulo.textContent = resumo.querySelector('h3').textContent;
          quando.textContent = resumo.querySelector('.linha__quando').textContent;
          corpo.innerHTML = '';
          [].slice.call(mais.children).forEach(function (n) { corpo.appendChild(n.cloneNode(true)); });
          origem = btn;
          if (typeof dialogo.showModal === 'function') dialogo.showModal();
          else { mais.hidden = false; btn.hidden = true; } // navegador antigo: mostra o detalhe no lugar
        });
      });
    }
  }
})();
