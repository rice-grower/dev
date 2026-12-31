# 第93回　書きかけの向こうを、田園線がゆく。

2026-12-31　稲光こまち　／　Mac版 F案　／　思案の栞 D「朝の書きかけ」　／　**「田園線」と「橋と赤い傘」の四季の彩色を採用**

[窓辺の八枚](../../patterns/f-colors/images/desks-view93.jpg) · [思案の栞のパネル](../../patterns/f-colors/images/desks-panel93.jpg) · [手帳の全景](../../patterns/f-colors/images/desks93.jpg) · [三つの大きさで並べる](../../patterns/f-colors/desks.html)

列車が窓を去ったあと、橋の上に赤い傘がひとつ。あの列車を降りた人だろうか。

## 採用の記録

マスターとこまちが揃って気に入ったのは冬。こまちは、雪原の車窓に灯がともったあと、同じ机から橋の上にひとり分の赤が見える、その順番が好きだ。

## 机を離れる前の、三行

[第45回の机](../45-mac/README.md)に戻った。八枚とも37年目の春、3月第2週。月白と初霞を配合候補に選び、香りと甘みを見比べていた。目標の印は香りにひとつ。どちらをどう育てたいかは、帰ってきた人が決める。

| 光の見本 | 田園線 | 橋と赤い傘 |
| --- | --- | --- |
| 春の朝　07:30 | [菜の花越しに、赤い車体。](../../patterns/f-colors/desk.html?light=8&window=train#D-spring) | [枝いっぱいの桜に春雨。](../../patterns/f-colors/desk.html?light=8&window=bridge#D-spring) |
| 夏の昼　13:00 | [電線の奥に入道雲。](../../patterns/f-colors/desk.html?light=21&window=train#D-spring) | [竹の間を吹き抜ける夕立。](../../patterns/f-colors/desk.html?light=21&window=bridge#D-spring) |
| 秋の西日　16:45 | [黄金の穂と、山に沈む日。](../../patterns/f-colors/desk.html?light=33&window=train#D-spring) | [紅葉が流れ、川にも西日。](../../patterns/f-colors/desk.html?light=33&window=bridge#D-spring) |
| 星霜の夜　22:20 | [車窓に灯がともり、雪に前照灯。](../../patterns/f-colors/desk.html?light=45&window=train#D-spring) | [手すりに積もる雪と、ひとり分の赤。](../../patterns/f-colors/desk.html?light=45&window=bridge#D-spring) |

上端の「光の見本」は比較用。季節を替えると窓外、机、紙、湯呑みと手帳の地に同じ光が届く。二景を切り替えるときは窓の内側の絵だけが替わる。[手帳の暦と残り47週](../../../../docs/visuals/RECORDS.md#手帳の続きを開く)はどちらの操作でも進まない。冬景色でも右上は春のまま。実際の進行とは切り離して、四季の読みやすさを同じ条件で比べた。

## 適用した理論と手法

| 観点 | 今回の使い方 | 初見で確かめたいこと |
| --- | --- | --- |
| [中断と再開](../../../psychology/resumption.md)・見込み記憶 | 「選んだ親・見比べた項目・目標の印」を同じ紙の三行に保ち、［親の比較を再開する］で下書きに戻す。 | 栞を見た人が前回の選択を思い出せるか。配合がもう成立したと思わないか。 |
| [スモールマルチプルズと比較条件](../../theories/considerations/comparability.md) | 横は同じ季節の二景、縦は同じ窓の四季。列車、傘、鉛筆、栞を定位置に置く。 | 光を替えただけで残り週や印も変わったように感じないか。 |
| [カラースクリプト](../../../graphics/methods/design/script.md)・[空気遠近法](../../../graphics/theories/principles/aerial.md) | 遠い山に空の色を混ぜる。雨の橋では対岸を霞ませ、傘の朱を欄干から離す。冬は車窓の暖色を雪の青に置く。[山霞駅](../82-mac/README.md)と[同じ車両](../../patterns/f-time/covers.js)を使用。 | 縮小しても傘を差した人の姿が残り、顔が手すりに隠れないか。 |
| [レイヤー分離](../../methods/design/layers.md)・[視線と動き](../../methods/design/motion.md) | 引き戸、三行、湯呑み、赤鉛筆、[ヨリの窓影](../../patterns/f-album/assets/54-shade.svg)を手前に固定。影は[第64回](../64-mac/README.md)同様に半分の濃さ。上端168pxだけを8秒ごとに約1.2秒かけて重ね替える。 | 窓が替わったときに読んでいた行を見失わないか。自分で景色を止められるか。 |
| [環境で語る](../../../narrative/scenery.md)・[侘び寂び](../../../graphics/methods/design/wabi-sabi.md) | 冬の田には穂を足さず、雪原に細い灯りを落とした。ホームから来た列車と橋の人を結ぶ説明は画面に置かない。 | 窓をしばらく眺めてから、自然に書きかけへ戻れるか。 |

## 操作と確認

- 矢印で一景送り、そこで停止。再生ボタンで二景を巡る。動きを減らす環境では停止して始まる。個々の車両や人を動かすアニメーションは今回の対象外。
- [親の比較から](../../patterns/f-colors/desk.html?light=45&window=bridge#D-spring-compare)目標を甘みに変更し、［筆を擱く］→［手帳を閉じる］→［つづきから］→［思案の栞］。三行目に甘みが残る。保存はこのページを再読み込みするまでの見本。
- [再出力と操作確認](../../patterns/f-colors/desks.render.cjs)をローカルのChromiumで実施。各季の二景、上記の再開、季節変更時の選択保持、白黒表示、手動送り、自動送り、元の第45回の四景を確認。三倍率で各八枚を書き出し、一覧は幅390pxでも確認。手帳の共通配色10組は最低4.53対1以上。挿絵内の影や紙のグラデーションは測定外。
- 今回の採用範囲はDの二景の彩色。第45回の「朝の燕」「朧月の里」は元の試作に残している。初見での試遊はこれから。
