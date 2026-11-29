import fs from 'node:fs';
const read=name=>JSON.parse(fs.readFileSync(new URL('../src/data/'+name+'.json',import.meta.url)));
const profiles=Object.assign({},...['aniimo-profile-evidence','aniimo-batch2-evidence','aniimo-batch3-evidence','aniimo-batch4-evidence','aniimo-batch5-evidence','aniimo-batch6-evidence','aniimo-finish-evidence'].map(name=>read(name).profiles));
const batch5Notes=JSON.parse(fs.readFileSync(new URL('../src/locales/aniimo-batch5-editorial.json',import.meta.url)));
const finishNotes=JSON.parse(fs.readFileSync(new URL('../src/locales/aniimo-finish-editorial.json',import.meta.url)));
const batch6Notes=JSON.parse(fs.readFileSync(new URL('../src/locales/aniimo-batch6-editorial.json',import.meta.url)));
const guideByForm={'10008815':'core-gameplay','10008996':'core-gameplay'};
export const formSkillGuide=id=>finishNotes[id]?.guide??batch6Notes[id]?.guide??batch5Notes[id]?.guide??guideByForm[id];
const costs=read('aniimo-profile-training').records;
const bindings=read('p2b13-effect-bindings');
const effects=JSON.parse(fs.readFileSync(new URL('../src/locales/p2b13-skill-effects.json',import.meta.url)));
const copy={
 en:['Skill reference','Search named skills and compare the listed cost and power. Elements refer to the form.','Search skill or form','Form','Form element','Verified effect','All','Name','Official group','Cost','Power','Use notes and conditions','Compare','Remove','Clear comparison','Select up to three skills from the same official group.','No results','Show more','Results','Unknown','Skill details','Healing','Recovery','Control','Shield','Damage','Debuff','BREAK','Buff','Cleanse','Mobility'],
 'zh-CN':['技能资料库','搜索技能，比较官方消耗与威力。属性指角色形态属性。','搜索技能或形态','形态','形态属性','已核实效果','全部','技能','官方分类','消耗','威力','使用建议与条件','比较','移除','清空比较','请选择最多三个同一官方分类的技能。','没有结果','查看更多','结果','未知','技能详情','治疗','回复','控制','护盾','伤害','减益','击破','增益','净化','位移'],
 'zh-TW':['技能資料庫','搜尋技能，比較官方消耗與威力。屬性指角色形態屬性。','搜尋技能或形態','形態','形態屬性','已核實效果','全部','技能','官方分類','消耗','威力','使用建議與條件','比較','移除','清空比較','請選擇最多三個同一官方分類的技能。','沒有結果','顯示更多','結果','未知','技能詳情','治療','回復','控制','護盾','傷害','減益','擊破','增益','淨化','位移'],
 ja:['スキル資料','スキルを検索し、公式の消費と威力を比較できます。属性はフォルムの属性です。','スキル・フォルム名で検索','フォルム','フォルムの属性','確認済みの効果','すべて','スキル','公式分類','消費','威力','使い方と条件','比較','解除','比較をクリア','同じ公式分類のスキルを3つまで選べます。','該当なし','さらに表示','結果','未確認','スキル詳細','回復','エナジー回復','行動制限','シールド','ダメージ','弱体','ブレイク','強化','弱体解除','移動'],
};
const names=['title','lead','search','form','element','effect','all','name','group','cost','power','trigger','compare','remove','clear','guard','empty','more','count','unknown','detail'];
const classes=['healing','recovery','control','shield','damage','debuff','break','buff','cleanse','mobility'];
const metricCopy={
 en:['Cost filter','Power filter','Zero','Above zero','Effect and use','Original Wiki text (English)'],
 'zh-CN':['筛选消耗','筛选威力','为零','大于零','效果与用法','Wiki 英文原文'],
 'zh-TW':['篩選消耗','篩選威力','為零','大於零','效果與用法','Wiki 英文原文'],
 ja:['消費で絞り込む','威力で絞り込む','0','0より大きい','効果と使い方','Wikiの英語原文'],
};
const noSharedMetrics={
 en:'The selected skills have no common verified cost or power field.',
 'zh-CN':'所选技能没有共同核实的消耗或威力字段。',
 'zh-TW':'所選技能沒有共同查證的消耗或威力欄位。',
 ja:'選んだスキルに共通する確認済みの消費・威力はありません。',
};
export function p2b13SkillCopy(lang){return {title:copy[lang][0],lead:copy[lang][1]}}
export function p2b13SkillPage(l,forms,profileRoutes,assets,urlPath,e){
  const words=copy[l.lang],text=Object.fromEntries(names.map((name,i)=>[name,words[i]]));
  const [costFilter,powerFilter,zero,positive,official,originalText]=metricCopy[l.lang];
  Object.assign(text,{costFilter,powerFilter,official,originalText,noSharedMetrics:noSharedMetrics[l.lang]});
  const kinds=Object.fromEntries(classes.map((id,i)=>[id,words[names.length+i]]));
  const formDetails={};
  const rows=forms.filter(form=>profileRoutes[form.entityId]).flatMap(form=>{
    const profile=profiles[form.sourceRecordId];
    const record=profile[l.lang];
    const guideId=formSkillGuide(form.sourceRecordId);
    formDetails[form.entityId]={
      formName:record.name+(profileRoutes[form.entityId].endsWith('-prismana')?' · '+l.aniimoIndex.formLabels['prismana-form']:''), officialName:form.officialName, elements:form.elements,
      profile:urlPath(l,'aniimo/'+profileRoutes[form.entityId]), source:record.source,
      ...(guideId?{guide:[urlPath(l,'guides/'+guideId),l.guides[guideId].h1]}:{}),
    };
    const namesEn=profile.en.groups.flatMap(g=>g.skills);
    const groups=profile.en.groups.flatMap(g=>g.skills.map(()=>g.heading));
    const groupsLocal=record.groups.flatMap(g=>g.skills.map(()=>g.heading));
    const numerics=record.skills||record.groups.flatMap((g,i)=>g.skills.map((name,j)=>[name,...costs[form.sourceRecordId].groups[i][j]]));
    return numerics.map(([name,cost,power],i)=>{
      const binding=bindings[form.sourceRecordId]?.[namesEn[i]];
      const review=effects[binding?.note];
      return {
        id:form.entityId+':'+i, form:form.entityId, name, english:namesEn[i], group:groups[i], groupName:groupsLocal[i], cost,power,
        ...(review?{effect:review[l.lang][0],trigger:review[l.lang][1],kind:review.group,original:binding.original}:{}),
      };
    });
  });
  const elements=l.aniimoIndex.elementLabels;
  const options=entries=>`<option value="">${e(text.all)}</option>${entries.map(([id,label])=>`<option value="${e(id)}">${e(label)}</option>`).join('')}`;
  const filters=[['form',Array.from(new Map(rows.map(row=>[row.form,formDetails[row.form].formName])))],['element',Object.entries(elements)],['effect',[...Object.entries(kinds),['unknown',text.unknown]]]];
  const metrics=[['zero',zero],['positive',positive],['unknown',text.unknown]];
  filters.push(['costFilter',metrics],['powerFilter',metrics]);
  const rowFields=['id','form','name','english','group','groupName','cost','power','effect','trigger','kind','original'];
  const strings=[];
  const uniqueStrings=new Map();
  const pack=value=>{
    if(typeof value!=='string')return value??null;
    if(!uniqueStrings.has(value)){uniqueStrings.set(value,strings.length);strings.push(value);}
    return [uniqueStrings.get(value)];
  };
  const packedRows=rows.map(row=>rowFields.map(field=>pack(row[field])));
  return `<section class="listing-shell skill-library" data-skills><h1>${e(text.title)}</h1><p class="lead">${e(text.lead)}</p><div class="skill-filters"><label>${e(text.search)}<input type="search" data-skill-search></label>${filters.map(([key,values])=>`<label>${e(text[key])}<select data-skill-filter="${key}">${options(values)}</select></label>`).join('')}</div><p role="status" data-skill-status></p><section data-skill-comparison hidden><h2>${e(text.compare)}</h2><p>${e(text.guard)}</p><button type="button" data-skill-clear>${e(text.clear)}</button><div data-skill-compared></div></section><div data-skill-results></div><button type="button" data-skill-more hidden>${e(text.more)}</button><script type="application/json" data-skill-config>${JSON.stringify({packedRows,rowFields,strings,formDetails,text,kinds,elements}).replace(/</g,'\\u003c')}</script><script src="${assets.skillLibrary.file}" defer></script></section>`;
}
export function exactSkillReference(entity,english,lang){
  const profile=profiles[entity.sourceRecordId];
  const names=profile.en.groups.flatMap(group=>group.skills);
  const index=names.indexOf(english);
  if(index<0||index!==names.lastIndexOf(english))throw Error('Unknown skill for guide: '+entity.entityId+' '+english);
  return [entity.entityId+':'+index,profile[lang].groups.flatMap(group=>group.skills)[index],profile[lang].name,entity.formType];
}
export function p2b13FormEffects(id,lang){
  const p=profiles[id];
  const english=p.en.groups.flatMap(g=>g.skills);
  const localized=p[lang].groups.flatMap(g=>g.skills);
  return Object.entries(bindings[id]||{}).map(([skill,{note}])=>{
    const index=english.indexOf(skill);
    if(index<0)throw Error('Unknown reviewed skill '+id+' '+skill);
    return [localized[index],...effects[note][lang],index];
  });
}
