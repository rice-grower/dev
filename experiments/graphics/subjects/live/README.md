# カメラ映像と空間合成

[成果物の一覧](../README.md) · [グラフィックの実験室](../../README.md) · [花火の比較案](../../patterns/hanabi.md)

## 端末を振ったら、花はどこに残るか

背景の明るさを調整した画面固定から始める。方向、空間の一点、手前の遮蔽物は必要に応じて足す。

| 困りごと | 参照先 |
| --- | --- |
| 夜空と天井のどちらでも一発を見つけられるか | [カメラ映像との光学特性の合わせ方](../../methods/design/match.md) |
| 縦持ちから横持ちに替えても同じ星を指せるか | [座標系の規約と回転の合成](../../theories/considerations/coordinates.md) |
| 端末を元の向きに戻すと同じ空に開くか | [センサー融合と方向固定](../../methods/implementation/attitude.md) |
| カメラを振ると花火が泳ぐのはなぜか | [カメラ時刻、予測とフレームの提示間隔](../../methods/implementation/pacing.md) |
| 建物の前を横切った光を隠す必要があるか | [実写の遮蔽と奥行きの整合](../../theories/considerations/occlusion.md) |
| 輪郭の色被りだけを落とせるか | [スピル抑制と境界のフェザリング](../../methods/implementation/feather.md) |
| 一歩横に動いても同じ場所に置く必要があるか | [VIO・SLAMと空間アンカー](../../methods/patterns/anchor.md) |
| 空を見失った数秒をどうつなぐか | [ドリフト検知と再整列](../../methods/patterns/relocalize.md) |

## 花火での試し方

空と天井の両方で画面固定と方向固定を試す。カメラを振ったときに視野から消えることが本人の演出なのか、意図しない追跡断なのかを区別する。
