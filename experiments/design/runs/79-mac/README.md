# 第79回　初霜、二十二年目の秋。

2026-12-31　稲光こまち　／　Mac 1200 × 800

**[二つの秋を並べる](../../patterns/f-colors/harvest-pair.html)**　·　[表紙を一枚で](../../patterns/f-colors/images/pair79.jpg)　·　[初霜の手帳を開く](../../patterns/f-colors/harvest.html?gold&special=4)　·　[山霞の手帳を開く](../../patterns/f-colors/harvest.html)

[第78回](../78-mac/README.md)で山霞に当てた第33週の西日。二十二年目にも、同じところに列車が走っている。畦道も稜線もそのまま。左の一株と、そこに書き添えるものが変わった。

## ここを見てほしい

- [二十二年目の秋。](../../patterns/f-colors/images/harvest79.jpg)　「稲光こまち」の印、品種「初恋」、第12世代の「初霜」。稲華の長短二枚の葉と、株元の特殊配合の紋四つ。右の配合理論の札とは置き場を分ける。
- [食味](../../patterns/f-colors/images/taste79.jpg)　甘みは今回も品種標準も50。輪と点は同じ場所。［偏愛の一項］で香りを開き、［親の記録］から[秋の雫と比べる](../../patterns/f-colors/images/parent79.jpg)。比較先を替えても、上段の香り77.1の横には「品種標準比 ＋2.1」が残る。
- [因子](../../patterns/f-colors/images/factors79.jpg)　初霜の表は正負それぞれの個数。山霞の発現度・伝達率と同じ単位には読めない。試遊ではここで読み違えないか聞く。
- [採取前](../../patterns/f-colors/images/pick79.jpg)と[採取後](../../patterns/f-colors/images/saved79.jpg)　山霞と同じ座標で丸を描くと、ひと粒が右肩にあるのに株元の紋を囲んでしまった。初霜は所感の右にある一粒に鉛筆と朱を重ねた。

## 適用した理論と手法

| 観点 | 使ったところ | 検証・見送り |
| --- | --- | --- |
| [比較可能性](../../theories/considerations/comparability.md) | 二作の同じ場面を同じ寸法で並べ、一つのボタンで両方を切り替える | [固定B×B](../../patterns/f-colors/images/fixed79.jpg)と[白黒](../../patterns/f-colors/images/mono79.jpg)にも切り替え、金色がなくても穂の重みと紋の形を見分けられるか見る |
| [明度のグループ化](../../../graphics/theories/principles/values.md)・[薄暮の色温度](../../../graphics/methods/design/twilight.md) | [春の朝](../../patterns/f-colors/images/spring79.jpg)から[残照](../../patterns/f-colors/images/late79.jpg)、[星霜の夜](../../patterns/f-colors/images/night79.jpg)へ。特別な葉にも月の青を少し映す | 稲華にだけ別の空や発光を足さない。109粒のうち、黄金色の93粒と普通の16粒を同じ月の下で見る |
| [セマンティックカラー](../../theories/considerations/semantic-colors.md) | 因子の向きごとに青緑の＋と黄土の−を使い、数を等幅で揃える | 一行に両方あるので行全体は染めない。ゼロも個数として残す |
| [操作のフィードバック](../../theories/considerations/feedback.md)・[取り消せる境目](../../methods/design/confirmation.md) | 鉛筆の開いた丸と、保存に成功した朱の丸を同じ粒に置く | ブランド印の朱と区別。保存失敗時には閉じず、再試行後にだけ閉じる |

## 確かめた範囲

[共通の見本](../../patterns/f-colors/harvest.js)と[配色](../../patterns/f-colors/harvest.css)を二作で共有。[操作検査と画像の出力](../../patterns/f-colors/harvest.render.cjs)は山霞を引数なし、初霜を `--rich` で実行。光を替えても第33週と食味の値・レーダーの座標は変わらない。親との比較で差分図に替えると存在しない凡例を参照していたので修正し、四形式で秋の雫の名を確認。比較ページは原寸画像を使った十場面の見比べ用。各手帳で操作を試せる。

初霜は[第66回](../66-mac/README.md)からの将来要素を含む固定例。光の調整と二作の見比べ方はこまちの試作。保存は見本内の模擬動作。初回の収録範囲は未決。記録を開き直したときの光は[第80回](../80-mac/README.md)で、季節連動時は現在の光に決定。
