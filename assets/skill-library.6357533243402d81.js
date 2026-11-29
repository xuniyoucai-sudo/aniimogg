const library=document.querySelector('[data-skills]');
const find=selector=>library.querySelector(selector);
const {packedRows,rowFields,strings,formDetails,text}=JSON.parse(find('[data-skill-config]').textContent);
const rows=packedRows.map(values=>{
  const row=Object.fromEntries(rowFields.map((key,i)=>[key,Array.isArray(values[i])?strings[values[i][0]]:values[i]]));
  return {...row,id:row.form+':'+row.slot,...formDetails[row.form]};
});
const esc=value=>String(value??text.unknown).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const normalize=value=>value.normalize('NFKC').toLocaleLowerCase().trim();
const controls=Object.fromEntries([...library.querySelectorAll('[data-skill-filter]')].map(node=>[node.dataset.skillFilter,node]));
const query=new URLSearchParams(location.search);
const exact=rows.find(row=>row.id===query.get('skill'));
const requested=exact?.form??query.get('form');
if([...controls.form.options].some(o=>o.value===requested))controls.form.value=requested;
const search=find('[data-skill-search]');
if(exact)search.value=exact.name;
let exactId=exact?.id;
const status=find('[data-skill-status]');
const results=find('[data-skill-results]');
const more=find('[data-skill-more]');
const comparison=find('[data-skill-comparison]');
const compared=find('[data-skill-compared]');
const byId=new Map(rows.map(row=>[row.id,row]));
const selected=new Set();
const pageSize=24;
let limit=pageSize;
function matchesMetric(value, filter){
  if(!filter)return true;
  if(filter==='unknown')return value==null;
  if(filter==='zero')return value===0;
  return value>0;
}
const matches=row=>{
  if(exactId&&row.id!==exactId)return false;
  const q=normalize(search.value);
  return (!q||normalize([row.name,row.english,row.formName,row.officialName].join(' ')).includes(q))
    && (!controls.form.value||row.form===controls.form.value)
    && (!controls.element.value||row.elements.includes(controls.element.value))
    && (!controls.effect.value||(row.kind||'unknown')===controls.effect.value)
    && matchesMetric(row.cost,controls.costFilter.value)
    && matchesMetric(row.power,controls.powerFilter.value);
};
const comparisonButton=row=>`<button type="button" data-skill-id="${esc(row.id)}" aria-pressed="${selected.has(row.id)}">${esc(selected.has(row.id)?text.remove:text.compare)}<span class="sr-only"> ${esc(row.name)} · ${esc(row.formName)}</span></button>`;
const stats=(row,fields=['cost','power'])=>fields.length
  ? `<dl class="skill-metrics">${fields.map(key=>`<div><dt>${esc(text[key])}</dt><dd>${esc(row[key])}</dd></div>`).join('')}</dl>`
  : '';
const explanation=(row,fields=['effect','trigger'])=>fields.map(key=>`<p><strong>${esc(text[key])}</strong> ${esc(row[key])}</p>`).join('');
const card=row=>`<article><h2>${esc(row.name)}</h2><p><a href="${esc(row.profile)}">${esc(row.formName)}</a> · ${esc(row.groupName)}</p>${stats(row)}<details open><summary>${esc(row.effect?text.official:text.detail)}</summary>${explanation(row)}${row.original?`<details lang="en"><summary><span lang="${esc(document.documentElement.lang)}">${esc(text.originalText)}</span></summary><blockquote>${esc(row.original)}</blockquote></details>`:''}<p><a href="${esc(row.source)}">Wiki</a>${row.guide?` · <a href="${esc(row.guide[0])}">${esc(row.guide[1])}</a>`:''}</p></details>${comparisonButton(row)}</article>`;
function render(message=''){
  const filtered=rows.filter(matches).sort((a,b)=>Number(Boolean(b.effect))-Number(Boolean(a.effect)));
  results.innerHTML=filtered.length?filtered.slice(0,limit).map(card).join(''):`<p>${esc(text.empty)}</p>`;
  status.textContent=message||text.count+': '+filtered.length;
  more.hidden=filtered.length<=limit;
  comparison.hidden=selected.size===0;
  const chosen=[...selected].map(id=>byId.get(id));
  const shared=keys=>keys.filter(key=>chosen.every(row=>row[key]!=null));
  const metrics=shared(['cost','power']);
  const descriptions=shared(['effect','trigger']);
  const note=chosen.length&&!metrics.length?`<p class="skill-comparison-note">${esc(text.noSharedMetrics)}</p>`:'';
  compared.innerHTML=note+chosen.map(row=>`<article><h3>${esc(row.name)} · ${esc(row.formName)}</h3><p>${esc(row.groupName)}</p>${stats(row,metrics)}${explanation(row,descriptions)}${comparisonButton(row)}</article>`).join('');
}
function resetPage(){exactId=undefined;limit=pageSize;render();}
search.addEventListener('input',resetPage);
Object.values(controls).forEach(control=>control.addEventListener('change',resetPage));
more.addEventListener('click',()=>{
  const first=limit;limit+=pageSize;render();
  results.querySelectorAll('[data-skill-id]')[first]?.focus();
});
find('[data-skill-clear]').addEventListener('click',()=>{selected.clear();render();search.focus()});
library.addEventListener('click',event=>{
  const button=event.target.closest('[data-skill-id]');
  if(!button)return;
  const id=button.dataset.skillId;
  const fromResults=results.contains(button);
  if(selected.has(id))selected.delete(id);
  else{
    const group=byId.get(id).group;
    if(selected.size===3||[...selected].some(key=>byId.get(key).group!==group)){
      status.textContent=text.guard;
      return;
    }
    selected.add(id);
  }
  render();
  const target=(fromResults?results:compared).querySelector(`[data-skill-id="${CSS.escape(id)}"]`)||results.querySelector(`[data-skill-id="${CSS.escape(id)}"]`);
  (target||search).focus();
});
render();
