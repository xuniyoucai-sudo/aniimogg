import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {decodeSSR} from './official-region-ssr.mjs';

const [archive, output]=process.argv.slice(2);
if(!archive||!output)throw Error('Provide the verified P2-B evidence directory and output file');
const audit=JSON.parse(fs.readFileSync(archive+'/audit.json'));
const baseline=JSON.parse(fs.readFileSync('src/data/aniimo-profile-evidence.json'));
const data={};
for(const [id,{en}] of Object.entries(baseline.profiles)){
  const row=audit.find(entry=>entry.id===id);
  assert.equal(row.wikiStatus,'OFFICIAL_VERIFIED');
  assert.equal(row.url,en.source);
  const bytes=gunzipSync(fs.readFileSync(archive+'/'+id+'.html.gz'));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),row.sha256);
  const detail=Object.entries(decodeSSR(bytes.toString())).find(([key])=>key.startsWith('aniimo-detail-'))[1];
  assert.equal(String(detail.id),id);
  assert.equal(detail.searchKey.name,en.name);
  const sections=detail.directories.find(dir=>dir.id===2).components;
  const value=input=>/^\d+$/.test(input??'')?Number(input):null;
  const groups=sections.filter(section=>section.props.isUse).flatMap(section=>{
    const lists=section.props.tabs||[{title:section.props.title,children:section.children||[]}];
    return lists.map(list=>({heading:list.title,skills:list.children.filter(x=>x.type==='circle'&&x.props.descTitle).map(x=>({
      name:x.props.descTitle,cost:value(x.props.source?.consume),power:value(x.props.source?.power),
    }))})).filter(list=>list.skills.length);
  });
  assert.deepEqual(groups.map(g=>({heading:g.heading,skills:g.skills.map(skill=>skill.name)})),en.groups);
  const schedules=detail.directories.find(dir=>dir.id===3).components
    .filter(x=>x.props.isUse&&x.props.title==='Resonance Training')
    .flatMap(x=>x.children.filter(node=>node.type==='richText').map(node=>node.props.modelValue
      .replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()));
  assert.deepEqual(schedules,['LV 6 Reach level 60. Phenomena Crystal x1 LV 7 Reach level 65. Phenomena Crystal x2']);
  data[id]={sha256:row.sha256,groups:groups.map(g=>g.skills.map(({cost,power})=>[cost,power]))};
}
fs.writeFileSync(output,JSON.stringify({training:[[6,60,1],[7,65,2]],records:data},null,2)+'\n');
