# チュートリアル01: Hello World

## 目標

GASの基本を学び、最初のプログラムを作成します。

## 学習内容

- Apps Scriptエディタの使い方
- 関数の作成
- Logger.logでログ出力
- スクリプトの実行

## 所要時間

約15分

## ステップ1: プロジェクトの作成

1. [Google ドライブ](https://drive.google.com/)を開く
2. 「新規」→「Google スプレッドシート」→「空白のスプレッドシート」
3. スプレッドシート名を「GAS練習」に変更
4. メニューから「拡張機能」→「Apps Script」を選択

## ステップ2: Hello Worldプログラム

エディタに表示されている既存のコードを削除して、以下のコードを書いてください：

```javascript
/**
 * Hello Worldを表示する関数
 */
function sayHello() {
  Logger.log("Hello, World!");
  Logger.log("ようこそGASの世界へ！");
}
```

### コードの説明

- `function sayHello()`: `sayHello`という名前の関数を定義
- `Logger.log()`: ログに文字列を出力する
- `/** */`: 複数行コメント。関数の説明を書く

## ステップ3: 保存と実行

1. **保存する**
   - `Ctrl + S`（Windows）または`Command + S`（Mac）を押す
   - プロジェクト名を「01_Hello_World」に変更

2. **実行する**
   - 上部の関数選択で「sayHello」が選択されていることを確認
   - 「▶実行」ボタンをクリック

3. **初回実行時の承認**
   - 「承認が必要です」と表示されたら「権限を確認」をクリック
   - Googleアカウントを選択
   - 「詳細」をクリック→「（プロジェクト名）に移動」をクリック
   - 「許可」をクリック

4. **結果を確認**
   - 画面下部の「実行ログ」をクリック
   - 以下のように表示されれば成功！
   ```
   Hello, World!
   ようこそGASの世界へ！
   ```

## ステップ4: 機能を追加してみよう

### 課題1: 自己紹介プログラム

新しい関数を追加してください：

```javascript
/**
 * 自己紹介を表示する関数
 */
function introduce() {
  let name = "太郎";  // 自分の名前に変更してください
  let age = 25;       // 自分の年齢に変更してください

  Logger.log("名前: " + name);
  Logger.log("年齢: " + age + "歳");
  Logger.log("GASの学習を始めました！");
}
```

実行方法：
1. 関数選択で「introduce」を選択
2. 「▶実行」ボタンをクリック
3. 実行ログを確認

### 課題2: 計算プログラム

計算結果を表示する関数を作ってみましょう：

```javascript
/**
 * 簡単な計算を行う関数
 */
function calculate() {
  let a = 10;
  let b = 5;

  Logger.log("a = " + a);
  Logger.log("b = " + b);
  Logger.log("a + b = " + (a + b));
  Logger.log("a - b = " + (a - b));
  Logger.log("a × b = " + (a * b));
  Logger.log("a ÷ b = " + (a / b));
}
```

**注意**: `(a + b)`のようにカッコで囲むのは、文字列連結ではなく計算を優先するためです。

### 課題3: 繰り返し表示

for文を使って繰り返し表示してみましょう：

```javascript
/**
 * カウントダウンを表示する関数
 */
function countdown() {
  Logger.log("カウントダウン開始！");

  for (let i = 5; i >= 1; i--) {
    Logger.log(i);
  }

  Logger.log("発射！🚀");
}
```

## ステップ5: スプレッドシートに出力してみよう

ログだけでなく、スプレッドシートにも出力できます：

```javascript
/**
 * スプレッドシートに書き込む関数
 */
function writeToSheet() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // A1セルに書き込む
  sheet.getRange("A1").setValue("Hello, Spreadsheet!");

  // B1セルに現在時刻を書き込む
  let now = new Date();
  sheet.getRange("B1").setValue(now);

  Logger.log("スプレッドシートに書き込みました！");
}
```

実行後、スプレッドシートのタブに戻って、A1とB1セルを確認してください！

## ステップ6: カスタムメニューを追加

スプレッドシートにオリジナルのメニューを追加します：

```javascript
/**
 * スプレッドシートを開いたときに実行される関数
 */
function onOpen() {
  let ui = SpreadsheetApp.getUi();
  ui.createMenu("マイメニュー")
    .addItem("Hello World", "sayHello")
    .addItem("自己紹介", "introduce")
    .addItem("カウントダウン", "countdown")
    .addToUi();
}
```

### 確認方法

1. スプレッドシートを一度閉じる
2. もう一度開く
3. メニューバーに「マイメニュー」が追加されているはず
4. メニューから各項目を選択して実行

## 完成コード

すべてをまとめたコードです：

```javascript
/**
 * スプレッドシートを開いたときに実行
 */
function onOpen() {
  let ui = SpreadsheetApp.getUi();
  ui.createMenu("マイメニュー")
    .addItem("Hello World", "sayHello")
    .addItem("自己紹介", "introduce")
    .addItem("計算", "calculate")
    .addItem("カウントダウン", "countdown")
    .addItem("シートに書き込み", "writeToSheet")
    .addToUi();
}

/**
 * Hello Worldを表示
 */
function sayHello() {
  Logger.log("Hello, World!");
  Logger.log("ようこそGASの世界へ！");
}

/**
 * 自己紹介を表示
 */
function introduce() {
  let name = "太郎";
  let age = 25;

  Logger.log("名前: " + name);
  Logger.log("年齢: " + age + "歳");
  Logger.log("GASの学習を始めました！");
}

/**
 * 簡単な計算
 */
function calculate() {
  let a = 10;
  let b = 5;

  Logger.log("a = " + a);
  Logger.log("b = " + b);
  Logger.log("a + b = " + (a + b));
  Logger.log("a - b = " + (a - b));
  Logger.log("a × b = " + (a * b));
  Logger.log("a ÷ b = " + (a / b));
}

/**
 * カウントダウン
 */
function countdown() {
  Logger.log("カウントダウン開始！");

  for (let i = 5; i >= 1; i--) {
    Logger.log(i);
  }

  Logger.log("発射！");
}

/**
 * スプレッドシートに書き込み
 */
function writeToSheet() {
  let sheet = SpreadsheetApp.getActiveSheet();

  sheet.getRange("A1").setValue("Hello, Spreadsheet!");

  let now = new Date();
  sheet.getRange("B1").setValue(now);

  Logger.log("スプレッドシートに書き込みました！");
}
```

## 学んだこと

- Apps Scriptエディタの基本操作
- 関数の定義と実行
- Logger.logでログ出力
- 変数の使い方
- スプレッドシートへの書き込み
- カスタムメニューの追加

## 次のステップ

Hello Worldができたら、次はスプレッドシート操作を学びましょう！

**次へ**: [チュートリアル02: スプレッドシート操作](../02_spreadsheet/)

## トラブルシューティング

### Q: 実行ログが表示されない
**A**: 画面下部の「実行ログ」タブをクリックしてください。見つからない場合は、画面下部の「ログ」アイコンをクリックしてください。

### Q: 「承認が必要です」が何度も出る
**A**: ブラウザのポップアップブロックが有効になっている可能性があります。アドレスバー付近のアイコンからポップアップを許可してください。

### Q: カスタムメニューが表示されない
**A**: スプレッドシートを一度閉じて、もう一度開いてください。`onOpen()`関数はスプレッドシートを開いたときに実行されます。

### Q: エラーが出る
**A**:
- コードのスペルミスをチェック
- カッコ`{}`が正しく閉じられているか確認
- セミコロン`;`が抜けていないか確認
- 大文字小文字が正しいか確認

## 参考リンク

- [Logger.log - 公式ドキュメント](https://developers.google.com/apps-script/reference/base/logger)
- [SpreadsheetApp - 公式ドキュメント](https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet-app)
