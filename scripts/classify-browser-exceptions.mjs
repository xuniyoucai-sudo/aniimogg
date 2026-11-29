import fs from 'node:fs';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';

const readJSON=path=>JSON.parse(fs.readFileSync(path,'utf8'));
const readLines=path=>fs.readFileSync(path,'utf8').trim().split('\n').filter(Boolean).map(line=>JSON.parse(line));
const names=['APPLICATION_EXCEPTION','THIRD_PARTY_ABORT_CONFIRMED','CANCELLATION_CORRELATED','UNATTRIBUTED'];
const scope=row=>JSON.stringify([row.engine,row.prefix,row.width,row.height,row.pageID]);
const isSodar=event=>event.path==='https://ep2.adtrafficquality.google/sodar/sodar2.js';
const rejection=row=>row.message==='undefined'&&!row.stack;

const topFrame=error=>(error.stack||'').split('\n')
  .find(line=>/https?:\/\//.test(line));
const providerHandler=error=>{
  const line=topFrame(error);
  const match=line?.match(/(?:at |^)([\w.$]+)(?:\s+\(|@)(https:\/\/[^\s)]+):\d+:\d+\)?$/);
  if(!match||match[1]!=='g.onerror')return undefined;
  const source=new URL(match[2]);
  if(source.origin!=='https://pagead2.googlesyndication.com'
    ||!/^\/pagead\/managed\/js\/adsense\/[^/]+\/show_ads_impl\.js$/.test(source.pathname))return undefined;
  return source.href;
};

export function classifyMatrix(strict,events,controls=[]){
  const site=new URL(strict.base).origin;
  const groups=Map.groupBy(events,scope);
  const usedErrors=new Set();
  const usedCancellations=new Set();
  const directControls=classifyControls(controls).filter(row=>row.category==='THIRD_PARTY_ABORT_CONFIRMED');
  return strict.errors.map(error=>{
    if(error.event!=='pageerror')return {category:'UNATTRIBUTED',error};
    const source=topFrame(error)?.match(/https?:\/\/[^\s)]+/)?.[0];
    if(source&&new URL(source).origin===site&&new URL(source).pathname.startsWith('/assets/'))return {category:'APPLICATION_EXCEPTION',error,source};
    const timeline=groups.get(scope(error))||[];
    const browserError=timeline.find(row=>row.event==='pageerror'&&!usedErrors.has(row)
      &&row.message===error.message&&row.stack===error.stack&&Math.abs(row.time-error.time)<=10);
    const handler=providerHandler(error);
    if(!browserError||(!rejection(error)&&!handler))return {category:'UNATTRIBUTED',error};
    usedErrors.add(browserError);
    const index=timeline.indexOf(browserError);
    const prior=timeline.slice(0,index);
    const operation=prior.findLast(row=>row.event==='operation');
    const outgoing=prior.findLast(row=>row.event==='main-frame');
    const nextCommit=timeline.slice(index+1).find(row=>row.event==='main-frame'||row.event==='operation');
    if(!outgoing||!operation||prior.indexOf(outgoing)>=prior.indexOf(operation)||nextCommit?.event!=='main-frame'
      ||nextCommit.time<browserError.time)return {category:'UNATTRIBUTED',error,operation,browserError};
    const cancellations=prior.slice(prior.indexOf(operation)+1).filter(row=>row.event==='request-failed'
      &&isSodar(row)&&!usedCancellations.has(row)&&/cancel/i.test(row.reason)
      &&row.time>=operation.time&&browserError.time-row.time>=0&&browserError.time-row.time<=50);
    const [cancellation]=cancellations;
    const requests=prior.slice(prior.indexOf(outgoing)+1).filter(row=>cancellation&&row.event==='request'
      &&Number.isInteger(row.requestID)&&row.requestID===cancellation.requestID&&isSodar(row)&&row.time<=cancellation.time);
    const [request]=requests;
    if(cancellations.length!==1||requests.length!==1)return {category:'UNATTRIBUTED',error,operation,browserError};
    usedCancellations.add(cancellation);
    const control=handler&&request.exactSodarURL===true&&cancellation.exactSodarURL===true
      &&directControls.find(row=>row.engine===error.engine&&providerHandler(row.error)===handler);
    const category=control?'THIRD_PARTY_ABORT_CONFIRMED':'CANCELLATION_CORRELATED';
    return {category,error,operation,outgoing,request,cancellation,browserError,nextCommit,
      ...(control?{proof:{engine:control.engine,round:control.round,handler}}:{})};
  });
}

export function classifyControls(runs){
  const runKey=run=>JSON.stringify([run.engine,run.round]);
  const cleanPassThrough=new Set(runs.filter(run=>{
    if(run.arm!=='provider-continue'||!run.native||run.events.some(row=>row.event==='pageerror'))return false;
    const continued=run.events.find(row=>row.event==='diagnostic-intervention'&&row.action==='continue'&&isSodar(row));
    return continued&&run.events.some(row=>row.event==='finished'&&row.requestID===continued.requestID&&isSodar(row));
  }).map(runKey));
  return runs.flatMap(run=>run.events.filter(row=>row.event==='pageerror').map(error=>{
    const prior=run.events.slice(0,run.events.indexOf(error));
    const intervention=prior.findLast(row=>row.event==='diagnostic-intervention');
    const cancellation=prior.findLast(row=>row.event==='failed'&&isSodar(row));
    const request=prior.find(row=>cancellation&&row.event==='request'&&isSodar(row)&&row.requestID===cancellation.requestID);
    const singleIntervention=prior.filter(row=>row.event==='diagnostic-intervention').length===1;
    const navigated=prior.some(row=>row.event==='reload');
    const directlyTested=run.arm==='provider-abort'&&run.native&&cleanPassThrough.has(runKey(run))&&singleIntervention&&!navigated
      &&request&&intervention?.action==='abort'&&intervention.requestID===cancellation.requestID
      &&request.time<=intervention.time&&intervention.time<=cancellation.time&&error.time-cancellation.time<=50
      &&(/abort|Blocked by Web Inspector/i.test(cancellation.reason))
      &&(rejection(error)||/https:\/\/pagead2\.googlesyndication\.com\/[^\s)]+\/show_ads_impl\.js/.test(error.stack||''));
    const correlated=run.native&&rejection(error)&&request&&cancellation&&/cancel/i.test(cancellation.reason)
      &&navigated&&error.time-cancellation.time<=50;
    const category=directlyTested?'THIRD_PARTY_ABORT_CONFIRMED':correlated?'CANCELLATION_CORRELATED':'UNATTRIBUTED';
    return {category,scope:'isolated fixture only',engine:run.engine,arm:run.arm,round:run.round,error,request,intervention,cancellation};
  }));
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,source,timeline,controls]=process.argv.slice(2);
  assert.ok(mode==='matrix'||mode==='control','Usage: classify-browser-exceptions.mjs matrix STRICT_JSON TIMELINE_NDJSON [CONTROL_NDJSON] | control CONTROL_NDJSON');
  const rows=mode==='matrix'?classifyMatrix(readJSON(source),readLines(timeline),controls?readLines(controls):[]):classifyControls(readLines(source));
  const counts=Object.fromEntries(names.map(name=>[name,rows.filter(row=>row.category===name).length]));
  console.log(JSON.stringify({mode,counts,rows},null,2));
}
