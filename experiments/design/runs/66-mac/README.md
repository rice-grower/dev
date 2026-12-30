# 第66回　稲星霜の色を探す

2026-12-30　稲光こまち　／　Mac 1200 × 800　／　[第67回で四案を挿絵と操作系に分けて採用。初期色はB × B](../67-mac/README.md)

**[12枚を見比べる](../../patterns/f-colors/index.html)**　·　[一覧を一枚の画像で見る](../../patterns/f-colors/images/grid.jpg)

通常品種の山霞を、稲華の隣に置いても好きでいられるか。稲に見惚れたあと、甘みの数字を探さずに済むか。[絵面は優しく、ロジックは無骨。](../../../../docs/visuals/PRINCIPLES.md)を、色が入った手帳で試す。

## 見比べ方

横に四つの色、縦に三つの場面。配色名を押すと一案の三画面、画面名を押すと同じ場面の四案が並ぶ。一枚を開き、左右キーで色、上下キーで場面を替える。Escで一覧に戻る。白黒に切り替えたまま一枚ずつ開くこともできる。手帳の中身は静止画。

| 四案を並べる | [A 和紙と墨](../../patterns/f-colors/index.html#A) | [B 田園と科学](../../patterns/f-colors/index.html#B) | [C 星霜の夜](../../patterns/f-colors/index.html#C) | [D 日本画と精密機器](../../patterns/f-colors/index.html#D) |
| --- | --- | --- | --- | --- |
| [山霞の初収穫](../../patterns/f-colors/images/first.jpg) | [A1](../../patterns/f-colors/images/first-A.jpg) | [B1](../../patterns/f-colors/images/first-B.jpg) | [C1](../../patterns/f-colors/images/first-C.jpg) | [D1](../../patterns/f-colors/images/first-D.jpg) |
| [稲華の収穫結果](../../patterns/f-colors/images/rich.jpg) | [A2](../../patterns/f-colors/images/rich-A.jpg) | [B2](../../patterns/f-colors/images/rich-B.jpg) | [C2](../../patterns/f-colors/images/rich-C.jpg) | [D2](../../patterns/f-colors/images/rich-D.jpg) |
| [因子の継承元](../../patterns/f-colors/images/tree.jpg) | [A3](../../patterns/f-colors/images/tree-A.jpg) | [B3](../../patterns/f-colors/images/tree-B.jpg) | [C3](../../patterns/f-colors/images/tree-C.jpg) | [D3](../../patterns/f-colors/images/tree-D.jpg) |

## 固定したもの

- 収穫二枚の原案は[第58回の折衷版](../58-mac/README.md)。ヨリの計器と印を使い、香りを選択したアドバンス表示。山霞は第2世代、甘み79.5、香り62.0。稲華は初恋の第12世代「初霜」、甘み50.0、香り77.1。判定やバッジの数も固定。第65回の通し見本に未登場の将来の要素を含む。
- 継承元は[仕上げ台帳](../../finish/ORDERS.md)の41「継承元の内訳」。山霞由来の甘み＋①を起点に、月の宴の発現度0％と伝達率92％を同時に読める。元の独立した例を使う。三枚は一つの保存データの続きにはしていない。
- F案の三分割、文言、目盛りと輪郭、穂の形と粒の位置、通常の84粒、稲華の109粒とそのうち黄金色の93粒、特別な長短二枚の葉を維持。田の曲がり、水路、家、山は全案共通。空の時刻、星や鳥、紙目、稜線の金なども配色に含めたので、色相だけを切り分ける実験ではない。

## 適用した理論と手法

| 案と問い | 適用したこと | 控えたこと・判断を変える条件 |
| --- | --- | --- |
| A　どこまで紙に寄せられる？ | [制限パレットと色のランプ](../../../graphics/methods/design/ramp.md)と[色の配分](../../theories/heuristics/palette.md)。生成りの面を広く、数値と現在地を藍、選択行と主要操作を朱に。稲は墨茶の輪郭、山は灰青。 | 60・30・10は面積の目安。全域を茶で揃えず、藍の実線が標準値の破線から離れて読めるかを見る。朱を警告と読むなら使い分けを見直す。 |
| B　稲から数字へ目が移る？ | [背景と計測面の分離](../../methods/design/layers.md)、[空気遠近法](../../../graphics/theories/principles/aerial.md)。空と遠山は明るく、葉と手前の田は濃く。青緑の計器は不透明にして、今回値の青磁と選択行の琥珀を分ける。 | 山霞の籾が稲華の金と似すぎないよう初稿の黄を少し引いた。まだ区別が穂の量や印頼みなら、粒の光沢を見直す。 |
| C　月明かりで一粒を見失わない？ | [明度のグループ化](../../../graphics/theories/principles/values.md)と[薄暮の色温度](../../../graphics/methods/design/twilight.md)を夜の一景に応用。紺の上で山霞は月白、稲華は金を残す。数値と継承線は淡い金、選択は水色。 | 星は空だけ。文字に発光を乗せない。月や現在地の白い札に毎回視線が吸われるなら明暗差を狭める。 |
| D　絵と計器に同じ金を使ったら？ | [日本画の線描・留白](../../../graphics/methods/design/nihonga.md)と[稲穂の描き分け](../../../graphics/methods/design/rice-painting.md)。群青の山の端と計器の縁に細い金、葉と今回値に緑青、陽と確定側の操作に朱。 | すべての行を金で囲まない。印、特殊配合の四つの紋、計器の縁が競うなら、まず装飾の金を減らす。 |

共通で[意味色の固定](../../theories/considerations/semantic-colors.md)と[明暗の対比](../../theories/considerations/color-contrast.md)を使った。案内の中では一つの案ごとに、今回の値と継いだ線を同色にする。プラスとマイナスに良し悪しを割り当てない。白黒でも点と輪、符号、実線と破線、選択行の左端を手掛かりにする。

## 見る順番とこまちの所感

まず一覧で目に留まった一枚を聞く。次に一案を縦に辿って、山霞の香りの差、稲華の特別な二枚の葉、月の宴を通る継承線を探す。白黒にもして、色が消えて困るところを記す。最後に、来年も手帳を開きたい色と、長く数値を読みたい色が同じだったかを聞く。初見の人の結果はまだない。

私の推しは **B**。山霞を見てから一度真ん中の数値を読んで、また稲の方に目が戻った。右の索引までずっと明るいのも好き。ただ、稲華の一枚だけ選ぶなら **C**。黄金色にならなかった十六粒が月明かりで見える。あの十六粒、残してよかったなぁ。笑

## 確認記録

- [役割ごとの色](../../patterns/f-colors/colors.js)・[背景](../../patterns/f-colors/landscape.js)・[画面への配色](../../patterns/f-colors/proof.css)を分離。元のワイヤーを開いて撮影時だけ適用。各場面の四案で文字列、籾の座標、レーダーの多角形、継承線、主要部品の位置と寸法を照合した。
- [明暗差のテスト](../../patterns/f-colors/palette.test.cjs)は紙と本文、補助文字、操作と文字、計器と今回値など各案11組。代表色同士の相対輝度比の最小値は A 6.66、B 5.31、C 6.56、D 6.02。紙目やグラデーションを含む全画素、色覚特性別の見え方、長時間の疲れは未検証。
- オフラインのChromiumで原寸12枚と一覧4枚を確認。比較ページの画面・配色切替、矢印、Esc、白黒表示と幅390・850・1200・1440pxでの横はみ出しを点検。
- 閲覧には同じフォルダのHTML、CSS、JSと画像だけを使う。再出力は日本語フォントとPuppeteerがある環境で `experiments/design/patterns/f-colors` から [`node render.cjs`](../../patterns/f-colors/render.cjs)。出力後は `node --test palette.test.cjs` で16ファイルと明暗差を確認できる。
