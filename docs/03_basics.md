# 03. JavaScript基礎文法

GASはJavaScriptという言語をベースにしています。この章では、プログラミングの基礎から学んでいきます。

## プログラミングの基本概念

### プログラムとは？

プログラムは「コンピュータへの命令書」です。料理のレシピのように、順番に実行される命令の集まりです。

```javascript
// レシピのイメージ
// 1. 材料を準備する
// 2. 切る
// 3. 煮る
// 4. 完成！

// プログラムも同じ
function makeReport() {
  // 1. データを取得
  // 2. 計算する
  // 3. 結果を表示
}
```

## コメントの書き方

コメントは、プログラムの説明を書くためのメモです。実行されません。

```javascript
// これは1行コメントです

/*
これは
複数行
コメントです
*/

function test() {
  Logger.log("実行されます");  // この部分は実行される
  // Logger.log("実行されない");  // この行は実行されない
}
```

**いつコメントを書く？**
- コードの説明が必要なとき
- 複雑な処理の説明
- 後で見返すときのメモ

## 変数：データを入れる箱

変数は「データを入れる箱」のようなものです。

### 変数の宣言

```javascript
let name = "太郎";        // 文字列（テキスト）
let age = 25;            // 数値
let isStudent = true;    // 真偽値（trueまたはfalse）
```

### 変数の種類

| 宣言方法 | 説明 | 使用場面 |
|---------|------|---------|
| `let` | 値を変更できる変数 | 一般的に使用（おすすめ） |
| `const` | 値を変更できない変数（定数） | 変更しない値に使用 |
| `var` | 古い書き方 | 使わない（let を使う） |

```javascript
let score = 80;        // 変更できる
score = 90;            // OK

const pi = 3.14;       // 変更できない
// pi = 3.15;          // エラーになる！
```

### 変数の命名ルール

**良い例**:
```javascript
let userName = "太郎";      // キャメルケース（推奨）
let totalPrice = 1000;
let isCompleted = true;
```

**悪い例**:
```javascript
let x = "太郎";            // 意味が分からない
let user name = "太郎";    // スペース不可
let 1name = "太郎";        // 数字から始められない
```

**ルール**:
- 英数字とアンダースコア(_)、ドルマーク($)が使える
- 数字から始められない
- 大文字小文字は区別される（`name`と`Name`は別物）
- 日本語も使えるが、英語を推奨

## データ型

### 1. 文字列（String）

テキストデータです。シングルクォート(`'`)またはダブルクォート(`"`)で囲みます。

```javascript
let message1 = "こんにちは";
let message2 = 'Hello';
let message3 = `やあ、${name}さん`;  // テンプレートリテラル

// 文字列の連結
let greeting = "こんにちは、" + name + "さん";
let greeting2 = `こんにちは、${name}さん`;  // こちらが便利
```

### 2. 数値（Number）

数字です。計算ができます。

```javascript
let age = 25;
let price = 1000;
let pi = 3.14;

// 計算
let sum = 10 + 5;        // 15（足し算）
let diff = 10 - 5;       // 5（引き算）
let product = 10 * 5;    // 50（掛け算）
let quotient = 10 / 5;   // 2（割り算）
let remainder = 10 % 3;  // 1（余り）
```

### 3. 真偽値（Boolean）

`true`（真）または`false`（偽）の2つの値だけを持ちます。

```javascript
let isStudent = true;
let isAdult = false;
let hasLicense = true;
```

### 4. 配列（Array）

複数のデータをまとめて入れられる箱です。

```javascript
let fruits = ["りんご", "バナナ", "みかん"];

// アクセス（0から数える！）
Logger.log(fruits[0]);  // "りんご"
Logger.log(fruits[1]);  // "バナナ"
Logger.log(fruits[2]);  // "みかん"

// 要素の追加
fruits.push("ぶどう");  // 最後に追加

// 配列の長さ
Logger.log(fruits.length);  // 4
```

### 5. オブジェクト（Object）

関連するデータをまとめて管理できます。

```javascript
let person = {
  name: "太郎",
  age: 25,
  city: "東京"
};

// アクセス
Logger.log(person.name);    // "太郎"
Logger.log(person.age);     // 25
Logger.log(person["city"]); // "東京"
```

## 演算子

### 算術演算子

```javascript
let a = 10;
let b = 3;

Logger.log(a + b);  // 13（足し算）
Logger.log(a - b);  // 7（引き算）
Logger.log(a * b);  // 30（掛け算）
Logger.log(a / b);  // 3.333...（割り算）
Logger.log(a % b);  // 1（余り）
```

### 比較演算子

```javascript
let x = 10;
let y = 5;

Logger.log(x > y);   // true（xはyより大きい）
Logger.log(x < y);   // false（xはyより小さい）
Logger.log(x >= 10); // true（x以上）
Logger.log(x <= 10); // true（x以下）
Logger.log(x == 10); // true（等しい）
Logger.log(x != y);  // true（等しくない）
```

### 論理演算子

```javascript
let isStudent = true;
let hasID = true;
let age = 18;

// AND（両方ともtrueならtrue）
Logger.log(isStudent && hasID);  // true

// OR（どちらかがtrueならtrue）
Logger.log(isStudent || hasID);  // true

// NOT（反転）
Logger.log(!isStudent);  // false
```

## 条件分岐（if文）

条件によって処理を変えます。

### 基本のif文

```javascript
let age = 20;

if (age >= 20) {
  Logger.log("成人です");
}
```

### if-else文

```javascript
let age = 18;

if (age >= 20) {
  Logger.log("成人です");
} else {
  Logger.log("未成年です");
}
```

