# 設計手法、実装技法、設計パターン

[九つの分野から探す](../README.md#九つの分野から探す) · [実験の進め方](../README.md#比較の進め方) · [理論や観点を選ぶ](../theories/README.md)

絵の静けさと操作性を両立したいときは[静かな紙面と操作](../../graphics/methods/design/quiet-layout.md)へ。[侘び寂びの比較手順](../../graphics/methods/design/wabi-sabi.md)からも辿れる。

「どう形にするか」「どう描画・処理するか」「責務や状態をどう組み立てるか」から選ぶ。「白黒から」は紙や静止画でも比較を始められる項目。操作や性能については、実際に試せた範囲だけを記録する。

## 設計手法

情報の組み方や見せ方を具体化する。まず一つの手順で、見本か操作を変える。

| 項目 | 分野 | 試せる段階 |
| --- | --- | --- |
| [関連する情報の余白配分](design/spacing.md) | 余白 | 白黒から |
| [背景と計測面の分離](design/layers.md) | 配色 | 白黒から |
| [モジュラースケールと視聴距離](design/type-scale.md) | 書体 | 白黒から |
| [世界観の書体と読み取る書体](design/type-roles.md) | 書体 | 白黒から |
| [表組み数字と桁の安定](design/numerals.md) | 書体 | 白黒から |
| [状態に応じた余白と情報密度](design/density.md) | 余白 | 白黒から |
| [可変幅とレイアウトの制約](design/adaptive.md) | 部品 | 別の画面幅を試すとき |
| [デザイントークンと意味の共有](design/tokens.md) | 部品 | 白黒から |
| [アトミックデザイン](design/atomic-design.md) | 部品 | 白黒から |
| [段階的開示](design/disclosure.md) | 情報開示 | 白黒から |
| [マイクロインタラクションと手応え](design/motion.md) | 状態表現 | 動く試作以降 |
| [ダイジェティック UI と空間配置](design/spatial-ui.md) | 状態表現 | 白黒から |
| [画面遷移の連続性](design/continuity.md) | 状態表現 | 操作見本から |
| [フォーカスの退避と復元](design/focus-return.md) | 操作・ナビゲーション | 操作見本から |
| [方向キーと空間ナビゲーション](design/spatial-navigation.md) | 操作・ナビゲーション | 操作見本から |
| [用語解説の固定と入れ子](design/tooltips.md) | 情報開示 | 操作見本から |
| [数値の内訳ツリー](design/breakdown.md) | 情報開示・データ可視化 | 白黒から |
| [比較相手の固定と並列表示](design/pin.md) | 意思決定・データ可視化 | 操作見本から |
| [確定前のプレビューとやり直し](design/preview.md) | 意思決定 | 白黒から |
| [不可逆操作の確認と保留](design/confirmation.md) | 意思決定 | 操作見本から |
| [通知の優先順位と時間の進行](design/alerts.md) | 意思決定・状態表現 | 操作見本から |
| [スパークラインで見る世代推移](design/sparkline.md) | データ可視化 | 白黒から |
| [ヒートマップで見る因子の分布](design/heatmap.md) | データ可視化・配色 | 色付きの静止画から |

## 実装技法

描画や処理の特性を実装または実機で測る。見た目の好みだけでは決められない。

| 項目 | 分野 | 試せる段階 |
| --- | --- | --- |
| [9スライスと可変枠](implementation/nine-slice.md) | 部品 | 装飾枠の試作以降 |
| [ビットマップと SDF・MSDF](implementation/font-rendering.md) | 書体 | 描画試作以降 |
| [HDR とトーンマッピング](implementation/hdr.md) | 配色 | 実機・対応環境のみ |
| [オブジェクトプール](implementation/pooling.md) | 部品 | 計測で負荷が見えた時 |
| [遷移の記録とデバッグ表示](implementation/transition-log.md) | 状態表現・操作・ナビゲーション | コード試作以降 |

## 設計パターン

責務や状態の関係を整理する。変更の影響と、同じ操作で同じ結果になるかを調べる。

| 項目 | 分野 | 試せる段階 |
| --- | --- | --- |
| [MVVM とデータバインディング](patterns/mvvm.md) | 部品 | コード試作以降 |
| [状態遷移と確定の境界](patterns/state-machine.md) | 状態表現 | 操作見本から |
| [画面スタックと階層型ステートマシン](patterns/ui-layers.md) | 状態表現・操作・ナビゲーション | 操作見本から |
