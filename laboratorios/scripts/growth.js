const $=x=>document.getElementById(x);let v=0;function ice(){let xs=['impact','certainty','ease'].map(x=>Number($(x).value));['iv','cv','ev'].forEach((x,i)=>$(x).textContent=xs[i]);$('ice').textContent=(xs.reduce((a,b)=>a+b)/3).toFixed(1).replace('.',',')+' / 10';}['impact','certainty','ease'].forEach(x=>$(x).oninput=ice);ice();function run(alternate=false){
  if (!alternate && !['reach', 'base', 'lift'].every(id => $(id).reportValidity())) return;
  if (alternate) ['growth-count-a','growth-count-b'].forEach(id => { $(id).value = ''; });
  v++;if(alternate){$('lift').value=[-8,9,24,4][v%4];$('reach').value=[600,2000,4500,11000][v%4]}const n=Math.max(100,Number($('reach').value)),a=Math.min(.9,Math.max(.001,Number($('base').value)/100)),lift=Number($('lift').value)/100,b=Math.min(.99,Math.max(.001,a*(1+lift)));const observedA = $('growth-count-a'), observedB = $('growth-count-b');
  const custom = observedA.value !== '' || observedB.value !== '';
  if (custom && [observedA, observedB].some(field => field.value === '' || !field.validity.valid || field.valueAsNumber > n)) {
    $('exp-status').textContent = 'Informe as duas contagens inteiras, entre 0 e o tamanho da amostra.';
    return;
  }
  let xa=custom ? observedA.valueAsNumber : Math.round(a*n),xb=custom ? observedB.valueAsNumber : Math.round(b*n),pa=xa/n,pb=xb/n,diff=pb-pa,pool=(xa+xb)/(2*n),se=Math.sqrt(pool*(1-pool)*2/n),z=se?diff/se:0,threshold=Number($('conf').value)==.95?1.96:1.645,adequateSample=Math.min(n*pool,n*(1-pool))>=5,significant=Math.abs(z)>=threshold;const names={cta:'CTA com benefício explícito',form:'Formulário com menos campos',proof:'Prova social junto ao formulário'};$('exp-title').textContent=names[$('hyp').value]+' · cenário '+v;$('exp-stats').innerHTML='<div class="metric"><small>Controle</small><strong>'+(pa*100).toFixed(2)+'%</strong><small>'+xa+' / '+n+' conversões</small></div><div class="metric"><small>Variante</small><strong>'+(pb*100).toFixed(2)+'%</strong><small>'+xb+' / '+n+' conversões</small></div><div class="metric"><small>Diferença relativa</small><strong>'+(pa?((pb/pa-1)*100).toFixed(1):'—')+'%</strong><small>z ≈ '+z.toFixed(2)+'</small></div>';let direction=diff>0?'favorável à variante':diff<0?'favorável ao controle':'sem diferença observada';$('exp-conclusion').textContent='Métrica: '+$('growth-metric').value+'. Proteção: '+$('growth-guard').value+'. Diferença absoluta: '+(diff*100).toFixed(2)+' p.p. Resultado simulado: '+direction+'. '+(!adequateSample ? 'A amostra é pequena para a aproximação normal; use um teste exato em dados reais.' : significant?'A diferença supera o limiar aproximado do teste z bilateral escolhido.':'A diferença não supera o limiar aproximado do teste z bilateral escolhido.')+' Não equivale a prova de causalidade em um caso real. Verifique randomização, independência, qualidade de eventos, duração pré-definida e risco de múltiplas análises antes de qualquer decisão.';$('experiment-result').hidden=false;$('exp-status').textContent='✓ Simulação concluída. A versão anterior foi substituída.';$('experiment-result').scrollIntoView({block:'start'});} $('simulate').onclick=()=>run(false);$('new').onclick=()=>run(true);$('reset').onclick=()=>{v=0;$('experiment-result').hidden=true;$('exp-status').textContent='Resultados limpos. Parâmetros preservados.'};

const riceFields = ['rice-reach', 'rice-impact', 'rice-confidence', 'rice-effort'].map($);
function updateRice() {
  if (!riceFields.every(field => field.validity.valid)) {
    $('rice-result').textContent = 'Preencha os quatro campos.';
    return;
  }
  const [reach, impact, confidence, effort] = riceFields.map(field => Number(field.value));
  $('rice-result').textContent = (reach * impact * confidence / 100 / effort).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
}
riceFields.forEach(field => field.addEventListener('input', updateRice));
updateRice();
