import { chromium } from '@playwright/test';
const browser = await chromium.launch({channel:'chrome',headless:true});
try {
 const page = await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
 const response = await page.goto('https://scam-shield-gules.vercel.app/',{waitUntil:'networkidle',timeout:45000});
 console.log(JSON.stringify({status:response.status(),title:await page.title(),text:(await page.locator('body').innerText()).slice(0,600)}));
 if(response.ok()) await page.screenshot({path:'public/assets/projects/scamshield.png'});
} finally {await browser.close()}
