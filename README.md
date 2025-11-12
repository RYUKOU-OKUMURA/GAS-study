# GAS（Google Apps Script）学習リポジトリ【2025年版】

## このリポジトリについて

このリポジトリは、プログラミング初心者がGAS（Google Apps Script）を基礎から学べるように作成された学習資料集です。**2025年の最新情報**を含み、**Workspace Flows**や**AI活用**など次世代の自動化技術もカバーしています。

## GASとは？

Google Apps Script（GAS）は、Googleが提供するクラウドベースのスクリプト言語です。JavaScript をベースにしており、Google Workspace（スプレッドシート、Gmail、カレンダーなど）を自動化できます。

### 🆕 2025年版の新機能

- **Workspace Flows連携**: ノーコードツールと組み合わせた強力な自動化
- **AI・生成AI活用**: Geminiによる自動判定・テキスト生成
- **Webhook連携**: リアルタイムでの外部サービス連携
- **カスタムステップ**: Workspace Flows用の独自処理開発

### 普通のプログラミングとの違い

- **環境構築が不要**: ブラウザだけで開発・実行できます
- **Googleサービスと連携**: スプレッドシート、Gmail、カレンダーなどを簡単に操作できます
- **無料で使える**: 基本的な機能は完全無料です
- **サーバー不要**: Googleのクラウドで実行されます
- **AI活用が簡単**: Workspace FlowsでGeminiと連携可能

## 学習の進め方

### 1. 基礎を学ぶ（1-2週間）
- [01. GASの基礎知識](docs/01_introduction.md)
- [02. 環境構築と準備](docs/02_setup.md)
- [03. JavaScript基礎文法](docs/03_basics.md)

### 2. Googleサービスとの連携を学ぶ（2-3週間）
- [04. Googleサービスとの連携](docs/04_google-services.md)
- [05. 実践的な使い方](docs/05_practical.md)

### 3. 🆕 次世代の自動化を学ぶ（1-2週間）
- [06. Workspace Flows - AI時代の自動化](docs/06_workspace-flows.md)
- [用語集 - AI・生成AI関連用語](docs/glossary.md#ai・生成ai関連用語)

### 4. チュートリアルで実践（1-2週間）
- [チュートリアル一覧](tutorials/)

### 5. サンプルコードで理解を深める
- [サンプルコード集](examples/)

### 6. 練習問題にチャレンジ
- [練習問題](exercises/)

## フォルダ構成

```
GAS-study/
├── README.md                 # このファイル
├── docs/                     # 学習資料
│   ├── 01_introduction.md   # GASの基礎知識
│   ├── 02_setup.md          # 環境構築
│   ├── 03_basics.md         # JavaScript基礎
│   ├── 04_google-services.md # Googleサービス連携
│   ├── 05_practical.md      # 実践的な使い方（Workspace Flows連携含む）
│   ├── 06_workspace-flows.md # 🆕 Workspace Flows完全ガイド
│   └── glossary.md          # 用語集（AI・生成AI用語含む）
├── tutorials/               # チュートリアル
│   ├── 01_hello-world/     # Hello World
│   ├── 02_spreadsheet/     # スプレッドシート操作
│   ├── 03_gmail/           # Gmail自動化
│   └── 04_form/            # フォーム連携
├── examples/                # サンプルコード
│   ├── spreadsheet/        # スプレッドシート例
│   ├── gmail/              # Gmail例
│   ├── calendar/           # カレンダー例
│   └── drive/              # ドライブ例
└── exercises/               # 練習問題
    ├── beginner/           # 初級
    ├── intermediate/       # 中級
    └── advanced/           # 上級
```

## おすすめの学習順序

1. **まずはここから**: `docs/01_introduction.md` を読む
2. **環境を準備**: `docs/02_setup.md` で環境を整える
3. **基礎を理解**: `docs/03_basics.md` でJavaScriptの基礎を学ぶ
4. **実際に作る**: `tutorials/01_hello-world/` でHello Worldを作成
5. **繰り返し練習**: 他のチュートリアルやサンプルコードを試す

## 学習のコツ

- **手を動かす**: 読むだけでなく、必ず自分でコードを書いて試しましょう
- **小さく始める**: 簡単なものから始めて、徐々に複雑なものに挑戦しましょう
- **エラーを恐れない**: エラーは学習の一部です。エラーメッセージをよく読みましょう
- **繰り返し練習**: 同じコードを何度も書くことで身につきます

## よくある質問

### プログラミング経験がなくても大丈夫？
大丈夫です！このリポジトリは完全な初心者向けに作られています。

### どのくらいの期間で習得できる？
基礎を理解するには1-2ヶ月程度です。毎日少しずつ学習することが大切です。

### おすすめの学習時間は？
1日30分〜1時間程度がおすすめです。無理せず継続することが重要です。

### 🆕 Workspace FlowsとGASはどちらを学ぶべき？
**両方学ぶことをおすすめします**。GASで基礎を学び、Workspace Flowsでノーコード×AIを活用することで、最強の自動化スキルが身につきます。

### 🆕 AIや生成AIの知識は必要？
必須ではありませんが、プロンプトエンジニアリングなどの基礎知識があると、より高度な自動化が可能になります。本教材にはAI関連の用語集も含まれています。

## 参考リンク

### GAS公式
- [Google Apps Script 公式ドキュメント](https://developers.google.com/apps-script)
- [Google Apps Script リファレンス](https://developers.google.com/apps-script/reference)

### 🆕 Workspace Flows関連
- [Workspace Flows 公式ドキュメント](https://developers.google.com/workspace/flows)
- [Workspace Flows カスタムステップ作成ガイド](https://developers.google.com/workspace/add-ons/workflows/quickstart-calculator?hl=ja)

### 学習に役立つ外部リンク
- [Office Forest - GAS & Workspace Flows情報](https://officeforest.org/wp/)
- [Google Workspace Updates（公式ブログ）](https://workspaceupdates.googleblog.com/)

## ライセンス

このリポジトリの内容は学習目的で自由に使用できます。
