# グラフィックの実験室

[実験の入口](../README.md) · [理論と判断の目安](theories/README.md) · [手法](methods/README.md) · [成果物](subjects/README.md) · [比較案](patterns/README.md) · [実験記録](runs/README.md) · [記録のひな型](TEMPLATE.md)

2026-12-28　制作の8領域、花火の7領域に、[自然景観の8領域](subjects/environment/README.md)を加えた。

2026-12-29　[稲の一株と田んぼの五項目](subjects/rice/README.md)を加え、全102項目に適用条件・適用しない条件・検証方法を置く。一つの絵に全部使う必要はない。

2026-12-30　[元気な稲を描くための七項目](subjects/rice/README.md#vigor)を追加。全109項目。手帳で見る一穂と、畦から見る一面の違いも扱う。

2026-12-30　[来年に残す一粒、今夜の一膳](subjects/grain/README.md)に八項目を追加。全117項目。種籾の充実、玄米と精白米の姿、炊いたご飯の艶と粒立ちを扱う。

2026-12-31　[侘び寂びを試すとき、何を残すか](methods/design/wabi-sabi.md)を追加。全118項目。制作指示、挿絵、操作の読みやすさを[同じ三枚の冬](../design/patterns/f-colors/winter83.html)で見直せる。

2026-12-31　[侘び寂びの入口](methods/design/wabi-sabi.md)から、[美学の見方](theories/considerations/wabi-sabi.md)、[監修と引き算](methods/patterns/restraint.md)、[イラストの描線](methods/design/weathered-lines.md)、[紙面と操作性](methods/design/quiet-layout.md)へ分けた。全122項目。[第83回の冬は03を採用](../design/runs/83-mac/README.md)。

**同じ109粒の稲華なのに、片方がずしりと重そうに見えるのはなぜだろう。** [茎の反りだけを変えた二株](../design/patterns/f-ranks/images/arch-pair.png)を見ながら、まずは[姿勢を貫く一本の線](methods/design/gesture.md)から試せる。

**開演40秒、あの帽子が夜空に開く。** [花火の比較案](patterns/hanabi.md)では、つばに残す光の点から、その直前に空けておく夜空、録画した一夜の終わりまでを辿る。時刻や高度な合成技術は試作候補。

## 作るものから探す

- [背景・環境](subjects/environment/README.md)　田の向こうに同じ山が見えるか
- [稲の一株と田んぼ](subjects/rice/README.md)　同じ109粒のどこに重さを預けるか
- [米と種籾](subjects/grain/README.md)　穂の一粒、手帳の標本、茶碗のご飯を描き分ける
- [キャラクター](subjects/character/README.md)　稲華を重く、凛と立たせられるか
- [アイテム・プロップ](subjects/props/README.md)　一粒、印、しおりを取り違えないか
- [VFX・エフェクト](subjects/vfx/README.md)　朱の丸が付いた時点で保存できているか
- [全体統合・ライティング](subjects/lighting/README.md)　朝の光で緑の一葉が別の意味に見えないか
- [写真から起こす図案](subjects/diagram/README.md)　つばの傾きだけであの帽子と分かるか
- [カメラ映像と空間合成](subjects/live/README.md)　端末を振ったら、花はどこに残るか
- [興行と録画](subjects/show/README.md)　同じ大会を別の空で開くために何を残すか

共通する準備は[判断の軸を言葉にする](theories/considerations/pillars.md) → [採用例と避けたい例を並べる](methods/patterns/guide.md) → [構図の候補を比べる](theories/heuristics/composition.md)。すでに焦点が定まっていれば、途中からでよい。

## 制作の23領域から探す

### 1　アートディレクション

制作を頼むときは[目的と裁量を決める](../art-direction/00-brief.md)。絵を受け取ったら[作者への講評](../art-direction/03-review.md)と[画面に戻して確かめること](../art-direction/04-integration.md)を参照。

- [ビジュアル・ピラーと採否の基準](theories/considerations/pillars.md)　言葉だけで二案のどちらを残すか決められるか
- [カラースクリプト](methods/design/script.md)　同じ田んぼに一年が流れたと伝わるか
- [ムードボードとスタイルガイド](methods/patterns/guide.md)　別の人が描いた一枚を同じ手帳に綴じられるか
- [視線の優先順位と操作の手がかり](theories/considerations/priority.md)　眺めるときと決めるとき、何が先に見えるか

### 2　絵画・イラスト

- [バリューと明度のグループ化](theories/principles/values.md)　色を抜いても主役を見つけられるか
- [三分割法・黄金比・視線を導く線](theories/heuristics/composition.md)　穂先から品種名へ目が流れるか
- [硬い輪郭・柔らかい輪郭・消える輪郭](methods/design/edges.md)　葉の前後を線の強さで読めるか
- [三点照明と反射光](methods/design/light.md)　背景から分けても同じ場所の光に見えるか
- [ライン・オブ・アクション](methods/design/gesture.md)　一本の線で実りの重さが伝わるか
- [伝統画材の表現技法](methods/design/media.md)　手帳らしい手触りはどこから生まれるか
- [70・20・10の描き込み配分](theories/heuristics/detail.md)　どこで視線を休ませるか

### 3　2Dグラフィック

- [ピクセルパーフェクトとサブピクセル移動](methods/implementation/pixels.md)　止めた鮮明さと動かした滑らかさをどう両立するか
- [制限パレットと色のランプ](methods/design/ramp.md)　同じ緑の中で葉を描き分けられるか
- [9スライスとテクスチャアトラス](methods/implementation/slices.md)　印の縁を保ち、小さな絵をまとめて運べるか
- [シルエットとシェイプ・ランゲージ](theories/principles/shape.md)　色と模様を消しても何に見えるか
- [小サイズの誇張とピクセルの塊](methods/design/clusters.md)　16pxでも籾と葉を見分けられるか
- [質感の描き分け](methods/design/material.md)　同じ茶色でも紙と木と金属に見えるか

### 4　自然物の描画

- [植物形態学と稲の観察](theories/principles/botany.md)　茎はどこから伸び、籾は何につながるか
- [生育段階と稲の輪郭](theories/principles/rice-stages.md)　どこを見れば穂が出る前と出た後を区別できるか
- [分げつと株の開き](theories/principles/rice-tillers.md)　扇をつくる線は茎か、葉か
- [止葉の幅と姿勢](theories/principles/rice-flag.md)　穂を垂らしたまま葉に張りを出せるか
- [稈と葉鞘の支え](theories/principles/rice-culm.md)　穂の重みと株の傾きを描き分けられるか
- [穂の抽出と登熟](theories/principles/rice-heading.md)　手元で黄金の穂が、遠くからは緑に見えるのはなぜか
- [葉色と枯れ上がり](theories/principles/rice-green.md)　実ったときに緑が残るのはどの葉か
- [水田の根と表面の色](theories/principles/rice-roots.md)　洗った根に見える白と赤茶をどう扱うか
- [籾・玄米・精白米の境目](theories/principles/grain-layers.md)　殻や胚芽はどこまで残っているか
- [籾殻の合わせ目と芒](theories/principles/grain-husk.md)　一方向から見える筋はどれか
- [種籾の充実と発芽の見分け方](theories/principles/grain-seed.md)　丸みからどこまで分かるか
- [米粒の長さ・幅・厚み](theories/principles/grain-shape.md)　大きさと細長さをどう比べるか
- [透ける粒と白く見える場所](theories/principles/grain-white.md)　光を動かすとどの白が残るか
- [粒ぞろいと傷の見え方](theories/principles/grain-lot.md)　揃っているのは向きか、粒の大きさか
- [炊いた一粒の艶と張り](theories/principles/grain-gloss.md)　みずみずしさと水っぽさをどう描き分けるか
- [一膳の粒立ちと食味](theories/principles/grain-bowl.md)　茶碗のどこに一粒ずつの境を残すか
- [植物の形態形成と反復単位](theories/principles/phytomer.md)　葉が一枚伸びても、昨日の葉を指せるか
- [穀粒の荷重と穂の弾性変形](theories/principles/panicle-load.md)　同じ粒数でも重さの配分でどれだけ垂れるか
- [フラクタルとノイズの階層](methods/implementation/noise.md)　田面に細波を足しても大きな流れが残るか
- [反復回避とデカール](methods/design/breaks.md)　同じ株の列が複製に見えるのはどこか
- [葉の透過・内部散乱と水の屈折](theories/principles/transmission.md)　逆光の葉は透けて見えるか、発光して見えるか
- [葉の透過光と異方性反射](theories/principles/leaf-optics.md)　葉を通る光と表面の照りを見分けられるか
- [成長・風化・生態に沿った配置](methods/patterns/growth.md)　何年過ぎても同じ畦に見えるか
- [プロシージャルモデリングと一株の再現](methods/patterns/procedural.md)　見返した米は去年と同じ姿をしているか
- [ランドマークと画面内の方角](methods/design/landmark.md)　画面が切り替わっても同じ場所だと分かるか

### 5　アニメーション

- [アニメーションの12原則](theories/principles/animation.md)　動きのどの瞬間に重さを感じるか
- [キーポーズ、ブレイクダウンと時間配分](methods/design/poses.md)　いつ動くかと一コマでどれだけ進むかを分けられるか
- [ステートマシン、ブレンドツリーと層の合成](methods/patterns/blend.md)　風が弱まる途中で画面を閉じたらどうなるか
- [リグ、IK、ばねと手続き型アニメーション](methods/implementation/rig.md)　支点を残したまま先端を追従させられるか

### 6　エフェクト

- [予兆・ピーク・余韻の三段階](methods/design/phases.md)　何が起きたかを一番短く伝えるには
- [当たり判定と画面に現れる結果](theories/considerations/hit.md)　見えた範囲と実際の対象が一致するか
- [ソフトパーティクルと深度フェード](methods/implementation/depth.md)　霧や飛沫が面と交わるところに線が出ないか
- [発生制御、再利用、表示上限と優先度](methods/patterns/emission.md)　連続して発生しても最後の結果を読めるか

### 7　描画技術

- [物理ベースレンダリングと光の収支](theories/principles/pbr.md)　天候を変えても同じ素材に見えるか
- [シェーダーと描画順](methods/implementation/shader.md)　どの層に処理をかけると文字を守れるか
- [カリング、遮蔽とオーバードロー](methods/implementation/culling.md)　見えない絵にどれだけ時間を使っているか
- [LODとカスケードシャドウ](methods/implementation/lod.md)　遠ざかる田んぼで何を省いてよいか
- [ポストプロセスとトーンマッピング](methods/implementation/post.md)　夕景の光を残して白い手帳を読めるか
- [LUTによる色調の統一](methods/design/lut.md)　違う制作者の背景を同じ秋にできるか

### 8　アセット制作

- [テクセル密度と出力倍率](theories/heuristics/density.md)　並べたとき一つだけ粗く見えないか
- [トリムシートとモジュラーキット](methods/patterns/kit.md)　同じ素材で別の蔵を作れるか
- [非破壊編集と再出力](methods/patterns/source.md)　一葉だけ替えても根元と印が動かないか
- [圧縮、ミップマップとストリーミング](methods/implementation/delivery.md)　配布時に軽くても開いた瞬間に重くならないか

### 9　画像処理・輪郭抽出・図案の簡略化

- [写真のエッジ検出と深度・法線の境界](methods/implementation/contours.md)　帽子のつばと背景の枝をどう分けるか
- [色量子化とポスタリゼーション](methods/design/quantization.md)　少ない色でも空色のあご紐を残せるか
- [膨張・収縮と開閉処理](methods/implementation/morphology.md)　切れたつばをつなぎ、帽子の内側の空きを守れるか
- [スケルトン化と輪郭の簡略化](methods/design/simplify.md)　限られた光の点をどこに残すか

### 10　パーティクルの運動・軌跡・残光

- [力場・ベクトル場とカールノイズ](methods/implementation/flow.md)　煙が流れても帽子の形が読めるか
- [Verlet積分と拘束チェーン](methods/implementation/verlet.md)　長い尾を振ったときに伸びすぎないか
- [リボンとトレイルメッシュ](methods/implementation/trails.md)　長い柳の尾が折れたり裏返ったりしないか
- [移動中のぼけと消え残る光](theories/principles/afterglow.md)　動きの線と消え際の尾を別々に読めるか

### 11　発光・加算合成・ブルーム

- [プリマルチプライドαと加算合成](theories/principles/blend-light.md)　煙の縁が黒くならず、星の色も残るか
- [縮小・拡大によるブルーム](methods/implementation/bloom.md)　細い星の芯を残して周りに光をにじませられるか
- [輝度しきい値とソフトニー](theories/heuristics/knee.md)　光り始める境目で点滅して見えないか
- [発光の合成順と出力変換](methods/patterns/tone.md)　青い星が重なっても青を見せられるか

### 12　カメラ映像とのリアルタイム合成

- [実写の遮蔽と奥行きの整合](theories/considerations/occlusion.md)　建物の前を横切った光を隠す必要があるか
- [カメラ映像との光学特性の合わせ方](methods/design/match.md)　夜空と天井のどちらでも一発を見つけられるか
- [スピル抑制と境界のフェザリング](methods/implementation/feather.md)　輪郭の色被りだけを落とせるか
- [カメラ時刻、予測とフレームの提示間隔](methods/implementation/pacing.md)　カメラを振ると花火が泳ぐのはなぜか

### 13　端末姿勢の検出・空間への位置固定

- [センサー融合と方向固定](methods/implementation/attitude.md)　端末を元の向きに戻すと同じ空に開くか
- [VIO・SLAMと空間アンカー](methods/patterns/anchor.md)　一歩横に動いても同じ場所に置く必要があるか
- [座標系の規約と回転の合成](theories/considerations/coordinates.md)　縦持ちから横持ちに替えても同じ星を指せるか
- [ドリフト検知と再整列](methods/patterns/relocalize.md)　空を見失った数秒をどうつなぐか

### 14　映像と音声の同期・録画・エンコード

- [マスタークロック、PTSと音声サンプル](methods/patterns/clock.md)　最後の一発まで音の間隔が保たれるか
- [非同期リードバックとリングバッファ](methods/implementation/readback.md)　録画を押した途端に一発が引っ掛からないか
- [VFRとCFRの変換](methods/implementation/cadence.md)　落ちた一コマで終幕が早まらないか
- [GOP・レート制御と色空間](methods/implementation/encode.md)　手元の青と贈った動画の青が同じに見えるか

### 15　演出の時間設計と「間」

- [ヒットストップとスローモーション](methods/design/time-scale.md)　一瞬止めると重く見えるか、引っ掛かって見えるか
- [溜めと解放](theories/principles/suspense.md)　花を待つ時間のどこから期待が生まれるか
- [ネガティブタイムと静寂](theories/principles/silence.md)　最後の星が消えてから何を残すか
- [フレーミングとペーシング](theories/heuristics/rhythm.md)　開演40秒の帽子のためにどれだけ空を空けるか

### 16　遠近法

- [空気遠近法と霞](theories/principles/aerial.md)　山が遠ざかっても、鞍部を見つけられるか
- [線遠近法と消失点](theories/principles/linear.md)　窓から伸びた畦はどこに着くか
- [色彩遠近法と焦点](theories/heuristics/chromatic.md)　夕焼けの赤が手前の袋より近く見えないか

### 17　山岳と植生

- [稜線・尾根・谷筋](methods/design/ridges.md)　山の切れ目から麓まで谷が続くか
- [幹の骨格と葉群](methods/design/canopy.md)　葉が落ちてもあの桜と分かるか
- [草原の群れと風場](methods/implementation/meadow.md)　風は畦を越えてどちらへ抜けるか
- [穂波と植物群落の風応答](methods/implementation/honami.md)　風が過ぎたあと、一本ずつ元の姿に戻るか
- [林縁の密度と林床の光](methods/design/woodland.md)　林の中へ続く隙間が見えるか

### 18　空・雲・薄明

- [大気散乱と低い太陽](theories/principles/scattering.md)　空の青から地平の霞まで光がつながるか
- [雲の高さと地上の影](methods/design/cloud.md)　空を横切った雲はどの田を陰らせるか
- [明け方と夕暮れの色の移り変わり](methods/design/twilight.md)　灯りがつくのは空のどの明るさか

### 19　水面・反射・波紋

- [フレネル反射と水底](theories/principles/fresnel.md)　畦の足元に泥、遠くに空が見えるか
- [うねりと細波の重ね方](methods/implementation/waves.md)　風の筋と岸辺の静けさを両立できるか
- [水面に映す範囲と反射方式](methods/patterns/reflection.md)　向こうの家は水田のどこに映るか
- [雨粒の波紋と減衰](methods/implementation/ripple.md)　最後の一滴が消えた後に田面が静まるか

### 20　四季・天候・時間帯

- [季節・天候・時刻の分離](methods/patterns/environment.md)　雨が上がっても秋のままか
- [雪・濡れ・枯れを重ねるマスク](methods/implementation/cover-mask.md)　雨のあと、どの窪みに水が残るか
- [生物季節と植生の段階](theories/principles/phenology.md)　田植えを待つ窓辺と、収穫の畦をつなげられるか

### 21　日本画・水彩・風景画

- [日本画の線描・たらし込み・留白](methods/design/nihonga.md)　描き残した空に霞を感じるか
- [日本画に見る稲穂の描き分け](methods/design/rice-painting.md)　どの穂に一粒ずつの輪郭を残すか
- [水彩の濡れた境界と紙の白](methods/design/watercolor.md)　雲の輪郭をどこまで紙に預けるか
- [風景画の明度と視線の着地点](theories/heuristics/landscape-focus.md)　窓の外を眺めたあと、どの袋に目が戻るか

### 22　自然景観の手続き的生成

- [ハイトマップとドメインワーピング](methods/implementation/terrain.md)　畦を動かさずに山裾の規則性を崩せるか
- [気候と地形による植生分布](methods/patterns/biome.md)　林はなぜそこで切れているか
- [流向・流量蓄積と侵食](methods/implementation/drainage.md)　谷から来た水はどこへ抜けるか
- [固定する地形と生成する細部](methods/patterns/seeded-landscape.md)　手帳を開き直しても同じ故郷に戻れるか

### 23　異なる視点で同じ場所を描く

- [共有する基準点と視点](theories/considerations/spatial-anchors.md)　窓辺から見えた家を畦からも探せるか
- [道の接続と視線の連続性](theories/considerations/topology.md)　家を出て最初に渡る橋はどれか
- [視点別の描き込み配分](theories/heuristics/view-detail.md)　上から見る農場と窓から見る農場で何を描き残すか

## こまちが加えた三つ

| 専門知識 | 残したいもの | 最初に見る場所 |
| --- | --- | --- |
| [植物形態学](theories/principles/botany.md) | 株の中心から茎が伸びて見えること | 葉の付け根と穂の枝分かれ |
| [伝統画材の表現技法](methods/design/media.md) | 研究手帳に描いた一株の手触り | 鉛筆の筆圧、水彩のにじみ、紙目 |
| [プロシージャルモデリング](methods/patterns/procedural.md) | 何年後に開いても同じ米に会えること | 姿を再現する値と生成規則の版 |

## 使い方と判断の境目

1. [デザインの基本理念](../../docs/visuals/PRINCIPLES.md)から、今回守るものを一つ選ぶ。ライグロなら「絵面は優しく、ロジックは無骨。」が出発点。
2. [理論](theories/README.md)で見る場所を、[手法](methods/README.md)で変える場所を決める。デザイン・音と同じ六分類で引ける。比率や画素数は比較の出発点にする。
3. [比較案](patterns/README.md)で一条件ずつ変え、[ひな型](TEMPLATE.md)に予想と観察を分けて残す。実機性能はビルドして測れるまで未確認とする。
4. [画面の設計](../design/README.md)と[音](../sound/README.md)を重ねて再確認する。採取成功の印、星の意味、未解明の因子を演出だけで変えない。

[第9回の稲の作例](../design/runs/09-mac/README.md)には既に決めた重なり方と、比較用の粒数がある。ここでの新しい比較案や3Dの描画技術は、今後の候補として保管する。初回の収録範囲、実装方式、Agentersでの採否はそれぞれ別に判断する。
