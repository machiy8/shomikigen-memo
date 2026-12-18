# App Store 掲載情報（賞味期限メモ・iPhone 版）

作成日：2026-12-18 / 作成：チーズくん（d の依頼）／もと：STORE_LISTING.md（Google Play 用）
App Store Connect に貼り付けられる形にしてある。**ここにある値はまだ App Store Connect に入れていない。**
文字数は Python の len()（改行も1字）で数えた。

確かめた元：src/App.tsx・src/native/notifications.ts・src/native/backup.ts・src/utils/storage.ts・ios/App/App/Info.plist・ios/App/App/PrivacyInfo.xcprivacy（feature/ios・2026-12-18）
- iPhone 版にあるもの：登録・編集・期限順の並び・残り日数の色・カテゴリ（追加・名前変更・並べ替え・削除）・検索（ひらがなでカタカナに当たる）・絞り込み（期限間近・期限切れ・開封済み・食べきった）・使った数の記録・ローカル通知（1日1回・時刻と何日前からを選ぶ・タップで「期限間近」）・バックアップ書き出し（共有シート）と読み込み（ファイル選択）・データの初期化・ダークモード
- iPhone 版に無いもの（書かない）：Android の戻るボタン・Android の引っ越し案内（「Web版を開く」）・Google Play への導線・Android の端末バックアップ
- App Store の掲載文では他社のプラットフォーム（Android・Google Play）に触れない（審査ガイドライン 2.3.10）。Play の掲載文にあった「今後について（家族での共有を検討）」は、まだ無い機能の予告になるので外した

---

## 名前（30文字以内）

```
賞味期限メモ - 賞味期限管理アプリ｜冷蔵庫・備蓄
```
（25文字・決定済み）

---

## サブタイトル（30文字以内）

```
期限が近い日だけ通知｜広告なし・登録不要
```
（20文字）

名前と同じ語（賞味期限・管理・冷蔵庫・備蓄）は入れていない（検索の語として二重になるだけのため）。

---

## プロモーションテキスト（170文字以内）

```
冷蔵庫の食材も、防災の備蓄も、期限が近い順に自動で並びます。期限が近い品物がある日だけ、1日1回まとめてお知らせ。アカウント登録なし・広告なし・データは端末の中だけ。機内モードでも使えます。
```
（95文字）

審査なしでいつでも書き換えられる欄。季節の訴求（3月・9月の防災、年末のまとめ買い、ふるさと納税の返礼品）に差し替えて使う。

---

## 説明文（4000文字以内）

