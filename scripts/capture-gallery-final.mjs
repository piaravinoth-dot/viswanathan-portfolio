// Original public game captures and redacted copies of existing gallery images.
import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const out='qa-product-candidates';
await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
const manifest=[];
async function convert(page,input,mask,slug){
 const data=(await fs.readFile(input)).toString('base64');
 const result=await page.evaluate(async({data,mask})=>{
  const img=await createImageBitmap(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))]));
  const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height;
  const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);
  for(const [x,y,w,h] of mask){ctx.fillStyle='#d9dce1';ctx.fillRect(x,y,w,h);}
  let encoded=canvas.toDataURL('image/webp',.88);
  for(const quality of [.8,.72,.64]){if(encoded.length<330000)break;encoded=canvas.toDataURL('image/webp',quality);}
  return {data:encoded.split(',')[1],width:canvas.width,height:canvas.height};
 },{data,mask});
 const file=slug+'.webp';await fs.writeFile(out+'/'+file,Buffer.from(result.data,'base64'));
 manifest.push({slug,file,width:result.width,height:result.height,status:'captured-for-review'});
}
async function screenshot(page,slug){
 const input=out+'/'+slug+'.png';
 await page.screenshot({path:input,animations:'disabled',timeout:20000});
 await convert(page,input,[],slug);await fs.unlink(input);
}
try{
 const local=await browser.newPage();
 await convert(local,'public/evidence/content-studio/news-20261021.jpg',[[1035,12,160,47],[18,845,205,75]],'content-studio-redacted');
 await convert(local,'public/portfolio-media/products/campushire-246f61a67ef5.webp',[[290,446,230,45],[290,513,230,45],[290,580,230,45],[290,647,230,45],[20,780,190,50]],'campushire-redacted');
 await local.close();
 for(const slug of ['vasool-babu','praja-parugu']){
  const context=await browser.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1,acceptDownloads:false});
  const page=await context.newPage();
  try{
   const url=slug==='vasool-babu'?'https://revanthreddybirthday.netlify.app/game.html?fromInvite=1':'https://praja-parugu-review.vercel.app/';
   const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
   if(!response?.ok()||new URL(page.url()).origin!==new URL(url).origin)throw Error('Public game unavailable');
   await page.locator('canvas').first().waitFor({state:'visible',timeout:45000});
   if(slug==='vasool-babu'){
    const skip=page.locator('#skipBtn');if(await skip.isVisible())await skip.evaluate(el=>{if(el instanceof HTMLButtonElement&&el.id==='skipBtn'&&!el.disabled)el.click()});
    const start=page.locator('#startBtn');if(await start.isVisible())await start.evaluate(el=>{if(el instanceof HTMLButtonElement&&el.id==='startBtn'&&!el.disabled)el.click()});
    await page.locator('#loading').waitFor({state:'hidden',timeout:30000});
    await page.waitForTimeout(8000);
    await page.keyboard.down('w');await page.waitForTimeout(1500);await page.keyboard.up('w');
    await screenshot(page,slug+'-gameplay-01');
    await page.keyboard.down('w');await page.waitForTimeout(2000);await page.keyboard.up('w');
    await screenshot(page,slug+'-gameplay-02');
   }else{
    const start=page.getByRole('button',{name:'ప్రారంభించు',exact:true});
    await start.click({timeout:20000});await start.waitFor({state:'hidden',timeout:15000});
    await page.waitForTimeout(900);await screenshot(page,slug+'-gameplay-01');
    await page.keyboard.press('Space');await page.waitForTimeout(1100);await screenshot(page,slug+'-gameplay-02');
   }
  }catch(e){manifest.push({slug,status:'blocked',reason:String(e).slice(0,180)})}
  finally{await context.close()}
 }
}finally{await browser.close();await fs.writeFile(out+'/manifest.json',JSON.stringify(manifest,null,2));console.log(JSON.stringify(manifest,null,2))}
