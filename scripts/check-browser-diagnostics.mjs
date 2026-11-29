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
const start={...label,event:'request',time:10,path:sodar,requestID:2};
const operation={...label,event:'operation',time:20,operation:'same-page reload'};
const failed={...label,event:'request-failed',time:21,path:sodar,requestID:2,reason:'cancelled'};
const error={...label,event:'pageerror',time:23,message:'undefined',stack:''};
const commit={...label,event:'main-frame',time:24};
const categories=(errors,timeline)=>classifyMatrix({base,errors},timeline).map(row=>row.category);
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
assert.equal(classifyControls([...controls,passThrough])[0].category,'CAUSE_CONFIRMED');
assert.equal(classifyControls([{...controls[0],events:[start,{...intervention,requestID:7},aborted,error]},passThrough])[0].category,'UNATTRIBUTED');
console.log('PASS isolated cancellation classification: strict errors remain separate, request identities are required, and a cancellation is not reused.');
