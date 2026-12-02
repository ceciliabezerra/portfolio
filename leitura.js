import { palettes } from './paletas.js?v=2';
import { validPalette, paletteVariables } from './paleta-custom.js?v=1';
import { editableFields, pagePath, readOverrides, applyOverrides, applyField } from './campos.js?v=4';

const root = document.documentElement;
const modeKey = 'portfolio-visualizacao';
const paletteKey = 'portfolio-paleta';
const customKey = 'portfolio-paleta-personalizada';
const systemMode = matchMedia('(prefers-color-scheme: dark)');
const params = new URLSearchParams(location.search);
const isPalettePreview = window.parent !== window && params.has('previa-paleta');

function stored(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function remember(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}
let activeDefinition;
let customVariables = [];
function refreshCustom() {
  for (const name of customVariables) root.style.removeProperty(name);
  customVariables = [];
  if (!activeDefinition) return;
  const variables = paletteVariables(activeDefinition, root.dataset.mode);
  customVariables = Object.keys(variables);
  for (const [name, color] of Object.entries(variables)) root.style.setProperty(name, color);
}

export function showPalette(value, customPalette) {
  activeDefinition = validPalette(customPalette) ? customPalette : null;
  root.dataset.palette = activeDefinition ? 'custom' : Object.hasOwn(palettes, value) ? value : 'original';
  refreshCustom();
}
export function applyPalette(value, customPalette) {
  showPalette(value, customPalette);
  remember(paletteKey, value);
  remember(customKey, JSON.stringify(customPalette || null));
}

let cachedDefinition;
try { cachedDefinition = JSON.parse(stored(customKey)); } catch {}
const preference = ['dia', 'noite'].includes(stored(modeKey)) && stored(modeKey);
root.dataset.mode = isPalettePreview ? (params.get('modo') === 'noite' ? 'noite' : 'dia') :
  preference || (systemMode.matches ? 'noite' : 'dia');
showPalette(isPalettePreview ? params.get('paleta') : stored(paletteKey), isPalettePreview ? null : cachedDefinition);

const header = document.querySelector('header.top');
const modeButtons = [];
function showMode(mode) {
  root.dataset.mode = mode;
  refreshCustom();
  modeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.value === mode)));
}
if (header) {
  const controls = document.createElement('div');
  controls.className = 'mode-choice';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Modo de visualização');
  for (const [value, label, icon] of [['dia', 'Dia', '☀'], ['noite', 'Noite', '☾']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.value = value;
    button.setAttribute('aria-label', label);
    const mark = document.createElement('span');
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = icon;
    const wording = document.createElement('span');
    wording.className = 'mode-label';
    wording.textContent = label;
    button.append(mark, wording);
    button.addEventListener('click', () => {
      showMode(value);
      remember(modeKey, value);
    });
    controls.append(button);
    modeButtons.push(button);
  }
  if (isPalettePreview) controls.inert = true;
  header.append(controls);
  showMode(root.dataset.mode);
  systemMode.addEventListener('change', event => {
    if (!isPalettePreview && !stored(modeKey)) showMode(event.matches ? 'noite' : 'dia');
  });
}

const path = pagePath(location.pathname);
const fields = document.querySelector('main#principal') && !path.startsWith('/conteudos/') && !path.startsWith('/laboratorios/') && path !== '/trajetoria/' ? editableFields(document) : [];
const pendingPreviewChanges = new Map();
if (fields.length) {
  readOverrides(path).then(changes => {
    applyOverrides(fields, changes.filter(change => !pendingPreviewChanges.has(change.field)));
  }).catch(() => {});
}

if (isPalettePreview) {
  root.dataset.editingPreview = 'true';
  const byKey = new Map(fields.map(field => [field.key, field]));
  const mapped = new Map();
  for (const field of fields) {
    const target = field.node.nodeType === Node.TEXT_NODE ? field.node.parentElement : field.node;
    target.dataset.previewEditable = 'true';
    if (!mapped.has(target)) mapped.set(target, []);
    mapped.get(target).push(field.key);
  }
  let highlighted;
  function highlight(target) {
    highlighted?.removeAttribute('data-preview-selected');
    highlighted = target;
    target?.setAttribute('data-preview-selected', 'true');
  }
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== window.parent) return;
    const data = event.data;
    if (data?.type === 'portfolio:palette-preview') {
      showPalette(data.palette, data.customPalette);
      showMode(data.mode === 'noite' ? 'noite' : 'dia');
    }
    if (data?.page !== path) return;
    const field = byKey.get(data.key);
    if (!field) return;
    if (data.type === 'portfolio:preview-field') {
      pendingPreviewChanges.set(data.key, data.change);
      applyField(field, data.change);
    } else if (data.type === 'portfolio:highlight-field') {
      const target = field.node.nodeType === Node.TEXT_NODE ? field.node.parentElement : field.node;
      highlight(target);
    }
  });
  document.addEventListener('click', event => {
    const element = event.target.closest?.('[data-preview-editable]');
    if (element) {
      if (!element.closest('summary')) event.preventDefault();
      event.stopPropagation();
      highlight(element);
      const keys = [...new Set([...mapped.get(element), ...(mapped.get(element.closest('a[href]')) || []).filter(key => key.startsWith('a-'))])];
      window.parent.postMessage({ type: 'portfolio:pick-field', page: path, keys }, location.origin);
      return;
    }
    if (event.target.closest?.('a')) event.preventDefault();
  }, true);
}

