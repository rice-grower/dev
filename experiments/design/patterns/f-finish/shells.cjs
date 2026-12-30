// 仕上げ用に既存の操作見本の入口だけ複製する。各回の描画・入力・データは共有する。
// このディレクトリで node shells.cjs を実行すると4枚の入口を再出力する。
const {readFileSync,writeFileSync}=require('node:fs');
const path=require('node:path');
for(const [page,source] of Object.entries({
  field:'f-instrument/sample.html', bowl:'f-select/index.html',
  kernels:'f-factors/switch.html', autumn:'f-naming/index.html'
})){
  const html=readFileSync(path.join(__dirname,'..',source),'utf8')
    .replace(/(<(?:script src|link rel="stylesheet" href)=")([^"]+)"/g,(_,tag,url)=>
      tag+path.posix.join('..',path.posix.dirname(source),url)+'"')
    .replace(/[ \t]+$/gm,'')
    .replace('<body>', '<link rel="stylesheet" href="finish.css">\n<body data-scene="'+page+'">')
    .replace('</body>', '<script src="finish.js"></script>\n</body>');
  writeFileSync(path.join(__dirname,page+'.html'),html);
}
