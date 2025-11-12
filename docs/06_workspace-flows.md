# 06. Workspace Flows - 次世代の自動化ツール

## Workspace Flowsとは？

**Google Workspace Flows**は、2025年のGoogle Cloud Next '25で発表された最新の自動化ツールです。**生成AI（Gemini）を活用**し、**コーディング不要**で複雑な業務プロセスを自動化できます。

### GASとの違い

| 項目 | GAS（Google Apps Script） | Workspace Flows |
|------|--------------------------|-----------------|
| **作成方法** | コードを書く | ビジュアル操作（ノーコード） |
| **AI活用** | 手動でコード作成 | Geminiが自動生成・判定支援 |
| **学習難易度** | プログラミング知識が必要 | 初心者でもすぐ使える |
| **トリガー** | 手動設定が必要 | イベント駆動で自動的に発火 |
| **カスタマイズ性** | 非常に高い（細かい制御可能） | 中程度（テンプレートベース） |
| **連携** | GASコードで全てを制御 | GASと連携して拡張可能 |

## Workspace Flowsでできること

### 1. AI駆動の自動化
- **Geminiによる判定**: メール内容を分析して優先度を判定
- **自動分類**: ドキュメントの内容を読み取って適切なフォルダに振り分け
- **要約生成**: 長文を自動要約してスプレッドシートに記録

### 2. 複雑なワークフロー構築
- 複数のサービスを横断した処理
- 条件分岐による柔軟な処理
- エラーハンドリングとリトライ

### 3. イベント駆動の自動実行
- メール受信時に自動で処理
- ファイルがDriveに追加されたら自動で処理
- スプレッドシートが更新されたら通知

## Workspace Flowsの基本概念

### フロー（Flow）
一連の自動化プロセス全体のこと。複数のステップで構成されます。

### ステップ（Step）
フロー内の1つ1つの処理単位。以下のような種類があります：
- **トリガーステップ**: フローを開始するきっかけ
- **アクションステップ**: 実際の処理を行う
- **条件ステップ**: 条件によって処理を分岐
- **カスタムステップ**: GASで作成した独自の処理

### Gems（ジェムズ）
Geminiアプリで事前作成したAIアシスタント。特定の役割を持たせることができます。

**例**:
- メール内容を分析して重要度を判定するGem
- 請求書から金額を抽出するGem
- 顧客の問い合わせを分類するGem

## 使い始める方法

### ステップ1: 早期アクセス申請

Workspace Flowsは現在アルファ版です。以下の手順で申請します：

