# チュートリアル02: スプレッドシート操作

## 目標

スプレッドシートの基本操作をマスターします。

## 学習内容

- セルの読み書き
- 範囲の操作
- データの検索
- データの集計
- 行の追加・削除

## 所要時間

約30分

## 事前準備

1. 新しいGoogleスプレッドシートを作成
2. スプレッドシート名を「データ管理練習」に変更
3. 「拡張機能」→「Apps Script」でエディタを開く

## サンプルデータの準備

まず、スプレッドシートに以下のデータを入力してください：

| A列（名前） | B列（点数） | C列（科目） |
|------------|-----------|----------|
| 太郎       | 85        | 数学     |
| 花子       | 92        | 数学     |
| 次郎       | 78        | 数学     |
| 美咲       | 88        | 数学     |
| 健太       | 95        | 数学     |

## ステップ1: セルの読み取り

### 単一セルの読み取り

```javascript
/**
 * 単一セルの値を読み取る
 */
function readSingleCell() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // A1セルの値を取得
  let name = sheet.getRange("A1").getValue();
  Logger.log("A1セルの値: " + name);

  // B1セルの値を取得
  let score = sheet.getRange("B1").getValue();
  Logger.log("B1セルの値: " + score);
}
```

### 複数セルの読み取り

```javascript
/**
 * 範囲のデータを読み取る
 */
function readRange() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // A1からC5までのデータを取得
  let data = sheet.getRange("A1:C5").getValues();

  // 2次元配列で取得される
  Logger.log("全データ:");
  for (let i = 0; i < data.length; i++) {
    Logger.log("行" + (i + 1) + ": " + data[i]);
  }
}
```

### データを1行ずつ処理

```javascript
/**
 * データを1行ずつ処理
 */
function processRows() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let data = sheet.getRange("A1:C5").getValues();

  for (let i = 0; i < data.length; i++) {
    let name = data[i][0];    // A列
    let score = data[i][1];   // B列
    let subject = data[i][2]; // C列

    Logger.log(name + "さんの" + subject + "の点数: " + score + "点");
  }
}
```

## ステップ2: セルへの書き込み

### 単一セルへの書き込み

```javascript
/**
 * 単一セルに書き込む
 */
function writeSingleCell() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // D1セルに「合否」と書き込む
  sheet.getRange("D1").setValue("合否");

  Logger.log("D1に書き込みました");
}
```

### 複数セルへの書き込み

```javascript
/**
 * 複数セルにまとめて書き込む
 */
function writeMultipleCells() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // E1からF3に書き込むデータ（2次元配列）
  let data = [
    ["項目1", "値1"],
    ["項目2", "値2"],
    ["項目3", "値3"]
  ];

  sheet.getRange(1, 5, 3, 2).setValues(data);  // E1から3行2列

  Logger.log("複数セルに書き込みました");
}
```

## ステップ3: データの集計

### 合計を計算

```javascript
/**
 * B列の点数の合計を計算
 */
function calculateTotal() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // B列のデータを取得（B1からB5）
  let scores = sheet.getRange("B1:B5").getValues();

  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i][0];  // [0]は列のインデックス
  }

  // B6に合計を書き込む
  sheet.getRange("B6").setValue(total);

  Logger.log("合計: " + total + "点");
}
```

### 平均を計算

```javascript
/**
 * 平均点を計算
 */
function calculateAverage() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let scores = sheet.getRange("B1:B5").getValues();

  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i][0];
  }

  let average = total / scores.length;

  // B7に平均を書き込む
  sheet.getRange("B7").setValue(average);

  Logger.log("平均: " + average.toFixed(2) + "点");
}
```

### 最高点と最低点を見つける

```javascript
/**
 * 最高点と最低点を見つける
 */
function findMinMax() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let scores = sheet.getRange("B1:B5").getValues();

  let max = scores[0][0];
  let min = scores[0][0];
  let maxName = "";
  let minName = "";

  let names = sheet.getRange("A1:A5").getValues();

  for (let i = 0; i < scores.length; i++) {
    let score = scores[i][0];

    if (score > max) {
      max = score;
      maxName = names[i][0];
    }

    if (score < min) {
      min = score;
      minName = names[i][0];
    }
  }

  Logger.log("最高点: " + maxName + "さん " + max + "点");
  Logger.log("最低点: " + minName + "さん " + min + "点");
}
```

## ステップ4: 合否判定

### 60点以上を合格にする

```javascript
/**
 * 合否判定（60点以上で合格）
 */
function judgePassFail() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // データを取得
  let scores = sheet.getRange("B1:B5").getValues();

  // 結果を格納する配列
  let results = [];

  for (let i = 0; i < scores.length; i++) {
    let score = scores[i][0];

    if (score >= 60) {
      results.push(["合格"]);
    } else {
      results.push(["不合格"]);
    }
  }

  // D列に結果を書き込む
  sheet.getRange("D1:D5").setValues(results);

  Logger.log("合否判定が完了しました");
}
```

## ステップ5: データの検索

### 特定の名前を検索

