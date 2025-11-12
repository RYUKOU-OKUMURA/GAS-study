# 05. 実践的な使い方

実務で役立つテクニックとベストプラクティスを学びましょう。

## エラーハンドリング

プログラムは予期しないエラーが起きることがあります。エラーを適切に処理しましょう。

### try-catch文

```javascript
function safeReadCell() {
  try {
    // エラーが起きるかもしれない処理
    let sheet = SpreadsheetApp.getActiveSheet();
    let value = sheet.getRange("A1").getValue();
    Logger.log(value);

  } catch (error) {
    // エラーが起きたときの処理
    Logger.log("エラーが発生しました: " + error.message);

    // エラーをメールで通知
    GmailApp.sendEmail(
      "admin@example.com",
      "スクリプトエラー",
      "エラー内容: " + error.message
    );
  }
}
```

### 実践的なエラーハンドリング

```javascript
function processData() {
  try {
    let sheet = SpreadsheetApp.getActiveSheet();

    // データが存在するか確認
    if (sheet.getLastRow() < 2) {
      throw new Error("データが存在しません");
    }

    let data = sheet.getRange("A2:B" + sheet.getLastRow()).getValues();

    // データを処理
    for (let row of data) {
      if (!row[0] || !row[1]) {
        Logger.log("スキップ: 空のセルがあります");
        continue;
      }

      // 処理...
    }

  } catch (error) {
    Logger.log("エラー: " + error.message);
    Browser.msgBox("エラーが発生しました: " + error.message);
    throw error;  // エラーを再度投げる
  }
}
```

## ログの活用

デバッグや監視のためにログを残しましょう。

### 基本的なログ

```javascript
function useLogger() {
  Logger.log("処理を開始します");

  let startTime = new Date();
  // 何か処理...
  let endTime = new Date();

  let duration = (endTime - startTime) / 1000;
  Logger.log("処理時間: " + duration + "秒");
}
```

### スプレッドシートにログを記録

```javascript
function logToSheet(message) {
  let logSheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("ログ");

  // ログシートがなければ作成
  if (!logSheet) {
    logSheet = SpreadsheetApp.getActiveSpreadsheet()
      .insertSheet("ログ");
    logSheet.getRange("A1:C1").setValues([["日時", "メッセージ", "ステータス"]]);
  }

  let lastRow = logSheet.getLastRow();
  let timestamp = new Date();

  logSheet.getRange(lastRow + 1, 1, 1, 2).setValues([
    [timestamp, message]
  ]);
}

// 使用例
function processWithLogging() {
  logToSheet("処理を開始しました");

  try {
    // 処理...
    logToSheet("処理が完了しました");
  } catch (error) {
    logToSheet("エラー: " + error.message);
  }
}
```

## パフォーマンスの最適化

処理を高速化するテクニックです。

### 悪い例：セルを1つずつ読み書き

```javascript
// 遅い！
function slowMethod() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // 100回セルにアクセス = 遅い
  for (let i = 1; i <= 100; i++) {
    let value = sheet.getRange(i, 1).getValue();
    sheet.getRange(i, 2).setValue(value * 2);
  }
}
```

### 良い例：まとめて読み書き

```javascript
// 速い！
function fastMethod() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // 1回でデータを取得
  let data = sheet.getRange(1, 1, 100, 1).getValues();

  // メモリ上で処理
  let results = [];
  for (let i = 0; i < data.length; i++) {
    results.push([data[i][0] * 2]);
  }

  // 1回でまとめて書き込み
  sheet.getRange(1, 2, 100, 1).setValues(results);
}
```

### パフォーマンス計測

```javascript
function measurePerformance() {
  let startTime = new Date().getTime();

  // 処理...

  let endTime = new Date().getTime();
  let duration = endTime - startTime;

  Logger.log("実行時間: " + duration + "ミリ秒");
}
```

## カスタムメニューの追加

スプレッドシートにオリジナルのメニューを追加できます。

