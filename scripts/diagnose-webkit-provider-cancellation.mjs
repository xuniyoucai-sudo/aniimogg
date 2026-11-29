import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';

const {webkit,chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const providerTag=fs.readFileSync('about/index.html','utf8').match(/<script\b[^>]*\bsrc="https:\/\/pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"]*"[^>]*><\/script>/)?.[0];
assert.ok(providerTag,'Frozen build has an Ads by Google loader');
const providerURL=url=>url.hostname==='ep2.adtrafficquality.google'&&url.pathname==='/sodar/sodar2.js';
const fixture='<!doctype html><meta charset="utf-8"><title>Isolated navigation diagnosis</title><h1>Isolated test fixture</h1>';
const server=http.createServer((req,res)=>{
  res.setHeader('Content-Type','text/html; charset=utf-8');
  if(req.url==='/blank'){res.end(fixture);return;}
  if(req.url==='/provider'){res.end(fixture+providerTag);return;}
  res.writeHead(404).end();
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port;
const repetitions=Number(process.env.DIAGNOSTIC_REPETITIONS||4);
try{
  await Promise.all(Object.entries({webkit,chromium}).map(async ([engine,type])=>{
    const browser=await type.launch(engine==='chromium'&&process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{});
    try{
      for(let round=0;round<repetitions;round++)for(const arm of ['blank-reload','provider-reload','provider-settled','provider-continue','provider-abort']){
        const context=await browser.newContext({viewport:{width:390,height:844}});
        try{
          const page=await context.newPage(),events=[];
          const ids=new WeakMap();
          let sequence=0;
          const add=(event,details={})=>events.push({event,time:Date.now(),...details});
          let settle;
          const settlement=new Promise(resolve=>{settle=resolve;});
          const note=(event,request,details={})=>{
            const url=new URL(request.url());
            if(!providerURL(url))return;
            if(!ids.has(request))ids.set(request,++sequence);
            add(event,{path:url.origin+url.pathname,requestID:ids.get(request),...details});
            if(event==='finished'||event==='failed')settle(event);
          };
          page.on('request',r=>note('request',r));
          page.on('response',r=>note('response',r.request(),{status:r.status()}));
          page.on('requestfinished',r=>note('finished',r));
          page.on('requestfailed',r=>note('failed',r,{reason:r.failure()?.errorText}));
          page.on('pageerror',e=>add('pageerror',{message:e.message,stack:e.stack}));
          page.on('framenavigated',f=>{if(f===page.mainFrame())add('main-frame',{path:new URL(f.url()).pathname});});
          await page.addInitScript(()=>{
            addEventListener('unhandledrejection',event=>console.debug('B22_REJECTION '+JSON.stringify({reason:String(event.reason),native:String(Promise).includes('[native code]')})));
          });
          page.on('console',m=>{
            if(m.text().startsWith('B22_REJECTION '))add('unhandledrejection',JSON.parse(m.text().slice(14)));
          });
          const abort=arm==='provider-abort',continueRequest=arm==='provider-continue';
          if(abort||continueRequest)await context.route(providerURL,route=>{
            note('diagnostic-intervention',route.request(),{action:abort?'abort':'continue'});
            return abort?route.abort('aborted'):route.continue();
          });
          const request=arm==='blank-reload'?null:page.waitForRequest(r=>providerURL(new URL(r.url())),{timeout:10000}).then(()=>true,()=>false);
          await page.goto(origin+(request?'/provider':'/blank'),{waitUntil:'domcontentloaded'});
          const sawRequest=request?await request:false;
          if((arm==='provider-settled'||abort||continueRequest)&&sawRequest){
            const outcome=await Promise.race([settlement,page.waitForTimeout(5000).then(()=>null)]);
            add('settlement',{outcome});
          }
          if(!abort&&!continueRequest){
            add('reload');
            await page.reload({waitUntil:'domcontentloaded'});
          }
          await page.waitForTimeout(500);
          const native=await page.evaluate(()=>String(Promise).includes('[native code]'));
          assert.ok(native);
          console.log(JSON.stringify({engine,arm,round,sawRequest,native,events}));
        }finally{await context.close();}
      }
    }finally{await browser.close();}
  }));
}finally{await new Promise(resolve=>server.close(resolve));}
