// Usage: NODE_PATH=$(npm root -g) node tests/axe.js http://localhost:4002 /,/products/ 1440   (needs axe-core installed: npm i --no-save axe-core)
const { chromium } = require('playwright'); const fs=require('fs');
const src=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
const [base,paths,w='1440']=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:+w,height:900}});
await ctx.addInitScript(()=>localStorage.setItem('lsme-consent-v1',JSON.stringify({necessary:true,analytics:false,marketing:false,at:'x'})));
let total=0;
for(const p of paths.split(',')){const pg=await ctx.newPage();await pg.goto(base+p,{waitUntil:'networkidle'});
 await pg.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)});await pg.waitForTimeout(800);
 await pg.addScriptTag({content:src});
 const r=await pg.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,ex:v.nodes.slice(0,2).map(n=>n.target.join(' ')+' :: '+(n.failureSummary||'').split('\n')[1])})));
 total+=r.length;console.log(w,p,r.length?JSON.stringify(r):'no violations');await pg.close();}
await b.close();console.log('pages with violations total rules:',total);})();
