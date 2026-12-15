const examples = [...document.querySelectorAll('.case .piece-media > img')];
if (examples.length && typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  const dialog = document.createElement('dialog');
  dialog.className = 'zoom-dialog';
  dialog.setAttribute('aria-label', 'Peça ampliada');
  const close = document.createElement('button');
  close.className = 'zoom-close';
  close.type = 'button';
  close.innerHTML = 'Fechar <svg class="icone-x" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const enlarged = document.createElement('img');
  enlarged.alt = '';
  dialog.append(close, enlarged);
  document.body.append(dialog);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  examples.forEach((image) => {
    const open = document.createElement('button');
    open.className = 'zoom-trigger';
    open.type = 'button';
    open.setAttribute('aria-label', `Ampliar: ${image.alt}`);
    const label = document.createElement('span');
    label.textContent = 'Ampliar +';
    image.before(open);
    open.append(image, label);
    open.addEventListener('click', () => {
      enlarged.src = image.currentSrc || image.src;
      enlarged.alt = image.alt;
      dialog.showModal();
    });
  });
}

const mobileMenu = document.querySelector('.mobile-menu');
if (mobileMenu) {
  const trigger = mobileMenu.querySelector('summary');
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => { mobileMenu.open = false; });
  });
  document.addEventListener('click', (event) => {
    if (mobileMenu.open && !mobileMenu.contains(event.target)) mobileMenu.open = false;
  });
  mobileMenu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !mobileMenu.open) return;
    event.stopPropagation();
    mobileMenu.open = false;
    trigger.focus();
  });
}

