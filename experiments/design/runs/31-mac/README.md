# 第31回　七十五年後の命名

2026-12-28　Mac・F案の白黒ワイヤー。マスターと **D案「あの秋の頁に書き込む」** を種籾の命名・改名に採用。操作見本もDで開く。

[採用したD案](../../patterns/f-naming/index.html) · [D案で改名](../../patterns/f-naming/index.html#D-rename) · [四案を操作](../../patterns/f-naming/index.html#grid-late) · [四つの全景](../../patterns/f-naming/index.html#full-late) · [全景の画像](../../patterns/f-naming/images/full.png) · [手元からなくなった米を探す](../../../../docs/visuals/RECORDS.md#手元からなくなった米を探す)

**12年目に収穫した月白、第9世代。星二つ。在庫ゼロ。87年目の今、この一粒に「礎」と書く。**

## D案の採用と留保案

Dでは、名前を書く間も、あの年の田んぼが見えている。[縦札に「礎」と書き](../../patterns/f-naming/images/autumn.png)、確定するとその下に「12年目、収穫。」「87年目、命名。」の二行が残る。手元からなくなった一粒に初めて名前を付けたときだけの「後世の一筆」を、いつもの手帳の中で読める。

![D案で「礎」と書いたあとの手帳](../../patterns/f-naming/images/written.png)

**A・B・Cはデザイン案として留保する。** 四案を切り替える操作は試作の比較用。ゲーム内の表示切り替えには含めない。下表は、こまちが別の場面で試してみたい使い道。

| 留保案 | 残したい工夫 | 転用候補 |
| --- | --- | --- |
| [A　名札](../../patterns/f-naming/index.html#A-fresh) | 一粒の絵と名前、管理番号を一枚にまとめる | 種籾帳で同名の米を見分けるとき |
| [B　年表](../../patterns/f-naming/index.html#B-rename) | 二つの呼び名の間に経った年月を置く | 改名履歴を読み返すとき |
| [C　二つの道](../../patterns/f-naming/index.html#C-late) | 二親からの経路が同じ管理番号に合流する | 系譜で共通の祖先を見つけたとき |

## 比較に使った場面

構想書の第11.54節「後世の一筆」を四案の共通の場面にした。種籾の詳細でペンの印を押し、名前を入力したところから始まる。「礎」は書き替えられる下書き。入力欄と決定ボタンを同じ位置に置き、書くときに何が目に入るとよいかを比べる。

![名札、年表、系譜、秋の頁。四案とも「礎」をまだ確定していない](../../patterns/f-naming/images/grid.png)

## 四案の理論・手法と試遊の問い

| 案 | 適用した理論と手法 | 適用する場面 | 避ける場面・弱点 | 検証方法 |
| --- | --- | --- | --- | --- |
| [A　種籾に名札を付ける](../../patterns/f-naming/index.html#A-late) | [近接とグループ化](../../theories/principles/grouping.md)・[確定前のプレビュー](../../methods/design/preview.md)。種籾の標本、品種、世代、管理番号と新しい名前を一枚の札に収める。 | [採取直後](../../patterns/f-naming/images/fresh.png)や同名の一粒がいくつもあるとき。 | 何十年ぶりにこの米を探しに来たのかが伝わりにくい。 | 初香という同名の二作を開き、品種と年、管理番号で取り違えずに選べるか。 |
| [B　名のない年月を辿る](../../patterns/f-naming/index.html#B-late) | [比較の基準](../../theories/considerations/comparability.md)・[数値の整列](../../methods/design/numerals.md)。一年一目盛り。前の呼び名を左、今書いている名を右に置く。 | 命名までの年月や、[改名前の名](../../patterns/f-naming/images/rename.png)を使った期間を読みたい。 | 同じ週の改名が続くと年の目盛りでは区別できない。履歴に週内の順を残す。 | 12年目から87年目までの75年を世代数と混同しないか。改名例の51年はどこから数えたか。 |
| [C　二つの道で同じ一粒に会う](../../patterns/f-naming/index.html#C-late) | [認知負荷と再認](../../theories/principles/cognitive-load.md)・[連続性](../../methods/design/continuity.md)。実線と破線が一つの管理番号に合流する。 | 今年の米の基幹親・提供親から同じ祖先へ辿れるとき。 | 子孫がいない一粒に系譜を作らない。例に経路がなければ詳細と履歴を結ぶ。 | [命名後](../../patterns/f-naming/images/joined.png)に両方の道を開き、[片方から訪ね直しても](../../patterns/f-naming/images/path.png)同じ名と番号に会えるか。 |
| [D　あの秋の頁に書き込む](../../patterns/f-naming/index.html#D-late) | [視覚的階層](../../theories/principles/hierarchy.md)・[書体の役割分担](../../methods/design/type-roles.md)・[段階的開示](../../methods/design/disclosure.md)。[夜の田んぼ](../../patterns/f-naming/images/autumn.png)に縦の名札を置き、確定後に二行の記録を添える。 | 遠い秋に戻って初めて名前を書くとき。 | 長い名前の全文照合や連続した事務的な改名。縦札に収まらない名は入力欄と履歴でも読む。 | 文字を入れ替えて、縦札をブランド印と誤読しないか。確定前の下書きと手帳に残った名前を区別できるか。 |

## 一粒に何度でも名前を付ける

1. ［今は付けない］か Esc で未命名に戻す。［名前を付ける］で空の欄からやり直せる。日本語変換中の Esc は取り消しに使わない。Enter だけでは記録せず、確定ボタンを選ぶ。
2. 四案のどこかで名前を書き替える。入力中は当時の記録と現在の名前を保つ。［この名前を付ける］で四案に同じ一件を反映。**手元からなくなった種籾の初命名に限り**、確定したときに[二行を記す](../../patterns/f-naming/images/written.png)。[導入の例](../../patterns/f-naming/index.html#C-intro)では[一行目が導入年](../../patterns/f-naming/images/intro.png)になる。
3. ［改名する］で「礎の月」に替える。[名前の履歴](../../patterns/f-naming/images/history.png)には87年目第33週の一筆目と二筆目が続く。最初の二行は残り、書き込みの演出は繰り返さない。［当時の手帳と照合］で「月白・第12年産」と現在の名を見比べる。
4. [改名の別例](../../patterns/f-naming/index.html#B-rename)では、18年目「初香」→52年目「初代初香」→103年目「初香」を試せる。[同名の山霞](../../patterns/f-naming/images/namesake.png)は別の管理番号で示す。過去に使った名も再び付けられる。
5. [採取直後](../../patterns/f-naming/index.html#A-fresh)は残る3単位に一つの名を付ける。[未採取の収穫物](../../patterns/f-naming/index.html#A-raw)には命名欄がない。

構想書の第4.8節、第11.54節、12k「命名・改名と履歴」、12zb「同じ第12週の中にも、前と後がある」を照合。名前は任意。在庫、星、世代、系譜のつながりを命名で変えない。ブランド名の8文字制限は適用していない。空白だけの入力と現在の表示名への変更は、この試作では確定できない。

[見本の記録](../../patterns/f-naming/records.js)は場面ごとに独立。管理番号、週、同名の別の米は照合用の例。［この場面を戻す］でその見本だけを初期化する。読み込み直すと全場面が戻る。既存の種籾帳とのデータ共有、系譜全体の探索、永続保存、筆記音は範囲外。二行の表示は動きを減らす設定に従う。
