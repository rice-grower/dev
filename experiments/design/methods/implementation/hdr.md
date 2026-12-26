# HDR とトーンマッピング

[実装技法](../README.md#実装技法) · 配色 · 実機・対応環境のみ

風景の明るさの演出と、手帳を読むための基準の白を別々に調整できるか確かめる。

## 山霞での試し方

1. 出力、画面の明るさ、端末、描画順を記録。SDR の明暗二場面で手帳の基準を残す。
2. 対応する環境で同じ場面を HDR 表示し、発光やトーンマッピングの前後どこで UI を合成するかだけ変える。基準白も記録する。
3. 朝露の光で細い目盛りが飛ばないか。暗い田んぼで白いパネルが眩しすぎないか。

**注意点**　通常の PNG から HDR の見え方は決められない。ライグロで HDR を採用するかも未定。

参考　[HDR Output と Paper White の例（Unity URP）](https://docs.unity3d.com/kr/Packages/com.unity.render-pipelines.universal%4015.0/manual/post-processing/hdr-output.html)
