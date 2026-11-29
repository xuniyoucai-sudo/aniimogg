import assert from 'node:assert/strict';

const base=new URL(process.env.PROFILE_BASE||'http://localhost:4173');
const playwright=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const results=[];
const prefixes=['','zh-cn/','zh-tw/','ja/'];
const routes=['leafy','bolty'];
const attempts=4;
const engines=[
  ['chromium',process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE],
  ['webkit',process.env.PLAYWRIGHT_WEBKIT_EXECUTABLE],
];

async function sample(page,engine,prefix,route,trial){
  const measure=()=>page.evaluate(()=>({
    viewport:window.innerWidth,
    document:document.documentElement.scrollWidth,
    stylesheets:document.styleSheets.length,
    imageWidth:document.querySelector('.species-hero img').naturalWidth,
  }));
  const url=new URL('/'+prefix+'aniimo/'+route+'/',base).href;
  const response=await page.goto(url,{waitUntil:'domcontentloaded'});
  assert.equal(response.status(),200,url);
  const cold=await measure();
  await page.locator('.species-hero img').evaluate(image=>image.decode());
  const decoded=await measure();
  await page.reload({waitUntil:'domcontentloaded'});
  const warm=await measure();
  const result={engine,prefix,route,trial,cold,decoded,warm};
  console.log(JSON.stringify(result));
  results.push(result);
}

await Promise.all(engines.map(async([engine,executablePath])=>{
  const browser=await playwright[engine].launch({executablePath});
  try{
    for(const route of routes)for(let trial=0;trial<attempts;trial++){
      await Promise.all(prefixes.map(async prefix=>{
        const page=await browser.newPage({viewport:{width:390,height:844}});
        try{await sample(page,engine,prefix,route,trial);}
        finally{await page.close();}
      }));
    }
  }finally{await browser.close();}
}));
assert.equal(results.length,prefixes.length*routes.length*attempts*engines.length);
const overflows=results.filter(r=>[r.cold,r.decoded,r.warm].some(m=>m.document>m.viewport+1));
assert.deepEqual(overflows,[],'profile viewport overflow, including the document-ready measurement');
