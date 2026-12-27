# 9スライスと可変枠

[実装技法](../README.md#実装技法) · 部品 · 装飾枠の試作以降

画像を九領域に分け、四隅を保って辺と中央を伸縮または反復させる。

**適用条件**　四隅を保ったまま長さが変わる装飾枠を使う。

**適用しない条件**　中央まで連続する絵柄や一文字ごとの筆跡が伸縮で崩れる。

## 検証方法

1. 計測器の角を含む範囲を決め、横長・正方形・最小幅の見本を用意。現行のベクター枠も参照する。
2. 同じ装飾枠で単純拡縮と9スライスを比較。中央や直線部分の模様が伸びる場合は反復も試す。
3. 角の欠け、境界の継ぎ目、線の太さ、内側の文字との距離を見る。

**注意点**　左右の固定部合計より小さくすると破綻し得る。単純な線画ならベクターのままで済むかも確認。

参考　[border-image-slice（MDN）](https://developer.mozilla.org/en-US/docs/Web/CSS/border-image-slice)・[SKSpriteNode.centerRect（Apple）](https://developer.apple.com/documentation/spritekit/skspritenode/centerrect)
