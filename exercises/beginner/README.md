# 初級練習問題

## 問題1: 変数と計算

以下の仕様でプログラムを作成してください：

**仕様**:
- 2つの数値を変数に代入
- 足し算、引き算、掛け算、割り算の結果をログに出力

**ヒント**:
```javascript
let a = 10;
let b = 5;
```

## 問題2: 条件分岐

点数を受け取って、評価を返す関数を作成してください。

**仕様**:
- 90点以上: "優秀"
- 80点以上90点未満: "良好"
- 70点以上80点未満: "普通"
- 70点未満: "要努力"

**ヒント**:
```javascript
function evaluate(score) {
  if (score >= 90) {
    return "優秀";
  }
  // 続きを書いてください
}
```

## 問題3: 繰り返し

1から100までの合計を計算する関数を作成してください。

**期待される結果**: 5050

**ヒント**:
```javascript
function sum1To100() {
  let total = 0;
  for (let i = 1; i <= 100; i++) {
    // ここで合計を計算
  }
  return total;
}
```

## 問題4: 配列の操作

配列に入った数値の平均を計算する関数を作成してください。

**例**:
```javascript
let scores = [80, 90, 75, 85, 95];
let avg = calculateAverage(scores);
Logger.log(avg);  // 85
```

## 問題5: スプレッドシート読み取り

スプレッドシートのA1セルの値を取得して、ログに出力するプログラムを作成してください。

**ヒント**:
```javascript
function readCell() {
  let sheet = SpreadsheetApp.getActiveSheet();
  // 続きを書いてください
}
```

## 問題6: スプレッドシート書き込み

スプレッドシートのA1セルに「こんにちは」、B1セルに現在時刻を書き込むプログラムを作成してください。

**ヒント**:
```javascript
let now = new Date();
```

## 問題7: 範囲の読み取り

スプレッドシートのA1からA5までの値を読み取り、すべてログに出力してください。

## 問題8: メール送信

自分宛てに「テストメール」という件名でメールを送信するプログラムを作成してください。

## 問題9: 九九表

九九表をスプレッドシートに出力するプログラムを作成してください。

**期待される結果**:
```
1  2  3  4  5  6  7  8  9
2  4  6  8  10 12 14 16 18
3  6  9  12 15 18 21 24 27
...
```

## 問題10: データの検索

スプレッドシートのA列から特定の名前を検索し、見つかった行番号をログに出力してください。

---

## 解答例

解答は自分で考えてから確認してください！

<details>
<summary>問題1の解答</summary>

```javascript
function calculate() {
  let a = 10;
  let b = 5;

  Logger.log("足し算: " + (a + b));
  Logger.log("引き算: " + (a - b));
  Logger.log("掛け算: " + (a * b));
  Logger.log("割り算: " + (a / b));
}
```
</details>

<details>
<summary>問題2の解答</summary>

```javascript
function evaluate(score) {
  if (score >= 90) {
    return "優秀";
  } else if (score >= 80) {
    return "良好";
  } else if (score >= 70) {
    return "普通";
  } else {
    return "要努力";
  }
}
```
</details>

<details>
<summary>問題3の解答</summary>

```javascript
function sum1To100() {
  let total = 0;
  for (let i = 1; i <= 100; i++) {
    total += i;
  }
  return total;
}
```
</details>

<details>
<summary>問題4の解答</summary>

```javascript
function calculateAverage(scores) {
  let total = 0;
  for (let score of scores) {
    total += score;
  }
  return total / scores.length;
}
```
</details>

<details>
<summary>問題9の解答</summary>

```javascript
function createMultiplicationTable() {
  let sheet = SpreadsheetApp.getActiveSheet();

  for (let i = 1; i <= 9; i++) {
    let row = [];
    for (let j = 1; j <= 9; j++) {
      row.push(i * j);
    }
    sheet.getRange(i, 1, 1, 9).setValues([row]);
  }
}
```
</details>
