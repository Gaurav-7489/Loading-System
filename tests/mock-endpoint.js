// Local stand-in for the CRM proxy. Modes via GET /mode?m=fail|ok|slow. Records every POST.
const http=require('http');let mode='ok';const log=[];
http.createServer((req,res)=>{
  const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type, Accept','Access-Control-Allow-Methods':'POST, OPTIONS'};
  if(req.method==='OPTIONS'){res.writeHead(204,cors);return res.end();}
  if(req.url.startsWith('/mode')){mode=new URL(req.url,'http://x').searchParams.get('m');res.writeHead(200,cors);return res.end(mode);}
  if(req.url==='/log'){res.writeHead(200,{...cors,'Content-Type':'application/json'});return res.end(JSON.stringify(log));}
  if(req.url==='/reset'){log.length=0;res.writeHead(200,cors);return res.end('ok');}
  let b='';req.on('data',c=>b+=c);req.on('end',()=>{
    log.push({mode,body:JSON.parse(b||'{}')});
    const reply=()=>{ if(mode==='fail'){res.writeHead(502,{...cors,'Content-Type':'application/json'});res.end('{"ok":false}');}
      else{res.writeHead(200,{...cors,'Content-Type':'application/json'});res.end(JSON.stringify({ok:true,reference:'TEST-'+log.length}));}};
    setTimeout(reply, mode==='slow'?1500:200);
  });
}).listen(4010,()=>console.log('mock on 4010'));