```javascript
function onOpen() {
  let ui = SpreadsheetApp.getUi();

  ui.createMenu("カスタムメニュー")
    .addItem("レポート送信", "sendReport")
    .addItem("データ更新", "updateData")
    .addSeparator()
    .addSubMenu(ui.createMenu("詳細オプション")
      .addItem("設定", "showSettings")
      .addItem("ヘルプ", "showHelp"))
    .addToUi();
}

function sendReport() {
  Browser.msgBox("レポートを送信しました");
}

function updateData() {
  Browser.msgBox("データを更新しました");
}
```

### サイドバーの表示

```javascript
function showSidebar() {
  let html = HtmlService.createHtmlOutput(`
    <html>
      <body>
        <h2>サイドバー</h2>
        <p>ここにコンテンツを表示</p>
        <button onclick="google.script.run.doSomething()">実行</button>
      </body>
    </html>
  `).setTitle("マイツール");

  SpreadsheetApp.getUi().showSidebar(html);
}

function doSomething() {
  Logger.log("実行されました");
}
```

## プロパティサービス

設定値を保存・取得できます。

```javascript
// 設定を保存
function saveSettings() {
  let properties = PropertiesService.getScriptProperties();

  properties.setProperty("API_KEY", "your-api-key");
  properties.setProperty("EMAIL", "admin@example.com");

  Logger.log("設定を保存しました");
}

// 設定を取得
function getSettings() {
  let properties = PropertiesService.getScriptProperties();

  let apiKey = properties.getProperty("API_KEY");
  let email = properties.getProperty("EMAIL");

  Logger.log("API Key: " + apiKey);
  Logger.log("Email: " + email);
}

// 設定を削除
function deleteSettings() {
  let properties = PropertiesService.getScriptProperties();
  properties.deleteProperty("API_KEY");
}
```

### プロパティの種類

```javascript
// スクリプトプロパティ（すべてのユーザーで共有）
PropertiesService.getScriptProperties();

// ユーザープロパティ（ユーザーごとに異なる）
PropertiesService.getUserProperties();

// ドキュメントプロパティ（ドキュメントごと）
PropertiesService.getDocumentProperties();
```

## バッチ処理

大量データを処理する方法です。

```javascript
function batchProcess() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let lastRow = sheet.getLastRow();

  let batchSize = 100;  // 100行ずつ処理

  for (let startRow = 2; startRow <= lastRow; startRow += batchSize) {
    // 処理する行数を計算
    let numRows = Math.min(batchSize, lastRow - startRow + 1);

    // データを取得
    let data = sheet.getRange(startRow, 1, numRows, 2).getValues();

    // 処理
    let results = [];
    for (let row of data) {
      // 何か処理...
      results.push([row[0] + " - 処理済み"]);
    }

    // 書き込み
    sheet.getRange(startRow, 3, numRows, 1).setValues(results);

    Logger.log(startRow + "行目から" + (startRow + numRows - 1) + "行目まで処理完了");

    // 実行時間制限対策：少し待機
    Utilities.sleep(100);
  }
}
```

## 日付の扱い

日付は扱いが難しいので、よく使うパターンを覚えましょう。

```javascript
function handleDates() {
  // 現在日時
  let now = new Date();
  Logger.log("現在: " + now);

  // 特定の日時を作成
  let specificDate = new Date("2025-12-25 09:00:00");
  Logger.log("クリスマス: " + specificDate);

  // 日時の計算
  let tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);  // 明日
  Logger.log("明日: " + tomorrow);

  let nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);  // 1週間後
  Logger.log("来週: " + nextWeek);

  // 日付のフォーマット
  let formatted = Utilities.formatDate(
    now,
    "JST",
    "yyyy年MM月dd日 HH:mm:ss"
  );
  Logger.log("フォーマット済み: " + formatted);

  // 日付の比較
  if (now < nextWeek) {
    Logger.log("現在は来週より前です");
  }

  // 日数の差を計算
  let diff = nextWeek - now;
  let days = diff / (1000 * 60 * 60 * 24);
  Logger.log("来週まで: " + days + "日");
}
```

### よく使う日付パターン

```javascript
function commonDatePatterns() {
  let now = new Date();

  // 今日の0時0分0秒
  let today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // 月初
  let monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  // 月末
  let monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  // 来月初
  let nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  Logger.log("今日: " + today);
  Logger.log("月初: " + monthStart);
  Logger.log("月末: " + monthEnd);
  Logger.log("来月初: " + nextMonthStart);
}
```

