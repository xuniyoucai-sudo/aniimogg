import fs from 'node:fs';
import assert from 'node:assert/strict';
import {p2bProfileNotes} from './p2b-profile-notes.mjs';

const evidence = JSON.parse(fs.readFileSync(new URL('../src/data/aniimo-profile-evidence.json', import.meta.url)));
const batch2 = JSON.parse(fs.readFileSync(new URL('../src/data/aniimo-batch2-evidence.json', import.meta.url)));
const finish = JSON.parse(fs.readFileSync(new URL('../src/data/aniimo-finish-evidence.json', import.meta.url)));
const finishEditorial = JSON.parse(fs.readFileSync(new URL('../src/locales/aniimo-finish-editorial.json', import.meta.url)));
export const finishIds = new Set(Object.keys(finishEditorial));
const batch6 = JSON.parse(fs.readFileSync(new URL('../src/data/aniimo-batch6-evidence.json', import.meta.url)));
const batch6Editorial = JSON.parse(fs.readFileSync(new URL('../src/locales/aniimo-batch6-editorial.json', import.meta.url)));
export const batch6Ids = new Set(Object.keys(batch6.profiles));
const batch5 = JSON.parse(fs.readFileSync(new URL('../src/data/aniimo-batch5-evidence.json', import.meta.url)));
const batch5Editorial = JSON.parse(fs.readFileSync(new URL('../src/locales/aniimo-batch5-editorial.json', import.meta.url)));
export const batch5Ids = new Set(Object.keys(batch5.profiles));
const batch4 = JSON.parse(fs.readFileSync(new URL('../src/data/aniimo-batch4-evidence.json', import.meta.url)));
const batch4Editorial = JSON.parse(fs.readFileSync(new URL('../src/locales/aniimo-batch4-editorial.json', import.meta.url)));
export const batch4Ids = new Set(Object.keys(batch4.profiles));
const batch3 = JSON.parse(fs.readFileSync(new URL('../src/data/aniimo-batch3-evidence.json', import.meta.url)));
const batch3Comparisons = JSON.parse(fs.readFileSync(new URL('../src/locales/aniimo-batch3-comparisons.json', import.meta.url)));
const batch3Notes = JSON.parse(fs.readFileSync(new URL('../src/locales/aniimo-batch3-notes.json', import.meta.url)));
export const batch3Ids = new Set(Object.keys(batch3.profiles));
const batchNotes = JSON.parse(fs.readFileSync(new URL('../src/locales/aniimo-batch2-notes.json', import.meta.url)));
export const batch2Ids = new Set(Object.keys(batch2.profiles));
const batchCopy = {
  en: ['Verified skill interaction', 'Editorial combat example', 'Availability and acquisition requirements remain unknown.','Phenomena Crystal'],
  'zh-CN': ['已核实的技能联动', '本站实战建议', '具体获取方式与条件仍待核实。','万象源晶'],
  'zh-TW': ['已核實的技能搭配', '本站實戰建議', '具體取得方式與條件仍待查證。','萬象源晶'],
  ja: ['確認済みのスキルの組み合わせ', '当サイトの戦闘例', '具体的な入手方法と条件は未確認です。','万象クリスタル'],
};
const localizations = JSON.parse(fs.readFileSync(new URL('../src/data/aniimo-localizations.json', import.meta.url)));
const reviewedTraining = JSON.parse(fs.readFileSync(new URL('../src/data/aniimo-profile-training.json', import.meta.url)));
const rankCopy = {
  en: ['Resonance training requirements', 'Rank', 'Required level', 'Material', 'Cost', 'Power', 'Resonance and Ascension guide'],
  'zh-CN': ['共鸣培养条件', '共鸣等级', '所需等级', '材料', '消耗', '威力', '共鸣与升阶攻略'],
  'zh-TW': ['共鳴培養條件', '共鳴等級', '所需等級', '材料', '消耗', '威力', '共鳴與升階攻略'],
  ja: ['共鳴トレーニング条件', '共鳴レベル', '必要レベル', '素材', '消費', '威力', '共鳴・昇格ガイド'],
};
const statKeys = ['hp', 'physicalAttack', 'magicAttack', 'physicalDefense', 'magicDefense', 'haste'];

