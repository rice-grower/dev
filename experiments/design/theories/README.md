# 理論・原理、経験則、設計上の観点

[九つの分野から探す](../README.md#九つの分野から探す) · [実験の進め方](../README.md#比較の進め方) · [手法を選ぶ](../methods/README.md)

「なぜそう見えるか」「最初にどこを目安にするか」「何を見落としたくないか」から選ぶ。各ページの冒頭は考え方、手帳での試し方はこまちの仮説。理論だけを渡したい回は冒頭の説明までを使う。

## 理論・原理

なぜその見え方や操作の差が生じそうか。現象の説明から仮説を立てる。

| 項目 | 分野 | 問い、または試せる段階 |
| --- | --- | --- |
| [ゲシュタルト原則とまとまり](principles/grouping.md) | 余白・部品 | 数量と期限はどの米に属して見えるか |
| [認知負荷理論と再認](principles/cognitive-load.md) | 状態表現・部品 | 親を見ている間に何を覚えていなければならないか |
| [ヒック・ハイマンの法則](principles/hick-hyman.md) | 部品・状態表現 | 次に押す操作を選ぶ負担はどこか |
| [フィッツの法則](principles/fitts.md) | 余白・部品 | 折り目を狙って押せるか |
| [アフォーダンスとシグニファイア](principles/signifiers.md) | 部品・状態表現 | 折り目を操作だと気付けるか |
| [視覚的階層](principles/hierarchy.md) | 書体・余白 | 数値の前に、どの米か分かるか |

## 経験則

最初の案を作る目安。数字の達成を合格条件にせず、効かない状況も試す。

| 項目 | 分野 | 問い、または試せる段階 |
| --- | --- | --- |
| [60-30-10 と色の配分](heuristics/palette.md) | 配色 | 色付きの静止画 |
| [4px／8px グリッド](heuristics/grid.md) | 余白 | 白黒から |
| [観察領域と操作領域の配分](heuristics/occupancy.md) | 余白 | 稲を残しながら左親指で採取を保留できるか |

## 設計上の観点

設計、制作、レビューで繰り返し問い直す。対象の端末や状態によって点検の範囲を選ぶ。

| 項目 | 分野 | 問い、または試せる段階 |
| --- | --- | --- |
| [色の意味と明暗の対比](considerations/color-contrast.md) | 配色 | 色が失われても何が起きたか読めるか |
| [色覚多様性とコントラストの点検](considerations/accessibility.md) | 配色 | 白黒から |
| [セマンティックカラーと意味の固定](considerations/semantic-colors.md) | 配色 | 白黒から |
| [日本語組版と文字の伸び](considerations/localization.md) | 書体 | 白黒から |
| [セーフエリアと画面端](considerations/safe-area.md) | 余白 | 端末別の試作 |
| [押せる範囲と間隔](considerations/targets.md) | 部品 | 操作見本から |
| [部品の状態と操作の手掛かり](considerations/interaction-states.md) | 状態表現 | 操作見本から |
| [一貫性と慣習](considerations/consistency.md) | 部品・状態表現 | 前の頁で覚えた使い方を次でも使えるか |
| [状態の可視性と誤操作の予防](considerations/feedback.md) | 状態表現 | 決めたことと、まだ取り消せることが分かるか |
| [世界内の表現と画面上の表現](considerations/game-space.md) | 状態表現・部品 | 手帳の物語と操作の手掛かりをどこで重ねるか |
| [フォーカスと選択の独立](considerations/focus.md) | 操作・ナビゲーション | 比較中の米を保ったまま、別の行へ移れるか |
| [公開範囲と発見の余地](considerations/visibility.md) | 情報開示 | 未解明の因子が空欄や行数から分かってしまわないか |
| [選ぶ人の基準と既定値](considerations/agency.md) | 意思決定 | 前回の設定が今回の米まで決めていないか |
| [比較の基準と欠測](considerations/comparability.md) | データ可視化 | 値がない年をゼロと読んでいないか |
