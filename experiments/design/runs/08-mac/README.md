# 第8回　甘み50の中に黄金がある

2026-12-27　Mac 版 F 案。初回版は[通常品種因子のみ](../../patterns/f-factors/switch.html#list)。今回は将来の黄金品種因子を含む固定例で、画面をまたいでも同じ一粒を見つけられるか試す。

[一覧から操作](../../patterns/f-factors/switch.html?gold#list) · [四面を一枚で見る](../../patterns/f-factors/images/gold-panels.png) · [継承元へ](../../patterns/f-lineage/index.html?badges&gold#D)

| 画面 | どこを見るか |
| --- | --- |
| [二作比較](../../patterns/f-factors/images/gold-list.png) | 今年の公開因子24個のうち黄金は7個。甘みの行では＋と−の両側に菱形がある。去年の甘みは空欄の代わりに「―」。 |
| [今年の米](../../patterns/f-factors/images/gold-year.png) | 山霞由来の甘み＋は二つ。通常と黄金をまたいで一組として畳める。 |
| [保有因子](../../patterns/f-factors/images/gold-held.png) | 発現度と伝達率を横に並べる。山霞①と②の名前から別々の継承元を開く。 |
| [発現効果 A](../../patterns/f-factors/images/gold-A.png)・[C](../../patterns/f-factors/images/gold-C.png) | 正負とも2.50。黄金分は＋0.90、−1.41。A は棒の先端、C は各入力の下の線に内訳を描く。 |
| [発現結果](../../patterns/f-factors/images/gold-result.png) | 二作とも甘み50。黄金の有無で収穫値の見た目を変えない。 |
| [一縷の血脈](../../patterns/f-lineage/images/gold-origin.png) | [①](../../patterns/f-lineage/index.html?badges&gold&copy=1#D) は秋の雫から、[②](../../patterns/f-lineage/index.html?badges&gold&copy=2#D) は白露から。［因子を選ぶ］で切り替える。 |

## 適用した理論と手法

- [色の意味](../../theories/considerations/semantic-colors.md)と[識別しやすさ](../../theories/considerations/accessibility.md)を合わせた。二作比較では籾と菱形、明細では◇と◆で区分する。正負は列、塗りと斜線で読み、黄金分は数字でも確認できる。
- [移動の連続性](../../methods/design/continuity.md)を保つため、稲の所感、山霞①②の番号、数値を引き継ぐ。[月の宴](../../patterns/f-lineage/images/gold-promotion.png)の収穫は通常、採取した種籾で黄金に昇格。配合理論の手掛かりは継承線の横に残す。
- [数字の桁揃え](../../methods/design/numerals.md)と[情報密度](../../methods/design/density.md)を[公開12項目がすべて上限の例](../../patterns/f-factors/images/gold-dense.png)でも試す。右下から［今年の米］を選べば一個ずつ確認できる。[一項目の10個](../../patterns/f-factors/images/gold-ten.png)は中央に収める。

## 三段階の特別認定との関係

2026-12-27　構想書 `5dd0689` と[マスターの特典表](../../../../docs/development/VARIETIES.md#特別認定の特典表)を照合。◆は黄金品種因子の印。白銀・白輝・稲華のどの親に由来する特典でも黄金の枠は共通なので、公開12項目の上限確認には引き続き120個の例を使える。認定元の格と因子の由来品種は別々に辿る。

この試作は昇格前後を見分けるために、黄金の基準発現効果を一律1.5に固定した。三つの格の効果差は未検証。次に試すときは同じ由来、発現度、伝達率のまま格だけを変え、甘み＋と甘み−の両方で比較する。

## 仮の数値と確認範囲

構想書の第4.1・4.4・4.5節を参照。通常1、黄金1.5とし、同一由来・同一項目・同方向の二個目は効率80％。山霞①は1.5 × 16％ ＝ 0.24、②は1 × 10％ × 80％ ＝ 0.08。②の発現度は今回の例に合わせて第7回の12％から10％に変更。配合理論の倍率、相性、継承抽選や昇格判定は試算に含めない。

全12項目の表示切替と[通常72個・黄金48個の一覧](../../patterns/f-factors/switch.html?gold#max)を確認。継承元へ進めるのは基本例の山霞①②だけ。［保有因子へ］は基本例の甘みを開き直す。

## 試遊で聞きたいこと

1. 今年と去年、来年の甘みを変えたいならどちらを残す？
2. 甘みを抑える黄金因子はどの品種から来た？
3. 山霞①が黄金になったのは、どの一作のどの時点？　その収穫時、甘みにどれだけ現れていた？
