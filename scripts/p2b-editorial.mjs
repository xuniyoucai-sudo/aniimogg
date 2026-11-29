const officialUpdate = 'https://www.aniimo.com/newslist/detail/100312';
const copy = {
  en: {
    atlas: ['Pick an exploration objective', 'In Breezy Plains, finish A New Journey and check your title before looking for the island introduction. Start in Crescent Bay when the island quest opens. Use the region filter to shortlist forms, then check each Wiki habitat before planning a capture.'],
    boss: ['Compare the announced boss level with your objective', 'The November 26 notice lists Infergon Omega at Lv. 48, Glameep Alpha at Lv. 55 and Jeburst Omega at Lv. 60. Check the name and Alpha or Omega label in game before preparing. If you only want to practice a dodge or support rotation, use an encounter you can already enter and change one team slot at a time.'],
    team: ['Choose a skill for the next fight', 'For a group that can hold position, Glacy’s fixed healing zone is one option. For a fight that forces the party to scatter, consider its party heal instead. When comparing Lightning candidates, check whether they can exploit Fentuft’s thunder field during its active window.'],
    event: ['Fantasy Resonance: complete the investigation', 'The November 26 notice lists Student I as the entry title and December 17 at 03:59 as the cutoff in each server’s time. Check Fantasy Investigation for the day’s task after 04:00. Finish the full task set for the featured Offering Recipe. The designated task in each round awards one Fantasy Token, which can buy a past recipe if the vendor stocks it. Check the live event tab for availability.'],
    source: 'November 26 official update notice',
  },
  'zh-CN': {
    atlas: ['先定本次探索目标', '在风吻平原完成 A New Journey 后，先检查称号，再找前往群岛的引导任务。群岛主线开启后可从 Crescent Bay 开始。用地区筛选缩小形态范围，然后查看官方图鉴的栖息地，再规划捕捉。'],
    boss: ['按本次目标核对公告中的首领等级', '11月26日公告列出 Infergon Omega 为48级、Glameep Alpha 为55级、Jeburst Omega 为60级。准备前先在客户端核对名称和 Alpha 或 Omega 标记。如果只是练习闪避或辅助循环，可先选已经能进入的战斗，每次只换一个队员。'],
    team: ['按下一场战斗选技能', '队伍可以集中站位时，可考虑 Glacy 的固定治疗区。必须分散时，可改用群体治疗。比较雷属性候选时，核对能否在 Fentuft 的雷场生效期间打出雷攻击。'],
    event: ['Fantasy Resonance：完成活动调查', '11月26日公告列出的参与称号为 Student I，截止时间为各服12月17日03:59。每日04:00后查看 Fantasy Investigation 的任务，完成全部任务可领取本期供奉配方。完成每轮指定任务可获一枚 Fantasy Token，并可在商人有库存时换往期配方。活动实际开放情况以客户端为准。'],
    source: '11月26日官方更新公告',
  },
  'zh-TW': {
    atlas: ['先決定這次的探索目標', '在風吻平原完成 A New Journey 後，先核對稱號，再查看前往群島的引導任務。群島主線開啟後可從 Crescent Bay 開始。先用地區篩選找出候選形態，規劃捕捉前再查官方圖鑑的出現地區。'],
    boss: ['依目標核對公告中的首領等級', '11月26日公告列出 Infergon Omega 為48級、Glameep Alpha 為55級、Jeburst Omega 為60級。準備前先在遊戲內核對名稱及 Alpha 或 Omega 標記。若只想練習閃避或輔助循環，可選已解鎖的戰鬥，一次只替換一名隊員。'],
    team: ['依下一場戰鬥選擇技能', '隊伍能集中站位時，可考慮 Glacy 的固定治療區。必須散開時，可改用群體治療。比較雷屬性候選時，先確認能否在 Fentuft 的雷場生效期間打出雷屬性攻擊。'],
    event: ['Fantasy Resonance：完成活動調查', '11月26日公告列明參與稱號為 Student I，截止是各伺服器12月17日03:59。每天04:00後查看 Fantasy Investigation 任務，完成全部任務可領本期供奉配方。每輪指定任務獎勵一枚 Fantasy Token，商人有貨時可用來兌換往期配方。實際開放情形請查看遊戲內活動頁。'],
    source: '11月26日官方更新公告',
  },
  ja: {
    atlas: ['探索の目的を決める', 'ソヨカゼ平原で「A New Journey」を終えたら称号を確認し、群島への導入クエストを探します。群島の物語が開いたらCrescent Bayから探索できます。地域フィルターで候補を絞り、捕獲の準備には公式図鑑の出現エリアを確認してください。'],
    boss: ['目標に合うボスの告知レベルを確認する', '11月26日の告知ではInfergon OmegaはLv.48、Glameep AlphaはLv.55、Jeburst OmegaはLv.60です。準備前にゲーム内の名前とAlpha・Omega表記を確認しましょう。回避や支援の練習なら、すでに挑める戦闘で、編成を一枠ずつ変えて試せます。'],
    team: ['次の戦闘に合わせてスキルを選ぶ', '味方が一か所に集まれるなら、Glacyの固定回復エリアを使えます。散開が必要なときは全体回復も候補です。雷属性の候補を比較するときは、Fentuftのフィールド展開中に雷属性攻撃を当てられるかを確認しましょう。'],
    event: ['Fantasy Resonanceの調査を進める', '11月26日の告知による参加称号はStudent I、締切は各サーバー時刻の12月17日03:59です。毎日04:00以降に Fantasy Investigation のタスクを確認します。全タスクを終えると今回の供物レシピを受け取れます。各回の指定タスクで得たFantasy Tokenは、販売リストにある過去のレシピと交換できます。開催状況はゲーム内で確認してください。'],
    source: '11月26日の公式アップデート告知',
  },
};

export function p2bEditorial(locale, escape, urlPath) {
  const q = copy[locale.lang];
  const link = (route, label, fragment = '') => `<a href="${urlPath(locale, route)}${fragment}">${escape(label)}</a>`;
  const announcement = `<a href="${officialUpdate}" rel="nofollow noopener">${escape(q.source)}</a>`;
  const guide = id => link('guides/' + id, locale.guides[id].h1);
  const teamLinks = link('aniimo/glacy', 'Glacy') + ' · ' + link('aniimo/fentuft', 'Fentuft');
  const section = (key, links) => `<section class="november-update" id="p2b-${key}"><h2>${escape(q[key][0])}</h2><p>${escape(q[key][1])}</p><p>${links}</p></section>`;
  return {
    atlas: section('atlas', announcement + ' · ' + guide('regions-world') + ' · ' + guide('catching-twine')),
    event: section('event', announcement + ' · ' + link('patch-notes', q.source, '#november-26')),
    team: section('team', teamLinks + ' · ' + guide('team-setup')),
    guide: id => id === 'alpha-omega-boss-preparation'
      ? section('boss', announcement + ' · ' + link('map', locale.nav.map, '#region-levels'))
      : id === 'team-setup' ? section('team', teamLinks + ' · ' + link('team-builder', locale.nav.teamBuilder || 'Team Builder')) : '',
  };
}
