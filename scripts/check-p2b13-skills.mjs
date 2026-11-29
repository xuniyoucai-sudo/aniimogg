import fs from 'node:fs';
import assert from 'node:assert/strict';

const pages=['','zh-cn/','zh-tw/','ja/'].map(prefix=>[prefix,fs.readFileSync(prefix+'skills/index.html','utf8')]);
const cases=JSON.parse(fs.readFileSync('src/locales/p2b13-guide-cases.json'));
const sitemap=fs.readFileSync('sitemap.xml','utf8');
const comparable=rows=>rows.map(({id,form,elements,group,cost,power,kind})=>({id,form,elements,group,cost,power,kind}));
let baseline;
for(const [prefix,html]of pages){
  const {rows}=JSON.parse(html.match(/<script type="application\/json" data-skill-config>(.*?)<\/script>/s)[1]);
  baseline??=comparable(rows);
  assert.deepEqual(comparable(rows),baseline,prefix+' skill identities and metrics');
  assert.ok(rows.length>=317);
  assert.equal(new Set(rows.map(row=>row.id)).size,rows.length,'one stable option per record');
  assert.ok(rows.some(row=>row.cost===0));
  assert.ok(rows.some(row=>row.cost===null));
  assert.ok(rows.some(row=>row.effect&&row.trigger&&row.kind));
  assert.match(html,/<meta name="robots" content="noindex,follow">/);
  assert.ok(!sitemap.includes('<loc>https://aniimogg.com/'+prefix+'skills/'));
  for(const row of rows){
    assert.ok(row.profile.startsWith('/'+prefix+'aniimo/'));
    assert.ok(fs.existsSync('.'+row.profile+'index.html'),row.profile);
    assert.ok(row.source.startsWith('https://'),row.id);
  }
  for(const [slug,data]of Object.entries(cases)){
    const article=fs.readFileSync(prefix+'guides/'+slug+'/index.html','utf8');
    assert.ok(article.includes('id="p2b13-case"'),slug);
    assert.ok(article.includes(data.source),slug+' source');
  }
}
console.log('PASS skills: localized identities, effect categories, null/zero, direct links, indexing and guide sources');
