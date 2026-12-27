# 画面を横断する操作性のチェックリスト

[8画面の番号と見本](SCREENS.md) · [UI設計の基本理念](../../docs/visuals/PRINCIPLES.md#ui設計の基本理念) · [九分野の索引](README.md#九つの分野から探す) · [実験記録のひな型](TEMPLATE.md)

> 考えるのは米のことだけでいい。

2026-12-27　こまち。Mac 版 F 案の色を決める前に、8画面をまたいで手が止まるところを探す。①は[第17回の D 案](runs/17-mac/README.md)を採用。②は05〜07の右下に[第18回の D 案](runs/18-mac/README.md)を採用。③は[第19回の D 案](runs/19-mac/README.md)を採用。④は[第20回の D 案](runs/20-mac/README.md)を採用。番号はこの実験の画面番号。[制作範囲の12領域](../../docs/visuals/CHECKLIST.md)とは別に追う。

## どの見本で試すか

| 開く見本 | 手帳の中でやってみること |
| --- | --- |
| [山霞・第20回 D](patterns/f-harvest/boundary.html#D-start-1) | 01 収穫結果 → 02 親の記録で比較 → 01 → 03 採取確認で2単位を選び、保留して01へ。もう一度開いて確定 |
| [初霜・第14回 B](patterns/f-harvest/reference.html#B-start) | 01 → 02 の小窓 → 01。Esc で閉じる場合と、秋の雫と比べる場合を試す |
| [一覧・第12回 D](patterns/f-factors/roundtrip.html#D-start) | 04 因子一覧 → 06 保有因子 → 04。甘みの次に旨みを見る |
| [内訳・第13回 B](patterns/f-factors/cycle.html#B-result-basic) | 05 発現結果 → 06 → 07 発現効果 → 05。上部と右下の両方で巡る |
| [山霞の二粒・第15回 D](patterns/f-lineage/trail.html#D-start-2) | 06 → 08 継承元で山霞②を辿る → 06。戻って山霞①を開く |

各回は独立した見本。比較用の場面ボタンは状態を作り直すので、往復は手帳の中で試す。チェック済みは記載の手順で確認した範囲だけ。**要再検討**は再現した引っかかり。空欄は次に確かめること。遊びやすさの判断は試遊で残す。

## 1　開いた直後と戻った直後

[フォーカスと選択](theories/considerations/focus.md) · [復元](methods/design/focus-return.md) · [画面の重なり](methods/patterns/ui-layers.md)

- [x] **01 → 02**　[山霞の親の記録](patterns/f-focus/index.html#parent-key)を Enter とクリックで開く。A は操作先なし、B は見出し、C は比較ボタン、D は入力方法で切り替わることを確認。
- [x] **06 → 08**　[山霞②の継承元](patterns/f-focus/index.html#line-key)を Enter とクリックで開く。A は操作先なし、B は今回の収穫の行、C は親を辿るボタン、D は入力方法で切り替わることを確認。
- [x] 04 → 06 → 04　甘みの行で Enter。06 の［因子一覧］に移り、Esc で甘みの行に戻る。
- [x] 06 → 08 → 06　山霞②から開いて Esc で戻ると、②のリンクに操作が戻る。配合理論を固定中は最初の Esc で固定だけが外れる。
- [x] 01 → 02 → 01　初霜の小窓を Esc で閉じると［親の記録］に戻る。比較相手を替える操作とは分ける。
- [x] [初霜の小窓・第17回](patterns/f-harvest/sample.html?gold&special=4&reference=B&phase=start&focusStudy=B)で Tab と Shift＋Tab を一周。操作先は小窓の中で巡回し、Esc で比較相手を替えずに戻る。
- [x] [72個の一覧](patterns/f-factors/switch.html#max)で食味に絞り、山霞を折り畳んで月白②から往復。同じ行と読み位置に復帰。戻ったあと分類を替えて元の行が隠れても、操作先は分類ボタンに残る。

## 2　同じ場所から、同じ操作ができるか

[一貫性](theories/considerations/consistency.md) · [フィッツの法則](theories/principles/fitts.md) · [押せる範囲](theories/considerations/targets.md)

- [x] 01〜08　右下のパネル選択欄の位置・外寸が共通。山霞の02・03では同じ場所で非活性。04〜08の因子選択欄も同じ位置。05〜07の[採用案](patterns/f-reach/index.html#D-long)は各欄の内側を分割。
- [x] 01・04・05〜07・08　上のタブや表示切替と右下のパネルリストで、順序と選択印が一致。項目と見方を区別できるかは下の試遊で聞く。
- [x] 05〜07　[四案](patterns/f-reach/index.html)で「甘み → ほぐれやすさ → 甘み」と往復。上の送り矢印が動かず、右下の二つのメニューは同時に開かない。
- [x] 06 と08　06の［因子］で調べる項目を選ぶ。08の[［一粒を選ぶ］](patterns/f-lineage/index.html?badges&gold&trail=D&copy=2#D)で山霞①・②を切り替え、継承元の四形式でボタン名が変わらないことを確認。
- [ ] 06 と08　初見で［因子］と［一粒を選ぶ］を押すとそれぞれ何が開くと思うか、操作前に聞く。[旧表記との比較](patterns/f-reach/index.html#names-long)
- [ ] 上の数値から始める場合と右下から始める場合で、同じ因子を三つの視点から読む。[クリック数と中心間の距離](runs/18-mac/README.md)は計測済み。試遊で切り替えた対象を聞き、上下の往復、押し直し、幅48pxの隣のボタンへの誤操作を数える。

## 3　メニューと入力方法を替えても続けられるか

[方向キー](methods/design/spatial-navigation.md) · [状態の見分け方](theories/considerations/interaction-states.md) · [遷移の連続性](methods/design/continuity.md)

- [x] 05 → 06　右下のパネルボタンから ↑ で開き、↓ と Enter で保有因子へ。甘みのまま、操作は開いたボタンに戻る。
- [x] 06　因子メニューで候補を動かして Esc を押すと甘みを維持。Enter で旨みに替えても保有因子のまま。パネルメニューの Esc も一覧へ戻らず、開いたボタンへ戻る。
- [x] 07　合流図 C で「ほぐれやすさ」に替え、上のタブで05へ。右下から07に戻っても図は C。
- [x] 06 の[12項目の端](patterns/f-input/index.html#grid-edge)で A・B は循環、C・D は停止。上下の往復で移動先は手帳内に収まる。06 の[パネル](patterns/f-input/index.html#grid-panel)と08の[一粒](patterns/f-input/index.html#grid-grain)は全案で循環。パネル内の → で背面の因子は動かない。
- [x] 04〜07　[採用した D 案](patterns/f-input/index.html#D-cross)で、因子は甘みと生育速度の両端で停止。パネルは ↓ 三回で一周し、Esc で選択を変えずに開いたボタンへ戻る。
- [x] 06 の[四案](patterns/f-input/index.html#grid-cross)で甘みから ↓ を押し、香りにマウスを重ねる。表示中は甘みのまま。Enter では A・B は旨み、C・D は粘り、クリックでは全案で香り。
- [ ] 初見で［白黒］と［説明を隠す］を使い、選択中・Enter の対象・クリックの対象を答えてもらう。
- [x] 06 の因子メニューは外側の見出し、Tab、再押下、Esc で閉じても甘みを維持。Tab は次のボタンに進み、Esc は［因子］へ戻る。

## 4　取り消せる境目を越えないか

[確認と保留](methods/design/confirmation.md) · [状態遷移](methods/patterns/state-machine.md) · [第16回の確認範囲](runs/16-mac/README.md#確かめた範囲)

- [x] 01 → 03 → 01　［種籾を採る］をキーで開くと［＋］に移る。Esc で保留すると［種籾を採る］に戻る。比較相手と見ていた項目を保つ。
- [x] [採取確認の四案](patterns/f-harvest/boundary.html)で開く操作のダブルクリックと Enter の押し続けでは確定しない。最大で5回連打しても4単位を維持し、操作先は［−］に残る。
- [x] [採用した D 案](patterns/f-harvest/boundary.html#D-pick-2)では［種籾を採る］の位置に採取元を表示。同じ点を別々に二度クリックしても仮選択を維持する。A・B では保存が始まった。[位置と移動距離](runs/20-mac/README.md#確認結果)を参照。
- [x] [模擬保存の失敗](patterns/f-harvest/boundary.html#D-failed-2)では2単位の選択と未採取を維持。保存中も朱の丸はなく、再試行に成功すると一つだけ閉じる。
- [ ] [丸と記録](patterns/f-harvest/boundary.html#marks-pick-2-D)で［白黒］と［説明を隠す］を選び、仮選択・保留・保存中・失敗・採取済みを順不同で見せ、「今いくつ採った？」「あとから採れる？」と聞く。色を使わず、数量・文言・丸の形だけでも判断できるか。
- [ ] **統合後**　01から因子を調べ、08まで辿って01へ戻り、採取を保留。同じ一作・比較相手・項目に戻れるか。保存中や失敗時に朱の丸が付かず、成功後の再訪で再抽選しないか。

## 最初の比較と記録

2026-12-27　Chrome の自動操作で各手帳を1200 × 800、等倍で確認。右下のボタンは左端 x=992、幅192、高さ48。因子ボタンは x=740、幅224、高さ48。どちらも上端 y=734.5。開いた直後の要再検討2件は Enter 後の操作先がページ本体だった。マウスの手応えや初見の迷いはまだ測っていない。

**[第17回　01 → 02 と 06 → 08](runs/17-mac/README.md)**　配置と選択を保ち、四案の戻り先をそろえて開いた直後を比較。[Enter](patterns/f-focus/images/both-key.png)と[クリック](patterns/f-focus/images/both-mouse.png)で操作確認済み。**両画面とも D 案を採用。** 試遊はこれから。

| 案 | 02 親の記録 | 08 継承元 |
| --- | --- | --- |
| A　現行 | 操作先なし | 操作先なし |
| B　読む場所から | 導入時の因子の見出し | 今回の収穫の行 |
| C　次の操作から | ［この米と比べる］ | ［親を辿る］ |
| D　直前の入力に合わせる | キーなら C、ポインタなら B | キーなら C、ポインタなら B |

C・D は開いた Enter が次の操作に重なるなら見直す。見出しを読むだけの人と続けて操作する人を分け、どちらにも利点があるかを確かめる。画面ごとに違う結論でもよい。

[実験記録](TEMPLATE.md)には「日付／見本と案／入力方法／開始位置／期待した移動先／実際の移動先／余分な操作／本人の言葉／採否と再確認先」を残す。米の選択で考えた時間と、操作先を探した時間を分ける。スマホの左手操作は縦持ちの見本ができた段階で別に確かめる。
