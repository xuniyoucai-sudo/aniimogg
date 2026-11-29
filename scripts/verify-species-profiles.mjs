import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {entryForm} from './aniimo-records.mjs';
import {decodeSSR} from './official-region-ssr.mjs';
const read = file => JSON.parse(fs.readFileSync(file));
const index=read('src/data/aniimo-index.json');
const loc=read('src/data/aniimo-localizations.json');
const featured=read('src/data/site.json').featuredAniimo;
const profiles=index.filter(r=>featured.includes(r[2])&&entryForm(r)==='basic-form');
const output={};
const queue=profiles.flatMap(row=>Object.entries(loc.records[row[1]].localizationEvidence).map(([lang,evidence])=>({row,lang,evidence})));

const habitatHeading={en:'Habitats','zh-CN':'出现地区','zh-TW':'出現地區',ja:'出現エリア'};

function extract(detail,lang){

  const dirs=detail.directories;
  const components=dirs.flatMap(dir=>dir.components);
  const form=components.find(c=>c.type==='aniimoInfo').props.formData;
  const stats=Object.fromEntries(['hp','physicalAttack','magicAttack','physicalDefense','magicDefense','haste'].map(k=>[k,form[k]]));
  const habitats=components.find(c=>c.props.isUse&&c.props.title===habitatHeading[lang])?.children?.filter(x=>x.type==='capsule'&&x.props.type==='normal').map(x=>x.props.title)||[];
  const evolution=components.find(c=>c.props.isUse&&c.children?.some(x=>x.type==='evolution'))?.children.find(x=>x.type==='evolution')?.props.data;
  const evolutionTree=node=>({name:node.name,children:node.children.map(evolutionTree)});
  const groups=dirs.find(dir=>dir.id===2).components.filter(c=>c.props.isUse&&(c.props.tabs?.some(t=>t.children?.some(x=>x.type==='circle'))||c.children?.some(x=>x.type==='circle'))).map(c=>{
    const lists=c.props.tabs?.length?c.props.tabs:[{title:c.props.title,children:c.children}];
    return lists.map(t=>({heading:t.title,skills:t.children.filter(x=>x.type==='circle'&&x.props.descTitle).map(x=>x.props.descTitle)})).filter(t=>t.skills.length);
  }).flat();
  return {name:form.name,stats,habitats,evolution:evolution?evolutionTree(evolution):null,groups};
}
const fetchRecord=async({row,lang,evidence})=>{
  const response=await fetch(evidence.sourceUrl,{signal:AbortSignal.timeout(18000)});
  if(!response.ok)throw Error(evidence.sourceUrl+' '+response.status);
  const html=await response.text();
  const data=decodeSSR(html);
  const detail=Object.entries(data).find(([key])=>key.startsWith('aniimo-detail-'))?.[1];
  if(!detail||String(detail.id)!==evidence.sourceRecordId||evidence.status!=='official'||detail.searchKey.entryId!==row[0]||Number(detail.searchKey.countryId)!==row[6]||detail.searchKey.currentMorphology!=='Basic Form')throw Error('Identity mismatch '+evidence.sourceUrl);
  const record=extract(detail,lang), name=loc.records[row[1]].localizedNames[lang];
  if(record.name!==name||Object.values(record.stats).some(v=>!Number.isInteger(v)||v<=0))throw Error('Unexpected data '+evidence.sourceUrl+' '+record.name+' '+name);
  output[row[1]]??={};
  output[row[1]][lang]={source:evidence.sourceUrl,sourceRecordId:evidence.sourceRecordId,sha256:createHash('sha256').update(html).digest('hex'),...record};
};
await Promise.all(Array.from({length:8},async()=>{while(queue.length){const entry=queue.shift();await fetchRecord(entry)}}));
const sorted=Object.fromEntries(Object.entries(output).sort(([a],[b])=>a.localeCompare(b)).map(([id,v])=>[id,Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b)))]));
for (const [id,records] of Object.entries(sorted)) {
  const topology=tree=>tree?tree.children.map(topology):null;
  const shape=record=>JSON.stringify([record.stats,record.habitats.length,topology(record.evolution),record.groups.map(group=>group.skills.length)]);
  if (Object.keys(records).length!==4||Object.values(records).some(record=>shape(record)!==shape(records.en))) {
    throw Error('Localized Wiki detail mismatch: '+id);
  }
}
const [verifiedAt, destination] = process.argv.slice(2);
if (!/^\d{4}-\d{2}-\d{2}$/.test(verifiedAt||'')||!destination) throw Error('Provide the review date and output path.');
fs.writeFileSync(destination,JSON.stringify({verifiedAt,profiles:sorted},null,2)+'\n');
console.log('Verified',Object.keys(sorted).length,'profiles in four languages. Review the diff before publishing.');