```
◆ 賞味期限と消費期限を、まとめて管理できる無料アプリ

冷蔵庫の奥で忘れられていた食材。買ったことすら覚えていない調味料。
防災用に買った保存食も、気づけば期限切れ——。

賞味期限メモは、そんな「もったいない」をなくすためのアプリです。
商品名と期限を登録するだけ。あとはアプリが、期限が近い順に自動で並べ替えます。
広告なし・アカウント登録不要・完全無料で使えます。


◆ 主な機能

・かんたん登録
　商品名と賞味期限（消費期限）を入れるだけ。数量・カテゴリ・メモも必要に応じて追加できます。

・期限が近い順に自動で並ぶ
　いま気にすべき食材が、いつも一番上に表示されます。

・残り日数を色で表示
　「期限切れ」「今日まで」「あと3日」など、状態がひと目でわかります。

・期限のお知らせ（通知）
　期限が近い品物がある日だけ、1日1回まとめてお知らせします。時刻（初期設定 8:00）と「何日前から」（初期設定 3日前）を選べます。通知は端末の中だけで作られ、データは外に送られません。お知らせをタップすると「期限間近」の一覧が開きます。

・カテゴリで絞り込み
　食材・お菓子・調味料・レトルト・保存食・飲料など。カテゴリは自由に追加・名前変更・並べ替えができます。「防災備蓄」のようなカテゴリを作って、備蓄だけを一覧にすることもできます。

・検索
　商品名やメモから、目当てのものをすぐに見つけられます。ひらがなで入力しても、カタカナの商品名が見つかります。

・「期限間近」「期限切れ」「開封済み」で絞り込み
　いま対処すべきものだけを表示できます。

・開封済みの管理
　開封したものに印をつけて、優先して使い切れます。

・使った数を記録
　数量が2つ以上のものは、使った数だけ減らせます。食べきったものは履歴として残ります。

・バックアップの書き出し／読み込み
　データをファイルに書き出し、「ファイル」アプリなど好きな場所に保存できます。機種変更のときも、ファイルひとつでデータを移せます。

・オフラインで動作
　通信を使わないので、電波の届かない場所や機内モードでも使えます。

・ダークモード対応
　端末の設定に合わせて、画面の明るさが自動で切り替わります。


◆ こんな場面で

・冷蔵庫やパントリーの食材管理に
　週末のまとめ買いや大容量パックも、期限が近い順に並ぶので使い切れます。

・防災備蓄のローリングストックに
　保存食・水・レトルト食品の消費期限をまとめて管理。古いものから使って買い足す運用がしやすくなります。

・ふるさと納税の返礼品に
　まとめて届く食品の期限を、届いた日にそのまま登録できます。

・食品ロスを減らしたい方に
　「気づいたら期限切れ」が減れば、捨てる量も減ります。


◆ プライバシーへのこだわり

このアプリは、あなたの情報を一切集めません。

・完全無料です（アプリ内課金もありません）
・アカウント登録・ログインは不要です
・広告は表示しません
・アクセス解析ツールも入れていません
・カメラ・位置情報・連絡先などは使いません（通知だけ、お知らせをオンにしたときに許可をお願いします）
・登録したデータは、あなたの端末の中に保存されます

入力した食材のデータが、私たちのサーバーに送られることはありません。
私たちがあなたのデータを見ることは、技術的にできません。


◆ 使い方

1. 右上の「追加」から、商品名と賞味期限を登録します
2. 期限が近い順に自動で並びます
3. 使い切ったら「…」から「食べた・使い切った」をタップ

それだけです。


◆ お問い合わせ

ご要望やご不満は、下記までお気軽にお知らせください。
support@revoapp.jp


◆ 運営

株式会社R-evolution
https://r-evolution.co.jp
```
（1630文字・改行込み）

---

## キーワード（100文字以内・カンマ区切り）

```
消費期限,食品ロス,在庫,ストック,ローリングストック,防災,非常食,保存食,食材,期限切れ,通知,リマインダー,買い物,節約,パントリー,冷凍庫,ふるさと納税
```
（80文字・17語・UTF-8 では 208バイト）

- 名前にある語（賞味期限・メモ・管理・アプリ・冷蔵庫・備蓄）は入れていない。カンマの後に空白は入れない
- 「通知」はサブタイトルにも出るが、検索語として残した（削るなら「通知,」の3文字）
- **確かめていないこと**：App Store Connect が日本語のキーワードを「100文字」で数えるか「100バイト」で数えるか。入力欄で弾かれたら、下の短い版（100バイト以内）に差し替える

```
消費期限,食品ロス,防災,非常食,保存食,在庫,通知,節約,ストック
```
（34文字・86バイト）

---

## サポートURL・マーケティングURL（案）

| 項目 | 案 | メモ |
|---|---|---|
| サポートURL（必須） | `https://shomikigen.revoapp.jp/privacy.html` | 今あるページで、運営者とお問い合わせ先（support@revoapp.jp）が載っているのはここだけ。専用のサポートページ（よくある質問＋問い合わせ先）を作るなら差し替える |
| マーケティングURL（任意） | `https://shomikigen.revoapp.jp/` | Web 版そのもの。下に「Androidアプリ版を Google Play で入手」のリンクが出る（掲載文ではないので審査上の問題は小さいが、気になるなら空欄でよい） |
| プライバシーポリシーURL（必須） | `https://shomikigen.revoapp.jp/privacy.html` | iPhone 版の文言を足した版（feature/ios のコミット）が**本番に出てから**入れる。今の本番は Android 版の書き方のまま |
| 著作権 | `2026 株式会社R-evolution` | |

