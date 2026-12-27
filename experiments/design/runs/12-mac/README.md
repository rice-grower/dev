# 第12回　甘みを見て、元の行に戻る

2026-12-27　こまち作成。Mac 版 F 案、[04 因子一覧 → 06 保有因子 → 04 因子一覧](../../SCREENS.md)。

**マスターと [D 案](../../patterns/f-factors/roundtrip.html#D-start)を次の試作の基準に決定。** 04・06 のキーボード操作先を太い枠で示し、04 の二作比較に「保有数」を添える。青緑は比較用の仮色。ほかの画面への展開と試遊での効果確認はこれから。比較用に A〜D と元の見本を残す。

[四案を並べて操作](../../patterns/f-factors/roundtrip.html) · [稲と右ナビを含む全景](../../patterns/f-factors/images/trip-full-back.png) · [現行の操作見本](../../patterns/f-factors/switch.html#list)

**甘みを見終えた。次に Enter を押したら、何が開く？**　一覧に戻ってから一行だけ下に移動したところ。左端の白い印は直前に読んだ「甘み」に残り、枠だけが「旨み」に移る。

![甘みに白い印を残し、旨みに枠を移した四案](../../patterns/f-factors/images/trip-detail-next.png)

## 同じ二作で二つの違いを比べる

基準は `7745024` の[二作比較](../../patterns/f-factors/list.js)と[通常品種の固定値](../../patterns/f-factors/traits.js)。1200 × 800 の窓、稲と所感、右ナビ、12項目の順、列幅、数値、籾の位置、操作手順を固定した。今年も去年も甘みは50。今年は＋3個と−3個、去年はどちらも0個。06で読む発現度と伝達率も同じ。

| 一案ずつ操作 | 04・06 共通のフォーカス枠 | 04 二作比較の見出し |
| --- | --- | --- |
| [A　現行](../../patterns/f-factors/roundtrip.html#A-start) | 現行。行は白い細線、戻るボタンは二重線 | ＋と− |
| [B　共通のみ](../../patterns/f-factors/roundtrip.html#B-start) | 2px の青緑。黒い計測面では明るく、白い紙面では濃く | ＋と− |
| [C　一覧のみ](../../patterns/f-factors/roundtrip.html#C-start) | 現行 | 今年と去年それぞれの符号の間に「保有数」 |
| [D　両方](../../patterns/f-factors/roundtrip.html#D-start) | B と同じ | C と同じ |

横に見ると枠の差、縦に見ると見出しの差が分かる。06には「保有数」を足していないので、A と C、B と D はそれぞれ同じ表示になる。全案とも、選択済みの行の地色と左端の白線はそのまま。現行にもフォーカスの復元がある。

## 適用した理論と手法

| 適用先と根拠 | 適用条件と手法 | 適用しない条件 | 検証方法 |
| --- | --- | --- | --- |
| 全案　[再認](../../theories/principles/cognitive-load.md)・[画面遷移の連続性](../../methods/design/continuity.md) | 同じ一覧で調査を続けるとき、[行の識別子で復帰](../../methods/design/focus-return.md)し、元の行に白い印を残す | 行が消えたとき、行番号だけで別の米に戻さない。今回は固定一覧のみ | 甘みを開いて閉じ、戻り先と次の入力先を照合する |
| B・D　[視覚的階層](../../theories/principles/hierarchy.md)・[フォーカスと選択](../../theories/considerations/focus.md) | [部品の状態](../../theories/considerations/interaction-states.md)を分け、次の入力先を枠の太さと明度で示す | ポインタが通っただけで枠を移さない。強調が収穫値や選択印を隠す場合は見直す | 戻った行を探し直した回数、↓の後に予想した行と実際に開いた行を記す |
| C・D　[近接と共通領域](../../theories/principles/grouping.md)・[比較の基準と単位](../../theories/considerations/comparability.md) | 正負二列が同じ個数を扱うとき、[間隔を保ち](../../methods/design/spacing.md)共通の単位を近くに添える | 発現度・伝達率・効果量の列には付けない。符号と文字が一つの式に読める場合は再考する | 説明を伏せ、籾三粒の意味を本人の言葉で聞く。個数と作用の強さの読み違いを記す |

## 操作と検証

1. [04 一覧](../../patterns/f-factors/images/trip-detail-start.png)で「二つの甘み50に、どんな違いがありそう？」と聞く。先に籾の意味を教えない。
2. Enter で[06 保有因子](../../patterns/f-factors/images/trip-panel-held.png)へ。山霞の発現度98％と伝達率24％を探す。右下の［因子一覧］に入力先が移る。
3. Esc または［因子一覧］で[04 甘みへ復帰](../../patterns/f-factors/images/trip-detail-back.png)。↓を一度押し、[次に開く行](../../patterns/f-factors/images/trip-detail-next.png)を答えてから Enter で確かめる。

四枚の表示は各場面の静止見本。いずれかを押すと、その案の全景を甘みの行から操作できる。試遊で初見の反応を取るときは、進行役が一案ずつ開き、案名と説明を隠す。同じ人が二度目に意味を答えられても、先に見た案で覚えた可能性を残す。

Chrome で全案の Enter → Esc → ↓ → Enter → Esc を確認した。甘みの6個を開き、甘みに戻り、旨みを開いて旨みに戻れた。行の先頭位置は全案で同じ。枠の強調と「保有数」の併用で視線が散るか、どちらか一方で十分かは未検証。共通の枠を他画面へ広げる判断も保留。
