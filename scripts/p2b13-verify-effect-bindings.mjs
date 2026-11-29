import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {decodeSSR} from './official-region-ssr.mjs';
const [archive,output]=process.argv.slice(2);
if(!archive||!output)throw Error('Provide the verified English archive and output path');
const read=path=>JSON.parse(fs.readFileSync(path));
const profiles=Object.assign({},...['aniimo-profile-evidence','aniimo-batch2-evidence','aniimo-batch3-evidence'].map(name=>read('src/data/'+name+'.json').profiles));
const notes=read('src/locales/p2b13-skill-effects.json');
const list=new Map(read(archive+'/audit.json').map(row=>[row.id,row]));
const hash=value=>createHash('sha256').update(value).digest('hex');
const descriptions={};
for(const [id,p]of Object.entries(profiles)){
  const row=list.get(id),bytes=gunzipSync(fs.readFileSync(archive+'/'+id+'.html.gz'));
  assert.equal(row.wikiStatus,'OFFICIAL_VERIFIED');
  assert.equal(row.url,p.en.source);
  assert.equal(hash(bytes),row.sha256);
  const detail=Object.values(decodeSSR(bytes.toString())).find(value=>value?.directories);
  assert.equal(String(detail.id),id);
  const abilities=detail.directories.find(dir=>dir.id===2).components.filter(x=>x.props.isUse)
    .flatMap(c=>c.props.tabs?.length?c.props.tabs:[{children:c.children||[]}])
    .flatMap(group=>group.children.filter(x=>x.type==='circle'&&x.props.descTitle&&x.props.descContent));
  descriptions[id]=Object.fromEntries(abilities.map(x=>[x.props.descTitle,hash(x.props.descContent)]));
}
const bindings={};
for(const [id,note]of Object.entries(notes)){
  const digest=descriptions[id.split(':')[0]][note.skill];
  assert.match(digest,/^[a-f0-9]{64}$/,id+' '+note.skill);
  for(const [target,fields]of Object.entries(descriptions)){
    if(fields[note.skill]!==digest)continue;
    const entry=bindings[target]??={};
    entry[note.skill]??={note:id,sha256:digest};
  }
}
fs.writeFileSync(output,JSON.stringify(bindings,null,2)+'\n');
console.log('Bound',Object.values(bindings).reduce((sum,items)=>sum+Object.keys(items).length,0),'reviewed effects on',Object.keys(bindings).length,'forms');