## 外部APIの利用

外部サービスと連携する方法です。

```javascript
function callExternalAPI() {
  let url = "https://api.example.com/data";

  let options = {
    method: "GET",
    headers: {
      "Authorization": "Bearer YOUR_API_KEY"
    }
  };

  try {
    let response = UrlFetchApp.fetch(url, options);
    let data = JSON.parse(response.getContentText());

    Logger.log(data);

  } catch (error) {
    Logger.log("API呼び出しエラー: " + error.message);
  }
}
```

### POSTリクエスト

```javascript
function postToAPI() {
  let url = "https://api.example.com/submit";

  let payload = {
    name: "太郎",
    age: 25
  };

  let options = {
    method: "POST",
    contentType: "application/json",
    payload: JSON.stringify(payload)
  };

  try {
    let response = UrlFetchApp.fetch(url, options);
    Logger.log("成功: " + response.getContentText());

  } catch (error) {
    Logger.log("エラー: " + error.message);
  }
}
```

## 🆕 Workspace Flows連携

2025年から利用可能になったWorkspace FlowsとGASを連携させた実践的な使い方を学びます。

### Webhook受信の実装

Workspace FlowsからデータをGASで受け取る基本パターンです。

```javascript
/**
 * Workspace FlowsからのWebhookを受信
 * Flowsで「Webhook」アクションを使って、このURLにデータを送信できます
 */
function doPost(e) {
  try {
    // 受信したJSONデータをパース
    const requestData = JSON.parse(e.postData.contents);

    // ログに記録
    console.log('受信データ:', requestData);

    // スプレッドシートに記録
    const sheet = SpreadsheetApp.getActiveSpreadsheet()
      .getSheetByName('Flowsデータ');

    // シートがなければ作成
    if (!sheet) {
      const newSheet = SpreadsheetApp.getActiveSpreadsheet()
        .insertSheet('Flowsデータ');
      newSheet.getRange('A1:D1')
        .setValues([['タイムスタンプ', 'データ', 'ステータス', 'メモ']]);
    }

    // データを追加
    sheet.appendRow([
      new Date(),
      JSON.stringify(requestData),
      'success',
      requestData.message || ''
    ]);

    // 成功レスポンスを返す
    return ContentService.createTextOutput(
      JSON.stringify({
        status: 'success',
        message: 'データを受信しました',
        timestamp: new Date().toISOString()
      })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // エラーログを記録
    console.error('エラー発生:', error);

    // エラーレスポンスを返す
    return ContentService.createTextOutput(
      JSON.stringify({
        status: 'error',
        message: error.toString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
```

### カスタムステップの作成

Workspace Flowsで使えるカスタムステップをGASで作成します。

#### appsscript.jsonの設定

```json
{
  "timeZone": "Asia/Tokyo",
  "dependencies": {},
  "exceptionLogging": "STACKDRIVER",
  "runtimeVersion": "V8",
  "addOns": {
    "workspace": {
      "flows": {
        "steps": [{
          "id": "dataValidatorStep",
          "name": "データバリデーター",
          "description": "データの妥当性をチェックします",
          "inputs": [
            {
              "name": "data",
              "displayName": "検証するデータ",
              "type": "STRING",
              "required": true
            },
            {
              "name": "validationType",
              "displayName": "検証タイプ",
              "type": "STRING",
              "required": true
            }
          ],
          "outputs": [
            {
              "name": "isValid",
              "displayName": "検証結果",
              "type": "BOOLEAN"
            },
            {
              "name": "errorMessage",
              "displayName": "エラーメッセージ",
              "type": "STRING"
            }
          ]
        }]
      }
    }
  }
}
```

#### カスタムステップの実装

