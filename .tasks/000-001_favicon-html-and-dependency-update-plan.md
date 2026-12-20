# 実装計画: favicon 生成仕様と依存関係の現行化

## チェックリスト

- [x] Vite + Vitest のビルド・テスト基盤へ移行し、直接依存ライブラリを最新化する
- [x] アプリ本体の HTML ヘッダー・Manifest・公開アイコンを現行仕様に更新する
- [ ] favicon の生成サイズ、HTML ヘッダー、Web App Manifest の出力を更新する
- [ ] 新仕様に合わせてユニットテストを更新・追加する
- [ ] ローカルでテスト・ビルド・`npm audit` を確認する
- [ ] GitHub Actions の Node.js バージョンとビルド成果物パスを更新する
- [ ] 統合確認として GitHub Actions 実行と GitHub Pages 配信を確認する
