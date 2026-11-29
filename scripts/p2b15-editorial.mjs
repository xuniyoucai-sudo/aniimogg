import fs from 'node:fs';
import {p2b13SkillCopy} from './p2b13-skills.mjs';

const workflows=JSON.parse(fs.readFileSync(new URL('../src/locales/p2b15-guide-workflows.json',import.meta.url)));
const furtherWorkflows=JSON.parse(fs.readFileSync(new URL('../src/locales/p2b16-guide-workflows.json',import.meta.url)));
const b18Workflows=JSON.parse(fs.readFileSync(new URL('../src/locales/p2b18-guide-workflows.json',import.meta.url)));
const b20Examples=JSON.parse(fs.readFileSync(new URL('../src/locales/p2b20-guide-examples.json',import.meta.url)));
const b17Workflows=JSON.parse(fs.readFileSync(new URL('../src/locales/p2b17-guide-workflows.json',import.meta.url)));
const compass={
  en:['Plan a confirmed island habitat','Open the area for its level and source, then open the named form to check its Wiki habitats. Use the in-game distribution before leaving.','For the Home stop, check usable inventory and purchase limits against the server cutoff before redeeming.'],
  'zh-CN':['按已确认栖息地规划群岛路线','打开区域核对等级和来源，再打开角色看官方栖息地。出发前核对游戏内分布。','去家园兑换前，按本服截止时间对照可用库存和限购。'],
  'zh-TW':['按已確認棲息地規劃群島路線','先開區域查等級和來源，再開角色圖鑑查官方棲息地。出發前核對遊戲內分布。','去家園兌換前，按本服截止時間對照可用庫存與限購。'],
  ja:['確認済みの生息地で群島のルートを決める','地域のレベルと出典を調べてから、フォルム別図鑑の生息地を開きます。出発前にはゲーム内の分布を確認します。','ホームで交換する前に、使える所持品と購入上限をサーバーの締切に照らして確認します。'],
};
const targets=[
  ['crescent-bay','Crescent Bay',[['glameep','Glameep'],['dewple','Dewple'],['reefish','Reefish']]],
  ['rosy-mirelands','Rosy Mirelands',[['scrubbit','Scrubbit'],['sugartini','Sugartini'],['sugarfish','Sugarfish'],['salabask','Salabask']]],
  ['wildwater-gorge','Wildwater Gorge',[['jabster','Jabster'],['royalby','Royalby'],['prawnch','Prawnch']]],
  ['cloudreach-falls','Cloudreach Falls',[['jeburst','Jeburst'],['ekrim','Ekrim'],['hypnowl','Hypnowl']]],
];
const tideblossom={
 en:'The November 26 notice lists Tideblossom Coast at Lv. 52–57. Bulbly, Veilfloat and Fahloo list it as a habitat. Check your quest access before travelling and check current availability in the game.',
 'zh-CN':'11月26日公告列 Tideblossom Coast 为52–57级。Bulbly、Veilfloat 和 Fahloo 的图鉴均列此栖息地。出发前检查任务解锁，出现情况以游戏为准。',
 'zh-TW':'11月26日公告列 Tideblossom Coast 為52–57級。Bulbly、Veilfloat 和 Fahloo 圖鑑均列此棲息地。出發前核對任務解鎖，出現情況以遊戲為準。',
 ja:'11月26日の告知でTideblossom CoastはLv.52～57です。Bulbly、Veilfloat、Fahlooの図鑑に生息地として載っています。出発前にクエスト解放を見て、出現状況はゲーム内で確認します。',
};
export function p2b15Editorial(l,e,urlPath,exactSkill){
  const link=(route, label, anchor='')=>`<a href="${urlPath(l,route)}${anchor}">${e(label)}</a>`;
  const title=(route)=>{
    const [section,slug]=route.split('/');
    if(section==='guides')return l.guides[slug].h1;
    if(route==='skills')return p2b13SkillCopy(l.lang).title;
    if(section==='aniimo')return slug[0].toUpperCase()+slug.slice(1);
    return l.nav[section]||({'team-builder':'Team Builder',events:'Events'})[section]||section;
  };
  const reference=(entry,localize=true)=>{
    const [skillId,skillName,formName,formType]=exactSkill(entry.role,entry.skill,l.lang);
    const roleTitle=formName+(formType==='prismana-form'?' · '+l.aniimoIndex.formLabels[formType]:'');
    return link('aniimo/'+entry.role,localize?roleTitle:title('aniimo/'+entry.role))+' · '+link('skills',skillName,'?skill='+encodeURIComponent(skillId));
  };
  const [heading,routeNote,home]=compass[l.lang];
  return {
    atlas:`<section class="region-overview"><h2>${e(heading)}</h2><p>${e(routeNote)}</p><dl>${targets.map(([id,name,forms])=>`<div><dt>${link('map',name,'#'+id)}</dt><dd>${forms.map(([slug,name])=>link('aniimo/'+slug,name)).join(' · ')}</dd></div>`).join('')}</dl><p>${e(home)} ${link('guides/regions-world',title('guides/regions-world'))}</p><p>${e(tideblossom[l.lang])}</p><p>${[['bulbly','Bulbly'],['veilfloat','Veilfloat'],['fahloo','Fahloo']].map(([slug,name])=>link('aniimo/'+slug,name)).join(' · ')} · <a href="https://www.aniimo.com/newslist/detail/100312">${e(l.common.officialSource)}</a></p></section>`,
    guide(id){
      const added=b18Workflows[id]??b17Workflows[id];
      if(added){
        const [heading,first,second,question,answer]=added[l.lang];
        const related=added.role?' · '+reference(added,Boolean(b18Workflows[id])):'';
        return `<section class="november-update" id="${b18Workflows[id]?'p2b18-workflow':'p2b17-workflow'}"><h2>${e(heading)}</h2><ol><li>${e(first)}</li><li>${e(second)}</li></ol><details><summary>${e(question)}</summary><p>${e(answer)}</p></details><p><a href="${e(added.source)}">${e(l.common.officialSource)}</a>${related} · ${link(added.tool,title(added.tool))}</p></section>`;
      }
      const row=furtherWorkflows[id]??workflows[id];
      const example=b20Examples[id];
      let caseStudy='';
      if(example){
        const [title,body]=example[l.lang];
        caseStudy=`<section class="november-update" id="p2b20-guide-example"><h2>${e(title)}</h2><p>${e(body)}</p><p>${reference(example)}</p></section>`;
      }
      if(!row)return caseStudy;
      const [heading,...steps]=row[l.lang];
      return caseStudy+`<section class="november-update" id="${furtherWorkflows[id]?'p2b16-workflow':'p2b15-workflow'}"><h2>${e(heading)}</h2><ol>${steps.map(step=>`<li>${e(step)}</li>`).join('')}</ol><p><a href="${e(row.source)}">${e(l.common.officialSource)}</a> · ${row.links.map(route=>link(route,title(route))).join(' · ')}</p></section>`;
    },
  };
}
