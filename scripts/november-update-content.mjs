const source = 'https://www.aniimo.com/newslist/detail/100312';
const copy = {
  en: {
    source: 'Official announcement · November 23, 2026',
    mapTitle: 'Story entry and area levels after the November 26 update',
    plains: 'For the final Breezy Plains chapter, Rainbow of the Ground, the official notice sets entry at Lv. 45 and Wayfarer II. Tideblossom Coast is listed at Lv. 52–57.',
    isles: 'For the Whisperwake Isles story, reach Lv. 50 and Wayfarer III. The announcement says the game assigns the island introduction automatically if you also completed A New Journey in Breezy Plains.',
    areas: 'Announced area levels: Crescent Bay 50–55, Rosy Mirelands 56–58, Wildwater Gorge 57–59, and Cloudreach Falls 58–60.',
    updateTitle: 'November 26 update: earlier island story access',
    updateLead: 'The November 23 notice lowers certain story, map and encounter levels and reduces the Safari requirements for levels 41–54. Check your quest log for the island introduction and use the region explorer to compare the announced area levels.',
    schedule: 'Scheduled maintenance on November 26: Europe 06:00–11:00 (UTC+0), Americas 02:00–07:00 (UTC−4), and APAC 14:00–19:00 (UTC+8). Check the client for availability.',
    eventTitle: 'Annual Carnival: eligibility and free claims',
    eventPeriod: 'Official window: November 27 at 14:00 through December 1 at 12:00, using your server’s time. Advance to Student I to participate.',
    eventTasks: ['Open the event page each day to claim that day’s rewards.', 'After logging in, open Shop → Pack and claim the free gift box. It includes one season collectible blind box, 100 Wonder Sugar Crystals and 5 Vein Essence.'],
  },
  'zh-CN': {
    source: '官方公告 · 2026年11月23日',
    mapTitle: '11月26日更新后的主线门槛和区域等级',
    plains: '公告列出的风吻平原主线最终章（Rainbow of the Ground）接取条件为角色等级45、称号 Wayfarer II。Tideblossom Coast 的区域等级为52–57。',
    isles: '潮音群岛主线要求角色等级50、称号 Wayfarer III。公告说明，达到这两项条件并完成风吻平原主线 A New Journey 后，游戏会自动发放前往群岛的引导任务。',
    areas: '公告列出的区域等级为 Crescent Bay 50–55、Rosy Mirelands 56–58、Wildwater Gorge 57–59、Cloudreach Falls 58–60。',
    updateTitle: '11月26日更新：提前开启群岛主线',
    updateLead: '11月23日公告下调了部分主线、地图和首领等级，并减少角色41–54级升级所需的 Safari 次数。可以先在任务日志确认群岛引导，再使用地区探索器对照公告等级。',
    schedule: '11月26日计划维护时段为欧洲服06:00–11:00（UTC+0）、美洲服02:00–07:00（UTC−4）、亚太服14:00–19:00（UTC+8）。实际开放情况以客户端为准。',
    eventTitle: '年度嘉年华：参与条件和免费奖励',
    eventPeriod: '公告活动时段为11月27日14:00至12月1日12:00，按各服务器当地时间计算。参与条件为称号达到 Student I。',
    eventTasks: ['每天打开活动页，领取当天的奖励。', '登录后前往商店的礼包页领取免费礼盒。公告列出的内容是当季收藏品盲盒1个、Wonder Sugar Crystal 100个、Vein Essence 5个。'],
  },
  'zh-TW': {
    source: '官方公告 · 2026年11月23日',
    mapTitle: '11月26日更新後的主線條件與地區等級',
    plains: '公告列明，接取風吻平原最終章（Rainbow of the Ground）需要角色等級45及稱號 Wayfarer II。Tideblossom Coast 的地區等級為52–57。',
    isles: '潮音群島主線需要角色等級50及稱號 Wayfarer III。依公告說明，符合條件並完成風吻平原主線 A New Journey 後，遊戲會自動發放前往群島的引導任務。',
    areas: '公告列出的地區等級為 Crescent Bay 50–55、Rosy Mirelands 56–58、Wildwater Gorge 57–59、Cloudreach Falls 58–60。',
    updateTitle: '11月26日更新：降低群島主線門檻',
    updateLead: '11月23日公告下修部分主線、地圖與首領等級，也調降角色41–54級升級所需的 Safari 次數。可先到任務紀錄確認群島引導，再到地區探索器對照各地區的公告等級。',
    schedule: '11月26日預定維護時間為歐洲服06:00–11:00（UTC+0）、美洲服02:00–07:00（UTC−4）、亞太服14:00–19:00（UTC+8）。實際開放狀況請查看遊戲用戶端。',
    eventTitle: '年度嘉年華：參加資格與免費獎勵',
    eventPeriod: '公告活動期間為11月27日14:00至12月1日12:00，以各伺服器時間為準。稱號達到 Student I 即符合參加資格。',
    eventTasks: ['每天開啟活動頁面，領取當日獎勵。', '登入後到商店的禮包頁領取免費禮盒，內含當季收藏品盲盒1個、Wonder Sugar Crystal 100個及 Vein Essence 5個。'],
  },
  ja: {
    source: '公式告知・2026年11月23日',
    mapTitle: '11月26日アップデート後のメインクエスト条件と地域レベル',
    plains: '公式告知によると、ソヨカゼ平原の最終章「Rainbow of the Ground」の受注条件はキャラクターLv.45、称号Wayfarer IIです。Tideblossom Coastの地域レベルは52～57です。',
    isles: 'シオサイ群島のメインクエストにはLv.50と称号Wayfarer IIIが必要です。告知によると、この条件を満たし、ソヨカゼ平原の「A New Journey」をクリアすると、群島への導入クエストを自動で受注します。',
    areas: '告知された地域レベルは、Crescent Bayが50～55、Rosy Mirelandsが56～58、Wildwater Gorgeが57～59、Cloudreach Fallsが58～60です。',
    updateTitle: '11月26日アップデートで群島のメインクエスト条件を緩和',
    updateLead: '11月23日の告知では、一部のメインクエストや地域、ボスのレベルが引き下げられ、Lv.41～54のレベルアップに必要なサファリの回数も減ります。クエスト一覧で群島への導入を確認し、地域探索ツールで各地域のレベルを確認してください。',
    schedule: '11月26日のメンテナンス予定は欧州06:00～11:00（UTC+0）、米州02:00～07:00（UTC−4）、アジア太平洋14:00～19:00（UTC+8）です。実際の開放状況はゲーム内で確認してください。',
    eventTitle: 'Annual Carnivalの参加条件と無料報酬',
    eventPeriod: '告知上の開催期間は11月27日14:00から12月1日12:00まで（各サーバー時刻）です。参加には称号Student Iが必要です。',
    eventTasks: ['毎日イベント画面を開き、その日の報酬を受け取ります。', 'ログイン後、ショップのパック画面で無料ギフトを受け取ります。中身はシーズンのコレクション用ブラインドボックス1個、Wonder Sugar Crystal 100個、Vein Essence 5個です。'],
  },
};

export function novemberUpdateContent(locale, escape, urlPath) {
  const q = copy[locale.lang];
  const link = (route, fragment, text) => `<a href="${urlPath(locale, route)}#${fragment}">${escape(text)}</a>`;
  const sourceLink = `<a href="${source}" rel="nofollow noopener" target="_blank">${escape(q.source)}</a>`;
  const section = (id, heading, body) => `<section id="${id}" class="november-update"><h2>${escape(heading)}</h2>${body}<p>${sourceLink}</p></section>`;
  const p = value => `<p>${escape(value)}</p>`;
  return {
    region: section('region-levels', q.mapTitle, p(q.plains)+p(q.isles)+p(q.areas)),
    update: section('november-26', q.updateTitle, p(q.updateLead)+p(q.schedule)+`<p>${link('map','region-levels',q.mapTitle)} · ${link('events','annual-carnival',q.eventTitle)}</p>`),
    event: section('annual-carnival', q.eventTitle, p(q.eventPeriod)+`<ol>${q.eventTasks.map(task=>`<li>${escape(task)}</li>`).join('')}</ol><p>${link('patch-notes','november-26',q.updateTitle)}</p>`),
  };
}