```javascript
/**
 * カスタムステップの設定UIを作成
 * Workspace Flowsで設定するときに表示されます
 */
function onConfigDataValidatorStep() {
  return CardService.newCardBuilder()
    .setHeader(
      CardService.newCardHeader()
        .setTitle('データバリデーター設定')
        .setSubtitle('検証ルールを設定します')
    )
    .addSection(
      CardService.newCardSection()
        .addWidget(
          CardService.newTextParagraph()
            .setText('このステップでは、入力データの妥当性をチェックします。')
        )
        .addWidget(
          CardService.newDecoratedText()
            .setText('サポートされている検証タイプ')
            .setBottomLabel('email, url, number, date, phone')
        )
        .addWidget(
          CardService.newTextParagraph()
            .setText('<b>使用例:</b><br>メールアドレスの形式チェック<br>URLの有効性確認<br>数値の範囲チェック')
        )
    )
    .build();
}

/**
 * カスタムステップの処理本体
 * Flowが実行されるときに呼ばれます
 */
function onExecuteDataValidatorStep(event) {
  const data = event.inputs.data;
  const validationType = event.inputs.validationType;

  let isValid = false;
  let errorMessage = '';

  try {
    switch(validationType) {
      case 'email':
        // メールアドレスのバリデーション
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(data);
        if (!isValid) {
          errorMessage = '有効なメールアドレス形式ではありません';
        }
        break;

      case 'url':
        // URLのバリデーション
        try {
          new URL(data);
          isValid = true;
        } catch (e) {
          isValid = false;
          errorMessage = '有効なURL形式ではありません';
        }
        break;

      case 'number':
        // 数値のバリデーション
        isValid = !isNaN(parseFloat(data)) && isFinite(data);
        if (!isValid) {
          errorMessage = '有効な数値ではありません';
        }
        break;

      case 'date':
        // 日付のバリデーション
        const dateObj = new Date(data);
        isValid = dateObj instanceof Date && !isNaN(dateObj);
        if (!isValid) {
          errorMessage = '有効な日付形式ではありません';
        }
        break;

      case 'phone':
        // 電話番号のバリデーション（日本の電話番号形式）
        const phoneRegex = /^0\d{9,10}$/;
        const cleanedPhone = data.replace(/[-\s]/g, '');
        isValid = phoneRegex.test(cleanedPhone);
        if (!isValid) {
          errorMessage = '有効な電話番号形式ではありません（例: 090-1234-5678）';
        }
        break;

      default:
        throw new Error('サポートされていない検証タイプです: ' + validationType);
    }

    // 結果を返す
    return {
      outputs: {
        isValid: isValid,
        errorMessage: errorMessage
      }
    };

  } catch (error) {
    // エラーが発生した場合
    console.error('バリデーションエラー:', error);
    return {
      outputs: {
        isValid: false,
        errorMessage: 'エラー: ' + error.message
      }
    };
  }
}
```

### 実践例：メール自動振り分けシステム

Workspace FlowsとGASを組み合わせた実用的な例です。

#### Workspace Flows側の設定

```
[トリガー] Gmail: 新着メール受信
    ↓
[Gem判定] メールの重要度を判定
    ↓
[条件分岐]
    ├─ 「緊急」→ [Webhook] GASのurgentAlert関数を呼び出し
    ├─ 「重要」→ [Webhook] GASのimportantProcess関数を呼び出し
    └─ 「通常」→ [ラベル追加] 「通常」ラベルを付与
```

#### GAS側の実装

