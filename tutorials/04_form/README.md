# チュートリアル04: Googleフォーム連携

## 目標

Googleフォームの回答を自動処理する方法を学びます。

## 学習内容

- Googleフォームの作成
- 回答をスプレッドシートで受け取る
- トリガーで自動処理
- 回答者に自動返信メール

## 所要時間

約30分

## ステップ1: Googleフォームの作成

### フォームを作成

1. [Google フォーム](https://forms.google.com/)を開く
2. 「+」ボタンで新しいフォームを作成
3. タイトル: 「イベント参加申込フォーム」

### 質問を追加

以下の質問を追加してください：

1. **お名前**（記述式）
   - 必須にチェック

2. **メールアドレス**（記述式）
   - 必須にチェック
   - 回答の検証: テキスト → メールアドレス

3. **参加希望日**（ラジオボタン）
   - 選択肢: 2025年12月1日、2025年12月2日、2025年12月3日
   - 必須にチェック

4. **備考**（段落）
   - 任意

### スプレッドシートとリンク

1. フォームの「回答」タブをクリック
2. スプレッドシートアイコンをクリック
3. 「新しいスプレッドシートを作成」を選択
4. スプレッドシート名: 「フォーム回答」
5. 作成をクリック

## ステップ2: 回答データの確認

### テスト送信

1. フォームの右上「送信」ボタンをクリック
2. リンクアイコンをクリックしてURLをコピー
3. 新しいタブでそのURLを開く
4. テストデータを入力して送信

### スプレッドシートで確認

スプレッドシートを開くと、以下のような列ができています：
- A列: タイムスタンプ
- B列: お名前
- C列: メールアドレス
- D列: 参加希望日
- E列: 備考

## ステップ3: 基本的な回答処理

スプレッドシートで「拡張機能」→「Apps Script」を開きます。

### 最新の回答を取得

```javascript
/**
 * 最新の回答を取得して表示
 */
function getLatestResponse() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // 最終行（最新の回答）を取得
  let lastRow = sheet.getLastRow();

  // データが存在するかチェック
  if (lastRow < 2) {
    Logger.log("まだ回答がありません");
    return;
  }

  // 最新行のデータを取得
  let data = sheet.getRange(lastRow, 1, 1, 5).getValues()[0];

  let timestamp = data[0];
  let name = data[1];
  let email = data[2];
  let date = data[3];
  let note = data[4];

  Logger.log("=== 最新の回答 ===");
  Logger.log("受付日時: " + timestamp);
  Logger.log("名前: " + name);
  Logger.log("メール: " + email);
  Logger.log("参加日: " + date);
  Logger.log("備考: " + note);
}
```

## ステップ4: 自動返信メール

### 回答者に自動でメール送信

```javascript
/**
 * 最新の回答者に自動返信メールを送信
 */
function sendConfirmationEmail() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    Logger.log("回答がありません");
    return;
  }

  // 最新行のデータを取得
  let data = sheet.getRange(lastRow, 1, 1, 5).getValues()[0];

  let name = data[1];
  let email = data[2];
  let date = data[3];

  // メール内容
  let subject = "【自動返信】参加申込を受け付けました";

  let body = `
${name}様

この度は、イベントへの参加申込をいただき、ありがとうございます。

【申込内容】
お名前: ${name}
参加希望日: ${date}

当日お会いできることを楽しみにしております。

---
このメールは自動送信です。
`;

  // メール送信
  try {
    GmailApp.sendEmail(email, subject, body);
    Logger.log(name + "様にメールを送信しました");
  } catch (error) {
    Logger.log("メール送信エラー: " + error.message);
  }
}
```

## ステップ5: トリガーの設定

フォーム送信時に自動でメールを送信するように設定します。

### 方法1: 手動でトリガー設定

1. Apps Scriptエディタで左側の「トリガー」（時計アイコン）をクリック
2. 右下の「トリガーを追加」をクリック
3. 以下のように設定：
   - 実行する関数: `sendConfirmationEmail`
   - イベントのソース: `スプレッドシートから`
   - イベントの種類: `フォーム送信時`
4. 「保存」をクリック

### 方法2: コードでトリガー作成

```javascript
/**
 * フォーム送信トリガーを作成（初回のみ実行）
 */
function createFormSubmitTrigger() {
  // 既存のトリガーを削除（重複防止）
  let triggers = ScriptApp.getProjectTriggers();
  for (let trigger of triggers) {
    if (trigger.getHandlerFunction() === "onFormSubmit") {
      ScriptApp.deleteTrigger(trigger);
    }
  }

  // 新しいトリガーを作成
  ScriptApp.newTrigger("onFormSubmit")
    .forSpreadsheet(SpreadsheetApp.getActive())
    .onFormSubmit()
    .create();

  Logger.log("トリガーを作成しました");
}
```

### トリガー用の関数

```javascript
/**
 * フォーム送信時に自動実行される関数
 * @param {Object} e - イベントオブジェクト
 */
function onFormSubmit(e) {
  try {
    // イベントオブジェクトから値を取得
    let values = e.values;

    let timestamp = values[0];
    let name = values[1];
    let email = values[2];
    let date = values[3];
    let note = values[4];

    // メール送信
    let subject = "【自動返信】参加申込を受け付けました";

    let body = `
${name}様

この度は、イベントへの参加申込をいただき、ありがとうございます。

【申込内容】
お名前: ${name}
参加希望日: ${date}
備考: ${note}

当日お会いできることを楽しみにしております。

受付日時: ${Utilities.formatDate(new Date(timestamp), "JST", "yyyy年MM月dd日 HH:mm")}

---
このメールは自動送信です。
`;

    GmailApp.sendEmail(email, subject, body);

    // ログに記録
    Logger.log(name + "様(" + email + ")に確認メールを送信しました");

  } catch (error) {
    Logger.log("エラー: " + error.message);

    // エラー通知（管理者へ）
    GmailApp.sendEmail(
      "admin@example.com",  // 管理者のメールアドレスに変更
      "フォーム処理エラー",
      "エラー内容: " + error.message
    );
  }
}
```

## ステップ6: 管理者への通知

### 新規申込を管理者にも通知

```javascript
/**
 * 管理者に新規申込を通知
 * @param {Object} e - イベントオブジェクト
 */
function notifyAdmin(e) {
  let values = e.values;

  let name = values[1];
  let email = values[2];
  let date = values[3];
  let note = values[4];

  let adminEmail = "admin@example.com";  // 管理者のメールアドレスに変更
  let subject = "【新規申込】" + name + "様からの申込";

  let body = `
新規申込がありました。

【申込者情報】
お名前: ${name}
メールアドレス: ${email}
参加希望日: ${date}
備考: ${note}

---
自動通知システム
`;

  GmailApp.sendEmail(adminEmail, subject, body);
}
```

### 両方を実行するように統合

```javascript
/**
 * フォーム送信時の処理（統合版）
 * @param {Object} e - イベントオブジェクト
 */
function onFormSubmit(e) {
  try {
    let values = e.values;

    let timestamp = values[0];
    let name = values[1];
    let email = values[2];
    let date = values[3];
    let note = values[4];

    // 1. 回答者に確認メールを送信
    sendConfirmationToUser(name, email, date, note);

    // 2. 管理者に通知メールを送信
    sendNotificationToAdmin(name, email, date, note);

    // 3. ステータス列に「送信済み」と記録
    let sheet = SpreadsheetApp.getActiveSheet();
    let lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 6).setValue("メール送信済み");

    Logger.log("処理完了: " + name + "様");

  } catch (error) {
    Logger.log("エラー: " + error.message);
  }
}

/**
 * 回答者に確認メールを送信
 */
function sendConfirmationToUser(name, email, date, note) {
  let subject = "【自動返信】参加申込を受け付けました";

  let body = `
${name}様

この度は、イベントへの参加申込をいただき、ありがとうございます。

【申込内容】
お名前: ${name}
参加希望日: ${date}
備考: ${note || "なし"}

当日お会いできることを楽しみにしております。

---
このメールは自動送信です。
`;

  GmailApp.sendEmail(email, subject, body);
}

/**
 * 管理者に通知メールを送信
 */
function sendNotificationToAdmin(name, email, date, note) {
  let adminEmail = "admin@example.com";  // 変更してください
  let subject = "【新規申込】" + name + "様";

  let body = `
新規申込がありました。

【申込者情報】
お名前: ${name}
メールアドレス: ${email}
参加希望日: ${date}
備考: ${note || "なし"}
`;

  GmailApp.sendEmail(adminEmail, subject, body);
}
```

## ステップ7: 参加者リストの作成

### 日付ごとの参加者リスト

```javascript
/**
 * 日付ごとの参加者リストを作成
 */
function createParticipantList() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    Logger.log("データがありません");
    return;
  }

  // データを取得（ヘッダー行を除く）
  let data = sheet.getRange(2, 1, lastRow - 1, 5).getValues();

  // 日付ごとに分類
  let participants = {};

  for (let row of data) {
    let name = row[1];
    let email = row[2];
    let date = row[3];

    if (!participants[date]) {
      participants[date] = [];
    }

    participants[date].push({
      name: name,
      email: email
    });
  }

  // 結果を別シートに出力
  let listSheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("参加者リスト");

  if (!listSheet) {
    listSheet = SpreadsheetApp.getActiveSpreadsheet()
      .insertSheet("参加者リスト");
  }

  // シートをクリア
  listSheet.clear();

  let row = 1;

  // 日付ごとに書き込み
  for (let date in participants) {
    listSheet.getRange(row, 1).setValue(date);
    listSheet.getRange(row, 1).setFontWeight("bold");
    row++;

    listSheet.getRange(row, 1, 1, 2).setValues([["名前", "メールアドレス"]]);
    row++;

    for (let person of participants[date]) {
      listSheet.getRange(row, 1, 1, 2).setValues([
        [person.name, person.email]
      ]);
      row++;
    }

    row++;  // 空行
  }

  Logger.log("参加者リストを作成しました");
}
```

## ステップ8: HTMLメールでの返信

### よりきれいな確認メール

```javascript
/**
 * HTMLフォーマットの確認メールを送信
 */
function sendHtmlConfirmation(name, email, date, note) {
  let subject = "【自動返信】参加申込を受け付けました";

  let body = name + "様への確認メール";  // プレーンテキスト版

  let htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background-color: #4285f4; color: white; padding: 20px; text-align: center; }
    .content { padding: 20px; background-color: #f9f9f9; }
    .info-box { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #4285f4; }
    .footer { text-align: center; color: #666; font-size: 12px; padding: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>参加申込受付完了</h1>
    </div>

    <div class="content">
      <p>${name}様</p>

      <p>この度は、イベントへの参加申込をいただき、ありがとうございます。</p>

      <div class="info-box">
        <h3>📋 申込内容</h3>
        <p><strong>お名前:</strong> ${name}</p>
        <p><strong>参加希望日:</strong> ${date}</p>
        <p><strong>備考:</strong> ${note || "なし"}</p>
      </div>

      <p>当日お会いできることを楽しみにしております。</p>

      <p>ご質問等ございましたら、このメールに返信してください。</p>
    </div>

    <div class="footer">
      <p>このメールは自動送信です。</p>
    </div>
  </div>
</body>
</html>
`;

  let options = {
    htmlBody: htmlBody
  };

  GmailApp.sendEmail(email, subject, body, options);
}
```

## 学んだこと

- Googleフォームとスプレッドシートの連携
- フォーム送信トリガーの設定
- イベントオブジェクトからのデータ取得
- 自動返信メールの送信
- 管理者への通知
- 参加者リストの自動作成

## 実践テスト

1. トリガーを設定
2. フォームに自分で回答を送信
3. 自動的に確認メールが届くか確認
4. スプレッドシートに「メール送信済み」と記録されているか確認

## トラブルシューティング

### Q: トリガーが動作しない
**A**:
- トリガーが正しく設定されているか確認
- 権限の承認がされているか確認
- エラーログを確認（トリガーページの「実行数」から確認）

### Q: メールが届かない
**A**:
- 迷惑メールフォルダを確認
- メールアドレスが正しいか確認
- Gmail送信制限に達していないか確認

### Q: エラーが出る
**A**:
- イベントオブジェクト`e`が正しく取得できているか確認
- 列の順番が想定と合っているか確認

## 次のステップ

これでチュートリアルは完了です！次はサンプルコードや練習問題に挑戦しましょう。

**次へ**: [サンプルコード集](../../examples/)

## 参考リンク

- [FormApp - 公式ドキュメント](https://developers.google.com/apps-script/reference/forms/)
- [トリガー - 公式ドキュメント](https://developers.google.com/apps-script/guides/triggers/)
