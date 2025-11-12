# チュートリアル03: Gmail自動化

## 目標

GmailをGASで操作し、自動メール送信を学びます。

## 学習内容

- メールの送信
- HTMLメールの作成
- スプレッドシートのデータをメール送信
- 定型メールの自動化

## 所要時間

約25分

## 注意事項

このチュートリアルでは実際にメールを送信します。**必ず自分のメールアドレスでテストしてください。**

## ステップ1: シンプルなメール送信

### 基本的なメール送信

```javascript
/**
 * シンプルなメールを送信
 */
function sendSimpleEmail() {
  // 自分のメールアドレスに変更してください
  let recipient = "your-email@example.com";

  GmailApp.sendEmail(
    recipient,                    // 宛先
    "テストメール",                // 件名
    "これはGASからの送信テストです。"  // 本文
  );

  Logger.log("メールを送信しました");
}
```

**実行前に**:
1. `your-email@example.com`を自分のメールアドレスに変更
2. 実行して、メールが届くか確認

## ステップ2: 詳細なメール送信

### 件名と本文を変数で管理

```javascript
/**
 * 変数を使ったメール送信
 */
function sendEmailWithVariables() {
  let recipient = "your-email@example.com";  // 変更してください
  let subject = "重要なお知らせ";

  let body = `
こんにちは！

これは Google Apps Script からの自動送信メールです。

以下の情報をお知らせします：
・日時: 2025年12月1日 10:00
・場所: オンライン
・内容: GAS勉強会

よろしくお願いします。
`;

  GmailApp.sendEmail(recipient, subject, body);

  Logger.log("メールを送信しました");
}
```

## ステップ3: オプション付きメール

### CC、BCCを含むメール

```javascript
/**
 * オプション付きメール送信
 */
function sendEmailWithOptions() {
  let recipient = "to@example.com";      // 宛先
  let cc = "cc@example.com";             // CC（必要に応じて変更）
  let bcc = "bcc@example.com";           // BCC（必要に応じて変更）
  let subject = "オプション付きメール";
  let body = "CC、BCCを含むメールです。";

  let options = {
    cc: cc,
    bcc: bcc,
    name: "送信者名",                    // 送信者名を指定
    replyTo: "reply@example.com"        // 返信先
  };

  GmailApp.sendEmail(recipient, subject, body, options);

  Logger.log("オプション付きメールを送信しました");
}
```

## ステップ4: HTMLメール

### 見やすいHTMLメール

```javascript
/**
 * HTMLメールを送信
 */
function sendHtmlEmail() {
  let recipient = "your-email@example.com";  // 変更してください
  let subject = "HTMLメールのテスト";

  // プレーンテキスト版（HTMLが表示できない場合）
  let body = "HTMLが表示できない場合のテキストです。";

  // HTML版
  let htmlBody = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; }
        h1 { color: #4285f4; }
        .info { background-color: #f0f0f0; padding: 15px; border-radius: 5px; }
        .highlight { color: #ea4335; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>HTMLメールのサンプル</h1>

      <p>こんにちは！</p>

      <div class="info">
        <h2>イベント情報</h2>
        <ul>
          <li><strong>日時:</strong> 2025年12月1日 10:00</li>
          <li><strong>場所:</strong> オンライン</li>
          <li><strong>内容:</strong> GAS勉強会</li>
        </ul>
      </div>

      <p class="highlight">参加をお待ちしております！</p>

      <p>
        詳細は<a href="https://example.com">こちら</a>をご覧ください。
      </p>
    </body>
    </html>
  `;

  let options = {
    htmlBody: htmlBody
  };

  GmailApp.sendEmail(recipient, subject, body, options);

  Logger.log("HTMLメールを送信しました");
}
```

## ステップ5: スプレッドシートのデータをメール送信

### 準備：サンプルデータ

スプレッドシートに以下のデータを入力してください：

| A列（メールアドレス） | B列（名前） | C列（ポイント） |
|-------------------|----------|-------------|
| user1@example.com | 太郎     | 100         |
| user2@example.com | 花子     | 85          |
| user3@example.com | 次郎     | 92          |

**注意**: A列のメールアドレスは自分のアドレスに変更してください（テスト用）

### 全員に一斉送信

```javascript
/**
 * スプレッドシートのデータから一斉メール送信
 */
