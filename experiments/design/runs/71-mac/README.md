# 第71回　穂から離れても、山霞。

2026-12-30　Mac 版 ／ [比較案10](../../../graphics/subjects/grain/README.md#trial-10) ／ 山霞・第2世代・通常 ／ **D案採用・既存ワイヤーに反映済み**

[三場面 × 四案を一枚で見る](../../patterns/f-husk/images/sheet.png)　·　[拡大して見比べる](../../patterns/f-husk/index.html)　·　[線画に戻す](../../patterns/f-husk/images/ink.png)

## 採用　Dの張りと合わせ目を一粒に残す

2026-12-30　マスターがD案を採用。穂にあった粒を拡大し、朱の丸に収めても、胴の丸みと片側に寄せた縁から同じ一粒を追えるようにする。第71回の比較表はA〜Dのまま残した。

| 場面 | 反映したこと |
| --- | --- |
| [第1稿の三画面](../../../../docs/visuals/mac-01/overview.png)・[四つの格](../../patterns/f-leaf/images/grades-E.jpg) | [共通の作図](../../patterns/f-husk/grain.js)を使用。通常84粒、白銀101粒、白輝105粒、稲華109粒。金の粒は順に0・66・89・93、稲華の緑は二葉。第68回の葉幅も維持。 |
| [収穫の表紙](../../patterns/f-harvest/images/cover-first.png)・[種籾帳](../../patterns/f-handful/images/adopt70.jpg)・[系譜](../../patterns/f-archive/images/cover-switch.png) | 収穫の標本は同じ一粒を横に寝かせる。第70回の手帳では一粒の線画に反映。ひと握りの40粒、背景の田、炊いたご飯、因子を示す記号はそれぞれの絵を残す。 |
| [採取確認](../../patterns/f-album/images/22.jpg)・[保存後](../../patterns/f-album/images/23.jpg)・[翌春までの通し見本](../../patterns/f-year/index.html) | 小さな印は内側の稜を二本に絞り、朱の丸は保存に成功したときだけ。同じ粒を見せても、まだ選び直せるかどうかは元の操作に従う。 |

[仕上げ帖](../../patterns/f-album/index.html)、[配色の三画面](../../patterns/f-colors/images/grid.jpg)、[外観設定](../../patterns/f-settings/images/pairs67.jpg)、[画面遷移図](../../flow/map.png)の関連する見本を再出力。過去の比較時点の静止画には旧案も残る。現在の操作見本を基準にする。

[反映の検査](../../patterns/f-husk/wires.test.cjs)で各入口の読み込み順、穂・拡大標本・小さな印の輪郭と線を比較表のDに照合した。第71回の比較画像17点は採用前後で一致。初見の人に一粒の向きと印象を聞くのは試遊会で。

## 枝に付いていたのは、どっちの端？

[前回の種籾帳](../70-mac/README.md)で、ひと握りの下に一粒の線画を残した。今度はその一粒を、穂から外すところまで巻き戻す。山霞の第6枝のいちばん先に、小さな輪をかけた。穂先では芒が下。手帳に置くと芒は右上を向く。裏返さずに持ち替えたつもりで、付け根と殻の縁を目で追ってみる。

| 場面ごとの四案 | A　今の一粒 | B　胴の張り | C　殻の合わせ目 | D　張りと合わせ目 |
| --- | --- | --- | --- | --- |
| [穂先の籾](../../patterns/f-husk/images/ear.png) | [Aの枝](../../patterns/f-husk/images/ear-A.png) | [Bの枝](../../patterns/f-husk/images/ear-B.png) | [Cの枝](../../patterns/f-husk/images/ear-C.png) | [Dの枝](../../patterns/f-husk/images/ear-D.png) |
| [拡大標本](../../patterns/f-husk/images/study.png) | [Aの標本](../../patterns/f-husk/images/study-A.png) | [Bの標本](../../patterns/f-husk/images/study-B.png) | [Cの標本](../../patterns/f-husk/images/study-C.png) | [Dの標本](../../patterns/f-husk/images/study-D.png) |
| [採取の丸](../../patterns/f-husk/images/saved.png) | [Aの印](../../patterns/f-husk/images/saved-A.png) | [Bの印](../../patterns/f-husk/images/saved-B.png) | [Cの印](../../patterns/f-husk/images/saved-C.png) | [Dの印](../../patterns/f-husk/images/saved-D.png) |

同じ一作から採ったと仮定した作画見本。導入した親と今年の子を同じ粒として扱わない。下段はすべて保存成功後。朱の丸は四案共通で、比較用の虫眼鏡も採取の操作には加えない。

## 適用した理論と手法

| 手掛かり | 今回の使い方 | 見比べるところ |
| --- | --- | --- |
| [スモール・マルチプルズと視覚変数](../../../visualization/exploration.md) | 輪郭と殻の線をそれぞれ二通りにし、組み合わせを四列に固定。各行で長さ、向き、芒、光、背景、倍率を揃えた。 | AとB、CとDで張りだけを見る。AとC、BとDで線の効果を見る。案名を伏せても同じ列を縦に辿れる。 |
| [長さ・幅・厚み](../../../graphics/theories/principles/grain-shape.md)と[種籾の充実](../../../graphics/theories/principles/grain-seed.md) | B・Dは付け根と先端を動かさず、胴の両脇を少し長く張らせた。 | 横幅で厚みを想像できるか。実測の厚み、食味や発芽率、品種の格は表さない。 |
| [籾殻の合わせ目と芒](../../../graphics/theories/principles/grain-husk.md) | C・Dは外穎と内穎の境を片側に寄せ、縁に細い光を添えた。枝で左にある縁が、標本では右に回る。 | 色を抜いたときも、付け根と芒から向きを追えるか。筋の本数は見える面に合わせて省略した。 |
| [輪郭の強弱](../../../graphics/methods/design/edges.md)と[質感](../../../graphics/methods/design/material.md) | 拡大したC・Dは合わせ目より内側の稜を細くした。朱の丸では稜を二本に絞り、細い照りと斜線を省いた。 | いちばん小さな一粒で縞が先に目に入らないか。拡大時の情報をどこまで残せるか。 |
| [全体から詳細へ](../../../visualization/exploration.md) | 上段の輪に入った籾を同じ角度で3倍に再掲。任意の絵を開いて、左右キーで案、上下で場面を切り替える。Escで一覧へ。 | まず原寸で見てから、差のあった場所だけを拡大する。［案名を見る］で順序を保って答え合わせできる。 |

## こまちの目で

私は **D**。拡大して眺めていたときは、Aの細い線が付け根でぎゅっと集まるところも惜しかった。決め手になったのは下の朱の丸。Dのふくらんだ胴に、端っこから殻を一枚めくれそうな縁が残る。来年まで取っておくなら、私はこれを選びたい。

もう一度確かめたいのは、穂に付いたままのBとD。虫眼鏡を隠しても違いが残るだろうか。初見の人にはまず枝に付いていた端を、次に手元に残したい一粒を聞く。

## 作画と確認

- [共通原図](../../patterns/base.js)の `hull` と `seed()`、保存済みの `mark(true)` を[比較用の作図](../../patterns/f-husk/draw.js)で読み込む。Aは現行の輪郭・線を保ち、四案とも同じ蜜色を重ねた。穂先の切り取りでは葉と稈を外し、隣の籾に引き出し線を重ねないようにした。
- [操作](../../patterns/f-husk/folio.js)と[検査・出力](../../patterns/f-husk/render.cjs)を分離。Puppeteer と日本語フォントがある環境で、比較用フォルダから `node render.cjs`。ブラウザの外部通信を切って全景・線画・各行・個別12枚を出力した。
- 84粒の配置と拡大窓、輪郭と線の組み合わせ、案名の開閉、矢印移動、Esc、幅320〜1512pxの7条件での横あふれを Chromium で確認。比較時は既存の原図を維持し、採用後に上記の範囲に反映した。
