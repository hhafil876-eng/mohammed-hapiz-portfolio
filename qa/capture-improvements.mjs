import { chromium } from '@playwright/test';
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 await page.goto('http://localhost:5173/');
 await page.evaluate(()=>document.fonts.ready);
 await page.waitForTimeout(1000);
 await page.screenshot({path:'qa/improved-home-desktop.png'});
 await page.locator('.project-featured').scrollIntoViewIfNeeded();
 await page.waitForTimeout(1000);
 await page.screenshot({path:'qa/improved-project-desktop.png'});
 await page.locator('#experience h2').scrollIntoViewIfNeeded();
 await page.waitForTimeout(1000);
 await page.screenshot({path:'qa/improved-experience-desktop.png'});
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://localhost:5173/');
 await page.waitForTimeout(1000);
 await page.screenshot({path:'qa/improved-home-mobile.png'});
}finally{await browser.close()}