1. [Google Workspace Labs](https://workspacelabs.withgoogle.com/)にアクセス
2. 早期アクセスフォームを送信
3. 承認を待つ（数日〜数週間）

### ステップ2: 管理コンソールで有効化

管理者権限が必要です：

1. Google Workspace管理コンソールにログイン
2. 「Gemini for Google Workspace」に移動
3. 「アルファ版Gemini機能」をオンにする
4. 対象ユーザーを選択

### ステップ3: 最初のフローを作成

**方法1: プロンプトで作成**
```
「メールで受信した請求書を自動的にDriveに保存して、
金額をスプレッドシートに記録するフローを作成して」
```
とGeminiに依頼するだけ！

**方法2: GUIで手動作成**
1. Workspace Flowsを開く
2. 「新しいフロー」をクリック
3. トリガーを選択（例：メール受信）
4. アクションを追加（例：Driveに保存）
5. 保存して有効化

## GASとの連携方法

Workspace Flowsの真の力は、**GASとの連携**で発揮されます。

### 連携方法1: Webhookを使う

GAS側でWebhookエンドポイントを作成します：

```javascript
/**
 * Workspace FlowsからのWebhookを受け取る
 */
function doPost(e) {
  try {
    // Flowsから送られてきたJSONデータを取得
    const data = JSON.parse(e.postData.contents);

    // スプレッドシートに記録
    const sheet = SpreadsheetApp.getActiveSpreadsheet()
      .getSheetByName('データ');
    sheet.appendRow([
      new Date(),
      data.title,
      data.value,
      data.category
    ]);

    // 成功レスポンスを返す
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'success' })
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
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

**デプロイ方法**:
1. 「デプロイ」→「新しいデプロイ」
2. 種類を「ウェブアプリ」に選択
3. **重要**: 「アクセスできるユーザー」を「全員」に設定
4. デプロイ
5. 生成されたURLをWorkspace Flowsに設定

### 連携方法2: カスタムステップを作る

より統合された方法として、**Workspace Flows用のカスタムステップ**をGASで作成できます。

**appsscript.jsonの設定**:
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
          "id": "calculateStep",
          "name": "計算機ステップ",
          "description": "2つの数値を使って計算を実行します",
          "inputs": [
            {
              "name": "firstNumber",
              "displayName": "最初の数値",
              "type": "NUMBER",
              "required": true
            },
            {
              "name": "secondNumber",
              "displayName": "2番目の数値",
              "type": "NUMBER",
              "required": true
            },
            {
              "name": "operation",
              "displayName": "演算",
              "type": "STRING",
              "required": true
            }
          ],
          "outputs": [
            {
              "name": "result",
              "displayName": "計算結果",
              "type": "NUMBER"
            }
          ]
        }]
      }
    }
  }
}
```

**実装コード（Calculator.gs）**:

```javascript
/**
 * カスタムステップの設定UIを作成
 * Workspace Flowsでこのステップを設定するときに表示される
 */
function onConfigCalculateFunction() {
  return CardService.newCardBuilder()
    .setHeader(CardService.newCardHeader().setTitle('計算機の設定'))
    .addSection(CardService.newCardSection()
      .addWidget(CardService.newTextParagraph()
        .setText('このステップでは2つの数値を使って計算を実行します。'))
      .addWidget(CardService.newDecoratedText()
        .setText('サポートされている演算')
        .setBottomLabel('加算（add）、減算（subtract）、乗算（multiply）、除算（divide）'))
    )
    .build();
}

/**
 * カスタムステップの実際の処理
 * Flowが実行されるときに呼ばれる
 */
function onExecuteCalculateFunction(event) {
  // Flowsから渡された入力パラメータを取得
  const firstNumber = event.inputs.firstNumber;
  const secondNumber = event.inputs.secondNumber;
  const operation = event.inputs.operation;

  let result;

  // 演算を実行
  switch(operation) {
    case 'add':
      result = firstNumber + secondNumber;
      break;
    case 'subtract':
      result = firstNumber - secondNumber;
      break;
    case 'multiply':
      result = firstNumber * secondNumber;
      break;
    case 'divide':
      if (secondNumber === 0) {
        throw new Error('0で割ることはできません');
      }
      result = firstNumber / secondNumber;
      break;
    default:
      throw new Error('サポートされていない演算です: ' + operation);
  }

  // 結果を返す
  return {
    outputs: {
      result: result
    }
  };
}
```

**使い方**:
1. 上記コードをGASプロジェクトに作成
2. デプロイ（アドオンとして）
3. Workspace Flowsで「カスタムステップ」を選択
4. 作成したステップが表示される
5. フローに追加して使用

## 実践例：メール自動振り分けシステム

### シナリオ
営業チームが受信するメールを、Geminiで自動的に重要度を判定し、優先度に応じて処理する。

### Flowの構成

```
[トリガー] Gmailで新着メール受信
    ↓
[Gem判定] メール内容をGeminiで分析
    ├─「緊急」→ [通知] Chatで担当者に即座に通知
    ├─「重要」→ [記録] スプレッドシートに記録
    └─「通常」→ [ラベル] ラベルを付けて整理
    ↓
[GASカスタムステップ] より詳細な処理やデータベース連携
```

### 設定手順

1. **トリガー設定**
   - Gmail: 新しいメールを受信したとき
   - フィルター: 特定のラベルまたは差出人

2. **Gemの作成**（Geminiアプリで事前作成）
   ```
   役割: あなたは営業メールの優先度を判定するアシスタントです

   指示:
   - メールの内容を分析してください
   - 以下の基準で判定してください：
     * 「緊急」: 顧客からのクレーム、納期に関する問い合わせ
     * 「重要」: 新規問い合わせ、見積もり依頼
     * 「通常」: その他の一般的な問い合わせ
   - 判定結果を「緊急」「重要」「通常」のいずれかで返してください
   ```

3. **Flowでの処理分岐**
   - Gemの判定結果に基づいて条件分岐
   - 各優先度に応じたアクションを設定

4. **GASカスタムステップの追加**（オプション）
   - より高度な処理が必要な場合
   - 外部APIとの連携
   - 複雑なデータベース操作

## AI・生成AI活用のベストプラクティス

### 1. プロンプト設計が重要

**悪い例**:
```
「メールを分類して」
```

**良い例**:
```
「以下の基準でメールの重要度を判定してください：
1. 緊急: 契約、クレーム、納期遅延に関するメール
2. 重要: 新規問い合わせ、見積もり依頼
3. 通常: その他

判定理由も簡潔に説明してください。
出力形式: 優先度 | 理由」
```

### 2. Gemは役割を明確に

Gemini Gemsを作成する際は、**明確な役割**を与えましょう：
- 「あなたは経理部門のアシスタントです」
- 「請求書から金額を正確に抽出することが得意です」
- 「あなたは顧客対応のエキスパートです」

### 3. エラーハンドリングを忘れずに

AIの判定は完璧ではありません。必ずフォールバック処理を用意しましょう：
- 判定不能な場合は人間にエスカレーション
- 定期的に判定結果をレビュー
- フィードバックループを構築

## デバッグとトラブルシューティング

### Flowの実行ログを確認する

1. Workspace Flowsの管理画面を開く
2. 該当のFlowを選択
3. 「アクティビティ」タブをクリック
4. 各ステップの実行結果を確認

### GAS側のログ確認

```javascript
function doPost(e) {
  // ログを記録
  console.log('受信したデータ:', e.postData.contents);

  try {
    // 処理
  } catch (error) {
    console.error('エラー発生:', error);
    // エラーをスプレッドシートに記録
    logError(error, e.postData.contents);
  }
}

function logError(error, data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName('エラーログ');
  sheet.appendRow([
    new Date(),
    error.toString(),
    data
  ]);
}
```

### よくある問題と解決方法

**問題1: Webhookが呼ばれない**
- 原因: デプロイ時の権限設定
- 解決: 「アクセスできるユーザー」を「全員」に設定

**問題2: JSONパースエラー**
- 原因: データ形式の不一致
- 解決: `try-catch`でエラーハンドリング、ログ出力で確認

**問題3: タイムアウト**
- 原因: GASの6分制限
- 解決: 処理を分割、バッチ処理の導入

## GASとWorkspace Flowsの使い分け

### Workspace Flowsを使うべき場合
- ✅ ノーコードで迅速に構築したい
- ✅ Geminiの判定機能を活用したい
- ✅ イベント駆動の自動化が必要
- ✅ 非エンジニアでも保守したい

### GASを使うべき場合
- ✅ 細かい制御が必要
- ✅ 複雑なロジックを実装したい
- ✅ 外部APIとの高度な連携
- ✅ パフォーマンス最適化が重要

### 両方を組み合わせる場合（推奨）
- ✅ Flowsで大まかな流れを構築
- ✅ GASで複雑な処理を実装
- ✅ それぞれの強みを活かす

## 次世代の自動化に向けて

### AIエージェント時代の到来

Workspace Flowsは、単なる「自動化ツール」から「AIエージェント」への進化を表しています：

- **自律的な判断**: Geminiが状況を理解して適切に処理
- **自然言語での指示**: コードを書かずに意図を伝えるだけ
- **継続的な学習**: フィードバックを元に精度向上

### これから学ぶべきスキル

従来のプログラミングスキルに加えて：

1. **プロンプトエンジニアリング**
   - AIに的確な指示を出すスキル
   - 望ましい出力を得るための工夫

2. **AIとの協働**
   - AIが得意な部分、人間が得意な部分の見極め
   - ハイブリッドなワークフロー設計

3. **データ思考**
   - どんなデータをAIに渡すべきか
   - 結果をどう活用するか

## まとめ

- Workspace Flowsは**ノーコード×AI**の次世代自動化ツール
- GASとの連携で**さらに強力**になる
- **使い分け**と**組み合わせ**が重要
- **AI活用スキル**がこれからの時代に必須

---

**次のステップ**:
- [実践編: Workspace FlowsとGASの連携プロジェクト](05_practical.md#workspace-flows連携)
- [用語集: AI・生成AI関連用語](glossary.md#ai・生成ai関連用語)

**参考リンク**:
- [Workspace Flows 公式ドキュメント（英語）](https://developers.google.com/workspace/flows)
- [Workspace Flows カスタムステップ作成ガイド](https://developers.google.com/workspace/add-ons/workflows/quickstart-calculator?hl=ja)
