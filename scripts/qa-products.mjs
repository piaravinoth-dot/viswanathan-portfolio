import {chromium} from 'playwright';
import {createRequire} from 'node:module';
import fs from 'node:fs/promises';
const require=createRequire(import.meta.url);
await fs.mkdir('qa-products',{recursive:true});
import assert from 'node:assert/strict';
const base=process.env.QA_URL||'http://localhost:4173';
const browser=await chromium.launch();
try{
 for(const width of [320,390,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text())});
  const response=await page.goto(base+'/products',{waitUntil:'networkidle'});
  assert.equal(response?.status(),200);
  await page.locator('.pg-entry').first().waitFor();
  await page.getByRole('button',{name:'Games',exact:true}).click();
  await page.waitForFunction(()=>document.querySelectorAll('.pg-entry').length===2);
  await page.getByRole('button',{name:'All products',exact:true}).click();
  await page.waitForFunction(()=>document.querySelectorAll('.pg-entry').length===14);
  await page.reload({waitUntil:'networkidle'});
  assert.equal(await page.locator('.pg-entry').count(),14);
  assert.equal(await page.locator('.pg-case-link').count(),6);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.keyboard.press('Tab');assert.equal(await page.locator('.pg-skip').evaluate(el=>el===document.activeElement),true);
  for(const [name,count] of [['AI & Creative Tools',3],['Productivity & Intelligence',6],['Web & Mobile',3],['Games',2],['All products',14]]){
   await page.getByRole('button',{name,exact:true}).click();assert.equal(await page.locator('.pg-entry').count(),count);
  }
  assert.equal(await page.getByText('Screens coming soon',{exact:true}).count(),1);
  assert.equal(await page.getByText('Gameplay screens coming soon',{exact:true}).count(),1);
  assert.equal(await page.locator('.pg-gameplay img').count(),2);
  const metadata=await page.locator('.pg-visual img').evaluateAll(imgs=>imgs.map(img=>({src:img.getAttribute('src'),alt:img.alt,width:img.getAttribute('width'),height:img.getAttribute('height'),loading:img.getAttribute('loading')})));
  assert.equal(metadata.length,15);
  assert.ok(metadata.some(x=>x.src==="/portfolio-media/products/content-tracker-cover-c8f797c0653a.webp"));
  assert.ok(metadata.every((x,i)=>/\.(webp|avif)$/i.test(x.src)&&x.alt.trim()&&Number(x.width)>0&&Number(x.height)>0&&(i===0?x.loading==='eager':x.loading==='lazy')));
  await page.locator('.pg-visual img').evaluateAll(async images=>{await Promise.all(images.map(async img=>{img.loading='eager';await img.decode();if(img.naturalWidth!==Number(img.getAttribute('width'))||img.naturalHeight!==Number(img.getAttribute('height')))throw Error('Intrinsic size mismatch: '+img.getAttribute('src'))}))});
  assert.deepEqual(errors,[]);
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const audit=await page.evaluate(async()=>await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
  await fs.writeFile(`qa-products/axe-${width}.json`,JSON.stringify(audit.violations,null,2));
  await page.screenshot({path:`qa-products/products-${width}.png`,fullPage:true});
  assert.deepEqual(audit.violations.map(x=>({id:x.id,impact:x.impact})),[]);
  await page.goto(base,{waitUntil:'domcontentloaded'});
  await page.locator('.orbit-card').first().waitFor({state:'attached'});
  assert.equal(await page.locator('.orbit-card').count(),6);assert.equal(await page.locator('.more-products-list').count(),0);
  assert.equal(await page.locator('.product-gallery-teaser a').getAttribute('href'),'/products');
  console.log('PASS /products '+width);await page.close();
 }
}finally{await browser.close()}
