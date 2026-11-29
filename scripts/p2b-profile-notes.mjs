import fs from 'node:fs';
import assert from 'node:assert/strict';

const notes = JSON.parse(fs.readFileSync(new URL('../src/locales/p2b-species-notes.json', import.meta.url)));
const labels = {
  en: ['Using this form in battle', 'Official Wiki mechanics · editorial example', 'Check the current skill in game before planning around it.'],
  'zh-CN': ['这个形态怎么用', '官方图鉴机制 · 本站操作示例', '制定配队方案前，先在游戏内确认当前技能。'],
  'zh-TW': ['這個形態怎麼用', '官方圖鑑機制 · 本站操作示例', '安排隊伍前，請先在遊戲內確認目前的技能。'],
  ja: ['このフォルムの戦い方', '公式図鑑の仕様・当サイトによる操作例', '編成を決める前に、ゲーム内で現在のスキルを確認してください。'],
};
const languages = Object.keys(labels);

export function p2bProfileNotes(id, lang, record, english, escape) {
  const [key, ...examples] = notes[id];
  const group = english.groups.findIndex(entry => entry.skills.includes(key));
  assert.notEqual(group, -1, `Missing official skill ${key} for ${id}`);
  const localizedSkill = record.groups[group].skills[english.groups[group].skills.indexOf(key)];
  const example = examples[languages.indexOf(lang)];
  assert.ok(localizedSkill && example);
  const [heading, provenance, check] = labels[lang];
  return `<section class="profile-data"><h2>${escape(heading)}</h2><p class="label">${escape(provenance)}</p><h3>${escape(localizedSkill)}</h3><p>${escape(example)}</p><p>${escape(check)} <a href="${escape(record.source)}">Wiki</a></p></section>`;
}
