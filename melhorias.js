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
    // roda quando o cartão aparece na tela (uma vez) e de novo ao passar o mouse ou tocar
    if ('IntersectionObserver' in window) {
      var olho = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (e) { if (e.isIntersecting) { tocarCanal(); olho.disconnect(); } });
      }, { threshold: .6 });
      olho.observe(canal);
    } else tocarCanal();
    canal.addEventListener('pointerenter', tocarCanal);
  }

  /* ---------- Régua de CRM interativa (exemplo ilustrativo) ---------- */
  var regua = document.getElementById('regua');
  if (regua) (function () {
    var J = {
      cadastro: { metrica: 'cadastros concluídos em 7 dias', etapas: [
        ['Gatilho', 'Saiu no passo 2', 'Abandono registrado no app'],
        ['+1 h · push', 'Continue de onde parou', 'Curto, sem oferta'],
        ['+24 h · e-mail', 'O que falta e por quê', 'Teste A/B de assunto'],
        ['+72 h · WhatsApp', 'Ajuda humana', 'Só com consentimento']] },
      inativo: { metrica: 'clientes reativados em 14 dias', etapas: [
        ['Gatilho', '30 dias sem abrir', 'Segmento por último acesso'],
        ['Dia 0 · e-mail', 'Uma novidade útil', 'Valor antes da oferta'],
        ['Dia 5 · push', 'Oferta personalizada', 'Grupo controle de 10%'],
        ['Dia 14', 'Sai da régua', 'Evita cansar a base']] },
      aniversario: { metrica: 'cliques e encaminhamentos', etapas: [
        ['3 dias antes', 'Lista de brindes', 'Pauta por mês de nascimento'],
        ['No dia · WhatsApp', 'Card para encaminhar', 'Feito para ser compartilhado'],
        ['+2 dias · e-mail', 'Oferta do mês', 'Só para quem clicou'],
        ['Depois', 'Planilha da semana', 'Ajusta a próxima rodada']] }
    };
    var ICO = {
      raio: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
      sino: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
      email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
      whats: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 10c0 3 2 5 5 5"/>',
      porta: '<path d="M14 3H6v18h8"/><path d="M14 12h7M18 9l3 3-3 3"/>',
      presente: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8c-2-4-6-4-6-1s6 1 6 1c2-4 6-4 6-1s-6 1-6 1"/>',
      grafico: '<path d="M4 20h16"/><rect x="6" y="12" width="3" height="6" rx="1"/><rect x="11" y="8" width="3" height="10" rx="1"/><rect x="16" y="4" width="3" height="14" rx="1"/>'
    };
    function icone(e) {
      var q = (e[0] + ' ' + e[1]).toLowerCase(), k = 'raio';
      if (q.indexOf('whatsapp') > -1) k = 'whats';
      else if (q.indexOf('e-mail') > -1) k = 'email';
      else if (q.indexOf('push') > -1) k = 'sino';
      else if (q.indexOf('sai da') > -1) k = 'porta';
      else if (q.indexOf('brindes') > -1) k = 'presente';
      else if (q.indexOf('planilha') > -1) k = 'grafico';
      return '<span class="regua__icone" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICO[k] + '</svg></span>';
    }
    var PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg><span>Ver acontecer</span>';
    var lista = regua.querySelector('[data-regua-etapas]');
    var metrica = regua.querySelector('[data-regua-metrica]');
    var play = regua.querySelector('[data-regua-play]');
    var botoes = regua.querySelectorAll('[data-momento]');
    var timer = null, ativa = -1;

    function pintar() {
      lista.classList.toggle('tocando', ativa >= 0);
      Array.prototype.forEach.call(lista.children, function (li, i) {
        li.classList.toggle('ativa', i === ativa);
        li.classList.toggle('futura', ativa >= 0 && i > ativa);
        if (i === ativa) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
    }
    function parar() {
      if (timer) { clearInterval(timer); timer = null; }
      play.innerHTML = PLAY;
      play.setAttribute('aria-pressed', 'false');
    }
    function mostrar(chave) {
      parar(); ativa = -1;
      var d = J[chave];
      lista.innerHTML = d.etapas.map(function (e) {
        return '<li class="regua__etapa">' + icone(e) + '<span class="regua__quando">' + e[0] + '</span><strong>' + e[1] + '</strong><span class="regua__porque">' + e[2] + '</span></li>';
      }).join('');
      metrica.textContent = d.metrica;
      botoes.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-momento') === chave)); });
      pintar();
    }
    botoes.forEach(function (b) { b.addEventListener('click', function () { mostrar(b.getAttribute('data-momento')); }); });
    mostrar('cadastro');
    play.setAttribute('aria-pressed', 'false');
    play.addEventListener('click', function () {
      if (timer) { parar(); return; }
      if (ativa < 0 || ativa >= lista.children.length - 1) ativa = 0;
      pintar();
      play.textContent = 'Pausar';
      play.setAttribute('aria-pressed', 'true');
      timer = setInterval(function () {   // cada etapa acende a cada 1,4 s
        ativa++;
        if (ativa >= lista.children.length) { ativa = -1; parar(); }
        pintar();
      }, 1400);
    });
  })();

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

/* Animação ao rolar e números que contam até o valor (dez/2026) */
(function () {
  'use strict';
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calmo || !('IntersectionObserver' in window)) return;

  var grupos = [
    '.home .faco-card', '.home .regua__etapa', '.home .imprensa__veiculos li', '.sobre-fatos li',
    '.career .career-grid .panel', '.career .method > div', '.cursos .curso', '.formacao-academica',
    '.module-content .panel', '.case .piece-media', '.web-work-card',
    // nas páginas de case, como no Planejamento do LinkedIn: cada bloco entra ao rolar
    '.funil__etapa', '.case .step', '.marca-case', '.marca-acoes li', '.releases-page .resultado',
    '.piece', '.editorial', '.contact-card', '.entries article', '.seo-examples article', '.carousel-case', '.press-story'
  ];
  var vistos = new IntersectionObserver(function (itens) {
    itens.forEach(function (e) {
      if (!e.isIntersecting) return;
      var alvo = e.target; alvo.classList.add('rv-on'); vistos.unobserve(alvo);
      // depois de aparecer, devolve o hover e as transições próprias do elemento
      setTimeout(function () { alvo.classList.remove('rv', 'rv-on'); alvo.style.removeProperty('--rv-i'); }, 1200);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  var marcar = function (el, i) {
    if (el.classList.contains('rv') || el.closest('.rv') || el.closest('details')) return;
    for (var p = el.parentElement; p && p !== document.body; p = p.parentElement) { // dentro de área que rola ou recorta: não esconde
      var st = getComputedStyle(p); if (st.overflowX !== 'visible' || st.overflowY !== 'visible') return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // já visível: não esconde
    el.classList.add('rv'); el.style.setProperty('--rv-i', String(i % 4)); vistos.observe(el);
  };
  grupos.forEach(function (sel) {
    [].slice.call(document.querySelectorAll(sel)).forEach(marcar);
  });

  /* Como no Planejamento do LinkedIn: em todas as páginas, cada bloco entra ao rolar.
     Seção com cartões já animados acima: entram o título e os textos dela; seção sem: entra inteira. */
  if (!document.querySelector('.plano')) {
    var itens = grupos.join(',');
    [].slice.call(document.querySelectorAll('main section')).forEach(function (sec) {
      if (sec.parentElement.closest('main section')) return; // só as seções de primeiro nível
      if (sec.querySelector('.carousel-track, .wpp-celular')) {
        // carrossel e celular animado têm movimento próprio: só o cabeçalho entra
        [].slice.call(sec.children).forEach(function (f, i) { if (!f.querySelector('.carousel-track, .wpp-celular') && !f.matches('.carousel-case, .wpp-celular')) marcar(f, i); });
        return;
      }
      if (sec.querySelector(itens)) {
        [].slice.call(sec.children).forEach(function (f, i) { if (!f.matches(itens) && !f.querySelector(itens)) marcar(f, i); });
      } else if (sec.offsetHeight > window.innerHeight * 1.4) {
        // seção alta demais para entrar inteira: entram as partes, uma depois da outra
        [].slice.call(sec.children).forEach(marcar);
      } else marcar(sec, 0);
    });
  }

  /* Números: 1.000+, 6 veículos, 7 edições, 12 carrosséis, 20 mil → 90 mil */
  var formato = function (n, mil) { return mil ? n.toLocaleString('pt-BR') : String(n); };
  var contar = function (el) {
    var original = el.textContent;
    var partes = original.split(/(\d[\d.]*)/);
    var alvos = [];
    partes.forEach(function (p, i) { if (/^\d[\d.]*$/.test(p)) alvos.push({ i: i, valor: Number(p.replace(/\./g, '')), mil: p.indexOf('.') > -1 }); });
    if (!alvos.length) return;
    el.setAttribute('aria-label', original);
    var inicio = null, duracao = 1200;
    var quadro = function (t) {
      if (inicio == null) inicio = t;
      var k = Math.min(1, (t - inicio) / duracao); k = 1 - Math.pow(1 - k, 3);
      var copia = partes.slice();
      alvos.forEach(function (a) { copia[a.i] = formato(Math.round(a.valor * k), a.mil); });
      el.textContent = copia.join('');
      if (k < 1) requestAnimationFrame(quadro); else el.textContent = original;
    };
    requestAnimationFrame(quadro);
  };
  var numeros = new IntersectionObserver(function (itens) {
    itens.forEach(function (e) { if (e.isIntersecting) { contar(e.target); numeros.unobserve(e.target); } });
  }, { threshold: 0.6 });
  [].slice.call(document.querySelectorAll('.home .portfolio-proof strong, .career .destaque-num strong, .sobre-fatos strong'))
    .forEach(function (el) { if (/\d/.test(el.textContent)) numeros.observe(el); });
})();

/* Logos dos portais: se a imagem não carregar, some sem deixar ícone quebrado */
(function () {
  document.querySelectorAll('img.portal-logo').forEach(function (i) {
    function tira() { i.remove(); }
    if (i.complete && !i.naturalWidth) tira(); else i.addEventListener('error', tira);
  });
})();

/* Menu do topo: destaca a seção que está na tela (só na página inicial) */
(function () {
  const links = Array.from(document.querySelectorAll('.nav-principal a[data-secao]'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  const secoes = links.map(a => document.getElementById(a.dataset.secao)).filter(Boolean);
  if (!secoes.length) return;
  const marcar = id => links.forEach(a => {
    const sim = a.dataset.secao === id;
    a.classList.toggle('atual', sim);
    if (sim) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  const obs = new IntersectionObserver(entradas => {
    entradas.forEach(e => { if (e.isIntersecting) marcar(e.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secoes.forEach(s => obs.observe(s));
})();

/* Ferramentas: anima as telas quando o card aparece */
(function () {
  var cards = document.querySelectorAll('.ferr');
  if (!cards.length) return;
  if (!('IntersectionObserver' in window)) { cards.forEach(function (c) { c.classList.add('visivel'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('visivel'); io.unobserve(e.target); } });
  }, { threshold: .3 });
  cards.forEach(function (c) { io.observe(c); });
})();
