# 第96回　三冊に、幾つもの季節を。

2026-12-31　稲光こまち　／　Mac版 F案　／　星霜の文箱 B・C・D　／　**三つの表紙の四季の彩色を採用**

[三つの表紙の十二枚](../../patterns/f-colors/images/cases-view96.jpg) · [文箱のパネル](../../patterns/f-colors/images/cases-panel96.jpg) · [手帳の全景](../../patterns/f-colors/images/cases96.jpg) · [三つの大きさで並べる](../../patterns/f-colors/cases.html)

藍の上で結んで、山霞駅で列車を待つ。旅先の窓辺で文箱を開こうとしたら、月が二つあった。

## 採用の記録

マスターが藍の風呂敷、旅立ちの鞄、月夜の蒔絵の四季の彩色を採用。「やっぱり冬だなぁ。」とのこと。こまちは、雪明かりの藍から列車の窓の暖かさを経て、旅先の窓と蓋に月が二つ並ぶところが好きだ。第49回で決めた三つの表紙の抽選もそのまま残す。

## 同じ三冊に、四つの光

| 光の見本 | B　藍の風呂敷 | C　旅立ちの鞄 | D　月夜の蒔絵 |
| --- | --- | --- | --- |
| 春の朝　07:30 | [青海波と花びら](../../patterns/f-colors/case.html?light=8#B-cover) | [桜の山霞駅](../../patterns/f-colors/case.html?light=8#C-cover) | [朝の金粉](../../patterns/f-colors/case.html?light=8#D-cover) |
| 夏の昼　13:00 | [青もみじの木漏れ日](../../patterns/f-colors/case.html?light=21#B-cover) | [車窓と入道雲](../../patterns/f-colors/case.html?light=21#C-cover) | [青葉を映す漆](../../patterns/f-colors/case.html?light=21#D-cover) |
| 秋の西日　16:45 | [織り目に西日](../../patterns/f-colors/case.html?light=33#B-cover) | [革に残る旅の跡](../../patterns/f-colors/case.html?light=33#C-cover) | [金の穂と夕日](../../patterns/f-colors/case.html?light=33#D-cover) |
| 星霜の夜　22:20 | [雪明かりの藍](../../patterns/f-colors/case.html?light=45#B-cover) | [列車に灯りが入る](../../patterns/f-colors/case.html?light=45#C-cover) | [窓と蓋に、月が二つ](../../patterns/f-colors/case.html?light=45#D-cover) |

[第49回](../49-mac/README.md)で採用した三つの表紙を比較用に指定できる。［おまかせで開く］はその都度三つから一つを抽選。同じ絵が続くこともある。光の切り替えで再抽選はしない。横に旅のように並べたのは今回の見せ方。実際に三つの画面を順に通る手順は増やさない。

一冊目の我稲庵は125年目、二冊目の我稲庵は2年目、三冊目は夕凪。光を選んでも農場の暦や書き出し日時は動かない。第49回の操作見本を引き継ぎ、今回は表紙を指定し直しても同じ三冊と直前の書き出しを保つ。再読み込みで初期化する。

## 適用した理論と手法

| 観点 | どこに使ったか | 初見で確かめたいこと |
| --- | --- | --- |
| [質感の描き分け](../../../graphics/methods/design/material.md)・[光の設計](../../../graphics/methods/design/light.md) | Bは細い縦横の糸と青海波を広い陰影に重ねた。Cは革の端に擦れと縫い目を残し、四季で同じ傷に光を当てた。Dは漆に窓枠の細い反射を走らせ、金の月と粉の明暗を変えた。 | 白黒で見ても布、革、漆の違いが残るか。金具が押せるボタンに見えないか。 |
| [目印](../../../graphics/methods/design/landmark.md)・[場面をまたぐ一貫性](../../theories/considerations/consistency.md) | [第64回](../64-mac/README.md)の[ヨリの金具](../../patterns/f-album/assets/58-clasp.svg)を結び目、鞄の留め口、漆箱の組紐に同じ44×40で重ねた。三冊一組の表示と操作の位置を固定。 | 表紙の数と手帳の数を取り違えず、何冊が一度に移るか分かるか。 |
| [風景で語る](../../../narrative/scenery.md)・[薄明と窓明かり](../../../graphics/methods/design/twilight.md) | 風呂敷には足元の季節、鞄には山霞駅の車窓、文箱には窓越しの空。星霜の夜には、変わらず蓋にある月の上にもう一つ月が昇る。 | 最初に気づいた季節の手掛かりは何か。蒔絵の月を時刻表示と読み違えないか。 |
| [スモール・マルチプルズ](../../theories/considerations/comparability.md)・[確定前のプレビュー](../../methods/design/preview.md) | 横に素材、縦に季節を並べる。復元前には絵を退け、三冊の現在と復元後を同じ行に置く。失う名前を注意文に書く。 | 「夕凪を残したい」とだけ伝え、旧版の確認で三冊目が空き枠になることに気づいて取り消せるか。 |

## 確認した範囲

[撮影と操作の確認](../../patterns/f-colors/cases.render.cjs)はオフラインのChromiumで実施。十二場面で旧版を選び、取り消しに焦点があること、Escで元の候補に戻れることを確認。見本の三冊を書き出し、表紙と光を替え、旧版を復元して夕凪が空き枠になり、今回の書き出しに戻すと夕凪が戻るところまで確認した。

三倍率で各十二枚。幅390pxの比較一覧は一列。白黒切替と元の四案の表示を確認。手帳の共通配色10組の最低コントラスト比は約4.54対1。絵の中の細線や金粉はこの測定に含まない。実ファイルの読み書きは行わない試作。初見試遊はこれから。
