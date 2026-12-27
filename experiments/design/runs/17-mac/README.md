# 第17回　開いた直後、次のキーはどこへ？

2026-12-27　こまち。[画面を横断する操作性 ①](../../INTERACTIONS.md#1開いた直後と戻った直後)の比較。Mac 版 F 案、手帳は1200 × 800。操作確認済み。試遊はこれから。

**マスターと D 案を採用。** Mac 版の次のワイヤーでは、[山霞の親の記録](../../patterns/f-focus/index.html#parent-key-D-start)と[山霞②の継承元](../../patterns/f-focus/index.html#line-key-D-start)の両方に適用する。

- **Enter で開く**と、［この米と比べる］または［親を辿る］に枠を置く。次の Enter で先へ進む。
- **クリックで開く**と、「導入時の因子」の見出しまたは「今回の収穫」の行に枠を置く。ポインタが通っただけでは移動しない。
- **戻る**と、どちらの開き方でも元の［親の記録］または一粒のリンクに操作を戻す。

[四案を操作](../../patterns/f-focus/index.html) · [Enter で開いた直後](../../patterns/f-focus/images/both-key.png) · [クリックで開いた直後](../../patterns/f-focus/images/both-mouse.png) · [02 計測面](../../patterns/f-focus/images/parent-key.png) · [08 計測面](../../patterns/f-focus/images/line-key.png)

**親を見に来た人は、もう比べるつもりだろうか。** まず親の中身を読みたい日も、何代も続けて遡りたい日もある。開いた時点の操作先だけを変え、次の一手にどのくらい迷うかを見る。

![左は親の記録、右は継承元。Enter で開いた直後。灰色の帯で中間を省略](../../patterns/f-focus/images/both-key.png)

## 同じ二つの往復で比べる

| 案 | 01 → 02　山霞の親の記録 | 06 → 08　山霞②の継承元 |
| --- | --- | --- |
| A　現行 | [操作先なし](../../patterns/f-focus/index.html#parent-key-A-start) | [操作先なし](../../patterns/f-focus/index.html#line-key-A-start) |
| B　読む場所から | [導入時の因子の見出し](../../patterns/f-focus/index.html#parent-key-B-start) | [今回の収穫の行](../../patterns/f-focus/index.html#line-key-B-start) |
| C　次の操作から | [この米と比べる](../../patterns/f-focus/index.html#parent-key-C-start) | [親を辿る](../../patterns/f-focus/index.html#line-key-C-start) |
| D　開き方に合わせる | [キーなら C、クリックなら B](../../patterns/f-focus/index.html#parent-key-D-start) | [キーなら C、クリックなら B](../../patterns/f-focus/index.html#line-key-D-start) |

- **入口から試す。** 表のリンクで一案を開き、枠のある［親の記録］または［山霞②］を Enter かクリックで開く。上の開き方ボタンは開いた直後を再現する。比較画像では枠を静止表示し、一案では実際に操作先が移る。
- **読む。** 「導入時の因子を一つ見て戻って」「今の一粒の伝達率を見て戻って」と頼む。Esc で元のボタンまたはリンクへ。08でバッジを固定した場合は最初の Esc で固定を外す。
- **進む。** 「この米と比べて」「山霞②を渡した親を見て」と頼む。次の Enter で何が起きると思うかを先に聞く。C とキーで開いた D は次の Enter で比較、または白露へ一代進む。B の見出しは操作ボタンではない。
- **開き方を替える。** [クリック時の四案](../../patterns/f-focus/index.html#both-mouse)でも繰り返す。D では入口を実際に押した方法で決まり、ポインタを通過させただけでは切り替えない。

既存の[第16回 D](../16-mac/README.md)と[第15回 D](../15-mac/README.md)が土台。今回の A は開いた直後の現行動作。戻り先の統一とキー押し続けへの対策は全案共通。02では［戻る］と Esc に加え、比較後も［親の記録］へ操作を戻す。比較相手を替えるのは［この米と比べる］を押したときだけ。08の図は全案とも「継承線と両親」で開く。

## 適用した理論と手法

| 対象・資料 | 適用条件 | 適用しない条件 | 検証方法 |
| --- | --- | --- | --- |
| B　[フォーカスと選択の独立](../../theories/considerations/focus.md)・[視覚的階層](../../theories/principles/hierarchy.md) | 記録を読む入口に見出しや現在の一作がある。選択中の印と操作枠を区別する | 枠を付けただけで別の米を選択しない。見出しを決定ボタンに見せない | A と B で読み始めた場所、見出しを押そうとした回数、最初の Tab の行き先を記録 |
| C　[操作の手掛かり](../../theories/considerations/interaction-states.md)・[状態遷移](../../methods/patterns/state-machine.md) | 次の一手が取り消せる比較や遡行で、続けて押すことが多い | 採取確定や破棄など取り消せない操作には当てない | B と C で余分なキー数と意図せず比較・遡行した回数を分ける。押し続けと二度押しを区別 |
| D　[一貫性](../../theories/considerations/consistency.md)・[遷移の連続性](../../methods/design/continuity.md) | クリックで読み、キーで連続操作する傾向がある | 入力方法から目的を予測できず、同じ場所で行き先が替わることが迷いを生む場合 | 同じ人に入力方法を入れ替えてもらう。クリックの直後に Enter を押す場面で期待と結果を照合 |
| 共通　[フォーカスの復元](../../methods/design/focus-return.md)・[画面の重なり](../../methods/patterns/ui-layers.md) | 詳細・小窓・一覧を往復する。元の一粒と読み位置を保持 | 元の行が消えたときに行番号だけで別の粒を指さない | 下記の小窓と72個の例で操作先、比較相手、スクロール位置を照合 |

## 操作確認と残る問い

Chrome の自動操作で二つの往復 × 四案 × Enter・クリックの16通りを確認。開いた直後の対象、Enter のリピート入力で先へ進まないこと、Esc の復帰先を照合した。実際に押しやすいか、読み始めを邪魔しないかは未検証。

- **[初霜の小窓](../../patterns/f-harvest/sample.html?gold&special=4&reference=B&phase=start&focusStudy=B)**　［親の記録］を開く。従来の見本では Tab で端を越えると一時的にボタンから操作先が外れた。第17回の見本では［閉じる］と［秋の雫と比べる］の間を Tab と Shift＋Tab で各4回移動。Esc で［親の記録］へ戻り、比較相手は品種標準のまま。全案共通の補助試作。
- **[72個の一覧](../../patterns/f-factors/switch.html#max)**　食味に絞り、甘み＋の山霞を折り畳む。粘り＋の月白②から内訳へ進み、Esc で同じ行へ復帰。スクロール位置は往復とも880pxで折り畳みも維持。戻ったあと［米粒特性］に絞ると操作先は分類ボタンに残り、別の行は選ばれなかった。詳細を読んでいる途中で記録自体が削除される場合は未検証。

試遊では［説明を隠す］を使い、各画面で最初にしたこと、期待した行き先、実際の行き先を別々に残す。特に、クリックで開いてすぐキーに持ち替えたとき、次の Enter の行き先を予想できたかを確かめる。