```javascript
/**
 * 緊急メールの処理
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const actionType = data.actionType;

    let result;

    switch(actionType) {
      case 'urgent':
        result = handleUrgentEmail(data);
        break;
      case 'important':
        result = handleImportantEmail(data);
        break;
      default:
        result = handleNormalEmail(data);
    }

    return ContentService.createTextOutput(
      JSON.stringify({
        status: 'success',
        result: result
      })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({
        status: 'error',
        message: error.toString()
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * 緊急メールの処理
 */
function handleUrgentEmail(data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName('緊急対応');

  // スプレッドシートに記録
  sheet.appendRow([
    new Date(),
    data.sender,
    data.subject,
    data.body,
    '未対応'
  ]);

  // Chatで通知（Google Chat Webhook使用）
  notifyToChat('🚨 緊急メール受信', data);

  // 担当者にメール通知
  const managerEmail = PropertiesService.getScriptProperties()
    .getProperty('MANAGER_EMAIL');

  GmailApp.sendEmail(
    managerEmail,
    '【緊急】対応が必要なメールがあります',
    `差出人: ${data.sender}\n件名: ${data.subject}\n\n内容:\n${data.body}`
  );

  return 'urgent_processed';
}

/**
 * 重要メールの処理
 */
function handleImportantEmail(data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName('重要案件');

  // スプレッドシートに記録
  sheet.appendRow([
    new Date(),
    data.sender,
    data.subject,
    '要対応',
    data.aiAnalysis || ''  // Geminiの分析結果
  ]);

  // カレンダーにリマインダーを追加
  const calendar = CalendarApp.getDefaultCalendar();
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  calendar.createEvent(
    `【対応】${data.subject}`,
    tomorrow,
    tomorrow,
    {description: `差出人: ${data.sender}`}
  );

  return 'important_processed';
}

/**
 * 通常メールの処理
 */
function handleNormalEmail(data) {
  // 統計情報を更新
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName('メール統計');

  sheet.appendRow([
    new Date(),
    data.sender,
    'normal'
  ]);

  return 'normal_processed';
}

/**
 * Google Chatへの通知
 */
function notifyToChat(title, data) {
  const webhookUrl = PropertiesService.getScriptProperties()
    .getProperty('CHAT_WEBHOOK_URL');

  if (!webhookUrl) {
    console.log('Chat Webhook URLが設定されていません');
    return;
  }

  const message = {
    text: `*${title}*\n差出人: ${data.sender}\n件名: ${data.subject}`
  };

  const options = {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(message)
  };

  try {
    UrlFetchApp.fetch(webhookUrl, options);
  } catch (error) {
    console.error('Chat通知エラー:', error);
  }
}
```

### デプロイ手順

1. **Webアプリとしてデプロイ**
   ```
   1. GASエディタで「デプロイ」→「新しいデプロイ」
   2. 種類: 「ウェブアプリ」を選択
   3. 実行ユーザー: 「自分」
   4. アクセスできるユーザー: 「全員」（重要！）
   5. デプロイ
   6. 生成されたURLをコピー
   ```

2. **Workspace Flowsで設定**
   ```
   1. Workspace Flowsを開く
   2. 「Webhook」アクションを追加
   3. URLに上記のGAS URLを貼り付け
   4. メソッド: POST
   5. データを設定
   ```

### トラブルシューティング

```javascript
/**
 * デバッグ用のログ記録関数
 */
function debugLog(message, data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName('デバッグログ');

  if (!sheet) {
    const newSheet = SpreadsheetApp.getActiveSpreadsheet()
      .insertSheet('デバッグログ');
    newSheet.getRange('A1:C1')
      .setValues([['タイムスタンプ', 'メッセージ', 'データ']]);
  }

  sheet.appendRow([
    new Date(),
    message,
    JSON.stringify(data)
  ]);
}

/**
 * Webhookのテスト用関数
 */
function testWebhook() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        actionType: 'urgent',
        sender: 'test@example.com',
        subject: 'テストメール',
        body: 'これはテストです'
      })
    }
  };

  const result = doPost(testData);
  Logger.log(result.getContent());
}
```

### ベストプラクティス

1. **エラーハンドリングを徹底**
   - すべてのWebhook受信関数でtry-catchを使用
   - エラーログをスプレッドシートに記録
   - 適切なエラーレスポンスを返す

2. **レスポンスタイムアウト対策**
   - 重い処理は非同期で実行
   - トリガーを使って後で処理
   - タイムアウト前に応答を返す

3. **セキュリティ対策**
   - PropertiesServiceで機密情報を管理
   - 受信データの検証を必ず行う
   - 不正なリクエストを拒否

```javascript
/**
 * セキュアなWebhook受信
 */
function doPost(e) {
  // 認証トークンの検証
  const token = e.parameter.token;
  const validToken = PropertiesService.getScriptProperties()
    .getProperty('WEBHOOK_TOKEN');

  if (token !== validToken) {
    return ContentService.createTextOutput(
      JSON.stringify({
        status: 'error',
        message: '認証に失敗しました'
      })
    ).setMimeType(ContentService.MimeType.JSON);
  }

  // 処理続行...
}
```

## 実践例：総合プロジェクト

### 出席管理システム

