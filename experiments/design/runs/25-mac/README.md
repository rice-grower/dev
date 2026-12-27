# 第25回　二つの作期と次の春

2026-12-27　稲光こまち　／　Mac 版 F 案。**作期の初回版はA・C・D、初期表示はDに決定。** [第24回で採用した親選びD](../24-mac/README.md#d案の採用理由)から、二親の役割と使う時期を考える場面へ。今回の A〜D は作期の表示形式を指す。

## 四形式を切り替える

[初回版を開く](../../patterns/f-season/index.html) · [A　48週の帯](../../patterns/f-season/index.html#A-moon-free-plan) · [C　二年の暦](../../patterns/f-season/index.html#C-moon-free-plan) · [D　親の向き](../../patterns/f-season/index.html#D-moon-free-plan)

［配合と作期］のアイコンは左から **A・C・D**。最初にDで「今年の4月か、翌年の3月か」を見比べる。月白の作期がどこで終わるかはAで、次の春までどれだけ待つかは[Cの二重の暦](../../patterns/f-season/images/switch-first-ring.png)で確かめる。親や畑の条件を変えずに、その場で見方を替えられる。

![初回版のDで月白と山霞の役割による作付時期の違いを比べる](../../patterns/f-season/images/switch-first.png)

[将来版の見本](../../patterns/f-season/index.html?release=all)では、待機・成立・作付を順に読む[B　三つの節目](../../patterns/f-season/index.html?release=all#B-moon-free-plan)を加える。[四形式のD](../../patterns/f-season/images/switch.png) · [四形式のC](../../patterns/f-season/images/switch-ring.png)

[一貫性](../../theories/considerations/consistency.md)と[操作の連続性](../../methods/design/continuity.md)を重視した。Chromeで検討中・配合待機中・相手が揃う週・作付待ち・二枠使用中の各場面で、初回版の三形式と将来版の四形式をそれぞれ切り替えた。二親の役割、左の標本、畑の使用状況、二枠、作付予定と期限が変わらず、選んだアイコンにフォーカスが残ることを確認した。

## 比較用の四案

[四案を操作](../../patterns/f-season/index.html?release=all#grid-moon-free-plan) · [親を逆にした四案](../../patterns/f-season/index.html?release=all#grid-hill-free-plan) · [今年の畑を使った場合](../../patterns/f-season/index.html?release=all#grid-hill-used-plan) · [四案の全景](../../patterns/f-season/images/full-moon.png) · [画面の進捗](../../../../docs/visuals/CHECKLIST.md)

**先に使うのは月白。先に使う親が、子の作期も決める？** 月白「忘れ香」を先に1単位使い、山霞「小雨」を4週後に1単位使う。月白を提供親にすることもできる。その違いに、待機を決める前に気付けるか。

![同じ月白と山霞を、帯、三つの節目、円形の暦、二通りの並列で見る](../../patterns/f-season/images/grid-moon.png)

## 同じ二親と同じ春で比べる

[開発側の作期の照合](../../../../docs/visuals/HARVEST.md#次の配合と作期)と構想書12kの「作期と作付予定の表示」「配合待機と成立済み配合の管理」を参照。暦は年48週、月4週、一面で年一作。[春の在庫](../../patterns/f-ledger/stock.js)の名前と数量を借り、第24回より3週前の23年目第9週に戻した独立した見本。

| 基幹親 × 提供親 | 第9週の月白の役割 | 第13週に畑が未使用 | 第13週に今年の畑を使用済み |
| --- | --- | --- | --- |
| 月白 × 山霞 | 基幹親 | 翌年3月、第9〜12週。44週後から | 翌年3月、第9〜12週。44週後から |
| 山霞 × 月白 | 提供親 | 今年4月、第13〜16週。成立した週から | 翌年4月、第13〜16週。48週後から |

待ち時間は**成立した第13週から、最初に植えられる週まで**。月白で先に待つ4週は含めない。成立時に最初に植えられる作期の最終週末が作付期限。手元の種籾の使用期限とは別に記す。

## 適用した理論と手法

親の左右、手帳の二枠、作付予定とその理由、確認ボタンを固定し、中央の図を替えた。［説明を隠す］で案名を伏せ、親を入れ替える前に今年植えられる組み合わせを尋ねる。

| 案 | 理論・観点と手法 | 使う場面 | 向かない場面 | 試遊で確かめること |
| --- | --- | --- | --- | --- |
| [A　48週の帯](../../patterns/f-season/index.html#A-moon-free-plan) | [グループ化](../../theories/principles/grouping.md)・[段階的開示](../../methods/design/disclosure.md)。月を同じ横位置に置き、1週を1区画にする | 二親の作期の境と成立週を照合する | 横幅が狭く週の目盛りを読めないとき | 第12週と第13週を指し、作期が重ならない理由を話せるか |
| [B　三つの節目](../../patterns/f-season/index.html?release=all#B-moon-free-plan) | [認知負荷](../../theories/principles/cognitive-load.md)・[情報の階層](../../theories/principles/hierarchy.md)・[余白配分](../../methods/design/spacing.md)。待機・成立・作付の順に日付と行動をまとめる | 初めて待機から成立までを追う | 行間で時間の長さを量りたいとき。三段は等間隔 | 待機の4週と成立後の44週を取り違えずに説明できるか |
| [C　二年の暦](../../patterns/f-season/index.html#C-moon-free-plan) | [比較可能性](../../theories/considerations/comparability.md)・[状態の見分け](../../theories/considerations/accessibility.md)。同じ月は同じ角度にそろえ、環の位置と斜線で年と作付期間を分ける | 翌春に同じ作期が巡ってくる様子を見る | 日付を正確に読みたいとき。週数は右の凡例と内訳で補う | 外周の今年と内周の翌年を区別し、作付がどちらにあるか読めるか |
| [D　二通りの並列](../../patterns/f-season/index.html#D-moon-free-plan) | [比較可能性](../../theories/considerations/comparability.md)・[比較相手の固定](../../methods/design/pin.md)・[確定前のプレビュー](../../methods/design/preview.md)。二行の位置を保ち、選んだ行を枠と印で示す | 今年植えたいとき、役割を決める前に比べる | 親を使う期間全体の重なりを調べたいとき | 二行が別々の配合予約に見えないか。畑の条件を変えて違いに気付けるか |

**こまちの推しは [D](../../patterns/f-season/images/D-moon.png)。** どちらの行も月白から始められる。成立した週に植えるか、44週待つかを両方見てから、使いたい役割の行を押せる。一方で「なぜ待つのか」を月の境目から調べるならAが読みやすい。Cを初回から加えると、Dの「44週後」が、今年の春を逃してもう一度春を待つ長さだと分かる。

## 手帳で試す順序

1. ［⇄］で基幹親と提供親を入れ替える。Dでは比較する行を押してもよい。［第13週の畑］で条件を切り替える。図の上の親を押すと残数と種籾の期限、[週の内訳](../../patterns/f-season/images/weeks.png)で両親の作期、成立週、子の作付期限を読む。
2. [月白の待機を確認](../../patterns/f-season/images/wait.png)。［もう少し考える］で戻れる。[確定時の確認](../../methods/design/confirmation.md)を入れ、確定すると忘れ香が5→4単位。役割は固定。待機に期限はない。山霞の残数は変わらない。
3. ［第13週の見本へ］で[小雨を迎える週](../../patterns/f-season/index.html#D-hill-free-match)へ移る。手元の忘れ香4単位は第12週末に失効しても、待機に使った1単位は残る。[成立時の確認](../../patterns/f-season/images/match.png)では小雨だけを3→2単位とする。
4. [作付待ち](../../patterns/f-season/index.html#D-hill-free-ready)で成立を確認。［別の一粒を待機］で山霞「空色」の最後の1単位を基幹親として使う。[両枠が埋まった例](../../patterns/f-season/images/both.png)で[手帳の二枠](../../patterns/f-season/images/slots.png)を開き、期限なしの片親と作付期限のある二親を見分ける。

## 確認したことと残ること

Chrome で両方向と畑の二条件を全四案で照合。確認から戻る操作、待機後の役割固定、失効後の手元0と使用済みの月白、成立時の小雨の数量、空色を待機させても先の作付期限が変わらないことを確認した。[逆向き](../../patterns/f-season/images/grid-hill.png)と[畑が使用済みの例](../../patterns/f-season/images/grid-used.png)も出力した。

図と状態を見比べる固定例。上の場面切り替えは見本への移動。ゲームの週送り、抽選、保存、実際の作付、待機の取り消し・成立後の放棄は行わない。使用済みの畑は成立時の条件として指定する。表示の分かりやすさは試遊で確かめる。
