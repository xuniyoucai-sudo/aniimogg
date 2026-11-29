import assert from 'node:assert/strict';import {isCloudflareTelemetryRequest,classifyRuntimeDiagnostic,classifyConsoleDiagnostic} from './browser-diagnostics.mjs';
const base='https://aniimogg.com';assert.ok(isCloudflareTelemetryRequest(base+'/cdn-cgi/rum?',base));
for(const url of ['https://aniimogg.com.evil/cdn-cgi/rum',base+'/assets/rum.js',base+'/cdn-cgi/rum-extra',base+'/assets/compendium.js'])assert.equal(isCloudflareTelemetryRequest(url,base),false);
assert.equal(classifyRuntimeDiagnostic('at a (https://static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092:1:832)'), 'Cloudflare RUM provider error');
for(const stack of ['', 'undefined','at render (https://aniimogg.com/assets/compendium.62156dcd5e89ba90.js:1:99)','at a (https://static.cloudflareinsights.com.evil/beacon.min.js/v:1:1)'])assert.equal(classifyRuntimeDiagnostic(stack),null);
console.log('PASS diagnostics: exact Cloudflare endpoint/source attribution; application, unknown and spoofed origins still block.');

assert.equal(classifyRuntimeDiagnostic('Li@https://pagead2.googlesyndication.com/pagead/managed/js/adsense/m202611100101/show_ads_impl_fy2021.js:99:247'),'third-party advertising runtime error');
assert.equal(classifyRuntimeDiagnostic('at render (https://aniimogg.com/assets/team-builder.abc.js:1:1) at ad (https://pagead2.googlesyndication.com/test.js:1:1)'),null);

const report="Framing 'https://www.google.com/' violates the following report-only Content Security Policy directive: \"frame-ancestors 'self'\". The violation has been logged, but no further action has been taken.";
assert.equal(classifyConsoleDiagnostic(report,''),'Google advertising frame CSP report-only warning');
assert.equal(classifyConsoleDiagnostic(report,'https://aniimogg.com/assets/team-builder.abc.js'),null);
assert.equal(classifyConsoleDiagnostic(report.replace('report-only','enforced'),''),null);
assert.equal(classifyConsoleDiagnostic(report.replace('www.google.com','www.google.com.evil'),''),null);

const {classifyMatrix,classifyControls}=await import('./classify-browser-exceptions.mjs');
const label={engine:'webkit',prefix:'',width:390,height:844,pageID:'main'};
const sodar='https://ep2.adtrafficquality.google/sodar/sodar2.js';
const outgoing={...label,event:'main-frame',time:1};
const start={...label,event:'request',time:10,path:sodar,requestID:2,exactSodarURL:true};
const operation={...label,event:'operation',time:20,operation:'same-page reload'};
const failed={...label,event:'request-failed',time:21,path:sodar,requestID:2,reason:'cancelled',exactSodarURL:true};
const error={...label,event:'pageerror',time:23,message:'undefined',stack:''};
const commit={...label,event:'main-frame',time:24};
const categories=(errors,timeline)=>classifyMatrix({base,errors},[outgoing,...timeline]).map(row=>row.category);
assert.deepEqual(categories([error,error],[start,operation,failed,error,commit]),['CANCELLATION_CORRELATED','UNATTRIBUTED']);
assert.deepEqual(categories([error],[start,operation,{...failed,requestID:7},error,commit]),['UNATTRIBUTED']);
assert.deepEqual(categories([error],[start,operation,failed,commit,error]),['UNATTRIBUTED']);
assert.deepEqual(categories([{...error,stack:'at open (https://aniimogg.com/assets/team.js:5:8)'}],[]),['APPLICATION_EXCEPTION']);
assert.deepEqual(categories([{...error,stack:'at onerror (https://provider.example/handler.js:5:8)\n at app (https://aniimogg.com/assets/team.js:2:8)'}],[]),['UNATTRIBUTED']);
const intervention={...start,event:'diagnostic-intervention',action:'abort',time:20};
const aborted={...failed,event:'failed',reason:'Blocked by Web Inspector'};
const controls=[{engine:'webkit',arm:'provider-abort',native:true,events:[start,intervention,aborted,error]}];
const passThrough={engine:'webkit',arm:'provider-continue',native:true,events:[{...intervention,action:'continue'},{...start,event:'finished'}]};
assert.equal(classifyControls(controls)[0].category,'UNATTRIBUTED');
assert.equal(classifyControls([...controls,passThrough])[0].category,'THIRD_PARTY_ABORT_CONFIRMED');
assert.equal(classifyControls([{...controls[0],events:[start,{...intervention,requestID:7},aborted,error]},passThrough])[0].category,'UNATTRIBUTED');
console.log('PASS isolated cancellation classification: strict errors remain separate, request identities are required, and a cancellation is not reused.');

