# 背景・環境

[成果物の一覧](../README.md) · [グラフィックの実験室](../../README.md) · [比較案](../../patterns/README.md)

## 田の向こうに同じ山が見えるか

季節をまたいでも同じ土地だと分かる遠景と、時間の経過を感じる近景を分ける。

| 困りごと | 参照先 |
| --- | --- |
| 季節が過ぎたあとに何を残すか | [侘び寂びと時間の痕跡](../../methods/design/wabi-sabi.md) |
| 画面が切り替わっても同じ場所だと分かるか | [ランドマークと画面内の方角](../../methods/design/landmark.md) |
| 色を抜いても主役を見つけられるか | [バリューと明度のグループ化](../../theories/principles/values.md) |
| 何年過ぎても同じ畦に見えるか | [成長・風化・生態に沿った配置](../../methods/patterns/growth.md) |
| 同じ田んぼに一年が流れたと伝わるか | [カラースクリプト](../../methods/design/script.md) |
| 同じ株の列が複製に見えるのはどこか | [反復回避とデカール](../../methods/design/breaks.md) |
| 田面に細波を足しても大きな流れが残るか | [フラクタルとノイズの階層](../../methods/implementation/noise.md) |
| 同じ素材で別の蔵を作れるか | [トリムシートとモジュラーキット](../../methods/patterns/kit.md) |
| 見えない絵にどれだけ時間を使っているか | [カリング、遮蔽とオーバードロー](../../methods/implementation/culling.md) |
| 遠ざかる田んぼで何を省いてよいか | [LODとカスケードシャドウ](../../methods/implementation/lod.md) |

## 風景を描く八つの入口

2026-12-28　マスターが集めた八領域を27項目に整理した。表紙を一枚描くときは、今の絵で困ったことから一つ選ぶ。動きや立体描画の手法は必要になったときの候補。

| 領域 | 適用条件・見送る条件・検証方法 |
| --- | --- |
| 遠近法 | [空気遠近法と霞](../../theories/principles/aerial.md) · [線遠近法と消失点](../../theories/principles/linear.md) · [色彩遠近法と焦点](../../theories/heuristics/chromatic.md) |
| 山岳と植生 | [稜線・尾根・谷筋](../../methods/design/ridges.md) · [幹の骨格と葉群](../../methods/design/canopy.md) · [草原の群れと風場](../../methods/implementation/meadow.md) · [林縁の密度と林床の光](../../methods/design/woodland.md) |
| 空・雲・薄明 | [大気散乱と低い太陽](../../theories/principles/scattering.md) · [雲の高さと地上の影](../../methods/design/cloud.md) · [明け方と夕暮れの色の移り変わり](../../methods/design/twilight.md) |
| 水面・反射・波紋 | [フレネル反射と水底](../../theories/principles/fresnel.md) · [うねりと細波の重ね方](../../methods/implementation/waves.md) · [水面に映す範囲と反射方式](../../methods/patterns/reflection.md) · [雨粒の波紋と減衰](../../methods/implementation/ripple.md) |
| 四季・天候・時間帯 | [季節・天候・時刻の分離](../../methods/patterns/environment.md) · [雪・濡れ・枯れを重ねるマスク](../../methods/implementation/cover-mask.md) · [生物季節と植生の段階](../../theories/principles/phenology.md) |
| 日本画・水彩・風景画 | [日本画の線描・たらし込み・留白](../../methods/design/nihonga.md) · [水彩の濡れた境界と紙の白](../../methods/design/watercolor.md) · [風景画の明度と視線の着地点](../../theories/heuristics/landscape-focus.md) |
| 自然景観の手続き的生成 | [ハイトマップとドメインワーピング](../../methods/implementation/terrain.md) · [気候と地形による植生分布](../../methods/patterns/biome.md) · [流向・流量蓄積と侵食](../../methods/implementation/drainage.md) · [固定する地形と生成する細部](../../methods/patterns/seeded-landscape.md) |
| 異なる視点で同じ場所を描く | [共有する基準点と視点](../../theories/considerations/spatial-anchors.md) · [道の接続と視線の連続性](../../theories/considerations/topology.md) · [視点別の描き込み配分](../../theories/heuristics/view-detail.md) |

## 同じ第一圃場に帰ってこられるか

[秋の刈り跡](../../../design/patterns/f-harvest/covers.html#D-rich)と[春の窓辺](../../../design/patterns/f-ledger/index.html?covers#D)は既存の作例。今は視点、季節、光が一緒に替わる。共通の平面図で照合した記録はまだない。

1. **場所**　まず山の切れ目、家、畦の角を仮の平面図に落とす。春のまま窓辺から畦へ視点だけを移し、どの家が見えてどこが隠れるかを比べる。
2. **時間**　次に窓辺に戻り、同じ時刻・天候で春と秋を並べる。場所の目印は残し、水面と刈り株を替える。[景色と痕跡](../../../narrative/scenery.md)を手掛かりに、どんな作業の前後に見えたか聞く。
3. **操作**　同じ春の表紙で水面の反射だけを足す。選択中の袋、御贔屓のしおり、今週末の期限が読みにくくなるなら反射を弱める。元の絵も残し、[実験記録](../../TEMPLATE.md)に結果を書く。

以上は未実施の比較案。目印の位置、画材、ゲーム内の天候や作期はここでは決めない。

## ライグロでの試し方

夏と秋の二枚を同じ構図で作る。まず山の切れ目だけを隠し、同じ場所だと分かるか聞く。次に田面だけを変え、反復が気になる場所を印してもらう。
