# 課題（todo-app）

## 課題内容
Angular.js（1.4系） x TypeScript x JQuery
を使用して以下要件を満たすpdatewebアプリケーションを作成する。

## 要件一覧
- TODOを追加できること
    - 項目1：タイトル
    - 項目2：期日
- TODOを一覧表示できること
- 各TODOに完了・未完了のチェックができること
- 各TODOのタイトル、期日を変更できること
- 各TODOを削除できること
- TODOを状態ごとにフィルタリングできること（一覧・完了・未完了）
- TODO一覧をタイトルでフィルタリングできること(前方一致・中間一致・後方一致・完全一致のどれでもOKです。)

※データの保存機能は不要です。画面リロードしたら登録していたTODOは消えていてOKです。


## 画面について
1画面で完結させてください。
UI・デザインは自由です。
デザインにはあまり時間をかけず、機能の実装の方を優先してください。

要件はちょっと異なりますが、こんな感じをイメージしています
http://todomvc.com/examples/angularjs


## 開発環境

Node.js 20.19 以上（または 22.12 以上）が必要です。ビルドには Vite を使います。

```sh
npm install
npm run dev      # 開発サーバー（http://localhost:5173）
npm run build    # 型チェックして dist/ に出力
npm run preview  # dist/ の内容を確認
```

- エントリーは `index.html` と `src/main.ts` です。
- AngularJS と jQuery は npm から読み込みます。jQuery は `src/jquery-global.ts` で AngularJS より先に読み込み、`angular.element` が jQuery を使うようにしています。
