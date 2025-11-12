/**
 * スプレッドシート基本操作のサンプルコード集
 */

/**
 * セルの読み書き
 */
function cellReadWrite() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // 単一セルの読み取り
  let value = sheet.getRange("A1").getValue();
  Logger.log("A1の値: " + value);

  // 単一セルへの書き込み
  sheet.getRange("A1").setValue("Hello");

  // 複数セルの読み取り
  let data = sheet.getRange("A1:B3").getValues();
  Logger.log(data);

  // 複数セルへの書き込み
  sheet.getRange("A1:B2").setValues([
    ["名前", "点数"],
    ["太郎", 85]
  ]);
}

/**
 * データの集計
 */
function dataAggregation() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let data = sheet.getRange("B2:B10").getValues();

  let sum = 0;
  let max = data[0][0];
  let min = data[0][0];

  for (let row of data) {
    let value = row[0];
    sum += value;
    if (value > max) max = value;
    if (value < min) min = value;
  }

  let average = sum / data.length;

  Logger.log("合計: " + sum);
  Logger.log("平均: " + average);
  Logger.log("最大: " + max);
  Logger.log("最小: " + min);
}

/**
 * 条件に合うデータの検索
 */
function searchData() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let data = sheet.getRange("A2:C10").getValues();

  let searchName = "太郎";

  for (let i = 0; i < data.length; i++) {
    if (data[i][0] === searchName) {
      Logger.log("見つかりました: " + (i + 2) + "行目");
      Logger.log(data[i]);
      return;
    }
  }

  Logger.log("見つかりませんでした");
}

/**
 * 行の追加
 */
function addRow() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let lastRow = sheet.getLastRow();

  sheet.getRange(lastRow + 1, 1, 1, 3).setValues([
    ["新しい名前", 90, "合格"]
  ]);

  Logger.log((lastRow + 1) + "行目にデータを追加しました");
}

/**
 * データのソート
 */
function sortData() {
  let sheet = SpreadsheetApp.getActiveSheet();
  let range = sheet.getRange("A2:C10");

  // B列（点数）で降順ソート
  range.sort({column: 2, ascending: false});

  Logger.log("データをソートしました");
}

/**
 * セルの書式設定
 */
function formatCells() {
  let sheet = SpreadsheetApp.getActiveSheet();

  // 背景色を設定
  sheet.getRange("A1:C1").setBackground("#4285f4");

  // 文字色を設定
  sheet.getRange("A1:C1").setFontColor("#ffffff");

  // 太字に設定
  sheet.getRange("A1:C1").setFontWeight("bold");

  // 中央揃え
  sheet.getRange("A1:C1").setHorizontalAlignment("center");

  Logger.log("書式を設定しました");
}
