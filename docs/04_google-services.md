# 04. Googleサービスとの連携

GASの本領発揮！Googleのサービスを操作してみましょう。

## GASで使えるGoogleサービス

- **スプレッドシート**: データ管理、集計
- **Gmail**: メール送信、受信確認
- **Googleカレンダー**: イベント作成、確認
- **Googleドライブ**: ファイル操作
- **Googleフォーム**: アンケート処理
- **Googleドキュメント**: 文書作成
- その他多数...

## スプレッドシート操作

最もよく使う機能です。Excelのような操作ができます。

### スプレッドシートの構造

```
スプレッドシート（ファイル全体）
  └ シート（Sheet1, Sheet2など）
      └ セル（A1, B2など）
```

### 基本的な操作

#### 1. スプレッドシートを開く

```javascript
function openSpreadsheet() {
  // アクティブなスプレッドシート（このスクリプトが紐づいているもの）
  let spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  // URLから開く
  let url = "https://docs.google.com/spreadsheets/d/XXXXX...";
  let spreadsheet2 = SpreadsheetApp.openByUrl(url);

  // IDから開く
  let id = "SPREADSHEET_ID";
  let spreadsheet3 = SpreadsheetApp.openById(id);
}
```

#### 2. シートを取得する

```javascript
function getSheet() {
  let spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  // 名前でシートを取得
  let sheet = spreadsheet.getSheetByName("Sheet1");

  // アクティブなシートを取得
  let activeSheet = spreadsheet.getActiveSheet();

  Logger.log(sheet.getName());  // シート名を表示
}
```

#### 3. セルの値を読み取る

```javascript
function readCell() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // A1セルの値を取得
  let value = sheet.getRange("A1").getValue();
  Logger.log(value);

  // 行と列の番号で指定（1から始まる）
  let value2 = sheet.getRange(1, 1).getValue();  // A1
  Logger.log(value2);
}
```

#### 4. セルに値を書き込む

```javascript
function writeCell() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // A1セルに値を書き込む
  sheet.getRange("A1").setValue("こんにちは");

  // B2セルに数値を書き込む
  sheet.getRange("B2").setValue(123);

  // 複数セルに一度に書き込む
  sheet.getRange("A1:B2").setValues([
    ["名前", "年齢"],
    ["太郎", 25]
  ]);
}
```

#### 5. 範囲のデータを取得

```javascript
function readRange() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // A1からB3までのデータを取得（2次元配列）
  let data = sheet.getRange("A1:B3").getValues();

  // データを表示
  for (let row of data) {
    Logger.log(row);  // [値1, 値2]
  }
}
```

### 実践例1: データの集計

```javascript
function calculateTotal() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // B2からB5までの数値を取得
  let values = sheet.getRange("B2:B5").getValues();

  let total = 0;
  for (let row of values) {
    total += row[0];  // 各行の最初の値を足す
  }

  // 結果をB6に書き込む
  sheet.getRange("B6").setValue(total);

  Logger.log("合計: " + total);
}
```

### 実践例2: データの検索

```javascript
function searchData() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // A列のデータを全て取得
  let lastRow = sheet.getLastRow();  // 最終行を取得
  let data = sheet.getRange(1, 1, lastRow, 1).getValues();

  // "太郎"を検索
  let searchName = "太郎";
  for (let i = 0; i < data.length; i++) {
    if (data[i][0] === searchName) {
      Logger.log(searchName + "は" + (i + 1) + "行目にいます");
      return;
    }
  }

  Logger.log(searchName + "は見つかりませんでした");
}
```

### 実践例3: 行の追加

```javascript
function addNewRow() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // 最終行の次の行にデータを追加
  let lastRow = sheet.getLastRow();
  let newRow = lastRow + 1;

  sheet.getRange(newRow, 1).setValue("新しい名前");
  sheet.getRange(newRow, 2).setValue(30);

  Logger.log(newRow + "行目にデータを追加しました");
}
```

## Gmail操作

メールの送信や管理ができます。

### メールを送信する

```javascript
function sendEmail() {
  // シンプルな送信
  GmailApp.sendEmail(
    "to@example.com",           // 宛先
    "件名です",                  // 件名
    "これは本文です"             // 本文
  );
}
```

### オプション付きメール送信

