# 第70回　種籾帳に、ひと握り。

2026-12-30　Mac 版 F 案 ／ **採用。**　ひと握りで一袋の揃い方を眺め、一粒の線画で殻の形を追う。マスターと決めて両方を残した。

[採用版の種籾帳を開く](../../patterns/f-ledger/index.html?covers) · [初霜の窓辺](../../patterns/f-ledger/images/cover-switch.png) · [小雨の窓辺](../../patterns/f-handful/images/adopt70.jpg) · [初霜の一株](../../patterns/f-handful/images/rice70.jpg)

## 既存ワイヤーへの反映

- [第22回の品種別・期限別](../../patterns/f-ledger/index.html?release=first)と[将来の四形式](../../patterns/f-ledger/index.html?release=all)、[第35回の表紙四形式](../../patterns/f-ledger/images/cover-full.png)で、同じ袋の同じ絵を保つ。16件の名前、世代、作期、星は元の在庫に従う。初霜は稲華、格の記載がない袋には通常の絵を当てた。品種固有の形は未制作で、今回は山霞の絵を格ごとに共用する。
- 初霜の［稲を見る］で所感、ブランド印、特殊配合を載せた一株を開く。［種籾を見る］で同じ袋に戻る。[第36回の空の比較](../../patterns/f-ledger/index.html?covers&sky=night#A)は一株から開く。当時の空の見本画像は保存。
- [今週の手帳の忘れ香](../../patterns/f-handful/images/week70.jpg)と[再導入時の月白](../../patterns/f-return/images/A.jpg)、[米屋から帰った夕凪](../../patterns/f-visit/images/home.jpg)・[導入01](../../patterns/f-visit/images/twice.jpg)にも反映。廃棄確認、作付候補や親選びの一覧は従来の表示を保つ。
- [第65回の種籾帳](../../patterns/f-handful/images/year70.jpg)は山霞の在庫がある時だけ標本を出す。手元にないときは田を描き、未採取・期限経過と在庫を混同しない。星のない画面では期限や由来などを下に添える。
- [第四便](../../patterns/f-album/images/batch-4.jpg)、[採用案一覧](../../selection/all.jpg)、[画面遷移図](../../flow/map.png)の参照画像も更新。

[共通の標本](../../patterns/f-handful/page.js)と[紙面](../../patterns/f-handful/page.css)を使用。オフラインのChromiumで16袋の切り替え、拡大とEscでの復帰、米屋との往復、在庫の有無による表示を検査した。保存内容や種籾の消費条件はそのまま。[操作と表示の検査](../../patterns/f-handful/adopt.cjs)は Puppeteer のある環境で `node adopt.cjs`。個別の画像も更新するときは `--write` を付ける。

## 採用前の比較版　山霞「小雨」第6世代

[窓辺を開く](../../patterns/f-handful/book.html?covers) · [左ページを四つ並べる](../../patterns/f-handful/images/pages70.jpg) · [線画だけの状態](../../patterns/f-handful/images/before70.jpg)

| 窓辺の全景 | [通常](../../patterns/f-handful/images/book70-0.jpg) | [白銀](../../patterns/f-handful/images/book70-1.jpg) | [白輝](../../patterns/f-handful/images/book70-2.jpg) | [稲華](../../patterns/f-handful/images/book70-3.jpg) |
| --- | ---: | ---: | ---: | ---: |
| 40粒のうち山霞らしい形に揃えた粒 | 30 | 33 | 36 | 38 |

## 袋を開いて一粒を見る

[第35回の窓辺](../35-mac/README.md)で選んだ「小雨」の袋から、[第69回の種籾](../69-mac/README.md)を筵に出したらどう見えるか。左ページには紙テープで留めた一枚。その下に、もとの一粒の線画を小さく残した。ひと握りで粒ぞろい、一粒で殻の形を見られる。［元の絵］で同じ配色のまま左ページを戻せる。

- [第67回のB「田園と科学」](../67-mac/README.md)を手帳と操作面に使用。[ヨリの窓枠と紙縒り](../../finish/ORDERS.md)を引き継ぎ、窓枠の下に隠れかけた選択表示を少し上げた。
- [段階的開示](../../methods/design/disclosure.md)を適用。普段は幅316pxの絵で、押すと拡大。Escか［閉じる］で同じ袋に戻る。絵の上に割合や検査の輪は載せない。
- [移動の連続性](../../methods/design/continuity.md)を適用。表紙四形式と[品種別](../../patterns/f-handful/images/list70.jpg)・[期限別](../../patterns/f-handful/images/expiry70.jpg)を行き来しても、選択中の小雨と左の絵を保つ。
- **見比べるための仮定**　同じ小雨に四つの格を仮に当て、朱印と絵だけを変更。上の切り替えは比較用。残り3単位、4月第4週末まで、星二つは共通。ほかの袋は従来の絵のまま。［小雨に戻る］で絞り込みを解除し、御贔屓を保って窓辺に戻る。

## 確認

[書き出しと操作検査](../../patterns/f-handful/book.render.cjs)をローカルのChromiumで実施。格の変更前後の表示値、拡大と復帰、表紙と帳面の往復、詳細、別の袋の選択と御贔屓の保持を確認した。再出力は第69回と同じ環境で `node book.render.cjs`。

こまちの目では、手帳の幅で白輝と稲華の二粒の差はかなり控えめ。気になった人が拡大して、あの小さい一粒がどこへ行ったか探せるくらいが楽しい。初見でどう見えるかは試遊で確かめたい。
