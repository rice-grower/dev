// 地図上の地点。画像と操作見本は各回の固定例。12領域の番号は CHECKLIST.md に対応。
const stops = {};
function stop(id, area, title, run, art, link, note, exits) {
  // 操作見本と画像の置き場が異なるときは「画面/画像の置き場/ファイル」。
  const [folder, source, shot] = art.split('/');
  const dir = '../patterns/f-' + folder + '/';
  const img = shot ? '../patterns/f-'+source+'/images/'+shot :
    source.startsWith('@') ? source.slice(1) : dir+'images/'+source;
  stops[id] = {area, title, run, img, url:dir+link, note, exits};
}
// 行き先の先頭の + はその回で操作できる区間。* はレビューで採用した経路（見本は未接続）。無印は統合案。
stop('title',1,'タイトル',50,'title/F.jpg','index.html#F','八つの朝から一景。朝露が消えたら、新しい手帳を開くか、昨日の続きを選ぶ。',[
  ['+books','新しく始める'],['+settings','環境設定'],['+letter','稲便りを読む']]);
stop('books',1,'農場選択',50,'title/books.jpg','index.html?book=3#F','三冊の手帳。空き枠からは最初の春へ。使用中の一冊からは、その農場で手を止めたところへ。',[
  ['+first','空き枠を選ぶ'],['resume','続きの手帳を開く'],['+case','三冊を書き出す'],['+title','タイトルへ']]);
stop('first',1,'最初の手帳',51,'first/E.jpg','index.html#E','「さて、どんな米をつくろうか。」農場の名前はあとでもいい。右頁の赤鉛筆を残して、最初の一粒を迎えに行く。',[
  ['+six','種籾を迎える'],['+books','三冊の手帳へ'],['+settings','環境設定']]);
stop('six',2,'はじまりの品種',52,'six/E.jpg','../f-first/index.html#six-E','札と一膳から選ぶ。最初の通し見本では山霞を1単位迎える。遊ぶ人はほかの品種も選べる。',[
  ['*field','山霞を迎えて田んぼへ'],['+first','手帳に戻る']]);
stop('field',3,'第一圃場',54,'paddy/welcome.jpg','index.html?start=welcome#A','初年の山霞は第13週まで進めても、手元に1単位。翌年以降はその年の在庫を読む。配合の二枠はそれぞれの親から開く。',[
  ['*pick','山霞の作期まで進む'],['*waiting','待機中の一粒を開く'],['*paired','成立済みの二親を開く'],['*history','収穫履歴を探す'],['parents','親を選ぶ'],['ledger','手元の袋を見る'],['time','時を進める']]);
stop('pick',3,'作付候補',54,'paddy/one.jpg','index.html#A','一粒だけなら一本の線を辿る。複数なら候補を比べ、一作を選ぶ。仮選択では種籾も畑も使わない。',[
  ['*plant','山霞の自殖を確定する'],['compare','二択・五候補を見る'],['field','畑に戻る']]);
stop('plant',3,'作付確定',54,'paddy/planted.jpg','index.html#A','初年の第13週、山霞の自殖を確定。ここで1単位を使い、手元は0単位。成立済みの配合なら親を二度使わない。今年の作付は一度だけ。',[
  ['time','生育を待つ'],['journal','台帳の一行を読む'],['grow','育っている田を見る']]);
stop('time',3,'時を進める',40,'time/cover-ticket.png','index.html?covers','田園線のホーム。到着予定と途中で止まる週を分ける。山霞の初作は第33週で収穫の判断をする。',[
  ['+ripe','収穫期で止まる'],['due','期限で止まる'],['grow','途中の田を見る'],['field','出発を見送る']]);
stop('ripe',3,'穫るか、待つか',28,'time/harvest.png','index.html','最初の収穫週で立ち止まる。今週穫るか、収穫期間内でもう少し待つか。時を進めていた場合は、元の行き先を覚えておく。',[
  ['harvest','今週穫って結果を読む'],['+time','待って予定を続ける']]);
