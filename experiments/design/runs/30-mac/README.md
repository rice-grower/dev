# 第30回　今週、植えられる一作

2026-12-28　Mac・F案の白黒ワイヤー。**初回はC・D、初期表示はC。将来はA〜Dの四形式。**

[初回版を操作](../../patterns/f-plant/index.html?release=first) · [将来版を操作](../../patterns/f-plant/index.html?release=all) · [Cの全景](../../patterns/f-plant/images/first-c.png) · [Dの全景](../../patterns/f-plant/images/first-d.png) · [四形式の全景](../../patterns/f-plant/images/all.png)

## マスターと決めた読み方

作付候補を開いたら、まず **C「畑から分かれる道」** で一面の畑と今週の全候補を見渡す。[第26回の二択](../26-mac/README.md)と同じように、仮選択した一作まで実線が伸びる。迷ったら右上のアイコンで **D「最初の一粒と見比べる」** に替える。

![初回版の二形式。左はCで空色を仮選択、右はDで小雨を比較相手にしたところ](../../patterns/f-plant/images/first-pair.png)

- 種籾帳で空色を選び、Cで小雨を仮選択してDへ。左に空色、右に小雨を置き、チェックは小雨に付く。Cに戻ると小雨への道が実線になる。
- 形式を替えても、週・種籾帳で選んだ一粒・比較相手・仮選択・在庫を保つ。作付確認から［もう一度考える］で戻っても同じ形式を保つ。
- 将来はA「種籾帳で残数を読む」とB「収穫の週を並べる」を加える。試作ではC・Dの左に追加し、ボタンの位置を保つ。候補が一作のときは共通の一作表示を使い、作付後も切り替えは出さない。
- [種籾帳の初回版](../../patterns/f-ledger/index.html?release=first)と[将来版](../../patterns/f-ledger/index.html?release=all)の詳細から、それぞれの作付候補をCで開く。第12週の導入10を選んだ例でも、切り替えた先で選んだ行までスクロールする。

## 比較に使った四案

