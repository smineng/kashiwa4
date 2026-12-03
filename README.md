# 株式会社かしわ｜Webサイトリニューアルモック

株式会社かしわのコーポレートサイト＋4店舗（高田馬場・代々木・西新宿・浜松町）の、**スマホ対応・3デザイン切替対応**のモックです。

本リポジトリは **HTML / CSS / JavaScript だけ** で動作します。Node.js・ビルド・バックエンドは不要で、GitHub Pagesに公開可能です。

> ⚠ **試作サイトです。** メニューの品目・金額、会社設立日、代表取締役、店舗営業時間など一部は仮掲載・要確認です。公開サイトとして利用する前に必ず最新情報に差し替えてください。検索エンジンに誤情報が掲載されないよう、ページには `noindex` を設定しています。

## ファイル構成

```text
index.html                 コーポレートサイト / 3案を切り替え可能
pattern-a.html             A案から始まる比較ページ
pattern-b.html             B案から始まる比較ページ
pattern-c.html             C案から始まる比較ページ
takadanobaba.html          高田馬場店から始まるページ
yoyogi.html                代々木店から始まるページ
nishishinjuku.html         西新宿店から始まるページ
hamamatsucho.html          浜松町店から始まるページ
assets/
  css/style.css             3パターンのデザインとレスポンシブ対応
  js/data.js                店舗情報、予約リンク、メニュー、画像設定
  js/app.js                 画面の表示、ページ切替、メニュー操作
  images/README.md          写真差替えの説明（写真本体は未提供）
previews/                   デザイン比較用の参考画像
.nojekyll                   GitHub Pages用
README.md                   本書
```

## GitHubにアップロードする手順

1. GitHubで **New repository** からリポジトリを作成します（例 `kashiwa-renewal`）。
2. ZIPを解凍し、**このフォルダの中身**（`index.html`、`assets` 等）をリポジトリのルートにアップロード・コミットします。フォルダが余計に1階層深くならないよう注意してください。
3. リポジトリの **Settings → Pages → Build and deployment** に進みます。
4. Sourceを **Deploy from a branch**、Branchを **main**、Folderを **/(root)** に設定して保存します。
5. 公開後のURLは通常 `https://GitHubユーザー名.github.io/リポジトリ名/` です。

### ローカル確認

`index.html` をブラウザで開くと動作します。ローカルサーバーを使用する場合は、このフォルダで `python3 -m http.server 8000` を実行し、`http://localhost:8000/` にアクセスします。

## プレビュー画面・リンクの例

公開後のURLの末尾に以下を付けると、各画面が開きます。

- `index.html` … コーポレート / A案
- `pattern-b.html` … コーポレート / B案
- `pattern-c.html` … コーポレート / C案
- `takadanobaba.html` … 高田馬場店 / A案
- `yoyogi.html` … 代々木店 / A案
- `nishishinjuku.html` … 西新宿店 / A案
- `hamamatsucho.html` … 浜松町店 / A案
- `index.html?site=takada&theme=b` … 高田馬場店 / B案
- `index.html?site=group&theme=c` … コーポレート / C案

各ページ上部の比較用ナビゲーションから、店舗とデザインを自由に切り替えられます。

## 編集ポイント

### 店舗情報・予約バナーのリンクを変える

`assets/js/data.js` の `stores` で、店舗別に次の項目を編集します。

- `name` / `full`: 店舗名
- `address` / `station`: 住所・アクセス
- `hours` / `closed` / `phone`: 営業時間・定休日・電話番号
- `site`: 現行公式サイトURL
- **`reserve`: 食べログネット予約先URL（予約バナー・各店予約ボタン共通）**
- `catch` / `teaser` / `feature` / `course`: 紹介文など

### お料理・お飲み物・ランチのメニューを変える

`assets/js/data.js` の `menus` で、`food`・`drink`・`lunch` の品名と料金を変更します。**初期値は仮価格です。**

### 写真を差し替える

1. 写真を `assets/images/` にアップロードします。
2. `assets/js/data.js` の `photos` に「現在の写真枠に表示されるラベル → 画像パス」を登録します。
3. ラベルが一致した場所から写真が表示されます。未登録箇所はこれまでどおり「PHOTO PLACEHOLDER」が残ります。

例：

```js
const photos = {
  'メインビジュアル／料理と店内': 'assets/images/main-visual.jpg',
  '高田馬場店 外観写真': 'assets/images/takada-exterior.jpg',
};
```

### デザイン・文言を変える

- 配色・余白・レイアウト・スマホ表示：`assets/css/style.css`
- ページ構成・文章の一部・会社概要：`assets/js/app.js`
- デフォルトの店舗・デザイン：各HTMLの `<html>` タグにある `data-default-site` と `data-default-theme`

## 今後の本番化で必要なこと

このモックは**1つのリポジトリで5画面を切替表示する構成**です。会社サイトと4店舗をそれぞれ独立したドメインで公開する場合は、別々のデプロイ先への分割やリンク変更、SEO・写真・正規の店舗情報の整備が必要です。

外部のGoogle Fontsを読み込んでいます。写真素材は含めていません。
