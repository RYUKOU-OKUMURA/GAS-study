# 中級練習問題

## 問題1: 成績管理システム

スプレッドシートに以下のデータがあります：

| A列（名前） | B列（数学） | C列（英語） | D列（国語） |
|-----------|----------|----------|----------|
| 太郎      | 80       | 75       | 85       |
| 花子      | 90       | 95       | 88       |
| 次郎      | 70       | 80       | 75       |

各生徒の合計点と平均点を計算し、E列に合計、F列に平均を出力してください。

## 問題2: 条件付きメール送信

スプレッドシートのB列（点数）が80点以上の人にだけ、「優秀な成績おめでとうございます」というメールを送信してください。

**注意**: A列にメールアドレスが入っているとします。

## 問題3: 月次レポート

スプレッドシートのデータ（売上データ）から以下の統計を計算し、別シートに出力してください：
- 合計売上
- 平均売上
- 最高売上
- 最低売上
- データ件数

## 問題4: データのフィルタリング

スプレッドシートのデータから、特定の条件に合うデータだけを別シートにコピーしてください。

**条件**: B列（点数）が70点以上のデータ

## 問題5: カレンダーへのイベント追加

スプレッドシートに以下のデータがあります：

| A列（イベント名） | B列（日付） | C列（時刻） |
|----------------|-----------|----------|
| 会議           | 2025-12-01 | 10:00    |
| 打ち合わせ      | 2025-12-02 | 14:00    |

これらのデータをGoogleカレンダーに自動で追加してください。

## 問題6: 重複データの削除

スプレッドシートのA列に重複するデータが含まれています。重複を削除して、ユニークな値だけを別シートに出力してください。

## 問題7: HTMLメールレポート

スプレッドシートのデータを表形式のHTMLメールとして送信してください。

## 問題8: 出席管理

「出席」ボタンを押すと、現在の日時がスプレッドシートに記録されるシステムを作成してください。

**ヒント**: カスタムメニューを使います。

## 問題9: データの集計とグラフ

スプレッドシートのデータを集計し、結果を別シートにまとめてください。さらに、グラフも自動で作成してください。

## 問題10: 定期実行レポート

毎日午前9時に、前日のデータをまとめたレポートメールを送信するシステムを作成してください。

**ヒント**: トリガーを使います。

---

## ヒント

### 問題1のヒント
```javascript
function calculateScores() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let data = sheet.getRange("B2:D4").getValues();

  for (let i = 0; i < data.length; i++) {
    let math = data[i][0];
    let english = data[i][1];
    let japanese = data[i][2];

    let total = math + english + japanese;
    let average = total / 3;

    // E列とF列に書き込み
    sheet.getRange(i + 2, 5).setValue(total);
    sheet.getRange(i + 2, 6).setValue(average);
  }
}
```

### 問題5のヒント
```javascript
function addToCalendar() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let data = sheet.getRange("A2:C3").getValues();

  let calendar = CalendarApp.getDefaultCalendar();

  for (let row of data) {
    let title = row[0];
    let dateStr = row[1];
    let timeStr = row[2];

    // 日時を作成
    let startTime = new Date(dateStr + " " + timeStr);
    let endTime = new Date(startTime.getTime() + 60 * 60 * 1000);  // 1時間後

    calendar.createEvent(title, startTime, endTime);
  }
}
```

### 問題6のヒント
```javascript
function removeDuplicates() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let data = sheet.getRange("A2:A" + sheet.getLastRow()).getValues();

  // 重複を削除
  let unique = [];
  let seen = {};

  for (let row of data) {
    let value = row[0];
    if (!seen[value]) {
      unique.push([value]);
      seen[value] = true;
    }
  }

  // 別シートに出力
  let newSheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("ユニークデータ");

  if (!newSheet) {
    newSheet = SpreadsheetApp.getActiveSpreadsheet()
      .insertSheet("ユニークデータ");
  }

  newSheet.getRange(1, 1, unique.length, 1).setValues(unique);
}
```

---

次のレベル: [上級練習問題](../advanced/)
