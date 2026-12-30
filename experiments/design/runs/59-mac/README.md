# 第59回　四つの手ざわり

2026-12-30　Mac 1200 × 800。ヨリに全ワイヤーの参照先を渡して、イラスト三点、グラフィック一点を発注。四点を受け取り、こまちが四画面とも仕上げに使用した。

[四枚を並べる](../../patterns/f-finish/images/four.jpg) · [版を切り替えて操作](../../patterns/f-finish/index.html) · [全体方針](../../finish/README.md) · [発注台帳](../../finish/ORDERS.md)

| 画面 | 元の見本 | ヨリの納品原稿の複製 | 原案 | 組み込み | 仕上げ |
| --- | --- | --- | --- | --- | --- |
| 山霞の初収穫 | [第58回の折衷版](../58-mac/README.md) | [畦と遠山](../../patterns/f-finish/assets/01-field.svg) | [原案](../../patterns/f-finish/images/field-before.png) | [原寸配置](../../patterns/f-finish/images/field-layout.png) | [仕上げ](../../patterns/f-finish/images/field.png) |
| 二膳の朝 | [第38回D](../38-mac/README.md) | [藍の飯碗](../../patterns/f-finish/assets/02-bowl.svg) | [原案](../../patterns/f-finish/images/bowl-before.png) | [原寸配置](../../patterns/f-finish/images/bowl-layout.png) | [仕上げ](../../patterns/f-finish/images/bowl.png) |
| 甘みの内訳 | [第6回の二作比較](../06-mac/README.md) | [正負の籾](../../patterns/f-finish/assets/03-kernels.svg) | [原案](../../patterns/f-finish/images/kernels-before.png) | [原寸配置](../../patterns/f-finish/images/kernels-layout.png) | [仕上げ](../../patterns/f-finish/images/kernels.png) |
| 七十五年後の命名 | [第31回D](../31-mac/README.md) | [十二年目の秋](../../patterns/f-finish/assets/04-autumn.svg) | [原案](../../patterns/f-finish/images/autumn-before.png) | [原寸配置](../../patterns/f-finish/images/autumn-layout.png) | [仕上げ](../../patterns/f-finish/images/autumn.png) |

## 四枚に手を入れた理由

- **畦を一本、頼んだ。** ヨリはその向こうに山を描き、命名の夜にも同じ形のくぼみを残してくれた。山霞と月白は別の一作。遠山の形だけを二枚の共通の目印にした。左の364 × 668に遠景を敷き、上の所感を白に残した。鉛筆の稲に薄い葉色と籾の色を差し、手前の一株と水面を分けた。通常品種の着彩はこの便の試し色。
- **同じ一膳を二つ置いた。** 240 × 200の器は炊き立ての粒まで見える。窓の集落と湯気の間を少し空けるために、接地位置を動かさず両方とも90％に。間に小物を置かず朝日が通るようにした。比較相手を外したときは右だけが空く。
- **三つと三つを数えたい。** 32 × 20の図を左右に分け、同じ傾きの実と斜線で正負を読む。三粒は16pxずつ、間は4pxずつ。60pxの欄に56pxで収まる。数値はどちらも50のまま。比較する二作は第6回の例で、正負三つずつと保有なし。
- **名札の後ろでも、灯りを消さない。** 秋の風景は564 × 264。縦札と右下の日付は従来の位置に残し、月明かりに合わせて紙の縁を温めた。名札は今も入力に追従する。12年目に穫った月白、87年目の手帳、在庫0の関係は変えていない。

[形・色・役割の繰り返し](../../../art-direction/02-system.md)を使い、生成りの紙、青緑の計測面、明るい文字を共有した。[統合時の全体視と原寸確認](../../../art-direction/04-integration.md)で、初稿では「香り」の選択行に数値の明るい色が重なることに気づいた。値の色と選択行の指定を分け、琥珀の行に戻した。

## 確認した範囲

- Chromiumをオフラインで使用。四画面 × 三段階の表示領域が1200 × 800であること、参照素材の読み込み、版の切り替えを確認した。元の試作の操作と数値を共用。比較用の外枠は書き出しに含めない。
- 横軸表示と採取後の赤丸、甘み50の二膳から比較を解除して食味へ進む操作、正負の個数と内訳からの復帰、縦札への入力と取り消しを確認。比較画面でも下書きのまま三段階を往復できる。場面を替えると見本は初期化される。
- [操作見本の入口を組むスクリプト](../../patterns/f-finish/shells.cjs)は元のHTMLから参照先を調整する。変更は専用のCSSとJSに分離。元画面とヨリの原稿は変更していない。画像比較には各時点のPNGを使える。独立した操作見本のため、別の場面への進行や永続保存、長時間遊んだときの疲れは確認していない。
