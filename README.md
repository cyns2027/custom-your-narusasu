# CUSTOM YOUR NARUSASU

2027 NARUTO × SASUKE ONLY PROJECT

好きなナルサスを、好きなかたちで、好きなだけ！

最終更新：2026.12.24

---

## PUBLIC URLS

- [特設サイト TOP](https://cyns2027.github.io/custom-your-narusasu/)
- [NARUSASU お題ガチャ](https://cyns2027.github.io/custom-your-narusasu/gacha/)

## 管理画面・招待ページ

- [GitHub リポジトリ](https://github.com/cyns2027/custom-your-narusasu)
- [GitHub staging](https://github.com/cyns2027/custom-your-narusasu/tree/staging)
- [Netlify 管理画面](https://app.netlify.com/)
- [アンソロ募集要項](https://cyns2027.github.io/custom-your-narusasu/anthology/invitation/)
- [ポストカード＆アクリルチャーム招待ページ](https://cyns2027.github.io/custom-your-narusasu/invitation/postcard-charm/)

※招待ページは一般向け特設サイトからリンクしていませんが、
パスワード等による閲覧制限はありません。
公開リポジトリ上のREADMEに記載されたURLは誰でも閲覧できます。

---

# 01｜通常のサイト更新方法

## 基本ルール

- main：本番環境（GitHub Pages）
- staging：テスト環境（Netlify連携）

基本的にmainを直接編集しない。

更新の流れ：

stagingで編集
→ Commit changes
→ Netlifyで自動反映
→ 表示・動作確認
→ stagingをmainへマージ
→ 本番環境で最終確認

通常の情報解禁では、以下だけ編集すればOK。

- releases.js
- assets/releases/（告知画像）

サイト本体のHTML・CSS・app.jsは原則編集不要。

---

# 02｜新しい告知を追加する方法

## STEP 1：stagingへ切り替える

1. GitHubのリポジトリを開く
2. 左上のブランチ選択欄をクリック
3. mainからstagingへ切り替える
4. stagingになっていることを確認

## STEP 2：告知画像をアップロード

assets/releases/ を開く。

1. Add file
2. Upload files
3. 画像を選択
4. Commit changes

画像は正方形を推奨。

ファイル名は半角英数字を推奨。

例：
20261224_prompt-gacha.png
20270501_anthology.png

ファイル名・拡張子・大文字小文字を正確に控えておく。

## STEP 3：releases.jsを編集

1. releases.jsを開く
2. 右上の鉛筆マークをクリック
3. 既存の告知情報を参考に、新しい情報を追加する

既存のリリース情報は削除しない。

window.CYNS_RELEASES = [
から
];
までの間に、以下の形式で追加する。

### 新規告知用テンプレート

```js
{
  // 固有ID：他の告知と重複させない
  id: "20270501-example",

  // 管理用通し番号
  number: "04",

  // 表示用公開日
  dateLabel: "2027.05.01",

  // 並び順用日付
  sortDate: "2027-05-01",

  // サムネイル上・OPEN ALLの見出し
  name: "告知タイトル",

  // 管理用補足
  teaser: "告知内容の概要",

  // 正方形サムネイル
  thumbnail: "./assets/releases/example.png",
  thumbnailAlt: "画像の説明",

  // トップ最上段への固定
  pinned: false,
  pinOrder: 0,

  // 公開状態
  published: true,

  // 通常のお知らせ
  type: "information",

  // モーダル内の見出し
  title: "モーダルタイトル",

  // モーダル内の画像
  image: "./assets/releases/example.png",
  imageAlt: "画像の説明",
  imageCaption: "",

  // モーダル本文
  body: [
    "1段落目の文章",
    "2段落目の文章",
    "3段落目の文章"
  ],

  // モーダル下部の黄色いボタン
  ctaText: "詳細を見る",
  ctaUrl: "https://example.com/"
}
```

※テンプレートの日付・番号・ファイル名・文章・URLは
実際の告知内容に変更すること。

## STEP 4：入力時の注意

- 各告知のidは必ず固有のものにする
- numberは管理用の通し番号
- sortDateはYYYY-MM-DD形式
- 告知情報同士の間にはカンマが必要
- body内の各文章の間にもカンマが必要
- ダブルクォーテーションの閉じ忘れに注意
- 不要な画像・CTAは空欄 "" でOK

### 改行・段落の作り方

body内の文字列1つにつき1段落。

正しい例：

```js
body: [
  "こんにちは！",
  "新しい情報を公開しました！",
  "ぜひご覧ください。"
],
```

間違った例：

```js
body: [
  "こんにちは！"
  "新しい情報を公開しました！"
],
```

文章の間のカンマが抜けると、
releases.js全体が読み込まれなくなる。

### 告知情報を追加する際のカンマ

```js
window.CYNS_RELEASES = [
  {
    id: "release-01",
    published: true
  },
  {
    id: "release-02",
    published: true
  }
];
```

前の告知の閉じ括弧 `}` の後に `,` を入れる。

## STEP 5：Commit changes

編集完了後、Commit changesをクリック。

stagingに反映されると、
Netlifyのテスト環境が自動更新される。

---

# 03｜Netlifyで公開前チェック

Netlifyのプレビューを開く。

## 確認項目

- [ ] 最新情報が表示されている
- [ ] サムネイル画像が表示されている
- [ ] 公開日・見出しが正しい
- [ ] カードからモーダルが開く
- [ ] モーダル内の画像・本文が正しい
- [ ] CTAのリンク先が正しい
- [ ] ガチャ本機から情報解禁できる
- [ ] OPEN ALLから情報を開ける
- [ ] PC表示に問題がない
- [ ] スマホ表示に問題がない

Netlifyで問題がなければ本番環境へ反映する。

---

# 04｜stagingからmainへ反映する方法

公開時刻になったら以下を実施。

## STEP 1：Pull Requestを作成

GitHubリポジトリ上部の

Pull requests
→ New pull request

をクリック。

## STEP 2：ブランチを確認

以下の組み合わせにする。

- base：main
- compare：staging

mainにstagingの変更を取り込む操作。

逆にしないこと。

## STEP 3：変更内容を確認

Files changed等で、
今回公開する変更だけが含まれていることを確認。

意図しない変更や未公開情報が含まれている場合は、
マージを中止する。

## STEP 4：Pull Requestを作成

Create pull requestをクリック。

タイトル例：
2026.12.24 NARUSASUお題ガチャ公開

Create pull requestで確定。

## STEP 5：マージ

Merge pull request
→ Confirm merge

これでmainに変更が反映される。

※エラーや競合（conflict）が出た場合は無理に進めない。

## STEP 6：本番環境を確認

GitHub Pagesの反映を待つ。

反映後、本番サイトを開いて確認する。

https://cyns2027.github.io/custom-your-narusasu/

- [ ] 新しい告知が表示されている
- [ ] 画像が表示されている
- [ ] モーダルが開く
- [ ] CTAが正常に動作する

## 重要

マージ完了後にDelete branchが表示されても、
stagingブランチは削除しない。

次回以降も同じstagingを使用する。

---

# 05｜トラブルシューティング

## 告知がすべて消えた

INFORMATION COMING SOONと表示される場合：

releases.jsの構文エラーの可能性がある。

確認箇所：
- カンマの抜け
- ダブルクォーテーションの閉じ忘れ
- 括弧の閉じ忘れ
- publishedの設定
- window.CYNS_RELEASES の記述

特にbody内のカンマの抜けに注意。

## 画像だけ表示されない

以下を確認。

- assets/releases/に画像をアップロードしたか
- staging側に画像を追加したか
- ファイル名が完全一致しているか
- PNGとJPGを間違えていないか
- thumbnail / image のパスが正しいか

## CTAが表示されない

ctaTextとctaUrlの両方に値が入っているか確認。

どちらかが空欄の場合、ボタンは表示されない。

## Netlifyに反映されない

- stagingでCommit changesを実施したか
- Netlifyがstagingと連携しているか
- NetlifyのDeploysで最新のデプロイ状況を確認
- ページを再読み込み
- 必要に応じてプライベートブラウズで確認

## 本番に反映されない

- stagingからmainへのマージが完了しているか
- GitHub ActionsでPagesのデプロイ状況を確認
- ページを再読み込み

## 誤って公開してしまった

安易にファイルを削除せず、
GitHubの変更履歴を確認する。

必要に応じて該当コミットの変更を取り消す。

---

# 06｜公開情報の表示仕様

## RELEASED INFORMATION

- published:true の公開済み情報のみ表示
- published:false の情報は表示しない
- NEXT／次回予告機能は廃止済み
- サムネイルは正方形
- 公開日・見出しは画像の左下に表示
- 通常は新しい情報から順に表示
- OPEN ALLで過去の告知を確認可能

## PIN固定

重要な情報をトップ最上段に固定したい場合：

```js
pinned: true,
pinOrder: 1,
```

pinOrder: 1 → 最上段左
pinOrder: 2 → 最上段中央
pinOrder: 3 → 最上段右

同じpinOrderを重複させない。

将来的には以下の3企画を固定表示する想定。

1. ANTHOLOGY
2. CUSTOM SET
3. EVENT GACHA

## OPEN ALL

- スマホ：3列表示
- PC：表示範囲を拡張
- 古い情報は下へ並ぶ
- OPEN ALLから個別モーダルを開いた場合、
  閉じるとOPEN ALLへ戻る

## ガチャ本機

未開封の公開情報をガチャから解禁する。

開封状態はlocalStorageに保存する。
別端末・別ブラウザ間では共有されない。

## お題ガチャCTA

2026.12.24対応済み。

id: "prompt-gacha" のCTAのみ新規タブで開く。

その他のCTAは従来通り。

---

# 07｜ABOUT / CONTACT

編集ファイル：

about.js

編集可能な項目：

- title
- intro
- credits
- notes

about.jsを編集すれば、
app.jsやHTMLを変更せずにABOUTを更新できる。

```js
window.CYNS_ABOUT = {
  title: "ABOUT",
  intro: [
    "1つ目の本文",
    "2つ目の本文"
  ],
  credits: [
    { label: "PLANNED BY", value: "awase" },
    {
      label: "MAIL",
      value: "custom.your.narusasu@gmail.com",
      href: "mailto:custom.your.narusasu@gmail.com"
    }
  ],
  notes: [
    "注釈1",
    "注釈2"
  ]
};
```

- introとnotesは配列
- 文章の間のカンマに注意
- hrefは任意
- 強制改行には<br>を使用

---

# 08｜主要ファイルの役割

| ファイル | 役割 | 通常編集 |
| --- | --- | --- |
| index.html | 特設サイト本体 | 不要 |
| style.css | サイトデザイン | 不要 |
| app.js | サイトの動作・ガチャ・モーダル | 不要 |
| releases.js | 告知情報管理 | 必要 |
| about.js | ABOUT・クレジット管理 | 必要時 |
| assets/releases/ | 告知画像 | 必要 |
| gacha/ | お題ガチャ | 原則不要 |
| anthology/invitation/ | アンソロ招待ページ | 必要時 |
| invitation/postcard-charm/ | 海外作家招待ページ | 必要時 |
| rally/ | ポストカードラリー | 本番実装時 |
| README.md | 運用マニュアル | 必要時 |

---

# 09｜お題ガチャ

/gacha/

v5.3.3 light grayを基準とした確定版。

2026.12.24公開予定。

- 3カテゴリ×100ワード
- Xシェア
- Blueskyシェア
- 特設サイトへのクレジットリンク
- 特設サイトの告知モーダルから新規タブで遷移

イベント終了後も常設予定。

---

# 10｜POSTCARD RALLY

UI確定版：v0.6

本番用データ・配置MAPは別途整備する。

実装方針：

- 特設サイトから新規タブで開く
- 参加時の注意事項・同意チェック
- HOW TO PLAY
- サークル配置MAP
- サークル詳細パネル
- MY LIST
- POSTCARD GET
- 5 / 10 / 15 GET BONUS
- SLIDE TO REDEEM
- localStorageによる進捗保存
- 合同サークル対応

同一端末・同一ブラウザでの利用が必要。

実際のスペース配置や参加サークル数が
確定してから最終調整する。

---

# 11｜今後のサイト拡張・終了時の方針

- 特設サイトの7言語対応
- お題ガチャの7言語対応
- メイン企画への直接アクセス導線
- POSTCARD RALLY本番公開
- EVENT DAY TAKEOVER
- 通販情報掲載
- 海外参加者向け案内

イベント終了後も必要に応じて情報更新を継続。

正式クローズ時には、
アーカイブ化とソースコード・テンプレートの公開を検討。

---

# 12｜公開前情報の取り扱い

重要：

GitHubは公開リポジトリのため、
mainだけでなくstagingのソースコードや画像も
第三者が閲覧できる。

published:false にしても、
情報自体が非公開になるわけではない。

未解禁の画像・本文・作家情報などは、
公開可能になるまで公開リポジトリにアップロードしない。

---

# CHANGELOG

## v4 — Production

- v3.5.3をベースに本番構造へ移行
- グラジオス #F9FF57を採用
- Source Han Sans JP Heavyを優先
- ガチャ内部カプセル13個
- オープニングアニメーションを維持
- releases.jsによる告知管理
- localStorageによる開封状態保存

## v4.1

- ヘッダーロゴの統一
- ABOUT / CONTACT追加

## v4.2

- ガチャ筐体の不要なテキスト削除
- ABOUTの表示調整

## v4.3

- メインロゴ中央揃え
- ABOUTデータをabout.jsへ分離

## v4.3.1 / v4.3.2

- スマホ版ロゴの中央揃え・サイズ調整
- ガチャ操作部分と告知一覧の余白調整

## v4.4以降

- RELEASED INFORMATIONを正方形カード形式に変更
- OPEN ALL追加
- PIN 1〜3を最上段へ固定
- OPEN / NEXTのラベル削除
- NEXT情報の表示廃止
- OPEN ALLのモーダル遷移改善
- スマホ版サムネイル高さ調整
- PC版OPEN ALLの表示拡張
- GitHub staging / Netlifyプレビュー運用確立

## 2026.12.24

- お題ガチャの告知情報追加
- お題ガチャCTAの新規タブ遷移対応
- READMEを現行の運用マニュアルとして再整理

---

PLANNED BY awase

CUSTOM YOUR NARUSASU
