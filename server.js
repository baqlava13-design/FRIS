const http=require('node:http'), fs=require('node:fs'), path=require('node:path');
const port=process.env.PORT||3000;
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/health'){res.end('ok');return;}
 if(url.pathname==='/config.js'){res.setHeader('Content-Type','application/javascript');res.end('window.FM='+JSON.stringify({phone:process.env.WHATSAPP_NUMBER||'',email:process.env.CONTACT_EMAIL||''})+';');return;}
 const routes={'/':'index.html','/diensten-tarieven/':'diensten.html','/contact/':'contact.html','/robots.txt':'robots.txt','/sitemap.xml':'sitemap.xml','/style.css':'style.css','/app.js':'app.js'};
 const name=routes[url.pathname]||routes[url.pathname+'/']||(url.pathname==='/images/raamdecoratie.webp'?'images/raamdecoratie.webp':null)||(url.pathname==='/results/bank-voor-na.webp'?'results/bank-voor-na.webp':null);
 if(!name||!fs.existsSync(path.join(__dirname,'public',name))){res.writeHead(404);res.end('Pagina niet gevonden');return;}
 const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.xml':'application/xml','.txt':'text/plain','.svg':'image/svg+xml','.jpg':'image/jpeg','.webp':'image/webp'};
 res.setHeader('Content-Type',types[path.extname(name)]);res.end(fs.readFileSync(path.join(__dirname,'public',name)));
}).listen(port,'0.0.0.0');
