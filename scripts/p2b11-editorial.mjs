import fs from 'node:fs';
const read=name=>JSON.parse(fs.readFileSync(new URL(name,import.meta.url)));
const guides=read('../src/locales/p2b11-guide-examples.json');
const atlas=read('../src/data/aniimo-regions.json').regions
  .filter(region=>['crescent-bay','rosy-mirelands','wildwater-gorge','cloudreach-falls'].includes(region.regionId));
const labels={
  en:['Four areas and their announced points of interest','Representative families in the announcements','Official source','Related form'],
  'zh-CN':['四个区域与已公布的探索线索','公告介绍的代表家族','官方来源','相关形态'],
  'zh-TW':['四個地區與已公布的探索線索','公告介紹的代表家族','官方來源','相關形態'],
  ja:['4つの地域と公式告知の探索情報','告知で紹介された代表系統','公式出典','関連フォルム'],
};

export function p2b11Editorial(locale,escape,urlPath){
  const [title,families,source,related]=labels[locale.lang];
  const sourceLink=url=>`<a href="${escape(url)}">${escape(source)}</a>`;
  const regionCards=atlas.map(region=>`<details><summary>${escape(region.officialName)}</summary><p>${escape(region.description[locale.lang])}</p><p>${escape(families)} · ${escape(region.representativeFamilies.join(', '))}</p>${region.stories.map(story=>`<p><a href="${escape(story.sourceUrl)}">${escape(story.name)}</a></p>`).join('')}<p>${sourceLink(region.sourceUrl)}</p></details>`).join('');
  return {
    atlas:`<section class="november-update"><h2>${escape(title)}</h2>${regionCards}</section>`,
    guide(id){
      const record=guides[id];
      if(!record)return '';
      const [heading,...steps]=record[locale.lang];
      const notice=id==='level-titles-elite-training'?sourceLink('https://www.aniimo.com/newslist/detail/100312'):'';
      return `<section class="november-update"><h2>${escape(heading)}</h2><ol>${steps.map(step=>`<li>${escape(step)}</li>`).join('')}</ol><p><a href="${urlPath(locale,'aniimo/'+record.profile)}">${escape(related)}</a> ${notice}</p></section>`;
    },
  };
}
