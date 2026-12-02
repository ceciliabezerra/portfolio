const get = id => document.getElementById(id);
const officialFeed = 'https://trends.google.com/trending/rss?geo=BR';
let trends = [];
let last = '';
let variant = 0;
let source = '';

function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

function xmlText(parent, tag) {
  return (parent.getElementsByTagName(tag)[0]?.textContent || '').trim().slice(0, 500);
}

function itemNews(node) {
  const unique = new Set();
  return [...node.getElementsByTagNameNS('*', 'news_item')].flatMap(news => {
    const title = news.getElementsByTagNameNS('*', 'news_item_title')[0]?.textContent.trim() || '';
    const address = httpsUrl(news.getElementsByTagNameNS('*', 'news_item_url')[0]?.textContent || '');
    const publisher = news.getElementsByTagNameNS('*', 'news_item_source')[0]?.textContent.trim();
    if (!address || unique.has(address)) return [];
    unique.add(address);
    return [{ title: title.slice(0, 250), address, publisher: publisher?.slice(0, 100) || new URL(address).hostname }];
  }).slice(0, 5);
}

function showResearch() {
  const item = trends[Number(get('trend').value)];
  const panel = get('trend-research');
  panel.hidden = !item;
  if (!item) return;
  get('trend-date').textContent = item.date
    ? 'Data indicada no feed: ' + item.date
    : 'O feed não informou uma data para este termo.';
  const links = item.news.map(story => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = story.address;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = [story.publisher, story.title].filter(Boolean).join(' · ');
    li.append(link);
    return li;
  });
  if (!links.length) {
    const li = document.createElement('li');
    li.textContent = 'O feed não trouxe matérias relacionadas. Consulte fontes independentes antes de incluir fatos.';
    links.push(li);
  }
  get('trend-sources').replaceChildren(...links);
}

function mark(current) {
  for (let i = 1; i <= 4; i++) {
    get('st' + i).className = 'step ' + (i < current ? 'done' : i === current ? 'active' : '');
  }
}

function clearOutput(message) {
  last = '';
  variant = 0;
  get('pod-result').hidden = true;
  get('state').textContent = message;
  if (trends.length) mark(2);
}

function parseFeed(raw, method) {
  if (raw.length > 512 * 1024 || /<!DOCTYPE/i.test(raw)) throw new Error('XML inválido ou muito grande.');
  const doc = new DOMParser().parseFromString(raw, 'text/xml');
  if (doc.querySelector('parsererror') || doc.documentElement.localName !== 'rss') {
    throw new Error('Cole um arquivo RSS em XML válido.');
  }
  const items = [...doc.querySelectorAll('channel > item')].slice(0, 40).map(node => ({
    title: xmlText(node, 'title'),
    date: xmlText(node, 'pubDate'),
    news: itemNews(node)
  })).filter(item => item.title);
  if (!items.length) throw new Error('O RSS não contém tendências.');
  trends = items;
  get('context-reviewed').checked = false;
  get('context-url').value = '';
  get('context').value = '';
  source = method;
  get('trend').replaceChildren(...trends.map((item, index) => new Option(item.title, index)));
  get('source').textContent = trends.length + ' tendências carregadas. ' + method;
  clearOutput('Escolha um tema para começar o roteiro.');
  showResearch();
}

get('load').addEventListener('click', async () => {
  const button = get('load');
  button.disabled = true;
  get('parse').disabled = true;
  get('saved-feed').disabled = true;
  get('source').textContent = 'Consultando o RSS do Google Trends Brasil…';
  try {
    const response = await fetch('/api/tendencias-brasil', { cache: 'no-store', signal: AbortSignal.timeout(9000) });
    if (!response.ok) throw new Error('RSS indisponível');
    const fetched = response.headers.get('x-rss-obtido-em');
    const date = fetched ? new Date(fetched) : null;
    const time = date && Number.isFinite(date.getTime()) && new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' }).format(date);
    parseFeed(await response.text(), (response.headers.get('x-rss-origem') === 'cache' ? 'Cache do RSS oficial' : 'Consulta ao vivo ao RSS oficial') + (time ? ' de ' + time + ' (horário de Brasília).' : '.'));
  } catch {
    get('source').textContent = 'O RSS está indisponível agora. Você pode tentar novamente, abrir uma captura anterior ou importar o XML oficial.' +
      (trends.length ? ' A lista anterior foi mantida.' : '');
  } finally {
    button.disabled = false;
    get('parse').disabled = false;
    get('saved-feed').disabled = false;
  }
});
get('saved-feed').addEventListener('click', async () => {
  const controls = ['load', 'parse', 'saved-feed'].map(get);
  controls.forEach(button => { button.disabled = true; });
  try {
    const response = await fetch('/laboratorios/podcast/captura.xml');
    if (!response.ok) throw new Error('Captura indisponível.');
    const raw = await response.text();
    const doc = new DOMParser().parseFromString(raw, 'text/xml');
    const value = doc.querySelector('channel > lastBuildDate')?.textContent;
    const date = new Intl.DateTimeFormat('pt-BR', {
      dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo'
    }).format(new Date(value));
    parseFeed(raw, 'Captura do RSS oficial em ' + date + ' (horário de Brasília). Lista histórica.');
  } catch {
    get('source').textContent = 'A captura está indisponível. Importe o XML oficial para continuar.';
  } finally {
    controls.forEach(button => { button.disabled = false; });
  }
});
get('parse').addEventListener('click', () => {
  try {
    parseFeed(get('feed').value, 'RSS importado manualmente. Origem informada pelo visitante.');
  } catch (error) {
    get('source').textContent = error.message;
  }
});
get('trend').addEventListener('change', () => {
  clearOutput('Novo tema selecionado. Você pode gerar o roteiro.');
  get('context-reviewed').checked = false;
  get('context-url').value = '';
  get('context').value = '';
  showResearch();
});

