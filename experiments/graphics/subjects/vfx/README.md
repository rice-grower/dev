# VFX・エフェクト

[成果物の一覧](../README.md) · [グラフィックの実験室](../../README.md) · [比較案](../../patterns/README.md)

## 朱の丸が付いた時点で保存できているか

予兆・結果・残る記録の役割を決め、演出を止めた状態でも確認できるようにする。

| 困りごと | 参照先 |
| --- | --- |
| 何が起きたかを一番短く伝えるには | [予兆・ピーク・余韻の三段階](../../methods/design/phases.md) |
| 動きのどの瞬間に重さを感じるか | [アニメーションの12原則](../../theories/principles/animation.md) |
| 見えた範囲と実際の対象が一致するか | [当たり判定と画面に現れる結果](../../theories/considerations/hit.md) |
| 連続して発生しても最後の結果を読めるか | [発生制御、再利用、表示上限と優先度](../../methods/patterns/emission.md) |
| 霧や飛沫が面と交わるところに線が出ないか | [ソフトパーティクルと深度フェード](../../methods/implementation/depth.md) |
| どの層に処理をかけると文字を守れるか | [シェーダーと描画順](../../methods/implementation/shader.md) |
| 眺めるときと決めるとき、何が先に見えるか | [視線の優先順位と操作の手がかり](../../theories/considerations/priority.md) |

## 花火での試し方

柳の一筋が消える時刻を動かし、次の帽子の輪郭とぶつかる時間を見る。 [比較案を開く](../../patterns/hanabi.md)

| 困りごと | 参照先 |
| --- | --- |
| 煙が流れても帽子の形が読めるか | [力場・ベクトル場とカールノイズ](../../methods/implementation/flow.md) |
| 長い尾を振ったときに伸びすぎないか | [Verlet積分と拘束チェーン](../../methods/implementation/verlet.md) |
| 長い柳の尾が折れたり裏返ったりしないか | [リボンとトレイルメッシュ](../../methods/implementation/trails.md) |
| 動きの線と消え際の尾を別々に読めるか | [移動中のぼけと消え残る光](../../theories/principles/afterglow.md) |

## ライグロでの試し方

[保存成功](../../../design/patterns/f-harvest/images/boundary-D-saved-2.png)と[失敗](../../../design/patterns/f-harvest/images/boundary-D-failed-2.png)の静止画で識別の手掛かりを確認する。動きを足す段階では、消音・演出省略でも判別できるかを別に試す。