stop('harvest',4,'収穫結果',34,'harvest/@autumn.jpg','covers.html','山霞の初収穫。第33週、収量35。前年のない一作は品種標準と比べる。親は春に迎えた一粒。翌年の第16週末まで、未採取なら最大4単位を採れる。',[
  ['+measure','計測面を開く'],['+collect','種籾を採る'],['select','過去の一作と比べる'],['stars','星の履歴へ'],['*calendar','採取を保留して暦へ'],['*history','収穫履歴へ'],['*visit','採らずに米屋へ']]);
stop('collect',4,'種籾採取',20,'harvest/album/22-before.jpg','boundary.html#D-start-1','採る数と見送る数を読む。保留なら未採取。保存失敗時は数量を保ち、成功したときだけ赤丸が一つ残る。',[
  ['+measure','保留・保存後に収穫へ'],['harvest','表紙から来たとき'],['*calendar','保留して暦へ'],['*seed','保存成功後に種籾を開く']]);
stop('seed',4,'継承結果',21,'seed/album/23-before.jpg','index.html?release=first#C-compare','山霞から採った種籾を開き、実際に残った因子を読む。通し見本の継承内容は未定。未採取のうちはここへ進まない。',[
  ['ledger','同じ一粒を帳面へ'],['name','名前を付ける'],['stars','採取時の星を読む'],['measure','収穫時に戻る']]);
stop('ledger',5,'種籾帳',35,'ledger/album/24-before.jpg','index.html?covers','袋を選び、品種別・期限別の帳面を往復する。別の品種を迎えても、栞は最初に開いていた袋に残す。',[
  ['spring','手元の種籾で次の作期へ'],['*harvest','まだ採れる収穫から山霞へ'],['*history','収穫履歴を開く'],['visit','米屋へ寄る'],['due','期限を確認'],['name','一粒に名を付ける'],['parents','親を検討する']]);
stop('spring',3,'次の作期',40,'time/cover-resume.png','index.html?covers#C-resume','収穫で止めた予定の続きを進める。今年の畑を使っていたら、次に植えられるのは翌年。期限が先なら途中で止まる。',[
  ['field','翌年の第一圃場へ'],['due','途中の期限を確認'],['ledger','別の一粒を探す']]);
stop('measure',4,'計測・食味',10,'harvest/finish/field-before.png','index.html#first','01 収穫結果。初作の山霞は標準と比較。前年と同じ甘み50を掘り下げるときは、二作のある初霜の標本に切り替える。',[
  ['+parent','02 親の記録'],['list','04 因子一覧'],['+collect','03 採取確認'],['select','比較相手を選ぶ'],['harvest','表紙へ戻る']]);
stop('select',4,'選抜・比較',38,'select/finish/bowl-before.png','index.html?covers','今年と過去の収穫を並べる。比較中の二作を保ち、どちらから採るのかを確かめる。期限内の未採取の一作だけが対象。',[
  ['+collect','採る一作を決める'],['list','二作の因子を読む'],['archive','過去の一作を探す'],['harvest','収穫に戻る']]);
stop('parent',4,'親の記録',14,'harvest/ref-rail-parent.png','reference.html#B-start','02 山霞の初作の親は第1世代の一粒だけ。前年の収穫はない。二作の比較中なら比較相手を上端に残す。閉じたら、さっきの項目と比較基準に戻る。',[
  ['+measure','01 元の計測へ'],['archive','親の枝を辿る'],['home','望郷の頁で帰り道を見る']]);
stop('list',4,'因子一覧',6,'factors/finish/kernels-before.png','switch.html#list','04 初霜と前年は甘み50。正負が釣り合った今年と、甘みの因子がない前年。初作なら今年の一作だけ。',[
  ['+held','06 行を選んで内訳へ'],['result','05 値を重ねる'],['measure','01 同じ二作に戻る']]);
stop('held',4,'保有因子',13,'factors/album/37-before.jpg','switch.html#held','06 公開済みの因子を由来ごとに見る。持っていて発現しなかった因子にも、受け継いだ道がある。',[
  ['line','08 同じ因子の継承元へ'],['+result','05 発現結果へ'],['+effect','07 発現効果へ'],['+list','04 選んでいた行へ']]);
