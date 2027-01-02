function season(delta,extra=0){
 return delta<8?'秋':delta<15+extra?'冬':'春'
}
function record(choice,delta,extra=0){
 const mark=choice==='take'&&delta>=1/3
 return {mark,units:mark?2:0,bag:mark&&season(delta,extra)==='冬',
  note:'甘みと粘りが増し、香りは少し控えめです。'}
}
if(typeof module!=='undefined')module.exports={record,season}
