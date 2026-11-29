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
const b14={
  en:['Choose what to spend Mist on','On Turbo, at four stacks, compare Nimbi Burst for a team damage and BREAK window with Thunder Bolt for a five-second paralysis on hit. Check Shrouded in Mist before you cast: both skills can consume the same enhancement.','Preparation example based on the Wiki. Check whether your target can be paralyzed in the current client.','Look up a habitat before setting out','Start with Nimbi in Breezy Plains. Open the profile to check its named habitats, then check the in-game distribution for the form you want. The broad region label alone does not give you a capture point.'],
  'zh-CN':['给迷雾强化选一个用途','Turbo 叠满4层后，需要全队伤害和击破窗口就看 Nimbi Burst；需要命中后麻痹5秒就看 Thunder Bolt。施放前先看迷雾状态，两项技能都会消耗这次强化。','这个准备示例依据官方图鉴。当前客户端中的目标是否会被麻痹，需要在游戏里确认。','出发前查栖息地','以风吻平原的 Nimbi 为例。先打开图鉴看列出的栖息地，再在游戏里核对目标形态的分布。大区域归属无法定位具体捕捉点。'],
  'zh-TW':['決定把迷霧強化用在哪裡','Turbo 疊滿4層後，需要全隊傷害和擊破窗口就看 Nimbi Burst；需要命中後麻痺5秒就看 Thunder Bolt。出招前先看迷霧狀態，兩招都會消耗這次強化。','這個準備範例根據官方圖鑑整理。目標在目前版本是否會被麻痺，要在遊戲裡確認。','出發前查棲息地','以風吻平原的 Nimbi 為例。先打開圖鑑看列出的棲息地，再到遊戲裡確認目標形態的分布。大區域歸屬無法定位實際捕捉點。'],
  ja:['霧の強化をどの技に使うか決める','Turboで4スタックたまったら、チームのダメージとブレイク効率を上げるNimbi Burstと、命中時に5秒間の麻痺を与えるThunder Boltを使い分けます。どちらも霧の強化を消費するので、使う直前に状態を確認しましょう。','公式Wikiに基づく準備例です。対象に麻痺が効くかは、現行クライアントで確認してください。','出発前に生息地を調べる','ソヨカゼ平原のNimbiを例に、まず図鑑で生息地名を調べ、ゲーム内で目的のフォルムの分布を確認します。広域の分類だけでは捕獲地点を特定できません。'],
};
export function p2b13Editorial(l,e,urlPath){
  const [heading,flow,home]=atlas[l.lang];
  const link=(route,label,hash='')=>`<a href="${urlPath(l,route)}${hash}">${e(label)}</a>`;
  const label=route=>route==='skills'?p2b13SkillCopy(l.lang).title:l.guides[route.split('/')[1]]?.h1||l.nav[route]||route;
  const [combatTitle,combatStep,combatNote,habitatTitle,habitatStep]=b14[l.lang];
  const nimbi=link('aniimo/nimbi','Nimbi');
  const nimbiWiki='<a href="https://wiki.aniimo.com/item/017/basic-form">Wiki</a>';
  const turbo=link('aniimo/turbo','Turbo');
  const turboWiki='<a href="https://wiki.aniimo.com/item/018/basic-form">Wiki</a>';
  const turboSkills=link('skills',p2b13SkillCopy(l.lang).title,'?form=ag-fc3a3d52c8d80fc1');
  const habitat=`<h3>${e(habitatTitle)}</h3><p>${e(habitatStep)}</p><p>${nimbi} · ${link('map',regions[0][1],'#'+regions[0][0])} · ${nimbiWiki}</p>`;
  return {
    atlas:`<section class="region-overview"><h2>${e(heading)}</h2><p>${e(flow)}</p><p>${regions.map(([id,name])=>link('map',name,'#'+id)).join(' · ')}</p><p>${e(home)} ${link('guides/regions-world',l.guides['regions-world'].h1)}</p>${habitat}</section>`,
    guide(id){
      if(id==='team-setup')return `<section class="november-update" id="p2b14-case"><h2>${e(combatTitle)}</h2><p>${e(combatStep)}</p><p>${e(combatNote)}</p><p>${turbo} · ${turboSkills} · ${turboWiki}</p></section>`;
      if(id==='regions-world')return `<section class="november-update" id="p2b14-case">${habitat}</section>`;

      if(id==='confirmed-aniimo')return `<p>${e(catalogueHint[l.lang])} ${link('skills',p2b13SkillCopy(l.lang).title)} · ${link('team-builder',l.nav.team||'Team Builder')}</p>`;
      const data=cases[id];
      if(!data)return '';
      const [title,step1,step2,q,a]=data[l.lang];
      return `<section class="november-update" id="p2b13-case"><h2>${e(title)}</h2><ol><li>${e(step1)}</li><li>${e(step2)}</li></ol><details><summary>${e(q)}</summary><p>${e(a)}</p></details><p><a href="${e(data.source)}">${e(l.common.officialSource)}</a> · ${data.links.map(route=>link(route,label(route))).join(' · ')}</p></section>`;
    },
  };
}
