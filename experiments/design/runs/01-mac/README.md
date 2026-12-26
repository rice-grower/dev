# 第1回　山霞の三画面で方向性を探す

2026-12-26　こまち作成。マスターの第一印象は「BかCかな」。採用案は未決。

[四案の一覧](../../patterns/images/overview.png) · [操作見本](../../patterns/index.html) · [組み合わせと狙い](../../patterns/README.md)

## 揃えたことと変えたこと

起点は `ef1f71c` の [Mac 第1稿](../../../../docs/visuals/mac-01/index.html)。山霞の第2世代、1年目第33週、収量35、上限4単位、期限は2年目4月第4週の終了まで。収穫結果は品種標準との比較、採取確認は1単位から。同じ固定値と線画を使う。

| 案 | 収穫結果 | 親の記録 | 採取確認 |
| --- | --- | --- | --- |
| 第1稿 | [レーダーと数表](../../../../docs/visuals/mac-01/harvest.png) | [導入時の因子](../../../../docs/visuals/mac-01/parent.png) | [目盛りと残り](../../../../docs/visuals/mac-01/collect.png) |
| A | [品種名と所感](../../patterns/images/a-harvest.png) | [春の種籾](../../patterns/images/a-parent.png) | [一粒の印](../../patterns/images/a-collect.png) |
| B | [共通の横軸](../../patterns/images/b-harvest.png) | [発現度と伝達率](../../patterns/images/b-parent.png) | [二つの数量](../../patterns/images/b-collect.png) |
| C | [比較項目の索引](../../patterns/images/c-harvest.png) | [戻る先](../../patterns/images/c-parent.png) | [選択中の量](../../patterns/images/c-collect.png) |

変えたのは配置、文字の強弱、図の形式、補助文、操作の手掛かり。各案の方針を三画面に通したときの印象と使い勝手を比べる。同じ作り手が先の案を見ながら制作しており、AI に資料を渡す効果の検証は含まない。

## 比較するときのメモ

まず表示順と初見の反応を記す。次に同じ操作を通して、選びたい米について考えた時間と、操作を探した時間を分ける。理論や手法の名前は最後に開く。

| 聞くこと | 第1稿 | A | B | C |
| --- | --- | --- | --- | --- |
| 最初に気になったのはどこ？ | | | | |
| 香りは標準からどう変わった？ | | | | |
| 親から戻って、何を見直した？ | | | | |
| このまま採るといくつ手元に残る？ | | | | |
| もう一度この手帳を開きたい？ | | | | |

## 制作時の確認

Mac の Chrome で四案の表示、比較相手の切替、折り目での復帰、数量の上下限、案を替えたときの選択保持、保留と確定、一度限りの採取を確認。C の現在地表示とパネルのはみ出しを修正した。育種計算、実際の保存、長期の負荷、他端末は対象外。

作例は `patterns/` にまとめた。`base.js` と `base.css` は第1稿から画面部分だけを写した比較用の固定版。`patterns.js` と `patterns.css` に各案の違い、`review.js` と `review.css` に比較操作を置く。PNG は Chrome で `index.html?export=0#A` のように場面番号（0〜2）と案を指定して 1200 × 800 で出力。一覧は `index.html?print` を 3200 × 1792 で出力する。

[第2回](../02-mac/README.md)では B の計測卓と C の画面構成を組み合わせ、索引を左に置く場合と右に置く場合を比べる。