### if-else if-else文

```javascript
let score = 85;

if (score >= 90) {
  Logger.log("優秀です！");
} else if (score >= 70) {
  Logger.log("良好です");
} else if (score >= 60) {
  Logger.log("合格です");
} else {
  Logger.log("不合格です");
}
```

### 実践例

```javascript
function checkWeather() {
  let temperature = 25;

  if (temperature >= 30) {
    Logger.log("暑いです！冷房をつけましょう");
  } else if (temperature >= 20) {
    Logger.log("ちょうどいい気温です");
  } else {
    Logger.log("寒いです！暖房をつけましょう");
  }
}
```

## 繰り返し処理（ループ）

同じ処理を何度も実行します。

### for文

回数が決まっているときに使います。

```javascript
// 1から5まで表示
for (let i = 1; i <= 5; i++) {
  Logger.log(i);
}
// 結果: 1, 2, 3, 4, 5
```

**解説**:
- `let i = 1`: 最初の値
- `i <= 5`: 続ける条件
- `i++`: 1ずつ増やす

### 配列のループ

```javascript
let fruits = ["りんご", "バナナ", "みかん"];

// 方法1: 伝統的なfor文
for (let i = 0; i < fruits.length; i++) {
  Logger.log(fruits[i]);
}

// 方法2: for...of文（おすすめ）
for (let fruit of fruits) {
  Logger.log(fruit);
}
```

### while文

条件が真の間、繰り返します。

```javascript
let count = 1;

while (count <= 5) {
  Logger.log(count);
  count++;  // countを1増やす
}
```

## 関数

よく使う処理をまとめて、名前をつけたものです。

### 基本的な関数

```javascript
function greet() {
  Logger.log("こんにちは！");
}

// 関数を呼び出す
greet();
```

### 引数のある関数

```javascript
function greetPerson(name) {
  Logger.log("こんにちは、" + name + "さん！");
}

greetPerson("太郎");  // "こんにちは、太郎さん！"
greetPerson("花子");  // "こんにちは、花子さん！"
```

### 戻り値のある関数

```javascript
function add(a, b) {
  return a + b;
}

let result = add(5, 3);
Logger.log(result);  // 8
```

### 実践例

```javascript
// 消費税込みの価格を計算
function calculateTax(price) {
  let tax = price * 0.1;      // 10%の消費税
  let total = price + tax;
  return total;
}

let priceWithTax = calculateTax(1000);
Logger.log(priceWithTax);  // 1100
```

## 実践的な例

### 例1: 成績判定プログラム

```javascript
function judgeScore(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

// テスト
Logger.log(judgeScore(95));  // A
Logger.log(judgeScore(75));  // C
Logger.log(judgeScore(55));  // F
```

### 例2: 合計を計算

```javascript
function calculateTotal(numbers) {
  let total = 0;

  for (let number of numbers) {
    total = total + number;
  }

  return total;
}

let scores = [80, 90, 75, 85];
let sum = calculateTotal(scores);
Logger.log("合計: " + sum);  // 合計: 330
```

### 例3: 最大値を見つける

```javascript
function findMax(numbers) {
  let max = numbers[0];  // 最初の値を最大値とする

  for (let number of numbers) {
    if (number > max) {
      max = number;
    }
  }

  return max;
}

let scores = [80, 95, 75, 90];
let maxScore = findMax(scores);
Logger.log("最高点: " + maxScore);  // 最高点: 95
```

## 練習問題

### 初級

1. 自分の名前と年齢を変数に入れて表示するプログラムを作りましょう
2. 2つの数値を受け取って、掛け算の結果を返す関数を作りましょう
3. 1から10までの数字を表示するプログラムを作りましょう

### 中級

4. 配列に入った5つの数値の平均を計算する関数を作りましょう
5. 点数を受け取って、60点以上なら"合格"、未満なら"不合格"と表示する関数を作りましょう

### 解答例

```javascript
// 問題1
function showProfile() {
  let name = "太郎";
  let age = 25;
  Logger.log("名前: " + name);
  Logger.log("年齢: " + age);
}

// 問題2
function multiply(a, b) {
  return a * b;
}

// 問題3
function showNumbers() {
  for (let i = 1; i <= 10; i++) {
    Logger.log(i);
  }
}

// 問題4
function calculateAverage(numbers) {
  let total = 0;
  for (let number of numbers) {
    total += number;
  }
  return total / numbers.length;
}

// 問題5
function checkPass(score) {
  if (score >= 60) {
    return "合格";
  } else {
    return "不合格";
  }
}
```

## よくあるエラーと解決方法

### 1. SyntaxError（文法エラー）

```javascript
// エラー例
function test() {
  Logger.log("Hello"  // セミコロンやカッコが抜けている
}

// 正しい例
function test() {
  Logger.log("Hello");
}
```

### 2. ReferenceError（参照エラー）

```javascript
// エラー例
function test() {
  Logger.log(userName);  // userNameが定義されていない
}

// 正しい例
function test() {
  let userName = "太郎";
  Logger.log(userName);
}
```

### 3. TypeError（型エラー）

```javascript
// エラー例
let number = 10;
number.push(5);  // 数値にはpushメソッドがない

// 正しい例
let numbers = [10];
numbers.push(5);
```

## 次のステップ

JavaScriptの基礎が理解できたら、Googleサービスとの連携を学びましょう！

**次へ**: [04. Googleサービスとの連携](04_google-services.md)

---

**学習のポイント**
- 変数はデータを入れる箱
- if文で条件分岐、for文で繰り返し
- 関数でコードを整理
- エラーメッセージをよく読む
- 必ず自分で書いて試す
