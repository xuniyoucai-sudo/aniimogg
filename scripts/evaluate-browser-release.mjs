import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {classifyMatrix,classifyControls} from './classify-browser-exceptions.mjs';

const engines=['chromium','webkit'];
const locales=['','zh-cn/','zh-tw/','ja/'];
const viewports=[[360,800],[390,844],[430,932],[768,1024],[1265,712],[844,390]];
const expected=new Set(locales.flatMap(locale=>viewports.map(([width,height])=>`${locale}:${width}x${height}`)));
const requiredChecks=['E03','E02','E04','E05','E06','A06','A07','S03','S04','U02','U04','E08','E09','U05','U06'];
const categories=['APPLICATION_EXCEPTION','THIRD_PARTY_ABORT_CONFIRMED','CANCELLATION_CORRELATED','UNATTRIBUTED'];
const counts=rows=>Object.fromEntries(categories.map(category=>[category,rows.filter(row=>row.category===category).length]));

export function evaluateBrowserRelease({candidate,preview,runs,controls=[],authorization}){
  assert.match(candidate,/^[\da-f]{40}$/);
  const raw=[];
  const matrices=[];
  for(const engine of engines){
    const {strict,timeline,exitStatus,log}=runs[engine];
    const scenarios=new Set(strict.results.map(row=>`${row.prefix}:${row.width}x${row.height}`));
    const complete=strict.full===true&&strict.base===preview&&strict.results.length===24&&scenarios.size===24
      &&[...expected].every(scenario=>scenarios.has(scenario))
      &&strict.results.every(row=>row.engine===engine&&row.status==='PASS')
      &&requiredChecks.every(check=>strict.cases.includes(check))
      &&strict.resources.some(resource=>resource.engine===engine);
    const failureLine=log.split('\n').find(line=>line.startsWith('AssertionError [ERR_ASSERTION]: ['));
    const rejectionAssertion=exitStatus===1&&strict.errors.length>0
      &&failureLine==='AssertionError [ERR_ASSERTION]: '+JSON.stringify(strict.errors)
      &&/check-team-browser\.mjs:\d+:\d+/.test(log);
    const pass=complete&&exitStatus===0&&strict.errors.length===0&&log.includes('PASS Team Builder 24 scenarios');
    raw.push({engine,complete,scenarios:scenarios.size,exitStatus,assertionStatus:pass?'PASS':'FAIL',
      rejectionAssertion,resources:strict.resources.length,errors:strict.errors});
    const rows=classifyMatrix(strict,timeline,controls);
    matrices.push({engine,counts:counts(rows),rows});
  }
  const aggregate=counts(matrices.flatMap(matrix=>matrix.rows));
  const riskApproved=authorization?.verified===true&&authorization.candidate===candidate
    &&authorization.scope==='THIRD_PARTY_ABORT_CONFIRMED'&&Boolean(authorization.reference?.trim());
  const eligible=raw.every(matrix=>matrix.complete&&(matrix.assertionStatus==='PASS'||matrix.rejectionAssertion))
    &&aggregate.THIRD_PARTY_ABORT_CONFIRMED>0
    &&aggregate.APPLICATION_EXCEPTION===0&&aggregate.CANCELLATION_CORRELATED===0&&aggregate.UNATTRIBUTED===0;
  let decision='HOLD';
  if(raw.every(matrix=>matrix.assertionStatus==='PASS'))decision='PASS';
  else if(eligible&&riskApproved)decision='CONDITIONAL';
  const blockers=[];
  if(decision==='HOLD'){
    if(raw.some(matrix=>!matrix.complete))blockers.push('INCOMPLETE_MATRIX');
    if(raw.some(matrix=>matrix.assertionStatus==='FAIL'&&!matrix.rejectionAssertion))blockers.push('UNVERIFIED_STRICT_FAILURE');
    for(const category of ['APPLICATION_EXCEPTION','CANCELLATION_CORRELATED','UNATTRIBUTED']){
      if(aggregate[category])blockers.push(category);
    }
    if(!riskApproved)blockers.push('NO_INDEPENDENT_RISK_APPROVAL');
  }
  const isolated=classifyControls(controls);
  return {
    raw:{track:'RAW_STRICT_RESULT',candidate,preview,passed:raw.every(row=>row.assertionStatus==='PASS'),matrices:raw},
    classified:{track:'CLASSIFIED_RELEASE_RESULT',candidate,preview,decision,riskApproved,eligible,blockers,
      authorization:riskApproved?authorization.reference:null,counts:aggregate,matrices,
      isolatedControls:{counts:counts(isolated),rows:isolated}},
  };
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [directory,candidate,preview,controlFile]=process.argv.slice(2);
  assert.ok(directory&&candidate&&preview,'Usage: evaluate-browser-release.mjs EVIDENCE_DIR CANDIDATE_SHA PREVIEW_ORIGIN [CONTROL_NDJSON]');
  const read=file=>fs.readFileSync(file,'utf8');
  const ndjson=file=>read(file).split('\n').filter(Boolean).map(line=>JSON.parse(line));
  const runs=Object.fromEntries(engines.map(engine=>[engine,{
    strict:JSON.parse(read(path.join(directory,engine,'team-browser.json'))),
    timeline:ndjson(path.join(directory,engine,'navigation.ndjson')),
    exitStatus:Number(read(path.join(directory,engine+'.exit')).trim()||NaN),
    log:read(path.join(directory,engine+'.log')),
  }]));
  // Independent authorization is never inferred from a CLI flag or browser evidence.
  const result=evaluateBrowserRelease({candidate,preview,runs,controls:controlFile?ndjson(controlFile):[]});
  for(const [file,value] of [['raw-strict.json',result.raw],['classified-release.json',result.classified]]){
    fs.writeFileSync(path.join(directory,file),JSON.stringify(value,null,2)+'\n');
  }
  console.log(result.classified.decision);
}
