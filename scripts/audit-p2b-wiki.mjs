import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync,gunzipSync} from 'node:zlib';
import {decodeSSR} from './official-region-ssr.mjs';
import {entryUrl} from './aniimo-records.mjs';

const output=process.argv[2];
if(!output) throw Error('Provide an evidence directory');
fs.mkdirSync(output,{recursive:true});
const index=JSON.parse(fs.readFileSync('src/data/aniimo-index.json','utf8'));
const reviewed=JSON.parse(fs.readFileSync('src/locales/p2b-species-notes.json','utf8'));
const rows=[];
const queue=[...index];
await Promise.all(Array.from({length:6},async()=>{
  while(queue.length){
    const item=queue.shift();
    const [number,id,name,,,,country]=item;
    const url=entryUrl(item);
    try {
      const response=await fetch(url,{signal:AbortSignal.timeout(15000)});
      if(!response.ok)throw Error('HTTP '+response.status);
      const bytes=Buffer.from(await response.arrayBuffer());
      fs.writeFileSync(output+'/'+id+'.html.gz',gzipSync(bytes));
      const decode=html=>Object.entries(decodeSSR(html)).find(([key])=>key.startsWith('aniimo-detail-'))?.[1];
      const detail=decode(bytes.toString('utf8'));
      if(String(detail?.id)!==id||detail.searchKey.entryId!==number||detail.searchKey.name!==name||Number(detail.searchKey.countryId)!==country)throw Error('Identity mismatch');
      const components=detail.directories.flatMap(d=>d.components);
      const data=components.find(c=>c.type==='aniimoInfo')?.props.formData;
      const headings=components.filter(c=>c.props.isUse).map(c=>c.props.title);
      const skills=d=>d.directories.find(x=>x.id===2)?.components.filter(c=>c.props.isUse).flatMap(c=>(c.props.tabs||[{children:c.children||[]}]).flatMap(g=>g.children.filter(s=>s.type==='circle'&&s.props.descContent).map(s=>[s.props.descTitle,s.props.descContent])))||[];
      let editorialSourceStable=null;
      if(reviewed[id]){
        const old=decode(gunzipSync(fs.readFileSync('src/fixtures/regions/'+id+'.html.gz')).toString('utf8'));
        editorialSourceStable=JSON.stringify(skills(old))===JSON.stringify(skills(detail));
      }
      rows.push({id,number,name,url,sha256:createHash('sha256').update(bytes).digest('hex'),wikiStatus:'OFFICIAL_VERIFIED',hasPanel:Boolean(data),hasSkillEffects:skills(detail).length>0,hasHabitats:headings.includes('Habitats'),hasEvolution:headings.includes('Evolution'),headings,editorialSourceStable});
    }catch(error){rows.push({id,number,name,url,wikiStatus:'UNKNOWN',error:error.message});}
  }
}));
rows.sort((a,b)=>a.id.localeCompare(b.id));
fs.writeFileSync(output+'/audit.json',JSON.stringify(rows,null,2)+'\n');
console.log(JSON.stringify({total:rows.length,official:rows.filter(x=>x.wikiStatus==='OFFICIAL_VERIFIED').length,stableEditorial:rows.filter(x=>x.editorialSourceStable).length,errors:rows.filter(x=>x.wikiStatus==='UNKNOWN')},null,2));