function sendBulkEmail() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // データを取得
  let data = sheet.getRange("A1:C3").getValues();

  // 各行をループ
  for (let i = 0; i < data.length; i++) {
    let email = data[i][0];
    let name = data[i][1];
    let points = data[i][2];

    // 件名
    let subject = name + "様への通知";

    // 本文（個人ごとにカスタマイズ）
    let body = `
${name}様

いつもご利用ありがとうございます。

現在のポイント: ${points}ポイント

引き続きよろしくお願いいたします。
`;

    // メール送信
    GmailApp.sendEmail(email, subject, body);

    Logger.log(name + "さんにメールを送信しました");

    // 送信間隔を空ける（推奨）
    Utilities.sleep(1000);  // 1秒待機
  }

  Logger.log("全員にメール送信完了");
}
```

## ステップ6: レポートメールの自動送信

### スプレッドシートの集計結果をメール送信

```javascript
/**
 * 日次レポートをメールで送信
 */
function sendDailyReport() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // データを取得（B列が点数と仮定）
  let lastRow = sheet.getLastRow();
  let scores = sheet.getRange(2, 2, lastRow - 1, 1).getValues();

  // 統計を計算
  let total = 0;
  let max = scores[0][0];
  let min = scores[0][0];

  for (let i = 0; i < scores.length; i++) {
    let score = scores[i][0];
    total += score;
    if (score > max) max = score;
    if (score < min) min = score;
  }

  let average = total / scores.length;

  // 現在の日付
  let today = new Date();
  let dateStr = Utilities.formatDate(today, "JST", "yyyy年MM月dd日");

  // メール内容
  let recipient = "your-email@example.com";  // 変更してください
  let subject = dateStr + " デイリーレポート";

  let body = `
${dateStr} のレポート

【統計情報】
データ数: ${scores.length}件
合計: ${total}点
平均: ${average.toFixed(2)}点
最高点: ${max}点
最低点: ${min}点

自動送信システムより
`;

  GmailApp.sendEmail(recipient, subject, body);

  Logger.log("レポートを送信しました");
}
```

### HTMLレポート版

```javascript
/**
 * HTMLフォーマットのレポートを送信
 */
