const bindSteps = (attribute, target, details) => {
  const output = document.getElementById(target);
  if (!output) return;
  const buttons = [...document.querySelectorAll('[' + attribute + ']')];
  const select = button => {
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const value = details[button.getAttribute(attribute)];
    output.textContent = typeof value === 'function' ? value() : value;
  };
  buttons.forEach(button => button.addEventListener('click', () => select(button)));
  return () => select(buttons.find(button => button.getAttribute('aria-pressed') === 'true') || buttons[0]);
};

function exportPortfolioText(name, text, status) {
  if (!text.trim()) return;
  const file = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  if (status) status.textContent = 'Download solicitado: ' + name;
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

bindSteps('data-friday', 'friday-detail', {
  quinta: 'Com a sequência regular de publicações, o espaço da postagem mais recente mudava em menos tempo.',
  sexta: 'Decisão: usar a última publicação de sexta para o CTA de cadastro. O indicador acompanhado era cadastro associado ao link.',
  sabado: 'Hipótese: com menor rotatividade, o CTA de sexta permanecia ao alcance de quem abria o canal.',
  domingo: 'A publicação seguia como a mais recente. A avaliação considerava cliques e cadastros, além de reações.',
  segunda: 'A sequência editorial retomava o ritmo. A observação orientou a agenda seguinte, sem provar causalidade.'
});
bindSteps('data-skill', 'skill-node-detail', {
  curadoria:'Escolha semanal de links e pautas de serviço conforme as dúvidas da audiência.',
  calendario:'Distribuição por dia, com o objetivo e a persona de cada postagem.',
  copy:'Texto, CTA e briefing de imagem alinhados ao papel da publicação.',
  web:'Leitura pelo navegador dos indicadores disponíveis no WhatsApp Web.',
  planilha:'Registro dos resultados em planilhas para acompanhar as publicações.',
  analise:'Comparação de alcance, retenção, engajamento e conversões disponíveis.',
  ajuste:'Os sinais observados voltavam para o calendário, com ajustes de formato, CTA e prioridade.'
});

const crmSelect = document.getElementById('profile');
if (crmSelect) {
  const value = id => document.getElementById(id).textContent;
  const refresh = bindSteps('data-node','crm-node-detail',{
    entrada: () => 'Evento de entrada. ' + value('trigger'),
    segmento: () => 'O comportamento observado define o segmento: ' + value('summary'),
    elegibilidade: () => 'Confirme o contexto e as permissões antes do envio. ' + value('condition'),
    mensagem: () => 'Comunique apenas quando a mensagem ajuda na próxima ação. ' + value('action'),
    espera: () => 'Aguarde uma janela compatível com a jornada. Confira a frequência e reavalie a elegibilidade antes de qualquer contato.',
    decisao: () => 'Ao identificar ' + value('primary').toLowerCase() + ', interrompa envios redundantes. Acompanhe também ' + value('guardrail').toLowerCase() + '.',
    saida: () => 'Regra de saída: ' + value('exit')
  });
  const channel = document.getElementById('crm-channel');
  const repaint = () => {
    const copy = value('copy');
    const preview = channel.value === 'Push'
      ? 'Push · ' + value('actionTitle') + ' — consulte o próximo passo no aplicativo.'
      : channel.value === 'Mensagem no app'
        ? 'No app · ' + value('actionTitle') + ' — ' + copy
        : 'Assunto: ' + value('actionTitle') + '\n' + copy;
    document.getElementById('crm-channel-preview').textContent = preview;
    refresh();
  };
  channel.addEventListener('change', repaint);
  crmSelect.addEventListener('change', repaint);
  document.getElementById('reset').addEventListener('click', repaint);
  const points = ['score-click','score-visit'].map(id => document.getElementById(id));
  const score = () => {
    document.getElementById('score-total').textContent = 'Pontuação de exemplo: ' + ((points[0].checked ? 2 : 0) + (points[1].checked ? 3 : 0)) + ' / 5';
  };
  points.forEach(input => input.addEventListener('change', score));
  repaint();
  score();
}

const evidence = document.getElementById('evidence-stage');
if (evidence) {
  const signals = {
    volume: 'No cenário fictício, a entrada de leads cresce, mas a conversão após a captação diminui. Verifique a origem e a qualidade por coorte.',
    funil: 'No cenário fictício, a queda aparece entre início e conclusão do cadastro. Compare por dispositivo e verifique erros e latência.',
    criativo: 'No cenário fictício, o volume de cliques cresce, mas a taxa de cadastro cai. Confira se a promessa do anúncio corresponde ao formulário.'
  };
  const summary = document.getElementById('diagnosis-summary');
  const plan = document.getElementById('diagnosis-plan');
  let choice = 'funil';
  document.querySelectorAll('[data-choose]').forEach(button => button.addEventListener('click', () => {
    choice = button.dataset.choose;
    evidence.textContent = 'Etapa 1 de 3 · hipótese escolhida.';
    summary.hidden = true;
    plan.hidden = true;
  }));
  document.getElementById('diagnosis-check').addEventListener('click', () => {
    evidence.textContent = 'Etapa 2 de 3 · ' + signals[choice];
    plan.hidden = false;
  });
  plan.addEventListener('click', () => {
    summary.textContent = 'Etapa 3 de 3 · Diagnóstico: a captação cresceu sem avanço proporcional de cadastros. ' +
      signals[choice] + ' Priorize um teste controlado na etapa investigada e acompanhe conversão, CPA e qualidade por origem. ' +
      'A evidência sustenta uma hipótese de investigação, com causas ainda em aberto.';
    summary.hidden = false;
  });
}

const performanceLine = document.getElementById('performance-line');
if (performanceLine) {
  const channel = document.getElementById('channel');
  const period = document.getElementById('period');
  const bars = document.getElementById('performance-bars');
  const format = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  function drawPerformance() {
    const september = stats('sep', channel.value).registrations;
    const october = stats('oct', channel.value).registrations;
    const max = Math.max(september, october, 1);
    const y = value => 130 - (value / max) * 92;
    performanceLine.innerHTML = '<svg viewBox="0 0 280 175" role="img" aria-label="Setembro: ' + september + ', outubro: ' + october + ' cadastros"><path d="M30 130 H255 M30 130 V25" stroke="currentColor" opacity=".35" fill="none"/><path d="M60 ' + y(september) + ' L220 ' + y(october) + '" stroke="currentColor" stroke-width="3" fill="none"/><g fill="currentColor" font-size="13" text-anchor="middle"><circle cx="60" cy="' + y(september) + '" r="4"/><circle cx="220" cy="' + y(october) + '" r="4"/><text x="60" y="' + (y(september)-10) + '">' + september + '</text><text x="220" y="' + (y(october)-10) + '">' + october + '</text><text x="60" y="153">Setembro</text><text x="220" y="153">Outubro</text></g></svg>';
    const rows = Object.entries(base[period.value]).filter(([id, data]) => data.spend > 0 && (channel.value === 'all' || channel.value === id));
    bars.replaceChildren();
    const costs = rows.map(([, data]) => data.spend / data.registrations);
    rows.forEach(([id], i) => {
      const row = document.createElement('label');
      row.className = 'performance-bar';
      row.textContent = names[id] + ' · ' + format.format(costs[i]);
      const meter = document.createElement('progress');
      meter.max = Math.max(...costs);
      meter.value = costs[i];
      row.append(meter);
      bars.append(row);
    });
    if (!rows.length) bars.textContent = 'Sem CPA de mídia para o canal selecionado.';
    const selected = stats(period.value, channel.value);
    const conversion = (selected.registrations / selected.leads * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
    const firstInsight = document.querySelector('#insights article');
    const evidence = document.createElement('p');
    evidence.textContent = 'Evidência: ' + selected.registrations + ' cadastros, com conversão de ' + conversion + '% dos leads. Hipótese: intenção e fricção variam por canal. Limite: atribuição e qualidade posteriores não estão na base.';
    firstInsight.append(evidence);
  }
  [channel, period, document.getElementById('compare')].forEach(field => field.addEventListener('change', drawPerformance));
  document.getElementById('reset').addEventListener('click', drawPerformance);
  document.getElementById('dashboard-export').addEventListener('click', () => {
    const body = ['status','spend','cpl','registrations','roas','funnelNote','insights'].map(id => document.getElementById(id).innerText);
    exportPortfolioText('analise-de-marketing.txt', 'Painel demonstrativo · dados fictícios\n' + body.join('\n\n'));
  });
  drawPerformance();
}