[四案を操作](../../patterns/f-plant/index.html#grid-spring) · [畑を含む全景](../../patterns/f-plant/index.html#full-spring) · [全景の画像](../../patterns/f-plant/images/full.png) · [種籾帳から始める](../../patterns/f-plant/index.html#A-book) · [進捗](../../../../docs/visuals/CHECKLIST.md)

**「空色」を植えようと思って春を待った。いざその週が来たら、ほかにも四作を選べた。さて、どうする？**

![第13週。空色を選んだ同じ畑を、在庫・収穫週・分岐・二作比較で見る](../../patterns/f-plant/images/grid.png)

## 比べ方

中央の計測面だけを並べた。見出しを押すと左に水田、右に索引が付いた一画面を開ける。四案は仮選択と週を共有する。どの案でも確定するまで種籾を減らさず、苗も描かない。上の開始場面を替えると独立した見本に戻る。

| 案 | 適用した理論と手法 | 適用する場面 | 適用しない条件・弱点 | 試遊で確かめること |
| --- | --- | --- | --- | --- |
| [A　種籾帳で残数を読む](../../patterns/f-plant/index.html#A-spring) | [視覚的階層](../../theories/principles/hierarchy.md)・[数値の整列](../../methods/design/numerals.md)・[プレビュー](../../methods/design/preview.md)。[第26回A](../26-mac/README.md)の残数を各行に置く。 | 一覧から最後の一粒や使い方を見つける。 | 収穫時期を横断して読みたいとき。 | 空色の「1 → 0」と、すでに両親を使った配合の「追加なし」を区別できるか。 |
| [B　収穫の週を並べる](../../patterns/f-plant/index.html#B-spring) | [比較の基準](../../theories/considerations/comparability.md)・[近接](../../theories/principles/grouping.md)・[プレビュー](../../methods/design/preview.md)。今週植えたときに穫れる週を同じ暦に揃える。 | 早く穫りたい年、特定の週まで待ちたい年。 | 生育の早さが選択の材料にならない場面。短い帯が低評価に見えるなら再考する。 | 第31週に穫れる風鈴と、第40週まで待てる小雨を探せるか。[第16週](../../patterns/f-plant/images/last.png)に植えると始まりだけが遅くなるか。 |
| [C　畑から五つの道を辿る](../../patterns/f-plant/index.html#C-spring) | [選ぶ人の基準](../../theories/considerations/agency.md)・[状態の可視性](../../theories/considerations/feedback.md)・[連続性](../../methods/design/continuity.md)。一面の畑を起点に、選んだ一作だけ実線で結ぶ。 | 年に一作という制約を見せる。 | 候補が多く、スクロールで枝の全体が見えないとき。 | 実線を配合の血統と誤読しないか。確定前に別の道を選び直せると分かるか。 |
| [D　最初の一粒と見比べる](../../patterns/f-plant/index.html#D-spring) | [再認と認知負荷](../../theories/principles/cognitive-load.md)・[比較の固定](../../methods/design/pin.md)。種籾帳で選んだ一粒を左に、比べる相手を右に置く。 | 本命があり、あと一作と迷っている。 | 最初の一粒が決まらず、全件を同時に見たいとき。 | 上で小雨を開いても左の空色を選んだまま、[同じ甘み50](../../patterns/f-plant/images/same.png)の収穫週と残数を比べられるか。作付確認に進む米をチェック印で言い当てられるか。 |

## 春の在庫と、五つの候補

[第12週の種籾帳](../../patterns/f-plant/images/book.png)で一粒を選ぶ。空色は翌週から。第13週に到着すると、持っている中生の四件とその週に植えられる配合一件が揃う。作期前の夜の露は一覧に出ない。作付待ちの配合は種籾帳の在庫とは別に数える。

| 23年目・第13週 | 作付直後の在庫 | 成長 | 収穫の予定 |
| --- | --- | --- | --- |
| 山霞「空色」 | 1 → 0 | 20週 | 第33〜38週 |
| 山霞「小雨」 | 3 → 2 | 22週 | 第35〜40週 |
| 初恋「初霜」 | 2 → 1 | 19週 | 第32〜37週 |
| 風待「風鈴」 | 2 → 1 | 18週 | 第31〜36週 |
| 山霞 × 月白 | 追加消費なし | 20週 | 第33〜38週 |

[春の在庫](../../patterns/f-ledger/stock.js)から名前・世代・単位数を借りた[表示用の独立例](../../patterns/f-plant/candidates.js)。風鈴、各作の生育週数、甘みと香りの参考値、今年の第16週末に最後の機会を迎える成立済みの配合は今回の比較条件。第26回の親を使った後の在庫とは別。Dの数値は収穫実績や将来の収穫保証には使わない。

## 一粒を選んでから、苗が並ぶまで

1. [元の種籾帳](../../patterns/f-ledger/index.html?release=first)で［詳細を見る］から作期を開くと、元の16件を使う。風鈴は含めず、作付待ち一件は別枠。今週から使える[月白の導入10](../../patterns/f-plant/index.html#A-stock-moon10)は第12週のまま[全12候補](../../patterns/f-plant/images/intro.png)に進む。初霜を選んだ場合は第12週末の期限を確認してから第13週の四候補へ。
2. [夜の露を選んだ場合](../../patterns/f-plant/index.html#C-late)は、途中の[第16週](../../patterns/f-plant/images/due.png)で止める。今週の候補に戻るか、期限を越えて[第17週](../../patterns/f-plant/images/night.png)に進む。植えられる一作があっても自動で植えない。
3. [空色と配合](../../patterns/f-plant/images/field.png)を比べて[作付を確認](../../patterns/f-plant/images/confirm.png)。[確定と保留](../../methods/design/confirmation.md)を分け、［もう一度考える］か Esc で同じ仮選択に戻す。現時点で植えられない配合でも、今年の畑を使うことで最後の機会を失うなら警告する。[配合なし](../../patterns/f-plant/index.html#D-solo)では警告を出さない。
4. [確定後の水田](../../patterns/f-plant/images/planted.png)で苗、残数、経過0週、収穫予定を確認する。作付のやり直しは見本のリセット。種籾帳への書き戻しや実際の農場保存、翌年以降の進行は扱わない。

構想書の第5.5節・12b「第一圃場で作付する」・12k「作付を見送る前の確認」と[開発側の作期メモ](../../../../docs/visuals/HARVEST.md#次の配合と作期)を照合。任意の一粒を指定してその作期へ進むのは今回の試作。［次の作付機会まで］で最も早い週を探す操作とは行き先が異なる。各場面の操作をブラウザで確認した。アイコンだけで二作比較に気付けるか、仮選択と比較相手を混同しないかは試遊で確かめる。
