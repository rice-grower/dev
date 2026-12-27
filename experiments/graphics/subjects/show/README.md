# 興行と録画

[成果物の一覧](../README.md) · [グラフィックの実験室](../../README.md) · [花火の比較案](../../patterns/hanabi.md)

## 同じ大会を別の空で開くために何を残すか

演目、位置、時刻、音、描画設定と版は再演の材料。その晩の景色と任意のマイク音は録画に残す。

| 困りごと | 参照先 |
| --- | --- |
| 花を待つ時間のどこから期待が生まれるか | [溜めと解放](../../theories/principles/suspense.md) |
| 開演40秒の帽子のためにどれだけ空を空けるか | [フレーミングとペーシング](../../theories/heuristics/rhythm.md) |
| 最後の星が消えてから何を残すか | [ネガティブタイムと静寂](../../theories/principles/silence.md) |
| 一瞬止めると重く見えるか、引っ掛かって見えるか | [ヒットストップとスローモーション](../../methods/design/time-scale.md) |
| 最後の一発まで音の間隔が保たれるか | [マスタークロック、PTSと音声サンプル](../../methods/patterns/clock.md) |
| 録画を押した途端に一発が引っ掛からないか | [非同期リードバックとリングバッファ](../../methods/implementation/readback.md) |
| 落ちた一コマで終幕が早まらないか | [VFRとCFRの変換](../../methods/implementation/cadence.md) |
| 手元の青と贈った動画の青が同じに見えるか | [GOP・レート制御と色空間](../../methods/implementation/encode.md) |

## 花火での試し方

同じ進行を仮想の空と現地の画面で再生し、主役の時刻を照合する。次に動画を開き、操作表示の混入、現地音の有無、終幕の光と音を別に確認する。
