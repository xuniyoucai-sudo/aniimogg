import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const pages=['','zh-cn/','zh-tw/','ja/'].map(prefix=>[prefix,fs.readFileSync(prefix+'skills/index.html','utf8')]);
const cases=JSON.parse(fs.readFileSync('src/locales/p2b13-guide-cases.json'));
const batch4=JSON.parse(fs.readFileSync('src/data/aniimo-batch4-evidence.json')).profiles;
const batch5=JSON.parse(fs.readFileSync('src/data/aniimo-batch5-evidence.json')).profiles;
const finish=JSON.parse(fs.readFileSync('src/data/aniimo-finish-evidence.json')).profiles;
const b18Workflows=JSON.parse(fs.readFileSync('src/locales/p2b18-guide-workflows.json'));
const batch6=JSON.parse(fs.readFileSync('src/data/aniimo-batch6-evidence.json')).profiles;
const b20Examples=JSON.parse(fs.readFileSync('src/locales/p2b20-guide-examples.json'));
const b17Workflows=JSON.parse(fs.readFileSync('src/locales/p2b17-guide-workflows.json'));
const furtherWorkflows=JSON.parse(fs.readFileSync('src/locales/p2b16-guide-workflows.json'));
const workflows=JSON.parse(fs.readFileSync('src/locales/p2b15-guide-workflows.json'));
const bindings=JSON.parse(fs.readFileSync('src/data/p2b13-effect-bindings.json'));
const originalHashes=new Map(Object.values(bindings).flatMap(skills=>Object.values(skills)
  .filter(entry=>entry.original).map(entry=>[entry.original,entry.sha256])));
const sitemap=fs.readFileSync('sitemap.xml','utf8');
const comparable=rows=>rows.map(({id,form,elements,group,cost,power,kind})=>({id,form,elements,group,cost,power,kind}));
let baseline;
for(const [prefix,html]of pages){
  const {packedRows,rowFields,strings,formDetails}=JSON.parse(html.match(/<script type="application\/json" data-skill-config>(.*?)<\/script>/s)[1]);
  const rows=packedRows.map(values=>{
  const row=Object.fromEntries(rowFields.map((key,i)=>[key,Array.isArray(values[i])?strings[values[i][0]]:values[i]]));
  return {...row,id:row.form+':'+row.slot,...formDetails[row.form]};
});
  baseline??=comparable(rows);
  assert.deepEqual(comparable(rows),baseline,prefix+' skill identities and metrics');
  assert.equal(Object.keys(formDetails).length,130);
  assert.equal(new Set(Object.values(formDetails).map(form=>form.profile)).size,130);
  assert.equal(rows.length,850);
  assert.ok(rows.filter(row=>row.effect&&row.trigger).length>=499);
  assert.equal(rows.filter(row=>row.original).length,rows.filter(row=>row.effect).length,'each reviewed row has exact source text');
  for(const profile of Object.values({...batch4,...batch5,...batch6,...finish})){
    const selected=rows.filter(row=>row.source===profile[prefix==='zh-cn/'?'zh-CN':prefix==='zh-tw/'?'zh-TW':prefix==='ja/'?'ja':'en'].source);
    assert.equal(selected.length,profile.en.skills.length,profile.en.name+' exact form skills');
    assert.equal(new Set(selected.map(row=>row.form)).size,1);
    const profileHtml=fs.readFileSync('.'+selected[0].profile+'index.html','utf8');
    assert.match(profileHtml,/<meta name="robots" content="noindex,follow">/);
    assert.ok(!sitemap.includes('<loc>https://aniimogg.com'+selected[0].profile+'</loc>'));
    assert.ok(profileHtml.includes('skills/?form='+selected[0].form));
    for(const row of selected.filter(row=>row.effect)){
      assert.ok(profileHtml.includes('skills/?skill='+encodeURIComponent(row.id)),row.id+' exact skill link');
    }
    if(Object.hasOwn(batch5,profile.en.sourceRecordId)||Object.hasOwn(batch6,profile.en.sourceRecordId)||Object.hasOwn(finish,profile.en.sourceRecordId)){
      const [path]=selected[0].guide;
      assert.ok(fs.existsSync('.'+path+'index.html'),path);
      assert.ok(profileHtml.includes('href="'+path+'"'),path);
    }
  }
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
    if(row.original)assert.equal(createHash('sha256').update(row.original).digest('hex'),originalHashes.get(row.original),row.id);
  }
  for(const [slug,data]of Object.entries({...workflows,...furtherWorkflows})){
    const article=fs.readFileSync(prefix+'guides/'+slug+'/index.html','utf8');
    const additions=article.match(/<section[^>]*id="p2b1[56]-workflow".*?<\/section>/s)?.[0];
    assert.ok(additions?.includes(data.source),slug+' workflow source');
    assert.equal(additions.match(/<li>/g).length,3,slug+' workflow steps');
    for(const route of data.links){
      assert.ok(additions.includes('href="/'+prefix+route+'/'),slug+' link to '+route);
      assert.ok(fs.existsSync(prefix+route+'/index.html'),route);
    }
  }
  for(const [slug,data]of Object.entries({...b17Workflows,...b18Workflows})){
    const article=fs.readFileSync(prefix+'guides/'+slug+'/index.html','utf8');
    const workflow=article.match(/<section[^>]*id="p2b1[78]-workflow".*?<\/section>/s)?.[0];
    assert.ok(workflow?.includes(data.source),slug+' source');
    assert.match(workflow,/<details><summary>/,slug+' FAQ');
    if(data.role){
      const row=rows.find(row=>row.english===data.skill&&row.profile==='/'+prefix+'aniimo/'+data.role+'/');
      assert.ok(row,slug+' exact form and skill');
      assert.ok(workflow.includes('/'+prefix+'skills/?skill='+encodeURIComponent(row.id)),slug+' exact skill URL');
    }else{
      assert.ok(!workflow.includes('/skills/?skill='),slug+' workflow has no unrelated reference');
    }
    assert.ok(fs.existsSync(prefix+data.tool+'/index.html'),slug+' tool');
  }
  for(const [slug,data]of Object.entries(b20Examples)){
    const article=fs.readFileSync(prefix+'guides/'+slug+'/index.html','utf8');
    const section=article.match(/<section[^>]*id="p2b20-guide-example".*?<\/section>/s)?.[0];
    const row=rows.find(row=>row.english===data.skill&&row.profile==='/'+prefix+'aniimo/'+data.role+'/');
    assert.ok(row?.effect&&row.original,slug+' evidence-backed example');
    assert.ok(section?.includes('href="'+row.profile+'"'),slug+' exact form URL');
    assert.ok(section?.includes('/'+prefix+'skills/?skill='+encodeURIComponent(row.id)),slug+' exact skill URL');
  }
  for(const [slug,data]of Object.entries(cases)){
    const article=fs.readFileSync(prefix+'guides/'+slug+'/index.html','utf8');
    assert.ok(article.includes('id="p2b13-case"'),slug);
    assert.ok(article.includes(data.source),slug+' source');
  }
}
console.log('PASS skills: localized identities, effect categories, null/zero, direct links, indexing and guide sources');
