// node build.cjs で元ワイヤーから操作見本の入口を再生成。絵・数値・操作は各回のものを共用する。
const fs=require('node:fs'),path=require('node:path');
const pages=new Set(require('./catalog.js').map(({route})=>route.split(/[?#]/)[0]));
for(const page of pages){
  const html=fs.readFileSync(path.resolve(__dirname,'..',page),'utf8');
  const base='../'+path.dirname(page)+'/';
  if(html.includes('<base '))throw Error(page);
  const shell=html.replace(/(\s(?:src|href)=")(?![a-z]+:|[#?])([^"]+)"/gi,(_,start,ref)=>start+path.posix.join(base,ref)+'"')
    .replace(/<meta charset=[^>]+>/i,s=>s+'\n<link rel="stylesheet" href="scene.css">')
    .replace(/<\/(body|html)>\s*$/gi,'').replace(/<\/body>\s*$/i,'').replace(/[ \t]+$/gm,'');
  if(!shell.includes('scene.css'))throw Error(page);
  fs.writeFileSync(path.join(__dirname,page.replace('/','-')),shell.trimEnd()+'\n<script src="scene.js"></script>\n</body></html>\n');
}