const carouselCases = [...document.querySelectorAll('.carousel-case')];
if (carouselCases.length) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scrollBehavior = () => reduceMotion.matches ? 'auto' : 'smooth';
  carouselCases.forEach((card) => {
    const track = card.querySelector('.carousel-track');
    const slides = [...track.querySelectorAll('.carousel-slide')];
    const previous = card.querySelector('[data-step="-1"]');
    const next = card.querySelector('[data-step="1"]');
    const count = card.querySelector('.carousel-count');
    const dots = [...card.querySelectorAll('[data-slide]')];
    const controls = card.querySelector('.carousel-controls');
    let pips = [];
    if (controls && !dots.length && slides.length > 1) {
      const bar = document.createElement('div');
      bar.className = 'carousel-pips';
      bar.setAttribute('aria-hidden', 'true');
      slides.forEach(() => bar.append(document.createElement('span')));
      controls.querySelector('.carousel-navigation').after(bar);
      pips = [...bar.children];
    }
    const currentIndex = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    const updateControls = () => {
      const index = currentIndex();
      previous.disabled = index === 0;
      next.disabled = index >= slides.length - 1;
      count.textContent = `Tela ${index + 1} de ${slides.length}`;
      dots.forEach((dot, position) => dot.setAttribute('aria-pressed', String(position === index)));
      pips.forEach((pip, position) => pip.classList.toggle('ativo', position === index));
    };
    const move = (step) => {
      const index = Math.max(0, Math.min(slides.length - 1, currentIndex() + step));
      track.scrollTo({ left: index * track.clientWidth, behavior: scrollBehavior() });
    };
    dots.forEach((dot) => dot.addEventListener('click', () => {
      track.scrollTo({ left: Number(dot.dataset.slide) * track.clientWidth, behavior: scrollBehavior() });
    }));
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('scroll', updateControls, { passive: true });
    track.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    });
    // Keep the current slide aligned after rotation or a width change.
    if ('ResizeObserver' in window) {
      let index = 0;
      let observedWidth = track.clientWidth;
      track.addEventListener('scroll', () => { index = currentIndex(); }, { passive: true });
      new ResizeObserver(() => {
        if (Math.abs(track.clientWidth - observedWidth) < 1) return;
        observedWidth = track.clientWidth;
        track.scrollTo({ left: index * track.clientWidth, behavior: 'auto' });
        updateControls();
      }).observe(track);
    }
  });

  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const themeSelector = document.querySelector('#carousel-theme');
  const applyCarouselFilter = category => {
    filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    carouselCases.forEach(card => {
      const wasHidden = card.hidden;
      card.hidden = category !== 'Todos' && card.dataset.category !== category;
      if (wasHidden && !card.hidden && !reduceMotion.matches && typeof card.animate === 'function') {
        card.animate([{opacity:.65,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}], {duration:280,easing:'cubic-bezier(.2,.65,.3,1)'});
      }
    });
    if (themeSelector) themeSelector.value = category;
    const total = carouselCases.filter(card => !card.hidden).length;
    document.querySelector('.carousel-status').textContent = `${total} ${total === 1 ? 'carrossel' : 'carrosséis'}`;
  };
  filterButtons.forEach(button => button.addEventListener('click', () => applyCarouselFilter(button.dataset.filter)));
  if (themeSelector) themeSelector.addEventListener('change', () => applyCarouselFilter(themeSelector.value));
  applyCarouselFilter(themeSelector ? themeSelector.value : 'Todos');

  if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
    const viewer = document.createElement('dialog');
    viewer.className = 'carousel-viewer';
    viewer.setAttribute('aria-label', 'Leitura ampliada do carrossel');
    viewer.innerHTML = '<div class="carousel-viewer-bar"><button type="button" class="viewer-previous" aria-label="Tela anterior">←</button><span class="carousel-viewer-count" aria-live="polite"></span><button type="button" class="viewer-next" aria-label="Próxima tela">→</button><button type="button" class="viewer-close">Fechar <svg class="icone-x" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><img alt="">';
    document.body.append(viewer);
    const image = viewer.querySelector('img');
    const previous = viewer.querySelector('.viewer-previous');
    const next = viewer.querySelector('.viewer-next');
    let images = [];
    let active = 0;
    const showSlide = () => {
      image.src = images[active].currentSrc || images[active].src;
      image.alt = images[active].alt;
      previous.disabled = active === 0;
      next.disabled = active === images.length - 1;
      viewer.querySelector('.carousel-viewer-count').textContent = `${active + 1} / ${images.length}`;
    };
    previous.addEventListener('click', () => { active--; showSlide(); });
    next.addEventListener('click', () => { active++; showSlide(); });
    viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); });
    viewer.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' && !next.disabled) { event.preventDefault(); active++; showSlide(); }
      if (event.key === 'ArrowLeft' && !previous.disabled) { event.preventDefault(); active--; showSlide(); }
    });
    document.querySelectorAll('.carousel-enlarge').forEach((button) => {
      button.addEventListener('click', () => {
        const card = button.closest('.carousel-case');
        images = [...card.querySelectorAll('.carousel-slide img')];
        active = images.indexOf(button.querySelector('img'));
        showSlide();
        viewer.showModal();
      });
    });
  }
}

// Close a submenu after selection or outside interaction, and support Escape.
const navigationGroups = [...document.querySelectorAll('.top .nav-group')];
navigationGroups.forEach((group) => {
  group.addEventListener('toggle', () => {
    if (!group.open) return;
    navigationGroups.forEach((other) => { if (other !== group) other.open = false; });
  });
  group.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => { group.open = false; });
  });
  group.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !group.open) return;
    event.stopPropagation();
    group.open = false;
    group.querySelector('summary').focus();
  });
});
document.addEventListener('click', (event) => {
  navigationGroups.forEach((group) => {
    if (group.open && !group.contains(event.target)) group.open = false;
  });
});