stop('result',4,'発現結果',13,'factors/album/38-before.jpg','switch.html#result','05 同じ50なら印が重なる。二作と選んだ項目を保ったまま、因子の数や作用を見比べる。',[
  ['+held','06 保有因子へ'],['+effect','07 発現効果へ'],['list','04 一覧に戻る']]);
stop('effect',4,'発現効果',13,'factors/album/39-before.jpg','switch.html#A','07 正負の作用がどう釣り合ったかを見る。個数と効果の大きさを分けて読む。',[
  ['+held','06 保有因子へ'],['+result','05 発現結果へ'],['list','04 一覧に戻る']]);
stop('line',8,'継承元',39,'lineage/album/40-before.jpg','index.html?covers','08 一つの因子を実際に渡した親へ。第15回の往復では、発現度0％の月の宴を見てから、初霜の山霞①に戻る。',[
  ['held','06 同じ因子へ戻る'],['archive','系譜全体を見る']]);
stop('archive',8,'系譜・検索',41,'archive/cover-switch.png','index.html','系譜全体から同じ名や在庫ゼロの一粒も探せる。検索条件と出発した枝を残す。資格や権利があれば、その枝から行使へ。',[
  ['name','過去の一粒を命名'],['brand','ブランド米資格あり'],['rights','品種確立権あり'],['select','比較へ戻る'],['parent','親の記録へ戻る']]);
stop('stars',10,'星の履歴',44,'stars/cover.png','index.html','同じ笹舟でも、収穫物を見た時点と採った種籾を見た時点を分ける。星の数が変わらなかった理由も読み返せる。',[
  ['harvest','収穫時へ'],['seed','採取済みの一粒へ']]);
stop('visit',2,'米屋の店先',57,'visit/E.jpg','index.html','決めた袋に栞を挟んで米屋へ。月白を同じ週に二度迎えても、導入02の履歴と、導入01への帰り道を混同しない。',[
  ['+ledger','藍の栞で元の袋へ']]);
stop('due',5,'保存期限',23,'week/album/26-before.jpg','index.html#D-week','期限で止まったら、手放す袋と残す袋を上下で読む。作業を終えてから残りの予定へ。',[
  ['*harvest','最終週の未採取の山霞へ'],['*expired','確認して採らずに期限を越す'],['ledger','手元を確認'],['spring','残りの予定を再開']]);
stop('name',7,'命名・改名',31,'naming/autumn.png','index.html','七十五年後でも名付けられる。在庫が尽きても当時の一作と以前の呼び名は残る。',[
  ['archive','元の枝に戻る'],['ledger','元の袋に戻る']]);
stop('brand',7,'ブランド設立',32,'brand/album/45-before.jpg','index.html','資格のある枝で、八文字までの印を稲と米袋に重ねる。設立を見送っても資格は残る。',[
  ['archive','同じ枝に戻る']]);
stop('rights',7,'品種確立',33,'rights/album/46-before.jpg','index.html','権利を得た週から期限を読む。今名付けるか、次の秋まで待つか。行使・失効と、そのときの一筆を枝に残す。',[
  ['archive','行使・保留後に枝へ']]);
stop('parents',6,'親選び',37,'parents/album/28-before.jpg','index.html?covers','第一圃場から、自殖か交配かを考える。基幹親と提供親の向きを選び、確定前に予想や作期を見比べる。',[
  ['+forecast','子の予想を見る'],['+inherit','公開因子の継承予想'],['goal','育種目標を描く'],['season','二親の作期を比べる'],['resume','比較中に中断する'],['pick','自殖の候補へ'],['field','畑に戻る']]);
stop('forecast',6,'子の予想',24,'parents/album/30-before.jpg','index.html#D-manual-radar','基幹親を中心に、子の最小・平均・最大の見込みを重ねる。横棒とレーダーを替えても親は同じ。',[
  ['+parents','同じ二親へ'],['inherit','継承の候補を読む']]);
stop('inherit',6,'継承予想',24,'parents/album/31-before.jpg','index.html#D-manual-forecast','提供親の由来ごとに公開因子の候補を読む。この時点では次の種籾に何が渡るかは未確定。',[
  ['+parents','親を入れ替える'],['season','作期を確認']]);
