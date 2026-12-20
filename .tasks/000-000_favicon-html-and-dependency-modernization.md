# 作業目標: favicon 生成仕様と依存関係の現行化

## 背景

- favicon 生成アプリの出力が古いサイズ構成 (16/24/32/64px) と古い HTML ヘッダーになっている。
- Create React App 3 系と古い周辺ライブラリにより、npm audit で多数の脆弱性が報告されている。

## ゴール

- 生成する favicon 一式を現行の推奨サイズ構成に更新する。
  - favicon.ico: 16/32/48px
  - PNG アイコン: 16/32/48/96px
  - apple-touch-icon.png: 180px
  - Web App Manifest 用アイコン: 192/512px
- 生成する HTML のヘッダーと Web App Manifest を現行仕様に合わせて出力する。
- アプリ本体の HTML ヘッダー・アイコン・Manifest も現行仕様に合わせる。
- ビルド・テスト基盤を Vite + Vitest に移行し、依存ライブラリを更新して既知の脆弱性を解消する。
- GitHub Actions で最新の Node.js バージョンを使ってテスト・ビルド・GitHub Pages 配信を継続する。

## 完了条件

- すべてのテストが成功する。
- `npm run build` が成功する。
- `npm audit` で脆弱性が報告されない。
- `master` にマージ・push 後、GitHub Actions と GitHub Pages の配信が成功する。