const sections = [
  ['project', document.querySelector('.home #trabalhos .project-cards'), 'project'],
  ['press', document.querySelector('.releases-page .press-journal'), 'press'],
  ['newsletter', document.querySelector('.newsletter-page #edicoes .edition-list') ||
    document.querySelector('.newsletter-page .edition-list'), 'newsletter'],
];

function make(tag, className = '', value = '') {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value) el.textContent = value;
  return el;
}

function renderCard(entry, kind) {
  const href = '/conteudos/' + encodeURIComponent(entry.id) + '/';
  const project = kind === 'project';
  const article = make(project ? 'a' : 'article', project ? 'project-card' : kind === 'press' ? 'press-story added-press' : 'editorial');
  const cover = make(kind === 'newsletter' ? 'a' : 'div', project ? 'card-media' : kind === 'press' ? 'release-visual' : 'edition-cover');
  if (kind === 'newsletter') cover.href = href;
  if (entry.cover) {
    const image = make('img');
    image.src = '/capas/' + encodeURIComponent(entry.cover);
    image.alt = entry.cover_alt;
    image.loading = 'lazy';
    cover.append(image);
  } else {
    cover.classList.add('added-cover');
    cover.append(make('span', '', { project: 'Projeto', press: 'Release', newsletter: 'Newsletter' }[kind]));
  }
  if (kind === 'newsletter') cover.setAttribute('aria-label', 'Ler ' + entry.title);
  if (project) article.href = href;
  const body = make('div', project ? 'card-copy' : kind === 'press' ? 'press-story-heading' : 'edition-copy');
  body.append(make('h3', '', entry.title), make('p', '', entry.summary));
  if (project) body.append(make('strong', '', 'Conhecer projeto'));
  else if (kind === 'newsletter') {
    const link = make('a', 'text-link', 'Ler edição');
    link.href = href;
    body.append(link);
  }
  article.append(cover, body);
  if (kind === 'press') {
    const button = make('a', 'text-link', 'Ler a publicação');
    button.href = href;
    const action = make('div', 'press-story-action');
    action.append(button);
    article.append(action);
  }
  return article;
}

fetch('/api/publicacao', { cache: 'no-store' }).then(response => {
  if (!response.ok) throw new Error('Publicação indisponível');
  return response.json();
}).then(({ palette, customPalette, contents }) => {
  if (!isPalettePreview) applyPalette(palette, customPalette);
  for (const [category, section, kind] of sections) {
    if (!section) continue;
    const cards = contents.filter(entry => entry.category === category).map(entry => renderCard(entry, kind));
    if (category === 'project') {
      section.append(...cards);
      document.dispatchEvent(new CustomEvent('portfolio:projects-added', { detail: cards }));
    } else section.prepend(...cards);
  }
}).catch(() => {});

if (header?.querySelector('.brand-short')) {
  const updateBrand = () => root.toggleAttribute('data-brand-compact', window.scrollY > 120);
  window.addEventListener('scroll', updateBrand, { passive: true });
  updateBrand();
}
