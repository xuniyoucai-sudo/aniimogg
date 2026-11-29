import fs from 'node:fs';
import {p2b13SkillCopy} from './p2b13-skills.mjs';
export const cases=JSON.parse(fs.readFileSync(new URL('../src/locales/p2b13-guide-cases.json',import.meta.url)));
const atlas={
  en:['Plan the route in three checks','Check the story gate first, then open your area below for its listed level and source. Finally, compare the named Wiki habitat with current in-game distribution.','Check Home Shop stock before spending, including the server deadline, displayed limit, and items you have locked.'],
  'zh-CN':['用三项检查规划探索','先通过主线门槛，再从下方打开区域，核对公告等级和来源。最后用游戏内分布确认官方图鉴列出的栖息地。','家园兑换前先查本服截止、显示限购和已锁定道具。'],
  'zh-TW':['用三個步驟規劃探索','先確認主線門檻，再從下方打開地區查看公告等級及來源。最後用遊戲內分布比對圖鑑列出的棲息地。','家園兌換前先看本服截止、畫面限購及已鎖定道具。'],
  ja:['探索前に3つを確認する','メインクエストの条件を確認し、下の地域から告知レベルと出典を調べます。最後に図鑑の生息地をゲーム内の分布と照合します。','ホームで交換する前に、サーバー期限、表示された上限、ロックしたアイテムを確認します。'],
};
const catalogueHint={en:'Choose a form to compare its cost and power. Unknown values are shown separately.', 'zh-CN':'选择形态后比较消耗和威力，未知数值单独显示。','zh-TW':'選擇形態後比較消耗及威力，未知數值另列。',ja:'フォルムを選び、消費と威力を比較。未確認値は別表示。'};
const regions=[['breezy-plains','Breezy Plains'],['crescent-bay','Crescent Bay'],['rosy-mirelands','Rosy Mirelands'],['wildwater-gorge','Wildwater Gorge'],['cloudreach-falls','Cloudreach Falls']];
export function p2b13Editorial(l,e,urlPath){
  const [heading,flow,home]=atlas[l.lang];
  const link=(route,label,hash='')=>`<a href="${urlPath(l,route)}${hash}">${e(label)}</a>`;
  const label=route=>route==='skills'?p2b13SkillCopy(l.lang).title:l.guides[route.split('/')[1]]?.h1||l.nav[route]||route;
  return {
    atlas:`<section class="region-overview"><h2>${e(heading)}</h2><p>${e(flow)}</p><p>${regions.map(([id,name])=>link('map',name,'#'+id)).join(' · ')}</p><p>${e(home)} ${link('guides/regions-world',l.guides['regions-world'].h1)}</p></section>`,
    guide(id){
      if(id==='confirmed-aniimo')return `<p>${e(catalogueHint[l.lang])} ${link('skills',p2b13SkillCopy(l.lang).title)} · ${link('team-builder',l.nav.team||'Team Builder')}</p>`;
      const data=cases[id];
      if(!data)return '';
      const [title,step1,step2,q,a]=data[l.lang];
      return `<section class="november-update" id="p2b13-case"><h2>${e(title)}</h2><ol><li>${e(step1)}</li><li>${e(step2)}</li></ol><details><summary>${e(q)}</summary><p>${e(a)}</p></details><p><a href="${e(data.source)}">${e(l.common.officialSource)}</a> · ${data.links.map(route=>link(route,label(route))).join(' · ')}</p></section>`;
    },
  };
}
