# 第68回　穂はお辞儀。葉はどうする？

2026-12-30　稲光こまち　／　Mac 版　／　[グラフィック比較案09](../../../graphics/subjects/rice/README.md#trial-09)　／　**E案採用**

**[山霞の四案を並べる](../../patterns/f-leaf/images/normal.jpg)**　·　[手帳で見比べる](../../patterns/f-leaf/index.html)　·　[案名を伏せて白黒で試す](../../patterns/f-leaf/index.html#blind)　·　[通常と特別認定の全16株](../../patterns/f-leaf/images/all.jpg)

## 採用　E案を四つの格の基準にする

2026-12-30　マスターがE案を採用。[通常・白銀・白輝・稲華](../../patterns/f-leaf/index.html#grades-E)に共通する右奥の長い葉は、Bの立ち方で幅をBとDの中間にする。格ごとの籾の量と色、茎の反り、穂の垂れ、稲華の長短二枚の特別な緑は維持する。

こまちの所感。山霞の葉先が空へ抜ける感じを残しながら、葉の中ほどに張りが出た。稲華でも、重い穂を支える茎の線を追える。A〜Dは比較用に残す。

## 既存ワイヤーへの反映

2026-12-30　右奥の長い葉を[一つの作図](../../patterns/f-leaf/blade.js)にまとめた。[白黒の第1稿](../../../../docs/visuals/mac-01/index.html)、[共通の稲](../../patterns/base.js)、[通常・白銀・白輝・稲華の四株](../../patterns/f-ranks/density.html?arch&wrap#four)は同じ輪郭と葉脈を使う。稲華だけは照りも一緒に曲げる。穂・茎・短い葉の作図や、背景に群生する別の稲はそのまま。

- [第一便](../../patterns/f-finish/index.html)の3景と[第三〜六便](../../patterns/f-album/index.html#19)の28景で、原案・配置・仕上げの三段階を同じ葉に揃えた。58景中、残る27景にはこの株が登場しない。
- [計測面の三版](../../patterns/f-instrument/index.html)、[一年の通し見本](../../patterns/f-year/index.html)、[画面遷移図](../../flow/index.html)の該当する挿絵・プレビューを更新。[山霞](../../patterns/f-colors/images/first.jpg)・[稲華](../../patterns/f-colors/images/rich.jpg)・[継承元](../../patterns/f-colors/images/tree.jpg)の各四色と、[外観設定の16通り](../../patterns/f-settings/images/pairs67.jpg)にも反映した。
- 採用までの経緯を読み返せるように、第53回までを並べた[選定時の一覧](../../selection/README.md)、各実験の過去の比較画像、今回のA〜Dは当時のまま。操作見本を開くとEの葉が見られる。

[作図の検査](../../patterns/f-leaf/wires.test.cjs)はリポジトリ直下で `node --test experiments/design/patterns/f-leaf/wires.test.cjs`（Puppeteer使用）。各入口の読み込み順、四株の輪郭・葉脈・照りと粒数、山霞の初期色Bと採用画の一致を調べる。オフラインのChromiumで画面遷移図の全53地点と操作見本の読み込みも確認した。

## 追加比較　BとDの中間のE案

[山霞のB・E・D](../../patterns/f-leaf/images/width.jpg) · [Eの収穫画面](../../patterns/f-leaf/images/book-E.jpg) · [Eの通常・白銀・白輝・稲華](../../patterns/f-leaf/images/grades-E.jpg) · [格ごとに葉幅を比べる](../../patterns/f-leaf/index.html#width)

マスターの希望で、[止葉の幅と姿勢](../../../graphics/theories/principles/rice-flag.md)のうち幅だけをもう一段比較。立ち方、中心線と葉先はB・Dと同じ。付け根から葉先まで各位置でBとDの幅を平均した。中央での広がりはBを基準にEが＋28％、Dが＋56％。最大水平幅は作図座標で順に31.08、39.49、48.03。格ごとの籾、茎の反り、稲華の二枚の緑を維持。元の四案と白黒の比較も残した。

## 一枚だけ変える

穂の重さは[第9回](../09-mac/README.md)で描いた。マスターの「俺たちは元気な稲の姿を知っていたのか？」を受けて、今回は同じ穂を支える側を見る。右上に伸びる一枚に張りが出ると、頭を垂れた穂まで重く見えるだろうか。

原図は[第66回当時の山霞](../../patterns/f-leaf/images/book-A.jpg)。四案とも[初期色のB「田園と科学」](../67-mac/README.md)で、葉の案名と配色の記号は独立。左の挿絵は364 × 668 px、収穫結果は1200 × 800 px。第2世代の名前、所感、太陽、鳥、山、計器を固定。84粒の位置と向き、茎の反り、ほかの葉も固定した。

| 葉の案・収穫結果を開く | 変えたところ | 適用した理論と手法 | どこを見るか |
| --- | --- | --- | --- |
| [A　原案](../../patterns/f-leaf/images/book-A.jpg) | 変更なし | [稈と葉鞘の支え](../../../graphics/theories/principles/rice-culm.md)を踏まえ、基準の軸を辿る | 稈と葉を分けて追えるか。元の線で十分なら残す |
| [B　葉を起こす](../../patterns/f-leaf/images/book-B.jpg) | 幅を保ち、上方で葉先が空を向くようにする | [止葉の姿勢](../../../graphics/theories/principles/rice-flag.md)と[姿勢を貫く線](../../../graphics/methods/design/gesture.md) | Aと比べて穂と葉が上下に引き合うか。棒のように硬ければ角度を戻す |
| [C　幅を広げる](../../patterns/f-leaf/images/book-C.jpg) | 中心線を保ち、葉の中ほどを広げる | [シルエット](../../../graphics/theories/principles/shape.md)と[明度のまとまり](../../../graphics/theories/principles/values.md) | Aと比べて葉に量感が出るか。ひとかたまりになって稈が消えないか |
| [D　両方](../../patterns/f-leaf/images/book-D.jpg) | Bの姿勢にCの幅を適用 | [重なりと輪郭](../../../graphics/methods/design/edges.md)を確認する二要因の比較 | Bとの差は幅、Cとの差は姿勢。葉が先に目に入りすぎて実りが霞まないか |

止葉の観察から姿勢と幅を分けて借りた。絵では付け根まで見えないため、この葉を止葉とは断定していない。葉の厚み、病気や栄養状態、収量の判定は対象外。幅を変えても葉脈の本数や色、照りは加えない。

## 特別演出のベース

マスターの希望で、比較案09の当初計画を広げた。四案とも、同じ山霞の画角で通常・白銀・白輝・稲華を描いた。三つの格は作画用の仮例。山霞の初収穫で認定が成立したという意味は持たせない。

| 格ごとの四案 | 籾 | うち演出用の黄金色 | 残したもの |
| --- | ---: | ---: | --- |
| [通常](../../patterns/f-leaf/index.html#normal) | 84 | 0 | 元の籾の自然な実り色 |
| [白銀](../../patterns/f-leaf/index.html#normal-1) | 101 | 66 | 約65％のまばらな金、反り始める稈 |
| [白輝](../../patterns/f-leaf/index.html#normal-2) | 105 | 89 | 約85％の金、白銀より深い垂れ |
| [稲華](../../patterns/f-leaf/index.html#normal-3) | 109 | 93 | 約85％の金、最も深い垂れと反り、右奥の長い葉と手前の短い葉の特別な緑 |

同じ葉で四つの格を並べた画像　[原案A](../../patterns/f-leaf/images/grades.jpg) · [姿勢B](../../patterns/f-leaf/images/grades-B.jpg) · [幅C](../../patterns/f-leaf/images/grades-C.jpg) · [両方D](../../patterns/f-leaf/images/grades-D.jpg)

[第9回の作図](../../patterns/f-ranks/ranks.js)から四つの格を呼び出し、長い葉の輪郭と葉脈、稲華ではその葉の照りも同じ座標に追従させた。茎を挟んで奥の長い葉、手前の短い葉という順を守る。稲華の緑の二枚は[実際の枯れ上がりの観察](../../../graphics/theories/principles/rice-green.md)で数える葉とは別の演出。

## 見比べ方と所感

1. [白黒](../../patterns/f-leaf/index.html#blind)で順番を入れ替える。まず何に目が行ったか、次にどこに重みを感じたか、どこに張りを感じたかを別々に聞く。番号を控えて［案名を見る］で照合する。
2. 山霞の四案で一枚を押すと手帳全体に戻る。左右キーで切り替えて、太陽と葉先の間、鳥の周り、名前と所感の下の余白を見る。Escで閉じる。
3. [全16株](../../patterns/f-leaf/index.html#all)を縦に辿り、格が変わっても同じ葉に見えるか、稲華の二枚を探せるかを見る。三つの特別演出は挿絵のみを原寸で開く。

**最初の四案でのこまちの推しはB。** 山霞では、穂先が左下を向く一方で、すぐ隣の葉先がするっと空へ抜けた。おかげで同じ84粒がずしっと見える。Cの広がりは穏やか。Dは田んぼで目を引きそうな力強さがある。稲華で見たときに茎と長い葉が交差する辺りまで目で辿りやすいのは、私にはBだった。初見の人の感想はまだ聞いていない。

## 再現と確認

- [葉の作図](../../patterns/f-leaf/blade.js)は原図の左右の縁を高さごとに拾い、中点を結んだ折れ線を基準にした。各区間の長さを保ちながら向きを変え、幅は左右等量に広げる。SVGの作図座標で中心線長は全案613.19、葉先はA・Cの (426, 92) からB・Dの (394.69, 84.82) へ。最大の水平幅はA・Bの31.08からC・Dの48.03へ。実物の寸法ではない。
- [書き出しと検査](../../patterns/f-leaf/render.cjs)は Puppeteer と日本語フォントのある環境で、リポジトリ直下から `node experiments/design/patterns/f-leaf/render.cjs`。第66回の配色処理を共有。各格の四案で右の長い葉以外のSVGが同じこと、籾数・黄金色の粒数・緑の特別な葉の枚数、中心線長と葉先と幅を検査。反映前はA、反映後はEの手帳が第66回の山霞Bとファイル単位で一致した。
- オフラインのChromiumで全16株の切り替えと拡大、白黒と案名の開閉、左右キーとEsc、幅390・820・1200・1568pxでの横はみ出しを確認。実機での試遊はこれから。