stop('goal',9,'育種目標',56,'moon/D.jpg','index.html','香りにだけ95.0の目標を置く。空欄と0を分ける。通常と片親待機の下書きを分け、配合成立時に固定する。',[
  ['parents','二親に戻る'],['season','作期を確認'],['journal','台帳を読み返す']]);
stop('season',6,'二親の作期',25,'season/album/33-before.jpg','index.html','月白と山霞の作期がずれたら、片親を待たせる。成立しても、基幹親の作期と畑の使用状況によっては翌春まで作付を待つ。',[
  ['*waiting','片親を使って待機'],['*paired','二親の配合が成立'],['pick','今作れる候補へ'],['time','片親の作期まで進む'],['spring','来年の作期へ'],['parents','親の向きを替える']]);
stop('journal',9,'配合台帳',43,'chronicle/cover.png','index.html','成立したときの願いと、実際に植えた一作を読み分ける。台帳に載るのは作付時。収穫前の実績は空欄。',[
  ['field','第一圃場に戻る'],['goal','目標を読み返す'],['measure','収穫後に照らす']]);
stop('compare',3,'候補の比較',54,'paddy/five.jpg','index.html?start=five#A','23年目の五候補。今週の一作を選び直し、残数と植えられなくなる配合を確かめる。',[
  ['*choice','空色を仮に選ぶ例へ'],['+plant','決めた一作を植える'],['+pick','候補に戻る']]);
stop('grow',3,'生育中の畑',27,'field/growing.png','info.html#growing','第27回の参考画面。カレンダー上で作付週と収穫期間を確認する。四場面の採否は保留。',[
  ['time','次の節目へ'],['field','田んぼに戻る']]);
stop('resume',11,'中断・再開',45,'resume/desk.png','index.html','机に残した思案の栞。どの二親を比べていたか、時をどこまで進めるつもりだったかを読み直す。',[
  ['+parents','比較中の二親に戻る'],['spring','残りの予定を読む'],['books','三冊から選び直す']]);
stop('home',11,'望郷の頁',55,'wayhome/album/55-before.jpg','index.html','寄り道を始めた場所と、進行途中の予定は別。どの頁へ戻るかを確かめてから、望めば時を進める。',[
  ['+harvest','折り目で初収穫へ直帰'],['+archive','一つ戻って系譜へ'],['+spring','採取後の予定を再開']]);
stop('settings',11,'環境設定',47,'settings/album/56-before.jpg','index.html','表示や音量を整え、ラジオのスキンを選ぶ。閉じたら呼び出した場所へ。',[
  ['title','タイトルから来たとき'],['first','手帳から来たとき']]);
stop('letter',12,'稲便り',48,'letter/post.png','index.html#D-title','ポストを押して封書や絵葉書を読む。タイトルから来たか、農業手帳から来たかを覚えておく。',[
  ['title','タイトルに戻る'],['first','手帳に戻る']]);
stop('case',12,'星霜の文箱',49,'case/album/58-before.jpg','index.html#D-cover','三冊まとめて書き出す。復元前は日時と空き枠になる手帳を見比べる。操作見本では実データを置き換えない。',[
  ['books','三冊の手帳に戻る']]);

// 2026-12-30 採用。地図上で分岐を辿るための固定例。元の見本を開くリンクは参考用。
stop('calendar',3,'暦で翌春へ',40,'time/cover-ticket.png','index.html?covers','在庫は空。未採取の米と待機中の片親は［次の作付機会まで］の計算に入れない。暦で翌年第13週を指定する。',[
  ['*empty','翌春の種籾帳を開く'],['*history','昨秋の記録を探す'],['*due','第16週の期限確認へ']]);
stop('empty',5,'種籾帳・翌春',35,'ledger/album/24-before.jpg','index.html?covers','作付候補は空のまま。小さな入口を押すと昨秋の収穫結果が開く。採るかどうかは、読み返してから決められる。',[
  ['*harvest','まだ採れる収穫　昨年の山霞'],['*history','収穫履歴から探す'],['*visit','採らずに米屋へ'],['*due','第16週の期限確認へ']]);
