const get = id => document.getElementById(id);
const formats = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const personas = {
  autônomos: ['Profissionais autônomos com renda variável', 'Organize despesas variáveis com mais clareza.', 'Pessoa conferindo entradas e saídas em um ambiente de trabalho cotidiano.'],
  jovens: ['Jovens em início de carreira', 'Comece a entender suas finanças, um passo de cada vez.', 'Demonstração de uma primeira ação em três telas simples.'],
  familias: ['Famílias que gerenciam o orçamento da casa', 'Acompanhe as despesas da casa com mais clareza.', 'Cena doméstica natural, com duas pessoas comparando opções e espaço livre para título.']
};
const objectives = {
  leads: ['Leads qualificados', 'Veja os benefícios', 'CPL e percentual de leads qualificados'],
  cadastros: ['Cadastros válidos', 'Conheça os passos para se cadastrar', 'CPA por cadastro e taxa de ativação'],
  awareness: ['Reconhecimento', 'Entenda como funciona', 'Alcance qualificado e frequência']
};
const channels = [
  { name: 'Google Search', source: 'google', medium: 'cpc', tactic: 'Separe grupos de palavras-chave por intenção e alinhe a promessa do anúncio à landing page.' },
  { name: 'Meta Ads', source: 'meta', medium: 'paid_social', tactic: 'Compare uma peça centrada na persona com um carrossel demonstrativo. Monitore frequência e qualidade.' },
  { name: 'CRM por e-mail', source: 'crm', medium: 'email', tactic: 'Separe contatos por comportamento e encerre a sequência após a ação. Respeite as preferências de comunicação.' },
  { name: 'Experimentação', source: 'site', medium: 'experiment', tactic: 'Compare um elemento por vez, com hipótese declarada e condições de avaliação definidas antes do teste.' }
];
let version = 0;
let last = '';

function block(tag, text, className) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  item.textContent = text;
  return item;
}

function render(alternative = false) {
  if (!get('budget').reportValidity() || !get('campaign-days').reportValidity()) return;
  const days = get('campaign-days').valueAsNumber;
  const eligible = [...document.querySelectorAll('.channel-choice input:checked')].map(field => field.value);
  if (!eligible.length) {
    get('feedback').textContent = 'Selecione pelo menos um canal.';
    return;
  }
  const product = get('product').value.trim() || 'Produto demonstrativo';
  const budget = get('budget').valueAsNumber;
  const objective = get('objective').value;
  const stage = get('funnel').value;
  const [persona, message, creative] = personas[get('audience').value];
  const [goal, cta, metric] = objectives[objective];
  version += 1;
  const weights = alternative
    ? [30, 40, 20, 10]
    : objective === 'awareness' ? [25, 55, 10, 10]
      : objective === 'cadastros' ? [45, 25, 20, 10] : [40, 35, 15, 10];
  const totalWeight = channels.reduce((sum, channel, i) => sum + (eligible.includes(channel.source) ? weights[i] : 0), 0);
  const allocation = weights.map((weight, i) => eligible.includes(channels[i].source) ? weight / totalWeight : 0);
  const cents = Math.round(budget * 100);
  let allocated = 0;
  const lastIndex = allocation.findLastIndex(weight => weight > 0);
  const metrics = get('campaign-metrics');
  const output = get('campaign-output');
  get('campaign-title').textContent = product + ' · versão ' + version;
  const strategy = [
    'Período: ' + days + ' dias', 'Público: ' + persona, 'Objetivo: ' + goal, 'Fase: ' + stage, 'Mensagem: ' + message, 'CTA: ' + cta,
    'Direção criativa: ' + (alternative ? 'Comparativo com dois exemplos de uso. ' : '') + creative
  ];
  metrics.replaceChildren();
  output.replaceChildren(block('h3', 'Estratégia criativa'), block('div', strategy.join('\n'), 'out'), block('h3', 'Plano por canal'));
  const summaries = [];
  channels.forEach((channel, index) => {
    if (!allocation[index]) return;
    const share = index === lastIndex ? cents - allocated : Math.floor(cents * allocation[index]);
    allocated += share;
    const value = formats.format(share / 100);
    const metricCard = block('div', '', 'metric');
    metricCard.append(block('small', channel.name), block('strong', value));
    metrics.append(metricCard);
    const slug = new URL('https://exemplo.com/solucao');
    slug.search = new URLSearchParams({ utm_source: channel.source, utm_medium: channel.medium, utm_campaign: 'laboratorio_' + objective, utm_content: (alternative ? 'comparativo' : 'persona') });
    const card = block('article', '', 'flowcard stagger');
    card.style.animationDelay = index * 75 + 'ms';
    const targetMetric = channel.source === 'crm' ? 'Ativação, cadastro e descadastro' : metric;
    card.append(block('h3', channel.name + ' · ' + (allocation[index] * 100).toLocaleString('pt-BR', {maximumFractionDigits: 1}) + '%'),
      block('div', channel.source === 'google' ? 'Anúncio de busca · ' + product + ' | ' + cta :
        channel.source === 'meta' ? 'Criativo social · ' + creative :
        channel.source === 'crm' ? 'Assunto de e-mail · ' + message :
        'Página de teste · compare a redação do CTA com o controle', 'notice'),
      block('p', channel.tactic), block('p', 'Indicadores: ' + targetMetric),
      block('p', 'UTM ilustrativa: ' + slug.href));
    output.append(card);
    summaries.push([channel.name + ' · ' + value, channel.tactic, targetMetric, slug.href].join('\n'));
  });
  const insight = 'Antes de redistribuir a verba, compare qualidade dos cadastros, atribuição e desempenho por audiência.';
  output.append(block('div', insight, 'out'));
  last = [product, ...strategy, ...summaries, insight].join('\n');
  get('copy').textContent = 'Copiar plano';
  const result = get('campaign-result');
  result.hidden = false;
  get('feedback').textContent = 'Plano criado. Versão ' + version + '.';
  result.focus({ preventScroll: true });
  result.scrollIntoView({ block: 'start' });
}

get('build').addEventListener('click', () => render(false));
get('alternative').addEventListener('click', () => render(true));
get('clear').addEventListener('click', () => {
  last = '';
  version = 0;
  get('campaign-result').hidden = true;
  get('feedback').textContent = 'Resultado limpo. Os campos da campanha continuam preenchidos.';
});
get('copy').addEventListener('click', async () => {
  const button = get('copy');
  try {
    await navigator.clipboard.writeText(last);
    button.textContent = 'Plano copiado';
  } catch {
    button.textContent = 'Selecione o texto para copiar';
  }
});

get('campaign-export').addEventListener('click', () => exportPortfolioText('plano-multicanal.txt', last, get('feedback')));
