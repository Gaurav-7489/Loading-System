// tiny static server: node serve.js <dir> <port> [latencyMs]
const http=require('http'),fs=require('fs'),path=require('path'),zlib=require('zlib');
const [dir,port,lat]=[process.argv[2],+process.argv[3],+(process.argv[4]||0)];
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.woff2':'font/woff2','.json':'application/json','.txt':'text/plain','.xml':'application/xml'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);
  let f=path.join(dir,p);
  if(fs.existsSync(f)&&fs.statSync(f).isDirectory()) f=path.join(f,'index.html');
  if(!fs.existsSync(f)&&fs.existsSync(f+'.html')) f=f+'.html';
  let status=200;
  if(!fs.existsSync(f)){f=path.join(dir,'404.html');status=404;}
  const ext=path.extname(f);let body=fs.readFileSync(f);
  const h={'Content-Type':types[ext]||'application/octet-stream','Cache-Control':'no-cache'};
  if(/(gzip)/.test(req.headers['accept-encoding']||'')&&/html|js|css|svg|json|xml|txt/.test(h['Content-Type'])){body=zlib.gzipSync(body);h['Content-Encoding']='gzip';}
  setTimeout(()=>{res.writeHead(status,h);res.end(body);},lat);
}).listen(port,()=>console.log('serving',dir,'on',port));
