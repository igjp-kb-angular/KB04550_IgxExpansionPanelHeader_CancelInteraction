# [Ignite UI for Angular 10.2 新機能] IgxExpansionPanelHeaderのonInteractionイベントがキャンセル可能になりました。

IgxExpansionPanel のヘッダーをクリックしても、パネルが展開しないようにするサンプルです。

ヘッダー (`igx-expansion-panel-header`) のクリックなどの操作は、キャンセル可能なイベントとして通知されます。
このイベントの引数 `IExpansionPanelCancelableEventArgs` の `cancel` に `true` を設定すると、展開が抑止されます。
旧版のイベント名は `onInteraction` でしたが、最新版では `interaction` に変わっています。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] IgxExpansionPanelHeaderのonInteractionイベントがキャンセル可能になりました。](https://kb.jp.infragistics.com/?p=4550)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `interaction` イベントのハンドラーで `event.cancel = true` を設定しています。
- [src/app/home/home.html](src/app/home/home.html): 既定の動作のパネルと、`interaction` イベントをキャンセルするパネルを並べています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