const copy = {
  en: {
    stats: 'Official Wiki attributes', skillList: 'Listed abilities and skills', habitats: 'Habitats listed in the Wiki',
    evolution: 'Evolution family', source: 'Source and scope', reviewed: 'Wiki checked',
    scope: 'The panel values and skill names apply to this specific Wiki record. Use the linked Wiki entry for skill effects and the in-game guide for availability and unlock conditions.',
    labels: ['HP', 'ATK', 'BREAK', 'P.DEF', 'M.DEF', 'REGEN'],
  },
  'zh-CN': {
    stats: '官方图鉴面板数值', skillList: '能力、特性与技能', habitats: '图鉴列出的出现地区',
    evolution: '进化路线', source: '资料来源与适用范围', reviewed: '官方图鉴核查日期',
    scope: '面板数值和技能名对应当前条目的具体形态。技能效果可查官方图鉴，实际出现情况和解锁条件请以游戏内指引为准。',
    labels: ['生命', '攻击', '击破', '物理防御', '魔法防御', '回能'],
  },
  'zh-TW': {
    stats: '官方圖鑑面板數值', skillList: '能力、特性與技能', habitats: '圖鑑列出的出現地區',
    evolution: '進化路線', source: '資料來源與適用範圍', reviewed: '官方圖鑑查核日期',
    scope: '面板數值與技能名稱對應此條目的形態。技能效果可查閱官方圖鑑，實際出現情況和解鎖條件請以遊戲內指引為準。',
    labels: ['生命', '攻擊', '擊破', '物理防禦', '魔法防禦', '回能'],
  },
  ja: {
    stats: '公式図鑑のステータス', skillList: '能力・特性・スキル', habitats: '図鑑に掲載されている出現エリア',
    evolution: '進化ルート', source: '出典と対象フォルム', reviewed: '公式図鑑の確認日',
    scope: 'ステータスとスキル名は、リンク先の図鑑項目に掲載されたフォルムの情報です。スキルの効果は公式図鑑で、実際の出現状況と解放条件はゲーム内の案内で確認できます。',
    labels: ['HP', '攻撃', 'ブレイク', '物理防御', '魔法防御', 'エナジー回復'],
  },
};

export function profileSkillReference(wikiId,lang){
  const record=(finish.profiles[wikiId]||batch6.profiles[wikiId]||batch5.profiles[wikiId]||batch4.profiles[wikiId]||batch3.profiles[wikiId]||batch2.profiles[wikiId]||evidence.profiles[wikiId])?.[lang];
  if(!record)return [];
  const skills=record.skills||record.groups.flatMap((group,i)=>group.skills.map((name,j)=>[name,...reviewedTraining.records[wikiId].groups[i][j]]));
  return skills.filter(([,cost,power])=>cost!==null&&power!==null&&power>0).slice(0,2);
}