```javascript
function sendEmailWithOptions() {
  let recipient = "to@example.com";
  let subject = "レポート送付";
  let body = "本文です";

  let options = {
    cc: "cc@example.com",           // CC
    bcc: "bcc@example.com",         // BCC
    name: "送信者名",                // 送信者名
    replyTo: "reply@example.com"   // 返信先
  };

  GmailApp.sendEmail(recipient, subject, body, options);
}
```

### HTMLメールを送信

```javascript
function sendHtmlEmail() {
  let recipient = "to@example.com";
  let subject = "HTMLメール";
  let body = "HTMLが表示できない場合のテキスト";

  let htmlBody = `
    <h1>見出し</h1>
    <p>これは<strong>HTML</strong>メールです。</p>
    <ul>
      <li>項目1</li>
      <li>項目2</li>
    </ul>
  `;

  let options = {
    htmlBody: htmlBody
  };

  GmailApp.sendEmail(recipient, subject, body, options);
}
```

### 受信メールを検索

```javascript
function searchEmails() {
  // 未読メールを検索
  let threads = GmailApp.search("is:unread");

  Logger.log("未読メール数: " + threads.length);

  // 最初の5件を表示
  for (let i = 0; i < Math.min(5, threads.length); i++) {
    let messages = threads[i].getMessages();
    let firstMessage = messages[0];

    Logger.log("件名: " + firstMessage.getSubject());
    Logger.log("送信者: " + firstMessage.getFrom());
  }
}
```

### 実践例: スプレッドシートのデータをメール送信

```javascript
function sendReportEmail() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // データを取得
  let data = sheet.getRange("A1:B5").getValues();

  // メール本文を作成
  let body = "レポート\n\n";
  for (let row of data) {
    body += row[0] + ": " + row[1] + "\n";
  }

  // メール送信
  GmailApp.sendEmail(
    "to@example.com",
    "日次レポート",
    body
  );

  Logger.log("レポートを送信しました");
}
```

## Googleカレンダー操作

イベントの作成や管理ができます。

### カレンダーを取得

```javascript
function getCalendar() {
  // デフォルトのカレンダー
  let calendar = CalendarApp.getDefaultCalendar();

  // 名前で取得
  let calendar2 = CalendarApp.getCalendarsByName("仕事")[0];

  // IDで取得
  let calendar3 = CalendarApp.getCalendarById("CALENDAR_ID");
}
```

### イベントを作成

```javascript
function createEvent() {
  let calendar = CalendarApp.getDefaultCalendar();

  // シンプルなイベント作成
  let startTime = new Date("2025-12-01 10:00:00");
  let endTime = new Date("2025-12-01 11:00:00");

  let event = calendar.createEvent(
    "会議",           // タイトル
    startTime,       // 開始時刻
    endTime          // 終了時刻
  );

  Logger.log("イベントを作成しました: " + event.getId());
}
```

### オプション付きイベント作成

```javascript
function createEventWithOptions() {
  let calendar = CalendarApp.getDefaultCalendar();

  let startTime = new Date("2025-12-01 10:00:00");
  let endTime = new Date("2025-12-01 11:00:00");

  let options = {
    description: "会議の説明文",
    location: "東京オフィス",
    guests: "guest1@example.com,guest2@example.com",
    sendInvites: true  // 招待メールを送信
  };

  let event = calendar.createEvent(
    "重要会議",
    startTime,
    endTime,
    options
  );
}
```

### イベントを取得

```javascript
function getEvents() {
  let calendar = CalendarApp.getDefaultCalendar();

  // 今日のイベントを取得
  let today = new Date();
  let tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  let events = calendar.getEvents(today, tomorrow);

  Logger.log("今日のイベント数: " + events.length);

  for (let event of events) {
    Logger.log(event.getTitle() + " - " + event.getStartTime());
  }
}
```

## Googleドライブ操作

ファイルやフォルダの管理ができます。

### フォルダを作成

```javascript
function createFolder() {
  // ルートフォルダに作成
  let folder = DriveApp.createFolder("新しいフォルダ");

  Logger.log("フォルダを作成しました: " + folder.getName());
}
```

### ファイルを検索

```javascript
function searchFiles() {
  // 名前で検索
  let files = DriveApp.getFilesByName("レポート.txt");

  while (files.hasNext()) {
    let file = files.next();
    Logger.log("ファイル名: " + file.getName());
    Logger.log("URL: " + file.getUrl());
  }
}
```

