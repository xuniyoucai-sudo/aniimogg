import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {entryForm} from './aniimo-records.mjs';
import {decodeSSR} from './official-region-ssr.mjs';
const read = file => JSON.parse(fs.readFileSync(file));
const index=read('src/data/aniimo-index.json');
const loc=read('src/data/aniimo-localizations.json');
const featured=read('src/data/site.json').featuredAniimo;
const [verifiedAt, destination, selection, archive] = process.argv.slice(2);
if (!/^\d{4}-\d{2}-\d{2}$/.test(verifiedAt||'')||!destination) throw Error('Provide the review date and output path.');
const selected=selection?new Set(read(selection)):null;
const profiles=index.filter(r=>selected?selected.has(r[1]):featured.includes(r[2])&&entryForm(r)==='basic-form');
if(selected&&profiles.length!==selected.size)throw Error('Selection contains an absent or unsupported form.');
if(archive)fs.mkdirSync(archive,{recursive:true});
const output={};
const queue=profiles.flatMap(row=>Object.entries(loc.records[row[1]].localizationEvidence).map(([lang,evidence])=>({row,lang,evidence})));

const crystalName={en:'Phenomena Crystal','zh-CN':'万象源晶','zh-TW':'萬象源晶',ja:'万象クリスタル'};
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
  const fields={name:form.name,stats,habitats,evolution:evolution?evolutionTree(evolution):null,groups};
  if(selected){
    const numeric=value=>/^\d+$/.test(value??'')?Number(value):null;
    const skillNodes=dirs.find(dir=>dir.id===2).components.filter(c=>c.props.isUse)
      .flatMap(c=>c.props.tabs?.length?c.props.tabs:[{children:c.children||[]}])
      .flatMap(group=>group.children.filter(x=>x.type==='circle'&&x.props.descTitle));
    fields.skills=skillNodes.map(({props:p})=>[p.descTitle,numeric(p.source?.consume),numeric(p.source?.power)]);
    if(JSON.stringify(fields.skills.map(([title])=>title))!==JSON.stringify(groups.flatMap(group=>group.skills)))throw Error('Skill order mismatch');
    const training=dirs.find(dir=>dir.id===3)?.components.filter(c=>c.props.isUse)
      .flatMap(c=>c.children||[]).filter(c=>c.type==='richText');
    fields.resonance=training?.some(c=>{
      const text=c.props.modelValue.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
      return text.split(crystalName[lang]).length===3&&JSON.stringify(text.match(/\d+/g))===JSON.stringify(['6','60','1','7','65','2']);
    })||false;
  }
  return fields;
}
const fetchRecord=async({row,lang,evidence})=>{
  const response=await fetch(evidence.sourceUrl,{signal:AbortSignal.timeout(18000)});
  if(!response.ok)throw Error(evidence.sourceUrl+' '+response.status);
  const html=await response.text();
  if(archive)fs.writeFileSync(archive+'/'+row[1]+'-'+lang+'.html.gz',gzipSync(html));
  const data=decodeSSR(html);
  const detail=Object.entries(data).find(([key])=>key.startsWith('aniimo-detail-'))?.[1];
  const morphology={'basic-form':'Basic Form','prismana-form':'Prismana Form'}[entryForm(row)];
  if(!morphology||!detail||String(detail.id)!==evidence.sourceRecordId||evidence.status!=='official'||detail.searchKey.entryId!==row[0]||Number(detail.searchKey.countryId)!==row[6]||detail.searchKey.currentMorphology!==morphology)throw Error('Identity mismatch '+evidence.sourceUrl);
  const record=extract(detail,lang), name=loc.records[row[1]].localizedNames[lang];
  if(record.name!==name||Object.values(record.stats).some(v=>!Number.isInteger(v)||v<=0))throw Error('Unexpected data '+evidence.sourceUrl+' '+record.name+' '+name);
  output[row[1]]??={};
  output[row[1]][lang]={source:evidence.sourceUrl,sourceRecordId:evidence.sourceRecordId,sha256:createHash('sha256').update(html).digest('hex'),...record};
};
await Promise.all(Array.from({length:8},async()=>{while(queue.length){const entry=queue.shift();await fetchRecord(entry)}}));
const sorted=Object.fromEntries(Object.entries(output).sort(([a],[b])=>a.localeCompare(b)).map(([id,v])=>[id,Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b)))]));
for (const [id,records] of Object.entries(sorted)) {
  const topology=tree=>tree?tree.children.map(topology):null;
  const shape=record=>JSON.stringify([record.stats,record.habitats.length,topology(record.evolution),record.groups.map(group=>group.skills.length),record.skills?.map(r=>r.slice(1)),record.resonance]);
  if (Object.keys(records).length!==4||Object.values(records).some(record=>shape(record)!==shape(records.en))) {
    throw Error('Localized Wiki detail mismatch: '+id);
  }
}
fs.writeFileSync(destination,JSON.stringify({verifiedAt,profiles:sorted},null,2)+'\n');
console.log('Verified',Object.keys(sorted).length,'profiles in four languages. Review the diff before publishing.');
