import fs from 'node:fs';

const updates=JSON.parse(fs.readFileSync(new URL('../src/locales/p2b10-update-guides.json',import.meta.url)));
const source='https://www.aniimo.com/newslist/detail/100312';
const islandLevels=[
  ['crescent-bay','Crescent Bay','50–55'],
  ['rosy-mirelands','Rosy Mirelands','56–58'],
  ['wildwater-gorge','Wildwater Gorge','57–59'],
  ['cloudreach-falls','Cloudreach Falls','58–60'],
];
const copy={
  en:{
    map:['Whisperwake Isles area checklist','Area','Announced level','The November 26 notice lists area levels. Use the region selector to distinguish confirmed map nodes from forms whose Wiki records only identify the wider island region.','Official November 26 update'],
    beginner:['Which story requirement is holding you back?','Check your Pathfinder level and title together. The November 26 notice gives Lv. 45 and Wayfarer II for the Breezy Plains finale.','Finish A New Journey in Breezy Plains. Before looking for the island introduction, check Lv. 50 and Wayfarer III.','If the next quest is missing after both checks, confirm the current build and quest log before repeating activities for more levels.'],
    catching:['Check the exact form before choosing a search area','Open the numbered Wiki entry and select the form you want. Use its Habitats section alongside the in-game distribution display.','For example, the Nimbi entry you can open below lists Crescent Bay among its habitats. Start with that named area rather than the entire island group.','If no habitat is listed, check the live distribution display and verify the form and availability before spending capture items.'],
    evolution:['Compare the two branches before evolving Emberpup','Open the Emberpup tree. It shows Flameruff first, then branches to Scorchhowl and Inferlupa.','Compare the traits before choosing. Scorchhowl rewards successful dodges with Fire Kick, while Inferlupa can charge its skill through basic attacks.','Read the specific evolution requirements in the live evolution screen. The Wiki tree gives the family relationship.'],
  },
  'zh-CN':{
    map:['潮音群岛区域速查','地区','公告等级','11月26日公告给出了区域等级。切换地区时请区分已确认的地图节点，以及只核实到群岛大区的形态。','11月26日官方更新公告'],
    beginner:['下一段主线卡在哪个条件？','同时核对探路者等级和称号。11月26日公告列出的风吻平原最终章条件为45级和 Wayfarer II。','完成风吻平原的 A New Journey。查找群岛引导前，核对50级和 Wayfarer III。','如果两项都达到但未看到新任务，先确认客户端版本和任务日志，再决定是否还要练级。'],
    catching:['按目标形态核对出现地区','打开官方对应编号的条目，选中要找的形态。对照条目的出现地区和游戏内分布面板。','例如下方云朵羊页面的官方条目列出 Crescent Bay，可先把搜索范围缩小到该区域。','条目未列出栖息地时，先查游戏内分布与当前开放情况，再决定是否消耗捕捉道具。'],
    evolution:['进化小炭犬前先比较分支','查看小炭犬进化图，第一段到 Flameruff，随后分为 Scorchhowl 与 Inferlupa。','先决定更需要哪一种机制。Scorchhowl 可用火焰踢获闪避增益，Inferlupa 则能通过普攻强化技能。','实际进化条件以当前游戏进化界面为准。官方进化图用于确认家族关系。'],
  },
  'zh-TW':{
    map:['潮音群島地區速查','地區','公告等級','11月26日公告列出了各區域的等級。切換地區時，可區分已確認的地圖節點，以及歸屬只核實到群島大區的形態。','11月26日官方更新公告'],
    beginner:['接不到主線時怎麼排查','同時核對探路者等級與稱號。11月26日公告列出的風吻平原最終章條件為45級及 Wayfarer II。','完成風吻平原的 A New Journey。尋找群島引導前，確認達到50級及 Wayfarer III。','符合條件仍未看到新任務時，先檢查用戶端版本與任務紀錄，再決定是否需要繼續練級。'],
    catching:['依指定形態核對出現地區','打開官方對應編號的條目，選擇想找的形態，再將條目中的出現地區與遊戲內分布面板對照。','例如下方雲朵羊頁面連到的官方條目列有 Crescent Bay，可先把搜尋範圍縮小到該區。','若條目未列出棲息地，請先用遊戲內分布確認形態與目前是否開放，再使用捕捉道具。'],
    evolution:['進化小炭狗前先看分支','查看小炭狗的進化圖，先進化為 Flameruff，之後分為 Scorchhowl 和 Inferlupa。','先選擇需要的戰鬥機制。Scorchhowl 可用火焰飛踢取得閃避增益，Inferlupa 則可透過普攻強化技能。','實際進化條件請看遊戲目前的進化介面。官方進化圖可用於確認家族關係。'],
  },
  ja:{
    map:['シオサイ群島の地域レベル','地域','告知上のレベル','11月26日の告知に掲載された地域レベルです。地域選択では、確認済みの地図エリアと、群島全体にしか紐づけられていないフォルムの情報を区別してください。','11月26日の公式告知'],
    beginner:['次のメインクエストが出ないとき','パスファインダーのレベルと称号を確認します。11月26日の告知では、ソヨカゼ平原の最終章はLv.45とWayfarer IIが条件です。','平原の「A New Journey」を終えます。群島への導入を探す前に、Lv.50とWayfarer IIIを確認します。','条件を満たしても出ない場合は、レベル上げを繰り返す前にクライアントのバージョンとクエスト一覧を確認してください。'],
    catching:['フォルムを指定して出現エリアを探す','公式図鑑で番号を開き、探したいフォルムを選びます。出現エリアをゲーム内の分布表示と照らし合わせてください。','たとえば下のモクモックの公式図鑑にはCrescent Bayが掲載されているため、その地域から探せます。','生息エリアが掲載されていない場合は、捕獲アイテムを使う前にゲーム内でフォルムと出現状況を確認します。'],
    evolution:['ワンタを進化させる前に分岐を比べる','ワンタの進化図を開きます。最初にFlameruffへ進み、そこからScorchhowlとInferlupaに分岐します。','必要な戦い方から選びます。Scorchhowlはキックの回避成功で強化され、Inferlupaは通常攻撃を重ねるとスキルを強化できます。','個別の進化条件はゲーム内の進化画面を確認してください。公式の進化図で系統を確認できます。'],
  },
};
const guideSpecs={
  'getting-started':['beginner','map','#region-levels'],
  'catching-twine':['catching','aniimo/nimbi',''],
  'evolution-forms':['evolution','aniimo/emberpup',''],
};
export function p2b10Editorial(locale,e,urlPath){
  const q=copy[locale.lang];
  const [heading,area,level,scope,credit]=q.map;
  const link=(route,label,fragment='')=>`<a href="${urlPath(locale,route)}${fragment}">${e(label)}</a>`;
  const cite=`<a href="${source}">${e(credit)}</a>`;
  return {
    atlas:`<section class="support-matrix"><h2>${e(heading)}</h2><p>${e(scope)}</p><div><table><thead><tr><th scope="col">${e(area)}</th><th scope="col">${e(level)}</th></tr></thead><tbody>${islandLevels.map(([id,name,range])=>`<tr><th scope="row">${link('map',name,'#'+id)}</th><td>${range}</td></tr>`).join('')}</tbody></table></div><p>${cite}</p></section>`,
    guide(id){
      const announced=updates[id]?.[locale.lang];
      if(announced){
        const [title,...steps]=announced;
        return `<section class="november-update"><h2>${e(title)}</h2><ol>${steps.map(step=>`<li>${e(step)}</li>`).join('')}</ol><p>${cite} · ${link('patch-notes',locale.pages['patch-notes']?.h1||locale.nav.patch||credit,'#november-26')}</p></section>`;
      }
      const spec=guideSpecs[id];
      if(!spec)return '';
      const [key,route,fragment]=spec;
      const [title,...steps]=q[key];
      return `<section class="november-update"><h2>${e(title)}</h2><ol>${steps.map(step=>`<li>${e(step)}</li>`).join('')}</ol><p>${link(route,route==='map'?heading:locale.nav.aniimo,fragment)}${key==='beginner'?' · '+cite:''}</p></section>`;
    },
  };
}