function build() {
  const item = trends[Number(get('trend').value)];
  if (!item) {
    get('state').textContent = 'Consulte ou importe tendências e escolha um tema antes de gerar.';
    return;
  }
  const tone = get('tone').value;
  const duration = Number(get('duration').value);
  const context = get('context').value.trim();
  const verifiedUrl = httpsUrl(get('context-url').value.trim());
  const reviewed = context && verifiedUrl && get('context-reviewed').checked;
  variant += 1;
  const news = tone === 'jornalístico';
  const openings = news
    ? ['Nas buscas em alta no Brasil, um dos termos foi', 'Um tema chamou atenção nas buscas brasileiras:']
    : ['O que despertou curiosidade nas buscas dos brasileiros?', 'O tema que entrou no radar das buscas foi'];
  const opening = openings[(variant - 1) % openings.length];
  const angle = news ? 'O que está confirmado? O que ainda depende de apuração?' :
    'Que dúvida esse tema desperta e como explicá-la em um exemplo do cotidiano?';
  const attributedContext = reviewed
    ? context + '\nFonte conferida pelo autor do roteiro: ' + verifiedUrl
    : '[Inserir fatos depois da apuração.] ' + angle;
  const headlineReferences = item.news.length
    ? item.news.map(story => '- ' + (story.title || story.publisher) + ' · ' + story.address).join('\n')
    : '- O RSS não apresentou matérias relacionadas.';
  last = [
    'ABERTURA · 0–12 s\n' + opening + ' ' + item.title + '.',
    'CONTEXTO · 12–' + (duration - 18) + ' s\n' + attributedContext,
    'ENCERRAMENTO · últimos 18 s\n' + (news ? 'Essa é a pauta que estamos acompanhando. As fontes consultadas estão nas notas do episódio.' :
      'Se o tema também chamou sua atenção, confira as fontes nas notas e conte qual dúvida ainda ficou.'),
    'NOTAS DE PRODUÇÃO\nPauta: Google Trends Brasil · ' + officialFeed + '\n' + source +
     '\nPublicação no RSS: ' + (item.date || 'sem data informada') + '\nMatérias associadas para apuração:\n' + headlineReferences
  ].join('\n\n');
  get('ptitle').textContent = 'Roteiro · ' + item.title;
  get('psec').textContent = duration + ' s';
  get('ptone').textContent = tone;
  get('script').textContent = last;
  get('factcheck').textContent = reviewed
    ? 'O contexto foi marcado como conferido por você. Revise as citações e o tempo de leitura antes de gravar.'
    : 'Rascunho com apuração pendente. Uma tendência mede interesse de busca. Confira as matérias antes de afirmar por que o termo ganhou atenção.';
  const result = get('pod-result');
  result.hidden = false;
  result.classList.remove('highlight');
  void result.offsetWidth;
  result.classList.add('highlight');
  mark(5);
  get('state').textContent = 'Roteiro gerado. Versão ' + variant + '.';
  result.focus({ preventScroll: true });
  result.scrollIntoView({ block: 'start' });
}

get('create').addEventListener('click', build);
get('again').addEventListener('click', build);
get('clear').addEventListener('click', () => {
  get('context').value = '';
  get('context-url').value = '';
  get('context-reviewed').checked = false;
  clearOutput('Roteiro removido. As tendências carregadas continuam disponíveis.');
});
get('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(last);
    get('state').textContent = 'Roteiro copiado.';
    get('factcheck').textContent += ' Roteiro copiado.';
  } catch {
    get('factcheck').textContent = 'Selecione o texto para copiar manualmente.';
  }
});
get('download').addEventListener('click', () => exportPortfolioText('roteiro-podcast.txt', last, get('state')));