function sendHtmlReport() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // データを取得
  let data = sheet.getRange("A1:C" + sheet.getLastRow()).getValues();

  // HTML作成
  let htmlBody = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #4285f4; color: white; }
        tr:nth-child(even) { background-color: #f2f2f2; }
      </style>
    </head>
    <body>
      <h1>成績一覧</h1>
      <table>
        <tr>
          <th>名前</th>
          <th>点数</th>
          <th>科目</th>
        </tr>
  `;

  // データ行を追加
  for (let i = 0; i < data.length; i++) {
    htmlBody += `
        <tr>
          <td>${data[i][0]}</td>
          <td>${data[i][1]}</td>
          <td>${data[i][2]}</td>
        </tr>
    `;
  }

  htmlBody += `
      </table>
      <p>自動生成レポート</p>
    </body>
    </html>
  `;

  let recipient = "your-email@example.com";  // 変更してください
  let subject = "成績一覧レポート";
  let body = "HTMLが表示できない場合のテキスト";

  let options = {
    htmlBody: htmlBody
  };

  GmailApp.sendEmail(recipient, subject, body, options);

  Logger.log("HTMLレポートを送信しました");
}
```

## ステップ7: 条件付きメール送信

### 特定の条件でのみ送信

```javascript
/**
 * 80点以上の人にのみメール送信
 */
function sendEmailToHighScorers() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let data = sheet.getRange("A1:C" + sheet.getLastRow()).getValues();

  for (let i = 0; i < data.length; i++) {
    let email = "your-email@example.com";  // 実際はdata[i][0]などから取得
    let name = data[i][0];
    let score = data[i][1];

    // 80点以上の場合のみ送信
    if (score >= 80) {
      let subject = name + "様へ - 優秀成績のお知らせ";
      let body = `
${name}様

おめでとうございます！
あなたの成績は${score}点でした。

引き続き頑張ってください！
`;

      GmailApp.sendEmail(email, subject, body);
      Logger.log(name + "さん（" + score + "点）にメールを送信しました");
    }
  }

  Logger.log("条件付きメール送信完了");
}
```

## ステップ8: エラーハンドリング

### 安全なメール送信

```javascript
/**
 * エラー処理付きメール送信
 */
function sendEmailWithErrorHandling() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let data = sheet.getRange("A1:C" + sheet.getLastRow()).getValues();

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < data.length; i++) {
    try {
      let email = data[i][0];
      let name = data[i][1];
      let score = data[i][2];

      // メールアドレスが空でないかチェック
      if (!email || email === "") {
        Logger.log((i + 1) + "行目: メールアドレスが空です");
        failCount++;
        continue;
      }

      // メール送信
      let subject = "通知";
      let body = name + "様へのメッセージ";

      GmailApp.sendEmail(email, subject, body);

      successCount++;
      Logger.log((i + 1) + "行目: 送信成功");

      // 待機
      Utilities.sleep(1000);

    } catch (error) {
      Logger.log((i + 1) + "行目: エラー - " + error.message);
      failCount++;
    }
  }

  Logger.log("送信完了 - 成功: " + successCount + "件、失敗: " + failCount + "件");
}
```

## 実践課題

### 課題: メール送信記録システム

送信したメールの記録を残すシステムを作りましょう：

```javascript
/**
 * メール送信と記録
 */
function sendAndLogEmail(recipient, subject, body) {
  try {
    // メール送信
    GmailApp.sendEmail(recipient, subject, body);

    // 送信記録を別シートに保存
    let logSheet = SpreadsheetApp.getActiveSpreadsheet()
      .getSheetByName("送信ログ");

    if (!logSheet) {
      logSheet = SpreadsheetApp.getActiveSpreadsheet()
        .insertSheet("送信ログ");
      logSheet.getRange("A1:D1").setValues([
        ["日時", "宛先", "件名", "ステータス"]
      ]);
    }

    let lastRow = logSheet.getLastRow();
    let timestamp = new Date();

    logSheet.getRange(lastRow + 1, 1, 1, 4).setValues([
      [timestamp, recipient, subject, "成功"]
    ]);

    Logger.log("メール送信成功: " + recipient);
    return true;

  } catch (error) {
    Logger.log("メール送信エラー: " + error.message);
    return false;
  }
}
```

## カスタムメニュー

```javascript
/**
 * カスタムメニューを追加
 */
function onOpen() {
  let ui = SpreadsheetApp.getUi();

  ui.createMenu("メール送信")
    .addItem("テストメール送信", "sendSimpleEmail")
    .addItem("HTMLメール送信", "sendHtmlEmail")
    .addSeparator()
    .addItem("一斉送信", "sendBulkEmail")
    .addItem("レポート送信", "sendDailyReport")
    .addToUi();
}
```

## 学んだこと

- `GmailApp.sendEmail()`でメール送信
- オプション（CC、BCC、返信先など）の設定
- HTMLメールの作成
- スプレッドシートのデータからメール生成
- エラーハンドリング
- 送信記録の保存

## 注意事項

### Gmail送信制限

Googleアカウントには1日の送信上限があります：
- 通常のGoogleアカウント: 1日500通
- Google Workspaceアカウント: 1日2,000通

大量送信する場合は注意してください。

### ベストプラクティス

1. **テストは必ず自分宛てに**: 誤送信を防ぐ
2. **送信間隔を空ける**: `Utilities.sleep(1000)`で1秒待機
3. **エラーハンドリング**: try-catchで安全に
4. **送信記録を残す**: トラブル時の追跡用

## 次のステップ

Gmail連携ができたら、次はGoogleフォーム連携を学びましょう！

**次へ**: [チュートリアル04: フォーム連携](../04_form/)

## 参考リンク

- [GmailApp - 公式ドキュメント](https://developers.google.com/apps-script/reference/gmail/gmail-app)
- [送信制限 - 公式ドキュメント](https://developers.google.com/apps-script/guides/services/quotas)
