// Read-only capture of known public product entry points. No sign-in, submissions, or private previews.
import {chromium} from 'playwright';
import fs from 'node:fs/promises';
const output='qa-product-candidates';
await fs.mkdir(output,{recursive:true});
const targets=[
 ['ai-design-studio','https://ai-image-studio-amber-three.vercel.app/',1440,900],
 ['speak-and-send','https://speak-and-send.vercel.app/',430,932],
 ['splitmate','https://splitmate-v1-vg.floot.app/',430,932],
 ['clip-studio-public-site','https://clip-studio-app.pages.dev/',1440,900],
 ['vasool-babu-public-site','https://revanthreddybirthday.netlify.app/',1440,900],
 ['vasool-babu-game','https://revanthreddybirthday.netlify.app/game.html',1440,900],
 ['maata','https://maata-learn.vimad.chatgpt.site/',430,932],
 ['content-tracker','https://telangana-content-tracker.vimad.chatgpt.site/',1440,900],
 ['telugu-caption-studio','https://telugu-caption-studio.vimad.chatgpt.site/',1440,900],
 ['praja-parugu','https://praja-parugu-review.vercel.app/',1440,900]
];
const browser=await chromium.launch();
const results=[];
try{
 for(const [slug,url,width,height] of targets){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce',acceptDownloads:false});
  const page=await context.newPage();
  try{
   const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
   if(!response?.ok())throw Error('HTTP '+response?.status());
   if(new URL(page.url()).origin!==new URL(url).origin)throw Error('Redirected to another origin');
   await page.waitForLoadState('networkidle',{timeout:8000}).catch(()=>{});
   await page.evaluate(()=>document.fonts?.ready);
   // Do not auto-approve or publish any capture. A human must check visible content and provenance.
   const file=slug+'.webp';
   await page.screenshot({path:output+'/'+slug+'.png',animations:'disabled',timeout:15000});
   results.push({slug,source:url,status:'captured-for-review',file:slug+'.png',title:await page.title()});
   // The public game route has a separate local play control. Do not fill or submit invitation forms.
   if(slug==='vasool-babu-game'){
    try{
     let started=false;
     for(const frame of page.frames()){
      const start=frame.getByRole('button',{name:/enter the birthday party/i}).or(frame.getByRole('link',{name:/enter the birthday party/i})).first();
      if(await start.count()&&await start.isVisible()){
       const tag=await start.evaluate(el=>({tag:el.tagName,type:el.getAttribute('type'),insideForm:!!el.closest('form'),href:el.getAttribute('href')}));
       if(tag.insideForm||tag.type==='submit')continue;
       if(tag.href&&new URL(tag.href,page.url()).origin!==new URL(url).origin)continue;
       await start.click({timeout:6000});started=true;break;
      }
     }
     if(!started)throw Error('Safe local play control unavailable');
     await page.waitForTimeout(3500);
     await page.screenshot({path:output+'/vasool-babu-gameplay.png',animations:'disabled',timeout:15000});
     results.push({slug:'vasool-babu-gameplay',source:url,status:'captured-for-review',file:'vasool-babu-gameplay.png',title:await page.title()});
    }catch(error){results.push({slug:'vasool-babu-gameplay',status:'blocked',reason:String(error).slice(0,200)})}
   }
  }catch(error){results.push({slug,source:url,status:'blocked',reason:String(error).slice(0,200)})}
  finally{await context.close()}
 }
}finally{await browser.close();await fs.writeFile(output+'/manifest.json',JSON.stringify(results,null,2))}
console.log(JSON.stringify(results,null,2));
