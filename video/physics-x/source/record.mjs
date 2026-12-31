import puppeteer from '/opt/homebrew/lib/node_modules/hyperframes/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import {writeFile} from 'node:fs/promises';
const browser = await puppeteer.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required'],defaultViewport:{width:1440,height:900,deviceScaleFactor:1}});
const page = await browser.newPage();
await page.setViewport({width:1440,height:900,deviceScaleFactor:1});
if(process.argv.includes('--approval-detail')) {
 await page.setViewport({width:1100,height:1000,deviceScaleFactor:1});
 await page.goto('http://127.0.0.1:5174/',{waitUntil:'networkidle0'});
 page.on('response',async response=>{
  if(response.url().includes('/api/')) await writeFile('source/'+(response.url().includes('understand')?'real-read':'real-questions')+'.json',await response.text());
 });
 await (await page.$('#photo-input')).uploadFile('../../public/samples/ramp-ball-dominoes.png');
 await page.waitForFunction(()=>[...document.querySelectorAll('button')].some(b=>b.textContent==='Approve scene and questions'&&!b.disabled),{timeout:240000});
 const focus=async text=>page.evaluate(text=>[...document.querySelectorAll('button')].find(b=>b.textContent===text)?.scrollIntoView({block:'center'}),text);
 await focus('Approve scene and questions');
 await new Promise(r=>setTimeout(r,500));
 const recorder=await page.screencast({path:'source/approval-detail.webm',fps:30});
 await new Promise(r=>setTimeout(r,1100));
 await page.locator('button::-p-text(Approve scene and questions)').click();
 await focus('Approved');
 await new Promise(r=>setTimeout(r,1600));
 await page.screenshot({path:'source/approval-detail.png'});
 await recorder.stop(); await browser.close(); process.exit(0);
}
await page.goto('http://127.0.0.1:5174/',{waitUntil:'networkidle0'});
const sleep = ms=>new Promise(r=>setTimeout(r,ms));
const click = async text=>page.locator(`button::-p-text(${text})`).click();
const record = async (name,fn)=>{
 const start=performance.now();
 const recorder=await page.screencast({path:`source/${name}.webm`,fps:30});
 await fn(); await recorder.stop(); console.log(name,((performance.now()-start)/1000).toFixed(2));
};
await page.screenshot({path:'source/capture.png'});
await record('read',async()=>{
 await sleep(1000);
 await page.locator('#photo-input').map(el=>el).wait();
 const input=await page.$('#photo-input');
 await input.uploadFile('../../public/samples/ramp-ball-dominoes.png');
 await page.waitForSelector('.check',{timeout:130000});
});
console.log('reading',await page.$eval('.note',el=>el.textContent));
await page.waitForFunction(()=>[...document.querySelectorAll('button')].some(b=>b.textContent==='Approve scene and questions'&&!b.disabled),{timeout:130000});
await page.screenshot({path:'source/check.png'});
await record('approve',async()=>{
 await page.hover('.item-row[data-id]'); await sleep(1500);
 await page.locator('button::-p-text(Approve scene and questions)').scroll();
 await sleep(1000); await click('Approve scene and questions'); await sleep(1300);
});
await click('Present to the class'); await sleep(1000);
await page.screenshot({path:'source/ready.png'});
await record('lesson',async()=>{
 await sleep(600); await click('Play');
 await page.waitForSelector('button.primary.big::-p-text(Reveal)',{timeout:20000});
 await page.screenshot({path:'source/predict.png'}); await sleep(2200);
 await click('Reveal');
 await page.waitForSelector('button.primary.big::-p-text(Replay)',{timeout:20000});
 await sleep(700);
});
await click('Replay'); await sleep(250);
await record('hook',async()=>{
 await click('Play');
 await page.waitForSelector('button.primary.big::-p-text(Reveal)',{timeout:20000});
 await click('Reveal'); await sleep(3200);
});
await writeFile('source/recording-notes.json',JSON.stringify({source:'Local unmodified app, real Meta reader',sample:'public/samples/ramp-ball-dominoes.png',recordedAt:new Date().toISOString()},null,2));
await browser.close();