### ファイルを作成

```javascript
function createTextFile() {
  // テキストファイルを作成
  let file = DriveApp.createFile(
    "sample.txt",           // ファイル名
    "これは内容です",        // 内容
    MimeType.PLAIN_TEXT    // MIMEタイプ
  );

  Logger.log("ファイルを作成しました: " + file.getUrl());
}
```

## トリガー（自動実行）

定期的に自動実行する設定ができます。

### 時間ベースのトリガー

スクリプトエディタで：
1. 左側のメニューから「トリガー」（時計アイコン）をクリック
2. 「トリガーを追加」をクリック
3. 以下を設定：
   - 実行する関数：実行したい関数名
   - イベントのソース：時間主導型
   - 時間ベースのトリガーのタイプ：日タイマー等を選択

### コードでトリガーを作成

```javascript
function createDailyTrigger() {
  // 毎日午前9時に実行
  ScriptApp.newTrigger("sendDailyReport")
    .timeBased()
    .atHour(9)
    .everyDays(1)
    .create();

  Logger.log("トリガーを作成しました");
}
```

## 実践的な例

### 例1: 毎日の売上レポートを自動送信

```javascript
function sendDailySalesReport() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // 今日の日付
  let today = new Date();
  let dateStr = Utilities.formatDate(today, "JST", "yyyy-MM-dd");

  // データを取得
  let data = sheet.getRange("A1:B10").getValues();

  // メール本文を作成
  let body = dateStr + "の売上レポート\n\n";
  let total = 0;

  for (let i = 1; i < data.length; i++) {  // ヘッダー行をスキップ
    if (data[i][0] && data[i][1]) {
      body += data[i][0] + ": " + data[i][1] + "円\n";
      total += data[i][1];
    }
  }

  body += "\n合計: " + total + "円";

  // メール送信
  GmailApp.sendEmail(
    "manager@example.com",
    "【自動送信】" + dateStr + " 売上レポート",
    body
  );

  Logger.log("レポートを送信しました");
}
```

### 例2: フォーム回答をカレンダーに追加

```javascript
function addFormResponseToCalendar(e) {
  // フォームの回答を取得
  let responses = e.values;
  let timestamp = responses[0];  // タイムスタンプ
  let title = responses[1];      // イベント名
  let dateStr = responses[2];    // 日付
  let timeStr = responses[3];    // 時刻

  // 日時を作成
  let startTime = new Date(dateStr + " " + timeStr);
  let endTime = new Date(startTime.getTime() + 60 * 60 * 1000);  // 1時間後

  // カレンダーに追加
  let calendar = CalendarApp.getDefaultCalendar();
  calendar.createEvent(title, startTime, endTime);

  Logger.log("イベントを追加しました: " + title);
}
```

## 練習問題

### 初級
1. スプレッドシートのA1セルに自分の名前を書き込むスクリプトを作りましょう
2. 自分宛てに「テスト」という件名でメールを送信するスクリプトを作りましょう

### 中級
3. スプレッドシートのA列の数値の合計をB1に表示するスクリプトを作りましょう
4. 明日の10時に「リマインダー」というイベントを作成するスクリプトを作りましょう

### 上級
5. スプレッドシートのデータをHTMLメールで整形して送信するスクリプトを作りましょう

## よくある質問

### Q: 権限エラーが出る
**A**: スクリプトの初回実行時に権限の承認が必要です。「承認が必要です」→「権限を確認」から承認してください。

### Q: トリガーが動作しない
**A**: 以下を確認してください：
- トリガーが正しく設定されているか
- 関数名が正しいか
- エラーが発生していないか（トリガーのページで確認）

### Q: 処理が途中で止まる
**A**: GASには実行時間制限（6分）があります。大量データの処理は分割して実行しましょう。

## 次のステップ

基本的な連携ができたら、より実践的な使い方を学びましょう！

**次へ**: [05. 実践的な使い方](05_practical.md)

---

**学習のポイント**
- SpreadsheetApp、GmailApp等のサービスクラスを使う
- getRange()でセルを指定、getValue/setValueで読み書き
- トリガーで自動実行できる
- 各サービスの権限承認が必要
