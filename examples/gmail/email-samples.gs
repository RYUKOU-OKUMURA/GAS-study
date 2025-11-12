/**
 * Gmail操作のサンプルコード集
 */

/**
 * シンプルなメール送信
 */
function sendSimpleEmail() {
  GmailApp.sendEmail(
    "recipient@example.com",
    "件名",
    "本文です"
  );

  Logger.log("メールを送信しました");
}

/**
 * オプション付きメール送信
 */
function sendEmailWithOptions() {
  let options = {
    cc: "cc@example.com",
    bcc: "bcc@example.com",
    name: "送信者名",
    replyTo: "reply@example.com"
  };

  GmailApp.sendEmail(
    "to@example.com",
    "件名",
    "本文",
    options
  );
}

/**
 * HTMLメール送信
 */
function sendHtmlEmail() {
  let htmlBody = `
    <html>
      <body>
        <h1>タイトル</h1>
        <p>これは<strong>HTML</strong>メールです。</p>
        <ul>
          <li>項目1</li>
          <li>項目2</li>
        </ul>
      </body>
    </html>
  `;

  let options = {
    htmlBody: htmlBody
  };

  GmailApp.sendEmail(
    "to@example.com",
    "HTMLメール",
    "プレーンテキスト版",
    options
  );
}

/**
 * 添付ファイル付きメール
 */
function sendEmailWithAttachment() {
  // ドライブからファイルを取得
  let file = DriveApp.getFilesByName("sample.pdf").next();

  let options = {
    attachments: [file.getAs(MimeType.PDF)]
  };

  GmailApp.sendEmail(
    "to@example.com",
    "添付ファイル付きメール",
    "ファイルを添付しました",
    options
  );
}

/**
 * 未読メールを検索
 */
function searchUnreadEmails() {
  let threads = GmailApp.search("is:unread");

  Logger.log("未読メール数: " + threads.length);

  for (let thread of threads) {
    let messages = thread.getMessages();
    let firstMessage = messages[0];

    Logger.log("件名: " + firstMessage.getSubject());
    Logger.log("送信者: " + firstMessage.getFrom());
  }
}

/**
 * ラベルの操作
 */
function manageLables() {
  // ラベルを取得または作成
  let label = GmailApp.getUserLabelByName("重要");
  if (!label) {
    label = GmailApp.createLabel("重要");
  }

  // 特定の条件のスレッドにラベルを付ける
  let threads = GmailApp.search("from:important@example.com");

  for (let thread of threads) {
    thread.addLabel(label);
  }

  Logger.log(threads.length + "件のスレッドにラベルを付けました");
}

/**
 * メールの既読処理
 */
function markAsRead() {
  let threads = GmailApp.search("is:unread label:処理済み");

  for (let thread of threads) {
    thread.markRead();
  }

  Logger.log(threads.length + "件のスレッドを既読にしました");
}

/**
 * スレッドのアーカイブ
 */
function archiveOldThreads() {
  // 30日前の日付
  let date = new Date();
  date.setDate(date.getDate() - 30);

  let dateStr = Utilities.formatDate(date, "GMT", "yyyy/MM/dd");
  let threads = GmailApp.search("before:" + dateStr + " in:inbox");

  for (let thread of threads) {
    thread.moveToArchive();
  }

  Logger.log(threads.length + "件のスレッドをアーカイブしました");
}