const {evaluateBrowserRelease}=await import('./evaluate-browser-release.mjs');
const handlerError={...error,message:'Uncaught (in promise) undefined',
  stack:'Uncaught (in promise) undefined\n    at g.onerror (https://pagead2.googlesyndication.com/pagead/managed/js/adsense/m202611110101/show_ads_impl.js:156:471)'};
const matchedControls=[{...controls[0],events:[start,intervention,aborted,handlerError]},passThrough];
const handlerTimeline=[outgoing,start,operation,failed,handlerError,commit];
const classified=(timeline,isolated=matchedControls)=>classifyMatrix({base,errors:[handlerError]},timeline,isolated)[0].category;
assert.equal(classified(handlerTimeline),'THIRD_PARTY_ABORT_CONFIRMED');
assert.equal(classified(handlerTimeline,[]),'CANCELLATION_CORRELATED');
assert.equal(classified(handlerTimeline.map(row=>row===failed?{...row,exactSodarURL:false}:row)),'CANCELLATION_CORRELATED');
assert.equal(classified([outgoing,start,{...outgoing,time:15},operation,failed,handlerError,commit]),'UNATTRIBUTED');
assert.equal(classified([outgoing,start,{...start,requestID:6},operation,failed,{...failed,requestID:6},handlerError,commit]),'UNATTRIBUTED');
const newRun=engine=>({
  strict:{base,full:true,errors:[],cases:['E03','E02','E04','E05','E06','A06','A07','S03','S04','U02','U04','E08','E09','U05','U06'],
    resources:[{engine}],results:['','zh-cn/','zh-tw/','ja/'].flatMap(prefix=>[[360,800],[390,844],[430,932],[768,1024],[1265,712],[844,390]].map(([width,height])=>({engine,prefix,width,height,status:'PASS'})))},
  timeline:[],exitStatus:0,log:'PASS Team Builder 24 scenarios',
});
const candidate='a'.repeat(40);
const runs={chromium:newRun('chromium'),webkit:newRun('webkit')};
const gate=(overrides={})=>evaluateBrowserRelease({candidate,preview:base,runs,...overrides});
assert.equal(gate().classified.decision,'PASS');
runs.webkit.exitStatus=1;
assert.equal(gate().classified.decision,'HOLD');
runs.webkit.strict.errors=[handlerError];
runs.webkit.timeline=handlerTimeline;
runs.webkit.log='AssertionError [ERR_ASSERTION]: '+JSON.stringify([handlerError])+'\n    at file:///test/check-team-browser.mjs:73:16';
const approval={candidate,verified:true,scope:'THIRD_PARTY_ABORT_CONFIRMED',reference:'test fixture approval'};
assert.equal(gate({controls:matchedControls}).classified.decision,'HOLD');
assert.equal(gate({authorization:approval}).classified.decision,'HOLD');
const eligible=gate({controls:matchedControls,authorization:approval});
assert.equal(eligible.classified.decision,'CONDITIONAL');
assert.equal(eligible.raw.passed,false);
assert.equal(gate({controls:matchedControls,authorization:{...approval,candidate:'b'.repeat(40)}}).classified.decision,'HOLD');
runs.webkit.strict.results[0]=runs.webkit.strict.results[1];
assert.equal(gate({controls:matchedControls,authorization:approval}).classified.decision,'HOLD');
console.log('PASS dual-track gate: raw failure is preserved and correlation, incomplete evidence or missing approval keep release on hold.');
