const grain=new Image()
grain.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="-32 -32 64 64">'+riceHusk71.specimen(.157,'D',{fill:'#f6dfab',edge:'#573d23',ink:'#593c21',vein:'#947340'})+'</svg>')
const prepared=Promise.all([ready,grain.decode(),document.fonts.ready])
const traces=['M43 7C21 -2 2 17 6 38C11 66 55 64 58 33Q60 10 33 6','M46 11C18 -6 -6 32 14 51Q33 69 52 49','M55 46Q66 19 44 6'].map(d=>{
 const p=document.createElementNS('http://www.w3.org/2000/svg','path')
 p.setAttribute('d',d);return [new Path2D(d),p.getTotalLength()]
})
function label(str,x,y,size,color='#413527',align='left'){
 c.font=size+'px "Hiragino Mincho ProN","Yu Mincho",serif'
 c.fillStyle=color;c.textAlign=align;c.fillText(str,x,y)
}
function line(x,y,l,col='#ac8e5d66'){
 c.fillStyle=col;c.fillRect(x,y,l,1.6)
}
function seal(time){
 c.save();c.translate(448,460);c.scale(2.72,2.72)
 c.drawImage(grain,0,0,64,64)
 const u=smooth(time/.385)
 c.lineCap='round'
 if(u<1){
  c.strokeStyle='rgba(88,89,84,'+(.53*(1-u))+')';c.lineWidth=1.4
  c.setLineDash([137,200]);c.stroke(traces[0][0])
 }
 traces.forEach(([p,n],i)=>{
  const amount=[u,unit((u-.03)/.68),unit((u-.72)/.28)][i]
  if(amount<=0)return
  c.lineWidth=[3.1,.86,1][i];c.strokeStyle=['#b7432a','#b7432aaa','#b7432aa0'][i]
  c.setLineDash([amount*n,n]);c.stroke(p)
 })
 c.restore()
}
const paper=document.createElement('canvas');paper.width=700;paper.height=710
{
 const a=paper.getContext('2d'),g=a.createLinearGradient(0,0,700,38)
 for(const [t,h] of [[0,'#c2a676'],[.025,'#e7d3af'],[.09,'#fff5d9'],[.7,'#fff9e9'],[1,'#f3e2ba']])g.addColorStop(t,h)
 a.fillStyle=g;a.fillRect(0,0,700,710)
 for(let i=0;i<41000;i++){a.fillStyle='rgba(112,75,23,'+rand()*.09+')';a.fillRect(rand()*700,rand()*710,rand()*3,1)}
}
function entry(t,delta,choice){
 const reveal=smooth((t-8.5)/1.12),leave=smooth((delta-4.4)/2.1)
 if(!reveal||leave===1)return
 c.save();c.globalAlpha=reveal*(1-leave)
 c.translate(899+146*(1-reveal),136+65*(1-reveal)+55*leave);c.rotate(-.025+.07*(1-reveal))
 c.shadowColor='#30190988';c.shadowBlur=36;c.shadowOffsetY=18
 c.fillStyle='#513829';c.fillRect(-9,0,719,724);c.shadowColor='transparent'
 c.fillStyle='#d1b887';c.fillRect(0,6,704,710)
 c.drawImage(paper,0,0)
 c.fillStyle='#9d3b24';c.fillRect(578,0,42,59)
 c.beginPath();c.moveTo(578,58);c.lineTo(578,78);c.lineTo(599,58);c.lineTo(620,78);c.lineTo(620,58);c.fill()
 label('農 業 手 帳　 ／　 秋 の 収 穫',66,73,26,'#86522c')
 line(65,100,565)
 label('山霞',62,206,80);label('第２世代　／　自殖',292,200,28)
 label('１年目　 第33週',68,258,27,'#806442')
 for(const y of [347,408,469,530,591,652])line(66,y,560,'#88866b52')
 const s=t-11
 const note=(str,y,f)=>{
  c.save();c.beginPath();c.rect(62,y-40,530*f,58);c.clip()
  label(str,68,y,35,'#514c40');c.restore()
 }
 note('甘みと粘りが増し、',334,smooth(s/.83))
 note('香りは少し控えめです。',395,.86*smooth((s-.8)/.27)+.14*smooth((s-1.43)/.46))
 const done=choice==='take'&&delta>=1/3,skip=choice==='skip'
 if(t>=13.2){
  c.globalAlpha*=smooth((t-13.2)/.85)
  label('来年の種籾',68,518,30,'#795f42')
  label(done?'２単位を採取済み':skip?'今年は採らず':'２単位を採れます',68,580,35,done?'#a53d22':'#383928')
  if(!skip)seal(choice==='take'?delta:-1)
 }
 c.restore()
}
function frame(t,delta=-1,choice=''){
 draw(t)
 if(t>10)leaf(t,90,-32,.66,10+Math.floor((t-10)/13)*13)
 entry(t,delta,choice)
}
