// QA-only server: serve the exact prerendered documents using the existing Vercel rewrites.
import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs/promises';
const root=path.resolve('dist');
const config=JSON.parse(await fs.readFile('vercel.json','utf8'));
const rewrites=new Map(config.rewrites.map(r=>[r.source,r.destination]));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.woff':'font/woff','.glb':'model/gltf-binary','.mp4':'video/mp4','.pdf':'application/pdf','.txt':'text/plain'};
const server=http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  const pathname=decodeURIComponent(rewrites.get(url.pathname)||url.pathname);
  let file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  const stat=await fs.stat(file);
  if(stat.isDirectory())file=path.join(file,'index.html');
  const bytes=await fs.readFile(file);
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'}).end(bytes);
 }catch{res.writeHead(404).end('Not found')}
});
server.listen(4173,'127.0.0.1',()=>console.log('QA preview: http://127.0.0.1:4173'));
