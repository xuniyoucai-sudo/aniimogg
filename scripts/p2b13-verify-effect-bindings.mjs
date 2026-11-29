import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {decodeSSR} from './official-region-ssr.mjs';
const [archive,output,batch4Archive,batch5Archive,batch6Archive,finishArchive]=process.argv.slice(2);
if(!archive||!output)throw Error('Provide the verified English archive and output path');
const read=path=>JSON.parse(fs.readFileSync(path));
const profiles=Object.assign({},...['aniimo-profile-evidence','aniimo-batch2-evidence','aniimo-batch3-evidence','aniimo-batch4-evidence','aniimo-batch5-evidence','aniimo-batch6-evidence','aniimo-finish-evidence'].map(name=>read('src/data/'+name+'.json').profiles));
const notes=read('src/locales/p2b13-skill-effects.json');
const list=new Map(read(archive+'/audit.json').map(row=>[row.id,row]));
const hash=value=>createHash('sha256').update(value).digest('hex');
const descriptions={};
const batch4=read('src/data/aniimo-batch4-evidence.json').profiles;
const batch5=read('src/data/aniimo-batch5-evidence.json').profiles;
const batch6=read('src/data/aniimo-batch6-evidence.json').profiles;
const finish=read('src/data/aniimo-finish-evidence.json').profiles;
for(const [id,p]of Object.entries(profiles)){
  const current=(finish[id]||batch6[id]||batch5[id]||batch4[id])?.en;
  const row=current?{sha256:current.sha256,url:current.source,wikiStatus:'OFFICIAL_VERIFIED'}:list.get(id);
  const bytes=gunzipSync(fs.readFileSync(current?(finish[id]?finishArchive:batch6[id]?batch6Archive:batch5[id]?batch5Archive:batch4Archive)+'/'+id+'-en.html.gz':archive+'/'+id+'.html.gz'));
  assert.equal(row.wikiStatus,'OFFICIAL_VERIFIED');
  assert.equal(row.url,p.en.source);
  assert.equal(hash(bytes),row.sha256);
  const detail=Object.values(decodeSSR(bytes.toString())).find(value=>value?.directories);
  assert.equal(String(detail.id),id);
  const abilities=detail.directories.find(dir=>dir.id===2).components.filter(x=>x.props.isUse)
    .flatMap(c=>c.props.tabs?.length?c.props.tabs:[{children:c.children||[]}])
    .flatMap(group=>group.children.filter(x=>x.type==='circle'&&x.props.descTitle&&x.props.descContent));
  const titles=abilities.map(x=>x.props.descTitle);
  descriptions[id]=Object.fromEntries(abilities.filter(x=>titles.indexOf(x.props.descTitle)===titles.lastIndexOf(x.props.descTitle)).map(x=>[x.props.descTitle,{sha256:hash(x.props.descContent),original:x.props.descContent}]));
}
const bindings={};
for(const [id,note]of Object.entries(notes)){
  const origin=id.split(':')[0];
  const evidence=descriptions[origin][note.skill];
  const digest=evidence?.sha256;
  assert.match(digest,/^[a-f0-9]{64}$/,id+' '+note.skill);
  for(const [target,fields]of Object.entries(descriptions)){
    if(fields[note.skill]?.sha256!==digest)continue;
    if(note.sameNamedFormOnly&&profiles[target].en.name!==profiles[origin].en.name)continue;
    const entry=bindings[target]??={};
    entry[note.skill]??={note:id,sha256:digest,...(note.original===true?{original:evidence.original}:{})};
  }
}
fs.writeFileSync(output,JSON.stringify(bindings,null,2)+'\n');
console.log('Bound',Object.values(bindings).reduce((sum,items)=>sum+Object.keys(items).length,0),'reviewed effects on',Object.keys(bindings).length,'forms');
