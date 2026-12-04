// Usage: NODE_PATH=$(npm root -g) node tests/overflow.js http://localhost:4002 /,/products/ 390
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const [base,paths,w='390']=process.argv.slice(2);
const p=await (await b.newContext({viewport:{width:+w,height:800}})).newPage();
for(const path of paths.split(',')){await p.goto(base+path,{waitUntil:'networkidle'});await p.waitForTimeout(500);
const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const out=[];document.querySelectorAll('body *').forEach(e=>{const b=e.getBoundingClientRect();if(b.right>W+1&&b.width>0){let a=e.parentElement,clip=false;while(a&&a!==document.body){const o=getComputedStyle(a).overflowX;if(o!=='visible'){clip=true;break}a=a.parentElement}if(!clip)out.push(e.tagName+'.'+String(e.className).slice(0,80)+' r='+Math.round(b.right))}});return {sw:document.documentElement.scrollWidth,W,out:out.slice(0,8)}});
console.log(w,path,'scrollW='+r.sw,'viewport='+r.W,r.sw>r.W?r.out.join(' | '):'OK');}
await b.close();})();