```javascript
/**
 * 名前で検索して点数を表示
 */
function searchByName() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // 検索する名前
  let searchName = "花子";

  // データを取得
  let names = sheet.getRange("A1:A5").getValues();
  let scores = sheet.getRange("B1:B5").getValues();

  // 検索
  for (let i = 0; i < names.length; i++) {
    if (names[i][0] === searchName) {
      Logger.log(searchName + "さんの点数: " + scores[i][0] + "点");
      return;
    }
  }

  Logger.log(searchName + "さんは見つかりませんでした");
}
```

### 条件に合うデータを抽出

```javascript
/**
 * 80点以上の人を抽出
 */
function filterHighScores() {
  let sheet = SpreadsheetApp.getActiveSheet();

  let names = sheet.getRange("A1:A5").getValues();
  let scores = sheet.getRange("B1:B5").getValues();

  Logger.log("80点以上の人:");

  for (let i = 0; i < scores.length; i++) {
    if (scores[i][0] >= 80) {
      Logger.log(names[i][0] + "さん: " + scores[i][0] + "点");
    }
  }
}
```

## ステップ6: 行の追加

### 最終行の次に追加

```javascript
/**
 * 新しいデータを追加
 */
function addNewRow() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // 最終行を取得
  let lastRow = sheet.getLastRow();

  // 新しいデータ
  let newName = "さくら";
  let newScore = 90;
  let newSubject = "数学";

  // 最終行の次の行に追加
  sheet.getRange(lastRow + 1, 1).setValue(newName);
  sheet.getRange(lastRow + 1, 2).setValue(newScore);
  sheet.getRange(lastRow + 1, 3).setValue(newSubject);

  Logger.log((lastRow + 1) + "行目にデータを追加しました");
}
```

## ステップ7: 実践課題

### 課題1: 成績表システム

全機能をまとめた成績表システムを作りましょう：

```javascript
/**
 * 成績表の統計を計算
 */
function calculateStatistics() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // データ範囲を取得
  let lastRow = sheet.getLastRow();
  let scores = sheet.getRange(1, 2, lastRow, 1).getValues();

  // 合計
  let total = 0;
  let max = scores[0][0];
  let min = scores[0][0];

  for (let i = 0; i < scores.length; i++) {
    let score = scores[i][0];
    total += score;

    if (score > max) max = score;
    if (score < min) min = score;
  }

  // 平均
  let average = total / scores.length;

  // 統計を別シートに出力
  let statsSheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("統計");

  // 統計シートがなければ作成
  if (!statsSheet) {
    statsSheet = SpreadsheetApp.getActiveSpreadsheet()
      .insertSheet("統計");
  }

  // 統計を書き込み
  statsSheet.getRange("A1:B4").setValues([
    ["項目", "値"],
    ["合計", total],
    ["平均", average.toFixed(2)],
    ["最高点", max],
    ["最低点", min]
  ]);

  Logger.log("統計を計算しました");
}
```

### 課題2: ランキング作成

```javascript
/**
 * 点数順にランキングを作成
 */
function createRanking() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // データを取得
  let lastRow = sheet.getLastRow();
  let data = sheet.getRange(1, 1, lastRow, 3).getValues();

  // 点数で降順ソート
  data.sort(function(a, b) {
    return b[1] - a[1];  // B列（点数）で降順
  });

  // ランキングシートに出力
  let rankSheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("ランキング");

  if (!rankSheet) {
    rankSheet = SpreadsheetApp.getActiveSpreadsheet()
      .insertSheet("ランキング");
  }

  // ヘッダー
  rankSheet.getRange("A1:D1").setValues([["順位", "名前", "点数", "科目"]]);

  // データを書き込み
  for (let i = 0; i < data.length; i++) {
    let rank = i + 1;
    rankSheet.getRange(i + 2, 1, 1, 4).setValues([
      [rank, data[i][0], data[i][1], data[i][2]]
    ]);
  }

  Logger.log("ランキングを作成しました");
}
```

## カスタムメニューを追加

便利に使えるようにメニューを追加しましょう：

```javascript
/**
 * カスタムメニューを追加
 */
function onOpen() {
  let ui = SpreadsheetApp.getUi();

  ui.createMenu("成績管理")
    .addItem("統計を計算", "calculateStatistics")
    .addItem("ランキング作成", "createRanking")
    .addSeparator()
    .addItem("合否判定", "judgePassFail")
    .addItem("80点以上を抽出", "filterHighScores")
    .addSeparator()
    .addItem("新規データ追加", "addNewRow")
    .addToUi();
}
```

## 学んだこと

- `getRange()`でセルや範囲を指定
- `getValue()`と`setValue()`で単一セルの読み書き
- `getValues()`と`setValues()`で複数セルの読み書き
- データの集計（合計、平均、最大、最小）
- 条件分岐での判定処理
- データの検索と抽出
- 新しいシートの作成

## 次のステップ

スプレッドシート操作ができたら、次はGmail連携を学びましょう！

**次へ**: [チュートリアル03: Gmail自動化](../03_gmail/)

## 参考リンク

- [Spreadsheet Service - 公式ドキュメント](https://developers.google.com/apps-script/reference/spreadsheet/)
- [Range クラス - 公式ドキュメント](https://developers.google.com/apps-script/reference/spreadsheet/range)