stop('history',4,'収穫履歴',41,'archive/record.png','index.html','未採取のまま閉じた一作の帰り先。採取を保留しても期限の起点は収穫週のまま。期限を過ぎた記録も読める。',[
  ['*harvest','期限内の山霞を読み返す'],['*expired','期限経過後の例を見る'],['*empty','翌春の種籾帳へ'],['archive','ほかの一作を探す']]);
stop('expired',4,'未採取・期限経過',34,'harvest/@autumn.jpg','covers.html','翌年第16週を越した例。収穫の記録は残る。採取、継承の抽選、在庫への追加は行わない。',[
  ['*history','収穫履歴へ'],['visit','米屋で一粒を探す']]);
stop('waiting',6,'配合待機',25,'season/album/34-before.jpg','index.html#D-hill-free-both','期限のない片親の枠。取り消しても使用済みの1単位は戻らない。取り消す前なら、そのまま待つこともできる。',[
  ['*cancelled','待機を取り消すと決める'],['*field','もう少し待つ'],['parents','相手を探す']]);
stop('cancelled',6,'待機を取り消した後',25,'season/album/34-before.jpg','index.html#D-hill-free-both','空くのは片親の枠のみ。由来は未抽選。待った春の数と終了理由を残す。もう一方の作付待ちの期限も変わらない。',[
  ['*field','同じ週の第一圃場へ']]);
stop('paired',6,'成立・作付待ち',25,'season/album/35-before.jpg','index.html#D-hill-free-both','成立済みの二親には作付期限がある。放棄しても計2単位は戻らない。植える機会を残すなら、ここで戻れる。',[
  ['*abandoned','配合を放棄すると決める'],['*field','放棄せずに戻る'],['pick','植えられる作期に候補へ']]);
stop('abandoned',6,'配合を放棄した後',25,'season/album/35-before.jpg','index.html#D-hill-free-both','作付待ちの枠のみ空く。成立時の結果と終了理由は使用履歴に残す。植えていないので配合台帳に一作は増えない。',[
  ['*field','同じ週の第一圃場へ']]);
stop('choice',3,'空色を仮選択',26,'field/fork.png','index.html#C-hill-13-solo','別の年の第13週。空色を仮に選んだだけなら消費なし。二親の向きが違う二例で、空色の作付を確定した場合の違いを比べる。',[
  ['*pick','仮選択を外して選び直す'],['*last','山霞 × 月白の場合'],['*kept','月白 × 山霞の場合']]);
stop('last',3,'今年が最後',26,'field/loss.png','index.html#C-hill-13-solo','山霞 × 月白の期限は今年の第16週末。今年の一面を使うと最後の機会を失うため、組と期限を確認する。確定前なら二親に選び直せる。',[
  ['*pick','戻って二親を選び直す'],['+grow','空色の作付を確定・配合終了'],['kept','翌春が残る例と比べる']]);
stop('kept',3,'翌春も植えられる',26,'field/spring.png','index.html#C-moon-13-solo','月白 × 山霞は翌年3月に作付できる。空色を植えても作付待ちが残るので、喪失の警告は出さない。',[
  ['*pick','仮選択に戻る'],['+grow','空色の作付を確定・配合維持'],['last','今年が最後の例と比べる']]);

const main = 'title books first six field pick plant time ripe harvest collect seed ledger spring'.split(' ');
const branches = [
  ['収穫から','measure select parent list line archive stars','#986425'],
  ['種籾と系譜','visit due name brand rights','#995047'],
  ['畑から','parents forecast inherit goal season journal','#46627f'],
  ['手帳と便り','resume home settings letter case','#69557b']
];
// 上段を一本道に見せるため、一部の比較・内訳は右頁から開く。
const walks = [
  ['山霞の一作',main],
  ['同じ甘み50','harvest measure list held result effect held line held list measure'.split(' ')],
  ['二親の作期','field parents forecast parents goal season spring field pick'.split(' ')],
  ['米屋の帰り道',['ledger','visit','ledger']],
  ['翌春の山霞',['harvest','calendar','empty','harvest']],
  ['配合の見直し',['field','waiting','field','paired','field','pick','compare','choice','last','kept']]
];

const destination = key => key.replace(/^[+*]/,'');
if(typeof module!=='undefined') module.exports={stops,main,branches,walks,destination};