// Decorative layers respond to a mouse, touch and mobile scrolling.
const portraitArtwork = document.querySelector('.home .portrait');
if (portraitArtwork) {
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const touchPointer = matchMedia('(hover: none), (pointer: coarse)');
  let portraitFrame = 0, releaseTimer = 0, visible = true;
  const resetPortrait = () => {
    cancelAnimationFrame(portraitFrame);
    clearTimeout(releaseTimer);
    ['--portrait-x','--portrait-y','--portrait-angle','--portrait-press'].forEach(name => portraitArtwork.style.removeProperty(name));
  };
  const movePortrait = (event) => {
    if (motionPreference.matches) return;
    clearTimeout(releaseTimer);
    const bounds = portraitArtwork.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1));
    cancelAnimationFrame(portraitFrame);
    portraitFrame = requestAnimationFrame(() => {
      portraitArtwork.style.setProperty('--portrait-x', `${x * 11}px`);
      portraitArtwork.style.setProperty('--portrait-y', `${y * 9}px`);
      portraitArtwork.style.setProperty('--portrait-angle', `${x * 5 - y * 3}deg`);
      if (event.pointerType !== 'mouse') portraitArtwork.style.setProperty('--portrait-press', '3deg');
    });
  };
  portraitArtwork.addEventListener('pointerdown', movePortrait, {passive:true});
  portraitArtwork.addEventListener('pointermove', movePortrait, {passive:true});
  portraitArtwork.addEventListener('pointerup', () => { releaseTimer = setTimeout(resetPortrait, 240); });
  portraitArtwork.addEventListener('pointerleave', resetPortrait);
  portraitArtwork.addEventListener('pointercancel', resetPortrait);
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => { visible = entries[0].isIntersecting; portraitArtwork.dataset.motionVisible = String(visible); }).observe(portraitArtwork);
  let scrollFrame = 0;
  const updateScroll = () => {
    if (motionPreference.matches || !touchPointer.matches || !visible) return;
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => {
      const bounds = portraitArtwork.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (innerHeight / 2 - bounds.top - bounds.height / 2) / innerHeight));
      portraitArtwork.style.setProperty('--portrait-scroll', `${progress * 16}px`);
    });
  };
  window.addEventListener('scroll', updateScroll, {passive:true});
  const resetAll = () => { resetPortrait(); cancelAnimationFrame(scrollFrame); portraitArtwork.style.removeProperty('--portrait-scroll'); updateScroll(); };
  motionPreference.addEventListener('change', resetAll);
  touchPointer.addEventListener('change', resetAll);
  window.addEventListener('blur', resetPortrait);
  updateScroll();
}

// Help stays available on hover, keyboard focus and explicit touch/click.
const contactHelp = [...document.querySelectorAll('.contact-option')].map(option => {
  const button = option.querySelector('.contact-info');
  const tooltip = option.querySelector('.contact-tooltip');
  let pinned = false;
  const show = open => { tooltip.hidden = !open; button.setAttribute('aria-expanded', String(open)); };
  const close = () => { pinned = false; show(false); };
  button.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') show(true); });
  option.addEventListener('pointerleave', () => { if (!pinned && document.activeElement !== button) show(false); });
  button.addEventListener('focus', () => { contactHelp.forEach(item => { if (item.option !== option) item.close(); }); show(true); });
  button.addEventListener('blur', () => { if (!pinned) show(false); });
  button.addEventListener('click', () => {
    const next = !pinned;
    contactHelp.forEach(item => { if (item.option !== option) item.close(); });
    pinned = next; show(next);
  });
  button.addEventListener('keydown', event => { if (event.key === 'Escape') { event.stopPropagation(); close(); } });
  return {option, close};
});
document.addEventListener('click', event => { contactHelp.forEach(item => { if (!item.option.contains(event.target)) item.close(); }); });

// Reveal once, gently, while keeping all content usable without JavaScript.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('motion-reveal');
      revealObserver.unobserve(entry.target);
    });
  }, {threshold:.08});
  document.querySelectorAll('.piece,.editorial,.contact-card,.entries article,.seo-examples article,.carousel-case,.press-story').forEach(el => revealObserver.observe(el));

  const projectCards = document.querySelectorAll('.home .project-cards > .project-card');
  if (projectCards.length) {
    const projectObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        const previousCard = card.previousElementSibling;
        if (previousCard?.offsetTop === card.offsetTop) card.classList.add('project-arrive-delayed');
        card.classList.add('project-arrive');
        projectObserver.unobserve(card);
      });
    });
    projectCards.forEach(card => projectObserver.observe(card));
    document.addEventListener('portfolio:projects-added', event => {
      event.detail.forEach(card => projectObserver.observe(card));
    });
  }
}

