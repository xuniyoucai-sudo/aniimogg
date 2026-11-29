const copy = {
  en: {
    contents: 'On this page', next: 'Plan your next step', regions: 'Explore by region',
    regionLead: 'Choose a major region below, then use the explorer filters to find forms with a verified regional association. Check the linked guides before planning an unlock or a capture.',
    eventLead: 'Confirm the schedule for your server, then check the activity guide for entry requirements and the update archive for changes.',
    profileLead: 'Look up this form in the Compendium to compare its listed element and role with other candidates. Use the team setup guide to decide which role you still need before making a shortlist.',
    facing: 'Compare forms and plan a team',
    officialArt: 'Official artwork',
    regionField: 'Official Wiki region',
    profileTitle: 'Skills, stats and official Aniimo entry',
  },
  'zh-CN': {
    contents: '本文目录', next: '下一步怎么查', regions: '按地区探索',
    regionLead: '先选择下方的大区域，再用探索器筛选区域归属已核实的形态。准备解锁或捕捉时，可查阅对应攻略。',
    eventLead: '先确认所在服务器的活动时间，再查攻略了解参与条件，或到版本记录核对规则变动。',
    profileLead: '在图鉴里找到该形态，对照其他候选的属性与定位。再参考配队攻略找出队伍缺少的定位，缩小候选范围。',
    facing: '对比形态与规划队伍',
    officialArt: '官方形象图',
    regionField: '官方图鉴地区',
    profileTitle: '技能、面板与官方图鉴',
  },
  'zh-TW': {
    contents: '本頁目錄', next: '接下來可以查什麼', regions: '依地區探索',
    regionLead: '先選擇下方的大區域，再用探索器篩選已確認地區歸屬的形態。想解鎖區域或捕捉伊莫時，可先查看相關攻略。',
    eventLead: '先核對所屬伺服器的活動時間，再查閱攻略確認參加條件，也可在版本紀錄查詢規則變動。',
    profileLead: '在圖鑑中找到這個形態，對照其他候選伊莫的屬性與定位。接著參考組隊攻略，確認目前陣容缺少哪種定位，再縮小候選範圍。',
    facing: '比較形態與規劃隊伍',
    officialArt: '官方角色圖',
    regionField: '官方圖鑑地區',
    profileTitle: '技能、面板與官方圖鑑',
  },
  ja: {
    contents: 'この記事の目次', next: '次に確認すること', regions: '地域から探す',
    regionLead: '下の大地域を選び、探索ツールで地域との関連が確認されているフォルムを絞り込みます。地域の解放や捕獲の準備には、関連ガイドも参照してください。',
    eventLead: 'まずプレイ中のサーバーの日程を確認しましょう。参加条件は攻略ガイド、ルールの変更点はアップデート履歴で確認できます。',
    profileLead: '図鑑でこのフォルムを開き、ほかの候補と属性や役割を比較しましょう。編成ガイドで今のチームに足りない役割を確認してから候補を絞り込めます。',
    facing: 'フォルム比較と編成の準備',
    officialArt: '公式イラスト',
    regionField: '公式図鑑での地域',
    profileTitle: 'スキル・ステータスと公式図鑑',
  },
};

export const sectionIds = {
  'getting-started': 'first-session',
  'egg-heist': 'egg-heist-basics',
  'team-setup': 'team-basics',
  'catching-twine': 'catching-basics',
  'regions-world': 'exploration-basics',
  multiplayer: 'multiplayer-basics',
};

export function renderContentNavigation(locale, escape, urlPath) {
  const q = copy[locale.lang];
  const card = ([route, title]) => {
    const [path, fragment] = route.split('#');
    return `<a href="${urlPath(locale, path)}${fragment ? '#' + fragment : ''}"><b>${escape(title)}</b><em aria-hidden="true">→</em></a>`;
  };
  const links = (heading, lead, destinations) => `<section class="related-guides"><h2>${escape(heading)}</h2><p>${escape(lead)}</p><div>${destinations.map(card).join('')}</div></section>`;
  const guide = id => [`guides/${id}`, locale.guides[id].h1];
  const sectionId = (id, position) => id === 'multiplayer' && position === 5
    ? 'affinity-systems'
    : position === 0 ? sectionIds[id] : `${id}-section-${position + 1}`;
  const toc = (id, sections) => !sectionIds[id] ? '' : `<details class="article-toc"><summary>${escape(q.contents)}</summary><nav aria-label="${escape(q.contents)}"><ol>${sections.map(([title], position) => `<li><a href="#${sectionId(id, position)}">${escape(title)}</a></li>`).join('')}</ol></nav></details>`;
  return { q, links, guide, toc, sectionId };
}
