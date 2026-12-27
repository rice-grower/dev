# 音の実験室

[実験の入口](../README.md) · [理論と判断の目安](theories/README.md) · [手法](methods/README.md) · [比較案](patterns/README.md) · [実験記録](runs/README.md) · [記録のひな型](TEMPLATE.md)

2026-12-27　マスターの持ち寄ったゲーム音響の知識と、こまちの追加案を整理した。ここでは**何を鳴らすか、いつ鳴らすか、どこで黙るか**を比べる。各項目に適用条件、適用しない条件、検証方法を置く。音源制作・試聴・端末測定はこれから。

## どの場面で困っている？

| 遊んでいる場面 | 最初に試すこと | 参照先 |
| --- | --- | --- |
| 手帳を開くたび同じ小鳥が鳴く | 田んぼの連続音を保ち、鳥の間隔を頁送りから独立させる | [環境音の層](methods/design/ambience.md) · [季節の遷移](methods/patterns/season.md) |
| 種籾を採るボタンを二度押した | 受付と確定を分ける。保存が一回なら朱の丸の音も一回 | [音の契機](methods/patterns/event.md) · [同期](theories/considerations/sync.md) |
| [継承結果](../design/patterns/f-seed/index.html?release=first#C-compare)の線と表を行き来する | 同じ音、別の音、切り替え音なしを比べる | [合図の意味](theories/principles/meaning.md) · [反復の疲れ](theories/principles/listening.md) |
| 秋の収穫を終え、田んぼを見ている | 風を残して穂擦れを引く。変化に気づくか、音切れと思うか | [静寂](theories/principles/silence.md) · [最初の比較案](patterns/README.md) |
| [系譜](../../docs/visuals/RECORDS.md)で最初の一粒に戻る | 朝露の一音に気づくかを、先に意味を教えずに確かめる | [音の記憶](theories/principles/memory.md) |
| 電車で音を切る | 因子や採取結果を画面だけで区別できるか確かめる | [消音時の確認](theories/considerations/access.md) · [音量系統](methods/patterns/routing.md) |

## 八つの分野から探す

| 分野 | 資料 |
| --- | --- |
| BGMと音楽演出 | [ライトモチーフと音の記憶](theories/principles/memory.md) · [縦の展開と横の展開](methods/design/music.md) · [ループ、余韻とスティンガー](methods/design/loop.md) |
| 操作音 | [聴覚的アイコンとイヤコン](theories/principles/meaning.md) · [操作音の長さと帯域の試し方](theories/heuristics/click.md) · [視覚・操作・出音の同期](theories/considerations/sync.md) · [操作音の役割とアタック](methods/design/ui.md) · [入力と保存結果に対応する音](methods/patterns/event.md) |
| 効果音 | [フォーリーと素材転用](methods/design/foley.md) · [音の層、トランジェントと低域](methods/design/layers.md) · [順繰り再生とランダム化](methods/patterns/variation.md) |
| 環境音 | [静寂と音の対比](theories/principles/silence.md) · [連続音、散発音、局所音](methods/design/ambience.md) · [季節と場面の遷移](methods/patterns/season.md) |
| 空間表現 | [距離減衰、遮蔽と残響](methods/design/space.md) |
| ミックス | [音のマスキング](theories/principles/masking.md) · [変化量と音量の試験値](theories/heuristics/ranges.md) · [EQ、ダッキングと復帰](methods/design/mix.md) · [音量系統と設定の分離](methods/patterns/routing.md) · [ラウドネスとトゥルーピーク](methods/implementation/loudness.md) |
| 再生制御 | [同時発音数と優先度](methods/implementation/voices.md) · [手続き型音響と録音の併用](methods/implementation/procedural.md) · [素材、圧縮、読み込みと電力](methods/implementation/resources.md) |
| 聴こえ方と検証 | [順応、慣れ、聴き疲れ](theories/principles/listening.md) · [消音と聴覚アクセシビリティ](theories/considerations/access.md) · [音で答えを漏らさない](theories/considerations/disclosure.md) · [入力から実際の出音まで](methods/implementation/latency.md) |

## 六つの分類から選ぶ

[理論・原則、試すときの目安、設計上の観点](theories/README.md)は判断の根拠。[設計・制作手法、設計パターン、実装・測定技法](methods/README.md)は具体的な作り方。[デザイン実験室](../design/README.md)と同じ分け方で、Agenters側での採否や役割は実験後に検討する。

UI音は操作への返事、効果音は紙や道具などの手触りを中心に分類した。一つの音が両方を兼ねるときは一度だけ鳴らす。ライグロの設定ではどちらもSEにまとめて考える。楽曲のコンポーザー、音素材を作るサウンドデザイナー、ゲーム進行と再生をつなぐ担当者は、同じ場面の記録を共有する。

## ライグロに持ち込むとき

- **決めてあること**　[手帳の向こうの田んぼ](../../docs/visuals/PRINCIPLES.md#手帳の向こうの田んぼ)に従う。タイトルと通常プレイは四季の環境音とSE。楽曲BGMは置かない。朝露と「嚆矢の一粒」は同じ一音。環境音とSEは独立して切れ、消音でも遊べる。星に正解の音を付けない。豊作と凶作の楽器演出は後付け。
- **こまちが試したいこと**　収穫後に穂擦れだけが消えたら、プレイヤーは自分で刈り取ったことに音でも気づくだろうか。田んぼの外の音やほかの畑が残る場合も含めて試す。画面で稲を眺めているだけのときに効果音が必要かも一緒に考える。
- **他の作品にも残すこと**　楽曲構成、立体的な音源配置、音声ミドルウェアにも通じる技法を保存。数値例は比較の開始点。初回リリースの要件、再生ライブラリ、配信先の規格はここで確定しない。

## 比べ方

1. [比較案](patterns/README.md)で、どの場面の何を聞き分けたいかを一つ決める。前提となる画面の版と、同じ操作を辿る手順を控える。
2. 一つの理論と手法を選び、適用しない案も残す。無音が意味を持つときは音なしを含める。音量以外を比べるときは聴感音量を近づける。
3. 鳴らす・止める契機は紙上で照合できる。素材の質感や聞こえは試聴、遅延・負荷・復帰は実機で確かめる。音声素材を用いる際は出所と利用条件も記録する。
4. [ひな型](TEMPLATE.md)で案名を伏せた観察、自動検査、判断を分けて[実験記録](runs/README.md)に残す。採用した理由と、別の端末や遊び方で再検討する条件を書く。
