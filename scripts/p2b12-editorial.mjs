import fs from 'node:fs';
export const p2b12GuideCases=JSON.parse(fs.readFileSync(new URL('../src/locales/p2b12-guide-cases.json',import.meta.url)));
const home={
  en:['Check stock and inventory before a Home exchange','Open Home Shop → Resource Exchange and check the current server deadline. Compare the item’s displayed purchase limit with your stock before committing. In the November 26 update, an Available tab separates usable items and item locks can be reviewed on the use screen. Leave an item locked if it is reserved for another build. Exact event stock and prices remain client checks.','November 26 official notice'],
  'zh-CN':['兑换前检查家园库存和道具','进入家园商店的资源兑换，先核对本服期限。将显示的限购数量与手头库存对照，再决定是否兑换。11月26日更新增加可用道具标签页，并允许在使用界面查看锁定状态。为其他培养目标预留的物品可继续锁定。限时库存和价格以客户端为准。','11月26日官方公告'],
  'zh-TW':['兌換前查看家園庫存與道具','到家園商店的資源兌換，先確認本服期限。將顯示的限購數量與手上庫存比對，再決定要不要換。11月26日更新加入可用道具頁籤，也可在使用畫面查看鎖定狀態。留給其他培養目標的道具可繼續鎖定。限時庫存與價格以遊戲顯示為準。','11月26日官方公告'],
  ja:['ホームで交換する前に在庫と所持品を見る','ホームショップの資源交換を開き、サーバーの期限を確認します。交換前に購入上限と手持ちを比べます。11月26日の更新で使用可能アイテムのタブが増え、使用画面でロック状態も確認できるようになりました。他の育成に残す品はロックしておけます。在庫と価格はゲーム内で確認してください。','11月26日の公式告知'],
};
const searchExamples={
  en:['Start with a named habitat','The Wiki lists Crescent Bay for Nimbi, Cloudreach Falls for Eklue and Tideblossom Coast for Luminelle. Match the form before leaving. The November 26 notice puts Tideblossom Coast in Breezy Plains at Lv. 52–57. The three Wiki locations are search areas; use the client for current availability.'],
  'zh-CN':['先按官方栖息地缩小搜寻范围','官方条目列出 Nimbi 的 Crescent Bay、Eklue 的 Cloudreach Falls，以及 Luminelle 的 Tideblossom Coast。出发前核对形态。11月26日公告将 Tideblossom Coast 列为风吻平原的52–57级区域。这些地名用于缩小范围，当前出现情况以客户端为准。'],
  'zh-TW':['先沿著官方棲息地縮小搜尋範圍','官方圖鑑列有 Nimbi 的 Crescent Bay、Eklue 的 Cloudreach Falls 和 Luminelle 的 Tideblossom Coast。出發前先核對形態。11月26日公告列 Tideblossom Coast 為風吻平原52–57級地區。棲息地資訊用來縮小搜尋，實際出現情形請查遊戲。'],
  ja:['図鑑に載る生息地から探す','図鑑ではNimbiはCrescent Bay、EklueはCloudreach Falls、LuminelleはTideblossom Coastに掲載されています。出発前にフォルムを確認します。11月26日の告知ではTideblossom Coastはソヨカゼ平原のLv.52～57です。出現状況はゲーム内で確認してください。'],
};
const related={en:'Related reading', 'zh-CN':'相关资料','zh-TW':'相關資料',ja:'関連資料'};
export function p2b12Editorial(locale,e,urlPath){
  const [title,text,credit]=home[locale.lang];
  const source=url=>`<a href="${e(url)}">${e(credit)}</a>`;
  const lookup=route=>locale.guides[route.split('/')[1]]?.h1||locale.nav[route]||route.split('/').at(-1);
  const link=route=>`<a href="${urlPath(locale,route)}">${e(lookup(route))}</a>`;
  const [searchTitle,searchText]=searchExamples[locale.lang];
  return {
    atlas:`<section class="november-update"><h2>${e(title)}</h2><p>${e(text)}</p><p>${source('https://www.aniimo.com/newslist/detail/100312')} · ${link('guides/regions-world')} · ${link('guides/free-to-play')}</p></section><section class="november-update"><h2>${e(searchTitle)}</h2><p>${e(searchText)}</p><p>${link('aniimo/nimbi')} · ${link('aniimo/eklue')} · ${link('aniimo/luminelle')}</p></section>`,
    guide(id){
      const data=p2b12GuideCases[id];
      if(!data)return '';
      const [heading,stepOne,stepTwo,question,answer]=data[locale.lang];
      const c=data.source.includes('100312')?credit:locale.common.officialSource;
      return `<section class="november-update" id="p2b12-case"><h2>${e(heading)}</h2><ol><li>${e(stepOne)}</li><li>${e(stepTwo)}</li></ol><details><summary>${e(question)}</summary><p>${e(answer)}</p></details><p><a href="${e(data.source)}">${e(c)}</a></p><p>${e(related[locale.lang])} · ${data.links.map(link).join(' · ')}</p></section>`;
    },
  };
}
