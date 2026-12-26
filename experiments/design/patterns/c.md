# C　一作を辿る

[四案の比較](index.html#C) · [組み合わせ一覧](README.md)

**問い**　親へ寄り道しても、採る米と比べていた項目を見失わないか。

[認知負荷と再認](../theories/principles/cognitive-load.md)と[シグニファイア](../theories/principles/signifiers.md)を、[画面遷移の連続性](../methods/design/continuity.md)と[状態遷移](../methods/patterns/state-machine.md)で試す。左の索引に親・収穫・採取をつなぎ、現在地と記録の状態を別に示す。順番に通る義務はない。

- [収穫結果](images/c-harvest.png)　比較中の項目を索引に残す。索引から親へ寄ることも採取へ直行することもできる。
- [親の記録](images/c-parent.png)　索引の第2世代から元の比較に戻れる。「この米と比べる」を選んだときだけ比較相手が替わる。
- [採取確認](images/c-collect.png)　選んだ数量は仮の表示。保留なら未採取、確定したら採取済みに替わり、再採取はできない。

索引が手順の強制に見えないか。数量を変えた時点で採取済みと思わないか。次は索引を残したまま、比較項目だけを隠す。
