# 表組み数字と桁の安定

[設計手法](../README.md#設計手法) · 書体 · 白黒から

Tabular Figures は数字の送り幅をそろえる機能。本文まで等幅にする必要はない。

## 山霞での試し方

1. 同じ書体・同じ列で、既定の数字と `font-variant-numeric: tabular-nums` を比較。第1稿の表は後者なので、外した案が比較先。
2. 数量1→4、差＋4.5／±0.0／−3.0、桁が増える仮データを順に表示する。小数点、単位、隣のボタンの座標を比べる。
3. 符号の読み違いと単位の横ずれを記録。列幅を予約する実験は別に行う。

**注意点**　書体が未対応なら変化しない。符号や小数点、全角文字、桁数の違いまで自動では揃わない。

参考　[font-variant-numeric（MDN）](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric)