```javascript
// メニュー追加
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("出席管理")
    .addItem("出席を記録", "recordAttendance")
    .addItem("月次レポート送信", "sendMonthlyReport")
    .addToUi();
}

// 出席記録
function recordAttendance() {
  let sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("出席");

  let now = new Date();
  let date = Utilities.formatDate(now, "JST", "yyyy-MM-dd");
  let time = Utilities.formatDate(now, "JST", "HH:mm:ss");

  // 最終行に追加
  let lastRow = sheet.getLastRow();
  sheet.getRange(lastRow + 1, 1, 1, 2).setValues([[date, time]]);

  Browser.msgBox("出席を記録しました: " + date + " " + time);
  logToSheet("出席記録: " + date + " " + time);
}

// 月次レポート
function sendMonthlyReport() {
  let sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("出席");

  // 今月のデータを取得
  let data = sheet.getRange(2, 1, sheet.getLastRow() - 1, 2).getValues();

  let now = new Date();
  let currentMonth = now.getMonth();
  let currentYear = now.getFullYear();

  let count = 0;
  for (let row of data) {
    if (row[0]) {
      let date = new Date(row[0]);
      if (date.getMonth() === currentMonth && date.getFullYear() === currentYear) {
        count++;
      }
    }
  }

  // メール作成
  let subject = currentYear + "年" + (currentMonth + 1) + "月 出席レポート";
  let body = "出席日数: " + count + "日";

  let email = PropertiesService.getScriptProperties()
    .getProperty("REPORT_EMAIL");

  if (email) {
    GmailApp.sendEmail(email, subject, body);
    Browser.msgBox("レポートを送信しました");
    logToSheet("月次レポート送信: " + count + "日");
  } else {
    Browser.msgBox("メールアドレスが設定されていません");
  }
}

// 設定
function setupReportEmail() {
  let ui = SpreadsheetApp.getUi();
  let response = ui.prompt("レポート送信先メールアドレスを入力してください");

  if (response.getSelectedButton() == ui.Button.OK) {
    let email = response.getResponseText();
    PropertiesService.getScriptProperties()
      .setProperty("REPORT_EMAIL", email);
    ui.alert("設定しました: " + email);
  }
}
```

## デバッグテクニック

### デバッガーの使い方

1. エディタでブレークポイントを設定（行番号の左をクリック）
2. 「デバッグ」ボタンをクリック
3. 変数の値を確認しながら実行

### 変数の内容を確認

```javascript
function debugExample() {
  let data = [[1, 2], [3, 4], [5, 6]];

  // 配列の内容を見やすく表示
  Logger.log(JSON.stringify(data));

  // オブジェクトの内容を表示
  let obj = {name: "太郎", age: 25};
  Logger.log(JSON.stringify(obj, null, 2));
}
```

## ベストプラクティス

### 1. コードを整理する

```javascript
// 悪い例：全部1つの関数
function doEverything() {
  // データ取得
  // 処理
  // メール送信
  // すべてが混ざっている
}

// 良い例：機能ごとに分割
function main() {
  let data = getData();
  let result = processData(data);
  sendEmail(result);
}

function getData() {
  // データ取得の処理
}

function processData(data) {
  // データ処理
  return result;
}

function sendEmail(result) {
  // メール送信
}
```

### 2. 定数を使う

```javascript
// 良い例
const SHEET_NAME = "データ";
const EMAIL_ADDRESS = "admin@example.com";
const MAX_ROWS = 1000;

function processData() {
  let sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName(SHEET_NAME);
  // ...
}
```

### 3. コメントを書く

```javascript
/**
 * スプレッドシートのデータをメールで送信する
 * @param {string} sheetName - シート名
 * @param {string} email - 送信先メールアドレス
 */
function sendSheetData(sheetName, email) {
  // 処理...
}
```

## 次のステップ

実践的な知識が身についたら、チュートリアルで実際に作ってみましょう！

**次へ**: [チュートリアル一覧](../tutorials/)

---

**学習のポイント**
- エラーハンドリングで安定性向上
- バッチ処理でパフォーマンス改善
- ログで問題を追跡
- コードは機能ごとに分割
- プロパティサービスで設定管理
