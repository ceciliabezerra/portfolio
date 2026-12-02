const blocks = 'main :is(h1,h2,h3,h4,p,li,figcaption,summary,strong), .footer :is(h2,p,small)';
const extra = 'main :is(a,button,span):not(.brand-full,.brand-short), .top :is(.signature,.mobile-menu a,.nav-group > summary), .footer a';
const imageSelector = 'main img, .footer img';
const linkSelector = 'main a[href], .footer a[href], .top a[href]';
const part = value => value.trim().replace(/\s+/g, ' ');
const labels = { H1: 'Título principal', H2: 'Título de seção', H3: 'Título', H4: 'Subtítulo', P: 'Parágrafo', LI: 'Item de lista', FIGCAPTION: 'Legenda', SUMMARY: 'Título de seção expansível', STRONG: 'Destaque', SMALL: 'Texto complementar', A: 'Texto do link', BUTTON: 'Texto do botão' };

export function editableFields(doc) {
  const fields = [];
  const seen = new Set();
  const inStructure = element => !element.closest('[data-portfolio-structure]');
  function addText(selector, prefix) {
    [...doc.querySelectorAll(selector)].filter(inStructure).forEach((element, blockIndex) => {
      const allText = part(element.textContent);
      const walker = doc.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      let position = 0;
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (seen.has(node) || !node.nodeValue.trim() || node.parentElement.closest(selector) !== element ||
          node.parentElement.closest('svg, script, .mode-choice')) continue;
        seen.add(node);
        fields.push({
          key: prefix + '-' + blockIndex + '-' + position++,
          label: labels[element.tagName] || 'Texto',
          original: node.nodeValue.trim(), raw: node.nodeValue,
          anchor: (element.tagName + '|' + allText + '|' + part(node.nodeValue)).slice(0, 1500),
          context: allText,
          node
        });
      }
    });
  }
  addText(blocks, 't');
  addText(extra, 'x');
  const images = [...doc.querySelectorAll(imageSelector), ...doc.querySelectorAll('.top img')];
  images.filter(inStructure).forEach((image, index) => {
    const source = image.getAttribute('src');
    if (!source) return;
    const alt = image.getAttribute('alt') || '';
    fields.push({
      key: 'i-' + index, label: 'Imagem', original: alt, source, srcset: image.getAttribute('srcset'),
      anchor: (source + '|' + alt).slice(0, 1500), context: alt || source.split('/').pop(), node: image
    });
  });
  [...doc.querySelectorAll(linkSelector)].filter(inStructure).forEach((link, index) => {
    const url = link.getAttribute('href');
    if (!url || url === '#principal') return;
    const context = part(link.getAttribute('aria-label') || link.textContent) || url;
    fields.push({ key: 'a-' + index, link: true, label: 'Endereço do link', original: url,
      anchor: (url + '|' + context).slice(0, 1500), context, node: link });
  });
  return fields;
}

export function pagePath(pathname) {
  return pathname.endsWith('/') ? pathname : pathname + '/';
}

export function readOverrides(path) {
  return fetch('/api/pagina?' + new URLSearchParams({ pagina: path }), { cache: 'no-store' })
    .then(response => {
      if (!response.ok) throw new Error('Não foi possível carregar as alterações.');
      return response.json();
    }).then(data => data.overrides);
}

export function applyField(field, change) {
  if (change && field.anchor !== change.anchor) return;
  const value = change?.value ?? field.original;
  if (field.source) {
    if (change?.cover) {
      field.node.removeAttribute('srcset');
      field.node.src = '/capas/' + encodeURIComponent(change.cover);
    } else {
      field.node.src = field.source;
      if (field.srcset) field.node.setAttribute('srcset', field.srcset);
    }
    field.node.alt = value;
  } else if (field.link) {
    field.node.setAttribute('href', value);
  } else {
    field.node.nodeValue = field.raw.match(/^\s*/)[0] + value + field.raw.match(/\s*$/)[0];
  }
}

export function applyOverrides(fields, overrides) {
  const byKey = new Map(fields.map(field => [field.key, field]));
  for (const change of overrides) {
    const match = byKey.get(change.field);
    if (match?.anchor === change.anchor) {
      applyField(match, change);
      continue;
    }
    const sameAnchor = fields.filter(field => field.anchor === change.anchor && field.key[0] === change.field[0]);
    if (sameAnchor.length === 1) applyField(sameAnchor[0], change);
  }
}
