// 左は上映秒、右は第74回に合わせた72秒版の位置。72を越すと翌春。
const edit=[[0,47],[.55,48],[1.85,54],[4.1,58],[5.54,63],[6.65,68],
 [8,72],[10.35,85],[11.85,94],[13.4,104],[15.1,114],
 [16.55,120],[18,126],[20,129]];
// 45秒版。各景の変化に4〜6秒を割き、最後の月を見せてから止める。
const softEdit=[[0,47],[.4,48],[4.4,54],[7,58],[12,63],[14,68],
 [19,72],[22,85],[27.5,94],[29.5,104],[35,114],[37,120],[42,126],[45,129]];
function opening(seconds,soft=false){
 const points=typeof windEdit!=="undefined"?windEdit:soft?softEdit:edit;
 const s=Math.min(points.at(-1)[0],Math.max(0,seconds));
 const i=points.findIndex(([end])=>end>=s);
 if(!i)return paint(points[0][1],0,soft);
 const [a,u]=points[i-1],[b,v]=points[i];
 paint(u+(v-u)*(s-a)/(b-a),s,soft);
}