export function speciesProfileContent(wikiId, lang, escape, trainingGuide, profileUrl) {
  const finalBatch = finishIds.has(wikiId);
  const sixth = finalBatch || batch6Ids.has(wikiId);
  const fifth = sixth || batch5Ids.has(wikiId);
  const fourth = fifth || batch4Ids.has(wikiId);
  const third = fourth || batch3Ids.has(wikiId);
  const extra = third || batch2Ids.has(wikiId);
  const source = finalBatch ? finish : sixth ? batch6 : fifth ? batch5 : fourth ? batch4 : third ? batch3 : extra ? batch2 : evidence;
  const record = source.profiles[wikiId]?.[lang];
  const identity = localizations.records[wikiId]?.localizationEvidence[lang];
  assert.ok(record && identity?.status === 'official', `Missing Wiki profile ${wikiId} in ${lang}`);
  assert.equal(record.source, identity.sourceUrl);
  assert.equal(record.sourceRecordId, identity.sourceRecordId);
  assert.equal(record.name, localizations.records[wikiId].localizedNames[lang]);
  assert.match(record.sha256, /^[a-f0-9]{64}$/);
  assert.ok(statKeys.every(key => Number.isInteger(record.stats[key]) && record.stats[key] > 0));

  const q = copy[lang];
  const list = (items, render) => `<ul>${items.map((item,index) => `<li>${render(item,index)}</li>`).join('')}</ul>`;
  const node = branch => escape(branch.name) + (branch.children.length ? list(branch.children, node) : '');
  const section = (title, content, status='') => `<section class="profile-data"${status?` data-evidence="${status}"`: ''}><h2>${escape(title)}</h2>${content}</section>`;
  const verified=third?'OFFICIAL_VERIFIED':'';
  const stats = section(q.stats, `<dl class="profile-stats">${statKeys.map((key, index) => `<div><dt>${escape(q.labels[index])}</dt><dd>${record.stats[key]}</dd></div>`).join('')}</dl>`,verified);
  const [trainingTitle,rank,level,item,costLabel,powerLabel,guideLabel]=rankCopy[lang];
  const mechanics=reviewedTraining.records[wikiId];
  const skillOffsets=record.groups.map((_,index)=>record.groups.slice(0,index).reduce((n,group)=>n+group.skills.length,0));
  if(!extra){
    assert.match(mechanics.sha256, /^[a-f0-9]{64}$/);
    assert.deepEqual(mechanics.groups.map(group=>group.length),record.groups.map(group=>group.skills.length));
  }
  const skillLine=(skill,groupIndex,index)=>{
    const [cost,power]=extra?record.skills[skillOffsets[groupIndex]+index].slice(1):mechanics.groups[groupIndex][index];
    const fields=[[costLabel,cost],[powerLabel,power]].filter(([,value])=>third||value!==null);
    const title=third?`<span data-evidence="OFFICIAL_VERIFIED">${escape(skill)}</span>`:escape(skill);
    const metric=([label,value])=>third
      ? `<span data-evidence="${value===null?'UNKNOWN':'OFFICIAL_VERIFIED'}">${escape(label)} ${value??'UNKNOWN'}</span>`
      : escape(label)+' '+value;
    return title+(fields.length?' <small>'+fields.map(metric).join(' · ')+'</small>':'');
  };
  const skills = section(q.skillList, `<div class="profile-skill-groups">${record.groups.map((group,groupIndex) => `<div><h3>${escape(group.heading)}</h3>${list(group.skills,(skill,index)=>skillLine(skill,groupIndex,index))}</div>`).join('')}</div>`,third?'FIELD_SPECIFIC':'');
  const training = (extra&&!record.resonance)?(finalBatch?section(trainingTitle,'<p>UNKNOWN</p>','UNKNOWN'):''):section(trainingTitle,`<dl class="profile-stats">${reviewedTraining.training.map(([tier,required,quantity])=>`<div><dt>${escape(rank)} ${tier}</dt><dd>${escape(level)} ${required}</dd><p>${escape(item)}: ${escape(extra?batchCopy[lang][3]:'Phenomena Crystal')} ×${quantity}</p></div>`).join('')}</dl><p><a href="${escape(trainingGuide)}">${escape(guideLabel)}</a></p>`,verified);

  const habitats = record.habitats.length ? section(q.habitats, list(record.habitats, escape),verified) : fourth?section(q.habitats,'<p>UNKNOWN</p>','UNKNOWN'):'';
  const evolution = record.evolution ? section(q.evolution, list([record.evolution], node),verified) : finalBatch?section(q.evolution,'<p>UNKNOWN</p>','UNKNOWN'):'';
  const editorial=finalBatch?finishEditorial[wikiId]:sixth?batch6Editorial[wikiId]:fifth?batch5Editorial[wikiId]:null;
  const acquisition=editorial?.acquisition;
  const example = extra ? (() => {
    const [verifiedLabel,analysisLabel,unknown]=batchCopy[lang];
    const [mechanism,analysis]=(editorial?.notes??(fourth?batch4Editorial[wikiId].notes:(third?batch3Notes:batchNotes)[wikiId]))[lang];
    return section(verifiedLabel,`<p>${escape(mechanism)} <a href="${escape(record.source)}">Wiki</a></p>`,verified)
      + section(analysisLabel,`<p>${escape(analysis)}</p>${acquisition?'':`<p>${escape(unknown)}${third?' <small>UNKNOWN</small>':''}</p>`}`,third?'EDITORIAL':'');
  })() : p2bProfileNotes(wikiId, lang, record, evidence.profiles[wikiId].en, escape);
  const acquisitionSection=acquisition?section(acquisition[lang][0],`<p>${escape(acquisition[lang][1])}</p><p><a href="${escape(acquisition.source)}">${escape(q.source)}</a></p>`,'OFFICIAL_VERIFIED'):'';
  const compareLabels={en:'Compare the trigger', 'zh-CN':'对照触发条件','zh-TW':'比較觸發條件',ja:'発動条件を比べる'};
  const comparison=third?(()=>{
    const [slug,...cases]=editorial?.comparison??(fourth?batch4Editorial[wikiId].comparison:batch3Comparisons[wikiId]);
    return section(compareLabels[lang],`<p>${escape(cases[Object.keys(batchCopy).indexOf(lang)])}</p><p><a href="${profileUrl(slug)}">${escape(slug[0].toUpperCase()+slug.slice(1))}</a></p>`,'EDITORIAL');
  })():'';
  return {
    name: record.name, source: record.source,
    reviewed: q.reviewed + ' · ' + source.verifiedAt,
    heading: q.source,
    scope: q.scope,
    body: stats + example + comparison + acquisitionSection + skills + habitats + evolution + training,
  };
}