---

## 審査メモ（App Review への説明）

App Store Connect →「App Review に関する情報」→「メモ」。ログイン情報の欄は「サインインは不要」にチェック。
英語で出す（日本語訳を下に控えとして置く）。

```
Thank you for reviewing "賞味期限メモ" (Expiry Date Memo).

- No login or account is required. The app has no sign-in screen; all features are available immediately.
- All data (item names, expiry dates, quantities, categories, notes, notification settings) is stored only on the device. The app sends no data to any server, contains no ads, no analytics SDKs and no tracking.
- The app works fully offline. The web assets are bundled inside the app, so you can test everything in Airplane Mode.

Native iOS features used:
1. Local notifications (UNUserNotificationCenter via Capacitor Local Notifications). Once a day, at a time the user chooses, the app shows a summary notification only on days when some items are close to their expiry date. Notifications are scheduled on the device for the next 30 days (no push server, no APNs). Tapping the notification opens the in-app "期限間近" (expiring soon) list.
2. File export with the iOS share sheet. "バックアップを書き出し" (Export backup) writes a JSON file and opens the share sheet so the user can save it to the Files app, etc.
3. File import with the iOS document picker. "バックアップを読み込み" (Import backup) lets the user pick the JSON file and restores the data on the device.

How to test the notification:
1. Tap "追加" (Add), enter any item name and set the expiry date to tomorrow, then tap "保存" (Save).
2. A dialog asks whether to turn on notifications. Tap "通知をオンにする" (Turn on) and allow notifications in the iOS dialog.
3. Tap the gear button (⚙) at the top right. In "期限のお知らせ", set the time to the next quarter hour (minutes can be 00/15/30/45). The panel shows the number of scheduled notifications and the next time.
4. The notification arrives at that time (it may be delayed by a few minutes). Tapping it opens the "期限間近" list.

How to test export/import: tap ⚙ → "バックアップを書き出し" → "Save to Files". Then "データを初期化" (Reset data) → ⚙ → "バックアップを読み込み" and choose the saved file.

Contact: support@revoapp.jp
```
（1942文字）

```
（日本語訳・控え）
- ログイン・アカウントは不要。サインイン画面はなく、すべての機能をすぐ使える
- データ（品名・期限・数量・カテゴリ・メモ・通知設定）は端末内だけに保存。サーバーへの送信・広告・解析・トラッキングなし
- 完全にオフラインで動く（Web の部品はアプリに同梱）。機内モードで全機能を試せる
iOS のネイティブ機能：
1. ローカル通知：利用者が選んだ時刻に1日1回、期限が近い品物がある日だけまとめて通知。30日分を端末内で予約（プッシュサーバー・APNs なし）。タップで「期限間近」の一覧が開く
2. 共有シートでのファイル書き出し（「ファイル」アプリなどへ保存）
3. ドキュメントピッカーでのファイル読み込み（端末内で復元）
通知の試し方：期限を明日にした品物を登録→「通知をオンにする」→ iOS の許可→ ⚙ で時刻を次の15分刻みに→その時刻に届く（数分ずれることあり）
書き出し・読み込みの試し方：⚙→書き出し→「"ファイル"に保存」→データを初期化→読み込みで選ぶ
```

断られたとき（ガイドライン 4.2）の手は共通手順書（knowledge/iOS公開_共通手順書.md）にある。

---

## App のプライバシー（栄養ラベル）の回答案

| 質問 | 回答 |
|---|---|
| このAppでデータを収集しますか？ | **いいえ、このAppからデータを収集しません** |
| トラッキング | なし（App Tracking Transparency のダイアログも出さない） |

