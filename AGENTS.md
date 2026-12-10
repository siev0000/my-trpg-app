# AGENTS.md

- On Windows, use PowerShell 7 (`pwsh`).
- Read and write all text files as UTF-8 (no BOM).
- Never reinterpret encoding as Shift-JIS/ANSI or other legacy code pages.
- Preserve encoding on edits; do not perform lossy conversion.
- If terminal output looks garbled, rerun with UTF-8 session settings:
  - `chcp 65001 > $null`
  - `[Console]::InputEncoding = [System.Text.UTF8Encoding]::new($false)`
  - `[Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)`
  - `$OutputEncoding = [System.Text.UTF8Encoding]::new($false)`
- Run `npm run check:mojibake` before and after large edits.
- If `check:mojibake` fails, stop editing and fix encoding first.

---

## Render 連携・デプロイ運用

Render の実設定を 2026-12-10（JST）に確認した記録。変更される可能性があるため、作業時は Render の実設定を再確認する。

| 項目 | 設定 |
| --- | --- |
| GitHub | https://github.com/siev0000/my-trpg-app |
| Render サービス名 | `my-trpg-app` |
| 公開 URL（Render 設定値） | https://my-trpg-app.onrender.com |
| デプロイ対象ブランチ | `web動作用` |
| 自動デプロイ | On Commit（対象ブランチへのコミット） |
| サービス種別・ランタイム | Web Service / Node.js |
| プラン・リージョン | Free / Oregon |
| ビルドコマンド | `npm install` |
| 起動コマンド | `node server.js` |
| HTTP ヘルスチェックパス | 未設定（TCP チェック） |

- 公開・デプロイ・障害調査時は、このリポジトリに対応する Render サービス名と公開 URL を照合し、対象ブランチ・自動デプロイ設定を再確認する。
- `main` への変更だけでは、このサービスの自動デプロイ対象にならない。公開反映が必要な場合は対象ブランチとの差分を確認し、無断でマージ・ブランチ変更をしない。
- 文書のみの変更でデプロイ不要の場合は、コミットメッセージに `[skip render]` を付ける。
- GitHub の変更完了と Render の公開反映完了を区別する。必要に応じて最新デプロイの状態・対象コミット・エラーログ・公開 URL の応答を確認し、未確認事項は明記する。
- 手動デプロイ、再起動、環境変数・プラン・サービス設定の変更はユーザーの明示的な指示なしに実行しない。
- API キー、トークン、接続文字列、環境変数の秘密値等をリポジトリに記載しない。
