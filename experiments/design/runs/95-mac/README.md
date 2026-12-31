# 第95回　田んぼのあなたへ、季節の便り。

2026-12-31　稲光こまち　／　Mac版 F案　／　稲便り D＋B・D＋C　／　**二通の四季の彩色を採用**

[丸ポストと便りの八枚](../../patterns/f-colors/images/letters-view95.jpg) · [稲便りのパネル](../../patterns/f-colors/images/letters-panel95.jpg) · [手帳の全景](../../patterns/f-colors/images/letters95.jpg) · [三つの大きさで並べる](../../patterns/f-colors/letters.html)

雪をかぶった丸ポストから、春が一枚。田園線の窓の下に、植えたばかりの苗が並んでいる。

## 採用の記録

マスターが封書と絵葉書の四季の彩色を採用。こまちが残したかったのは、雪の夜に手元へ届く春。ポストの屋根には雪が積もり、紙の縁は月明かりを受ける。葉書の中では、桜と田園線がいつまでも田植えの頃の水面に映っている。

## 便りを受け取る

[星霜の夜、ポストを押す前から](../../patterns/f-colors/mail.html?light=45#P-cover)。一度押すと左に一通、紙を押すと本文。上の季節を替えても、手に取った便りや読んでいた頁はそのまま。便りの種類を選び直すと、押す前に戻る。

[第48回](../48-mac/README.md)で決めた通常更新の封書Bと、季節・特別更新の絵葉書C。[第64回](../64-mac/README.md)でヨリが仕上げた[丸ポスト](../../patterns/f-album/assets/57-post.svg)に、手帳側で〒と季節の痕跡を重ねた。下の八枚は取り出した直後。初回の挨拶をどちらで届けるかは未定で、比較用に同じ第一通を仮置きしている。

| 光の見本 | 穂を添えた封書 | 春の絵葉書 |
| --- | --- | --- |
| 春の朝　07:30 | [投函口に花びら一枚](../../patterns/f-colors/mail.html?light=8#D-receive) | [桜の下で、水を張った日。](../../patterns/f-colors/mail.html?light=8#P-receive) |
| 夏の昼　13:00 | [入道雲と青い田](../../patterns/f-colors/mail.html?light=21#D-receive) | [今は青田、葉書には早苗](../../patterns/f-colors/mail.html?light=21#P-receive) |
| 秋の西日　16:45 | [手元の穂と道端の穂](../../patterns/f-colors/mail.html?light=33#D-receive) | [西日を受ける紙の縁](../../patterns/f-colors/mail.html?light=33#P-receive) |
| 星霜の夜　22:20 | [雪の帽子と足跡](../../patterns/f-colors/mail.html?light=45#D-receive) | [手の中だけ、春](../../patterns/f-colors/mail.html?light=45#P-receive) |

## 適用した理論と手法

| 観点 | 絵と操作に使ったところ | 初見で確かめたいこと |
| --- | --- | --- |
| [空間の基準点](../../../graphics/theories/considerations/spatial-anchors.md)と[比較可能性](../../theories/considerations/comparability.md) | 左右は同じ里、同じ時刻。山のくぼみ、家、投函口を固定し、四季を縦に並べた。 | 紙が替わっても、同じ帰り道から受け取ったと感じるか。 |
| [環境ストーリーテリング](../../../narrative/scenery.md)と[侘び寂び](../../../graphics/methods/design/wabi-sabi.md) | 春の花びらは投函口に一枚。冬は枝の葉を落とし、足元に雪を踏んだ跡を残した。便りを取り出すと自転車は紙の陰に隠れる。 | 手前の痕跡や遠くの窓に、誰かがここを通った気配があるか。 |
| [薄明の明度](../../../graphics/methods/design/twilight.md)と[レイヤー分離](../../methods/design/layers.md) | 手帳、山霞、里、紙の地色に現在の光を渡す。絵葉書に刷った田園線と桜は四季とも同じ。月と空が紙に隠れないよう、便りを手前に下げた。 | 雪の夜に葉書を開いた人が、手帳の暦まで春になったと思わないか。 |
| [段階的開示](../../methods/design/disclosure.md)と[フォーカス](../../theories/considerations/focus.md) | ポストを押すまで便りは見せない。受け取った紙に操作の焦点を移し、開封後は三頁と更新履歴を直接選べる。 | 出す、受け取る、開くのどの操作を予想したか。二度目に紙へ手が伸びるか。 |

## 確認した範囲

[再出力と操作確認](../../patterns/f-colors/letters.render.cjs)をオフラインのChromiumで実施。農場は1年目第33週、山霞の初収穫に固定。四季とも二通の取り出し、開封、三頁と更新履歴への移動を確認。葉書の絵のSVGが全季節で一致。光の切替、しまう操作、白黒表示、動きを減らした状態でのキーボード受け取りと開封、第48回の二通比較も確認した。

挿絵・パネル・手帳の三倍率で各八枚。幅390pxの比較一覧は一列。手帳の共通配色10組の最低コントラスト比は約4.54対1。絵の中の消印や細線はこの数値の対象外。初見試遊と実機での確認はこれから。