根拠（コードで確かめた）：
- 保存は WebView の LocalStorage（expiry_items・expiry_categories・expiry_notification_settings・expiry_notification_prompted）だけ。src に fetch・XMLHttpRequest・sendBeacon・WebSocket は無い（fetch は Web 版の Service Worker だけで、アプリ版では登録しない：src/main.tsx）
- 依存は @capacitor/core・ios・app・filesystem・local-notifications・share だけ。広告・解析の SDK は無い
- 通知は端末内のローカル通知（APNs・プッシュサーバーなし）
- バックアップの書き出しは、アプリのキャッシュにファイルを作って共有シートを開くだけ。送り先は利用者が選ぶ（開発者に届く経路は無い）
- ios/App/App/PrivacyInfo.xcprivacy も「収集なし・追跡なし」。申告している API はファイル日時（C617.1・@capacitor/filesystem のため）だけ

---

## 年齢区分の回答案

| 質問 | 回答 |
|---|---|
| 暴力（アニメ・リアル・過激） | なし |
| 性的表現・ヌード | なし |
| 冒とく・下品なユーモア | なし |
| ホラー・恐怖 | なし |
| 医療・治療の情報 | なし |
| アルコール・タバコ・薬物の使用や言及 | なし |
| ギャンブル（擬似・実際） | なし |
| コンテスト | なし |
| 成人向け・示唆的なテーマ | なし |
| 制限なしの Web アクセス | **いいえ**（アプリ内にブラウザは無く、外部ページへのリンクも iPhone 版には出ない） |
| ユーザー生成コンテンツ・ユーザー間のやり取り | なし |
| 保護者による管理・年齢確認 | なし |
| 子ども向けカテゴリ（Kids） | **入れない**（家庭で使う道具であって子ども向けアプリではない） |

→ **4+** の見込み。質問の並びは App Store Connect の画面が正（2026 年版の質問票は項目が増えているので、上にない質問は「なし／いいえ」で答えられるかを画面で確かめる）。

---

## カテゴリ（案）

| 項目 | 値 |
|---|---|
| プライマリ | **ライフスタイル** |
| セカンダリ | フード／ドリンク（または仕事効率化） |

Play と同じくライフスタイルを主にする。

---

## スクリーンショット（6.9インチ・1320×2868）

`store/ios/screenshots/`（git には入れていない）。作り直しは `store/ios/make_screenshots.py`（Vite を 127.0.0.1:5199 で起動してから `python store/ios/make_screenshots.py store/ios/screenshots`）。

| 順 | ファイル | 中身 |
|---|---|---|
| 1 | 01_list.png | 一覧（期限が近い順・色分け・開封済み・メモ） |
| 2 | 02_soon.png | 「期限間近」の絞り込み |
| 3 | 05_settings.png | 設定とデータ（期限のお知らせ・バックアップの書き出し／読み込み） |
| 4 | 04_add.png | 商品の登録画面 |
| 5 | 03_bichiku.png | カテゴリ「防災備蓄」で絞り込み（ローリングストック） |
| 6 | 06_notify_prompt.png | 初めての登録のあとの「期限が近づいたら知らせますか？」 |

撮り方：Windows の Edge（Playwright）でビューポート 440×956・デバイスピクセル比 3。`window.CapacitorCustomPlatform = { name: "ios" }` で `Capacitor.getPlatform()` を "ios" にして iPhone 版の表示（設定とデータ・通知の欄）にした。見本データは架空の食品だけ（個人名なし）・日付は撮影日（2026-12-18）からの相対。見出しの帯は付けていない（Play の画像も帯なし）。
**実機の画面とは違うところ**：フォントは Windows の日本語フォント（iPhone はヒラギノ）、日付の入力欄とセレクトの見た目は Edge のもの、上のステータスバーは無い。気になる場合は TestFlight の実機（6.9インチ相当の iPhone）で撮り直す。

---

## 変更履歴

### 2026-12-18｜初版（TestFlight 1.0 (5) の実機確認 OK を受けて）