document.addEventListener('keydown', event => { if (event.key === 'Escape') contactHelp.forEach(item => item.close()); });

// Context starts closed at every width; resizing keeps the reader’s choice.
// Motion accompanies a change of state, leaving reading text steady afterward.
document.querySelectorAll('.project-context,.piece-copy,.carousel-strategy,.press-note').forEach(panel => {
  panel.addEventListener('toggle', () => {
    if (!panel.open || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const content = panel.querySelector('.project-context-content,.piece-copy-content,.press-note-content') || panel.querySelector('summary + div');
    if (content && typeof content.animate === 'function') content.animate([{opacity:.65,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}], {duration:220,easing:'ease-out'});
  });
});
if (document.body.classList.contains('project-page')) {
  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<span></span>';
  document.body.append(progress);
  let readingFrame = 0;
  const updateReadingProgress = () => {
    if (readingFrame) return;
    readingFrame = requestAnimationFrame(() => {
      const range = document.documentElement.scrollHeight - innerHeight;
      const ratio = range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0;
      progress.style.setProperty('--reading-progress', String(ratio));
      readingFrame = 0;
    });
  };
  addEventListener('scroll', updateReadingProgress, {passive:true});
  addEventListener('resize', updateReadingProgress, {passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(updateReadingProgress).observe(document.body);
  updateReadingProgress();
}

// Animate only between the two known follower counts; no monthly history is implied.
document.querySelectorAll('.channel-growth').forEach(panel => {
  const count = panel.querySelector('[data-growth-count]');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let observer;
  const finish = () => {
    cancelAnimationFrame(frame);
    count.textContent = '90';
    panel.style.setProperty('--growth-progress', '1');
    panel.dataset.growthState = 'complete';
  };
  const start = () => {
    if (panel.dataset.growthState) return;
    observer?.unobserve(panel);
    if (preference.matches) return finish();
    panel.dataset.growthState = 'animating';
    const began = performance.now();
    const update = now => {
      const elapsed = Math.max(0, Math.min((now - began) / 2000, 1));
      const eased = 1 - Math.pow(1 - elapsed, 3);
      count.textContent = String(Math.round(20 + 70 * eased));
      panel.style.setProperty('--growth-progress', String((20 + 70 * eased) / 90));
      if (elapsed < 1 && !preference.matches) frame = requestAnimationFrame(update);
      else finish();
    };
    count.textContent = '20';
    panel.style.setProperty('--growth-progress', String(20 / 90));
    frame = requestAnimationFrame(update);
  };
  if ('IntersectionObserver' in window && !preference.matches) {
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) start();
    }, { threshold: .35 });
    observer.observe(panel);
  } else finish();
  preference.addEventListener('change', event => { if (event.matches) finish(); });
});

const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  const topLink = document.querySelector('.top .signature');
  const updateBackToTop = () => {
    backToTop.hidden = window.scrollY < Math.min(480, window.innerHeight * 0.65);
  };

  window.addEventListener('scroll', updateBackToTop, { passive: true });
  window.addEventListener('resize', updateBackToTop);
  backToTop.addEventListener('click', () => {
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    topLink.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });
  updateBackToTop();
}

// One accessible area filter spans published work, author content and labs.
const areaBrowser = document.querySelector('.area-browser');
if (areaBrowser) {
  const buttons = [...areaBrowser.querySelectorAll('[data-area]')];
  const cards = [...document.querySelectorAll('[data-project-area]')];
  buttons.forEach(button => button.addEventListener('click', () => {
    const area = button.dataset.area;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    cards.forEach(card => { card.hidden = area !== 'todos' && !card.dataset.projectArea.split(' ').includes(area); });
    areaBrowser.dataset.activeArea = area;
    const count = cards.filter(card => !card.hidden).length;
    areaBrowser.querySelector('.area-status').textContent = count + (count === 1 ? ' projeto disponível' : ' projetos e conteúdos disponíveis') + ' · ' + button.querySelector('strong').textContent;
  }));
}
