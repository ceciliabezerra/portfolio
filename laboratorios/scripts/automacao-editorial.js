const $=id=>document.getElementById(id);
const personaMap={iniciante:{name:'Pessoa iniciando sua organização financeira',context:'ainda está aprendendo conceitos básicos, precisa de acolhimento e clareza, sem jargão ou pressupostos de renda',photo:'pessoa adulta brasileira em casa organizando anotações e orçamento com um caderno'},autonoma:{name:'Profissional autônomo com renda variável',context:'precisa planejar despesas em meses de receita irregular, procura orientações práticas e autonomia',photo:'profissional autônomo brasileiro em uma mesa de trabalho simples conferindo agenda e orçamento'},familia:{name:'Responsável pelo orçamento familiar',context:'prioriza previsibilidade de despesas, decisões compartilhadas e segurança da família',photo:'pessoa adulta brasileira organizando despesas domésticas em ambiente cotidiano realista'}};
const stages={descoberta:{task:'explicar o problema com linguagem simples',focus:'identificação e clareza',metric:'alcance qualificado e clique para conteúdo'},consideracao:{task:'ajudar a comparar caminhos sem prometer resultados',focus:'avaliação de alternativas',metric:'cliques qualificados e engajamento informacional'},decisao:{task:'reduzir dúvidas antes de um cadastro voluntário',focus:'confiança e clareza da próxima ação',metric:'cadastros atribuídos e taxa de cadastro por clique'}};
const ctas={cadastro:{text:'Confira como funciona e faça seu cadastro',objective:'ação de cadastro',metric:'cadastros / cliques',note:'destacar elegibilidade, condições e próximos passos; evitar pressão e promessas'},conteudo:{text:'Entenda os pontos antes de decidir',objective:'aprofundamento do conteúdo',metric:'cliques para leitura',note:'valor informacional claro, sem sugerir resultado garantido'},resposta:{text:'Qual é sua principal dúvida sobre o tema?',objective:'coleta de dúvidas e participação',metric:'respostas qualificadas',note:'pergunta específica, sem solicitar informações financeiras pessoais'}};
const visuals={cotidiano:'fotografia editorial documental, pessoa natural e ambiente brasileiro plausível, sem aparência de banco de imagem estrangeiro',explicativo:'infográfico editorial com 3 blocos visuais claros, grande respiro e ícones consistentes; textos finais adicionados na edição',comparativo:'composição editorial em dois quadros, comparação de escolhas sem insinuar superioridade não comprovada; textos finais adicionados na edição'};
function element(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
let generation=0;
function render(scrollToResult=false){generation++;const topic=$('topic').value.trim()||'Planejamento financeiro',goal=$('goal').value,signal=$('signals').value,persona=personaMap[$('persona').value],stage=stages[$('stage').value],cta=ctas[$('ctaIntent').value],creative=$('creative').value;
const friday=signal==='weekend'||goal==='cadastro',day=friday?'Sexta-feira':'Quarta-feira';const approach=['abordagem educativa com uma pergunta inicial','abordagem comparativa com um exemplo concreto','abordagem objetiva centrada no benefício e na próxima ação'][(generation-1)%3];const signalText={weekend:'a última publicação tem exposição prolongada no fim de semana',questions:'a audiência responde a caixas de perguntas',image:'publicações visuais geram mais reações'}[signal];
$('headline').textContent='Plano editorial gerado · versão '+generation;
const objectiveContext={cadastro:'Priorize cadastro e acompanhe conversões qualificadas.',engajamento:'Priorize participação e ajuste interações da audiência.',educacao:'Priorize compreensão e respostas a dúvidas frequentes.'}[goal];
$('reason').textContent='Persona: '+persona.name+'. Etapa: '+stage.focus+'. Aprendizado anterior: '+signalText+'. '+objectiveContext+' Abordagem desta versão: '+approach+'. A recomendação editorial deve atender o objetivo de negócio sem confundir reação com conversão.';
const items=[{day:'Segunda · orientar',label:'Educação / consideração',copy:'Antes de decidir sobre '+topic.toLowerCase()+', entenda o que observar e quais perguntas fazer.',cta:'Leia os pontos principais e salve para consultar depois.',visual:'Explicação visual simples com exemplo do cotidiano.'},{day:day+' · priorizar',label:cta.objective,copy:topic+'. '+({0:'Veja o essencial antes de escolher seu próximo passo.',1:'Compare caminhos e identifique as informações que ainda faltam.',2:'Descubra o que considerar antes de iniciar seu cadastro.'}[(generation-1)%3]),cta:cta.text,visual:visuals[creative]}];
const product = $('editorial-product').value.trim();
const channel = $('editorial-channel').value;
$('reason').textContent += ' Canal: ' + channel + (product ? ' · Produto: ' + product : '') + '.';
const notes = $('notes').value.trim();
if (notes) $('reason').textContent += ' Observação editorial informada: ' + notes;
const cards = $('cards');
cards.replaceChildren();
items.splice(1, 0, {
  day: 'Terça · ouvir', label: 'Pesquisa de audiência',
  copy: 'O que mais dificulta sua decisão sobre ' + topic.toLowerCase() + '?',
  cta: 'Escolha sua principal dúvida.', visual: 'Pergunta em destaque com espaço para respostas.'
}, {
  day: 'Quinta · comparar', label: 'Consideração',
  copy: 'Compare dois caminhos possíveis antes da próxima ação.',
  cta: 'Veja o comparativo.', visual: 'Dois quadros com exemplos de aplicação.'
});
items[items.length - 1].day = (friday ? 'Sexta' : 'Quarta') + ' · priorizar';
items.sort((a, b) => ['Segunda','Terça','Quarta','Quinta','Sexta'].indexOf(a.day.split(' ')[0]) - ['Segunda','Terça','Quarta','Quinta','Sexta'].indexOf(b.day.split(' ')[0]));
for (const item of items) {
  const card = element('details', 'card editorial-day');
  card.append(element('summary', 'label', item.day + ' · ' + item.label),
    element('p', '', item.copy), element('p', '', 'CTA: ' + item.cta),
    element('p', 'small', 'Direção criativa: ' + item.visual),
    element('p', 'small', 'Justificativa: ' + stage.task + '. KPI: ' + (item.cta === cta.text ? cta.metric : 'interações qualificadas') + '.'));
  cards.append(card);
}
cards.firstElementChild.open = true;
$('editorial-export').hidden = false;

$('metrics').textContent='Métrica primária: '+cta.metric+'. Métricas de apoio: '+stage.metric+', retenção e alcance. Registrar hipótese, comparar períodos, controlar exposição e não atribuir causalidade sem teste. Para cadastro, olhar também a qualidade do lead e não somente o volume.';
$('frame-kicker').textContent=stage.focus.toUpperCase();$('frame-headline').textContent=creative==='comparativo'?'Compare antes de decidir':creative==='explicativo'?'3 pontos para entender melhor':'Uma escolha começa com clareza';$('frame-cta').textContent=cta.text;
$('creative-rationale').textContent='Por que esta direção? '+persona.name+': '+persona.context+'. Nesta etapa, a peça deve '+stage.task+'. O CTA precisa incentivar '+cta.objective+'; imagem e mensagem devem apoiar a mesma decisão.';
$('visual-prompt').textContent='BRIEF VISUAL · projeto demonstrativo\nObjetivo: '+cta.objective+' | Etapa: '+stage.focus+'\nPúblico: '+persona.name+'. Contexto: '+persona.context+'.\nTema: '+topic+'.\nComposição: '+visuals[creative]+'. '+(creative==='cotidiano'?persona.photo+'.':'')+' Layout adaptável ao canal '+channel+', foco visual único, contraste e área livre para headline e CTA inseridos posteriormente. Expressões e objetos naturais, anatomia coerente, iluminação plausível, diversidade brasileira sem estereótipos.\nEvitar: texto renderizado na imagem, logos de terceiros, informações financeiras sensíveis, alegações de resultado, símbolos de dinheiro irreais, clichês e visual enganoso.\nMensagem e CTA finais na edição: “'+cta.text+'”. Revisão humana obrigatória.';
const checks=[['Aderência à persona','Representa contexto e necessidades da audiência'],['Coerência de conversão','Imagem reforça a promessa e o objetivo do CTA'],['Clareza no celular','Um foco, boa hierarquia, contraste e área de texto'],['Qualidade técnica','Sem artefatos, erros anatômicos ou texto ilegível'],['Ética e marca','Sem claims não comprovados, estereótipos ou dados sensíveis'],['Aprendizado','Comparar clique qualificado e conversão, não só curtidas']];const audit=$('quality-audit');audit.replaceChildren();for(const [name,desc] of checks){const c=element('div','audit-item');c.append(element('strong','', '✓ '+name),element('span','',desc));audit.append(c);}
$('generate-status').textContent='✓ Análise concluída: persona → objetivo → calendário → CTA → prompt → indicadores. Versão '+generation+' pronta.';
const result=$('result');result.classList.remove('result-flash');void result.offsetWidth;result.classList.add('result-flash');
if(scrollToResult){result.scrollIntoView({block:'start'});setTimeout(()=>result.focus({preventScroll:true}),350);}
}
const extra=document.createElement('div');extra.className='controls';extra.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:12px 0';extra.innerHTML='<button type="button" id="again" style="display:none;border:1px solid #c9d3cf;border-radius:12px;padding:10px;background:#e5eee9;color:#173e49">↻ Gerar outra versão</button><button type="button" id="clear-plan" style="border:1px solid #c9d3cf;border-radius:12px;padding:10px;background:#fff;color:#173e49">Limpar resultado</button>'; $('generate').insertAdjacentElement('afterend',extra);

$('generate').addEventListener('click',()=>{render(true);$('again').style.display='inline-block';$('generate').textContent='Atualizar plano com essas escolhas';});
$('again').addEventListener('click',()=>{render(true);$('generate-status').textContent='↻ Nova versão gerada. A versão anterior foi substituída.';});
$('clear-plan').addEventListener('click',()=>{generation=0;$('again').style.display='none';$('generate').textContent='Gerar plano editorial demonstrativo';$('headline').textContent='Nenhum plano gerado';$('reason').textContent='Escolha persona, etapa e CTA e gere o primeiro plano.';document.querySelectorAll('#cards, #visual-prompt').forEach(x=>x.replaceChildren());$('metrics').textContent='';$('creative-rationale').textContent='';$('frame-kicker').textContent='';$('frame-headline').textContent='';$('frame-cta').textContent='';$('quality-audit').replaceChildren();$('generate-status').textContent='Resultado limpo. Selecione os critérios e gere um novo plano.';});
['persona','stage','ctaIntent','creative','goal','signals'].forEach(id=>$(id).addEventListener('change',()=>{$('generate-status').textContent='Alterações realizadas. Clique em Gerar plano para atualizar a proposta.';}));
$('generate-status').textContent='Pronto para gerar: configure as opções e clique no botão.';

function editorialText() {
  return ['headline','reason','cards','metrics','visual-prompt'].map(id => (id === 'cards' ? [...$(id).querySelectorAll('details > *')].map(item => item.textContent).join('\n') : $(id).textContent.trim())).join('\n\n');
}
$('copy-plan').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(editorialText());
    $('generate-status').textContent = 'Calendário e briefing copiados.';
  } catch {
    $('generate-status').textContent = 'A cópia automática ficou indisponível. Use a opção de exportar.';
  }
});
$('export-plan').addEventListener('click', () => exportPortfolioText('calendario-editorial.txt', editorialText(), $('generate-status')));
$('clear-plan').addEventListener('click', () => { $('editorial-export').hidden = true; });

function updatePersonaBrief() {
  const selected = personaMap[$('persona').value];
  $('persona-brief').textContent = selected.name + ' · ' + selected.context + '. Na jornada atual, a estratégia deve ' + stages[$('stage').value].task + '.';
}
['persona','stage'].forEach(id => $(id).addEventListener('change', updatePersonaBrief));
updatePersonaBrief();
