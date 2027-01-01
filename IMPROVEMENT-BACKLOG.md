# 改善バックログ

改善提案・取得障害の台帳（改善メモの単一情報源）。デイリーエージェントが毎日更新し、ルールへの反映可否は kit が判断する。

## 運用ルール（エージェント向け）

- ダイジェストの「改善メモ」を書く**前に**必ずこのファイルを読み、先に台帳を更新する
- **新しい改善案** → 「提案中」に新規ブロックを追記（ID は既存の最大番号 +1。アーカイブ含む）
- **既出の提案を本日も再確認した** → 該当ブロックの「最終確認」を当日に更新し「回数」を +1。内容の重複起票は禁止
- **新しい取得障害** → 「既知の取得障害」に1行追加。**既知の障害が今日も発生** → 最終確認日のみ更新
- **障害が復旧した** → 該当行の行末に `→ 復旧（YYYY-MM-DD）` を追記（行は削除しない）
- 「状態」の変更（採用済み・見送り）とアーカイブへの移動は **kit が行う。エージェントは行わない**
- **30日間、再確認（回数の加算）も新しい実例もない提案** → ダイジェストの改善メモで「見送り候補: B-xxx（最終確認 YYYY-MM-DD）」と1行で知らせる。見送りとアーカイブへの移動は kit が行う（2026-10-20 追加）
- このファイルにはルール改善の提案と取得障害のみを書く。ニュース内容の気づきは書かない

## 提案中

### B-104: OpenAI Blog と ChatGPT Release Notes の取得方法を一次へ戻す

- 状態: 提案中 / 初出 2026-12-25 / 最終確認 2027-01-02 / 回数 9
- 対象: `.claude/rules/sites/daily-sources.md`「OpenAI Blog / News」「ChatGPT Release Notes」
- 変更内容: OpenAI Blog は `RSS（openai.com/news/rss.xml）→ WebFetch → WebSearch`、ChatGPT Release Notes は `WebFetch → WebSearch` にする。RSS URL の「休止中」と、備考の「openai.com/index/ 配下はオリジン403で本文が読めない」も改める。検索キーワード5本はフォールバックとして残す
- 根拠: `openai.com` と `help.openai.com` は 2026-12-14 に復旧し、台帳は「数日続けて本文が取れるのを確かめてから戻す」としていた。12-25 の `curl` でも、RSS 200 / `text/xml` / 1,492件（最上位 12/23）、release notes 200（最上位 December 23, 2026）、`/index/` の個別記事と `/safety-alignment/` のレポートも本文を取得できた。12-25 号の音声生成と EIM-1 の完全版は、どちらも一次だけで書けている

### B-105: 注目スケジュールの引き直し元に Gemini API の料金ページと退役ページを足す

- 状態: 提案中 / 初出 2026-12-31 / 最終確認 2027-01-02 / 回数 3
- 対象: `.claude/rules/preferences/output-style.md`「注目スケジュールの引き直し（B-090採用）」の「引き直す元」
- 変更内容: 一覧に「Gemini API の退役ページ（`aistudio.google.com/docs/deprecations`）」と「Gemini API の料金ページの、`through <日付>` / `starting <日付>` と書かれた単価（`aistudio.google.com/docs/pricing`）」の2行を足す
- 根拠: 2026-12-31 に導入価格が終わり、1/1 から単価が2倍になる5モデル（3.8 Flash・3.6 Flash・3.8 Flash TTS・3.8 Flash-Lite TTS・Robotics ER 2 Preview。このほか Robotics ER 2 Streaming Preview にも期限の記載がある）が、12-24〜12-30 号の注目スケジュールに載っていなかった。05 の注目予定には 3.8 Flash と 3.6 Flash だけが載っていた。`daily-sources.md` は料金ページを新モデルの検出日にだけ開くとしているので、期限が近づいても引き直しで拾えない

### B-106: xAI のソースに公式のモデル一覧を足す

- 状態: 提案中 / 初出 2027-01-02 / 最終確認 2027-01-02 / 回数 1
- 対象: `.claude/rules/sites/daily-sources.md`「xAI / Grok Release Notes」
- 変更内容: 「URL（副・モデル一覧と単価）: https://docs.grok.com/developers/models.md」を足し、毎日、モデル名の集合と単価を前回の記録と比べる
- 根拠: `grok-5-beta` の単価・コンテキスト・提供範囲は、2027-01-02 の時点でモデル一覧と個別ページにだけあり、`release-notes.md` の `## December` は `### Ramp limits` のままだった。発表ページの `spacexsi.com` はゲートウェイ拒否で読めない。`models.md` は `curl` 200 / `text/markdown` / 2,119 bytes と軽い

## 既知の取得障害

- → **2027-01-02: 新規の取得障害 0件・復旧 0件**（最終確認 2027-01-02）。土曜のため週次復旧チェックの対象日ではない（次回 2027-01-04）。`github.com` の releases は `curl` 403 だが WebFetch で本文を取得できた。裏取りで当てた `spacexsi.com` / `river.ai` / `mooth.ai` / `artificialanalysis.ai` / `x.com` はゲートウェイ拒否だが、登録ソースではないので障害に数えない
- → **2027-01-01: 新規の取得障害 0件・復旧 0件**（最終確認 2027-01-01）。金曜のため週次復旧チェックの対象日ではない（次回 2027-01-04）。`github.com` の releases は `curl` 403 だが WebFetch で本文を取得できた。裏取りで当てた `www.nsa.gov` / `thehackernews.com` / `thecyberexpress.com` / `itdaily.com` / `www.aol.com` / `www.wiley.law` / `jules.google` はゲートウェイ拒否だが、登録ソースではないので障害に数えない
- → **2026-12-31: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-31）。木曜のため週次復旧チェックの対象日ではない（次回 2027-01-04）。`github.com` の releases は WebFetch で本文を取得できた。裏取りで当てた `www.sec.gov` / `www.nytimes.com` / `www.ft.com` / `www.notebookcheck.net` / `gpt-resets.com` / `discuss.ai.google.dev` などはゲートウェイ拒否だが、登録ソースではないので障害に数えない
- → **2026-12-30: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-30）。水曜のため週次復旧チェックの対象日ではない（次回 2027-01-04）。`github.com` の releases は WebFetch で本文を取得できた。裏取りで当てた `arxiv.org` / `thehackernews.com` / `www.engadget.com` / `teslanorth.com` / `zmedia.co` はゲートウェイ拒否だが、登録ソースではないので障害に数えない
- → **2026-12-29: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-29）。火曜のため週次復旧チェックの対象日ではない（次回 2027-01-04）。`github.com` の releases は WebFetch で本文を取得できた。Claude Desktop の端末検査・Mistral の侵入・Google の広告管理ツール・Codex のリセットの裏取りで当てた `www.bleepingcomputer.com` / `thenextweb.com` / `cybernews.com` / `qz.com` / `mistral.ai` / `arxiv.org` / `x.com` などはゲートウェイ拒否だが、登録ソースではないので障害に数えない
- → **2026-12-28: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 0件・分類の変化 0件**（最終確認 2026-12-28）
  - **ゲートウェイ拒否が継続（`curl` 000・agent-proxy connect_rejected・最終確認 2026-12-28）**: `feeds.feedburner.com` / `modelcontextprotocol.io` / `claude.dev` / `www.geekwire.com` / `research.google`（休止中の RSS） → 回避策: 従来どおり
  - `x.ai/news`: オリジン403継続（`curl` HTTP 403・最終確認 2026-12-28）。xAI は `docs.grok.com` で読む
  - `support.claude.com/en/articles/12138966-release-notes`: 302 → `claude.com/changelog` のまま（B-098）
  - `support.google.com/a/table/7702199`: 301 → `knowledge.workspace.google.com/admin` のまま（移設先は未特定）
  - `github.com` の releases（Copilot CLI / Codex / Orca）は `curl` 403 だが WebFetch で本文を取得できており障害ではない
  - Claude Code の障害と Codex のリセットの裏取りで当てた `www.pcguide.com` / `i10x.ai` / `www.foxnews.com` / `resetnow.ai` / `sysnote.net` / `x.com` などはゲートウェイ拒否だが、登録ソースではないので障害に数えない
- → **2026-12-27: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-27）。日曜のため週次復旧チェックの対象日ではない（次回 12-28）。`github.com` の releases は WebFetch で本文を取得できた。Codex と Antigravity のリセット、Opus 5.6 の裏取りで当てた `x.com` / `metr.org` / `artificialanalysis.ai` / `sysnote.net` / `resetnow.ai` / `www.chromegeek.com` / `www.tokenpost.com` などはゲートウェイ拒否だが、登録ソースではないので障害に数えない
- → **2026-12-26: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-26）。土曜のため週次復旧チェックの対象日ではない（次回 12-28）。`github.com` の releases は WebFetch で本文を取得できた。Grok 4.8 の裏取りで当てた `forklog.com` / `teslanorth.com` はゲートウェイ拒否だが、登録ソースではないので障害に数えない
- → **2026-12-25: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-25）。金曜のため週次復旧チェックの対象日ではない（次回 12-28）。`github.com` の releases は WebFetch で本文を取得できた。GLM-5.4 の裏取りで当てた `z.ai` / `docs.z.ai` と、`www.antigravity.google`（`www.` なしは取得できる）はゲートウェイ拒否だが、登録ソースではないので障害に数えない
- → **2026-12-24: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-24）。木曜のため週次復旧チェックの対象日ではない（次回 12-28）。`github.com` の releases は `curl` 403 だが WebFetch で本文を取得できており障害ではない。二次の記事の一次として当てた `mistral.ai` / `docs.mistral.ai` / `cohere.com` はゲートウェイ拒否だが、登録ソースではないので障害に数えない
- → **2026-12-23: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-23）。水曜のため週次復旧チェックの対象日ではない（次回 12-28）。`github.com` の releases は `curl` 403 だが WebFetch で本文を取得できており障害ではない
- → **2026-12-22: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-22）。火曜のため週次復旧チェックの対象日ではない（次回 12-28）。`github.com` の releases.atom は `curl` 403 だが WebFetch で本文を取得できており障害ではない
- → **2026-12-21: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 0件・分類の変化 0件**（最終確認 2026-12-21）。登録ソースは全件 `curl` 200 で本文を取得できた。
  - **ゲートウェイ拒否が継続（`curl` 000・agent-proxy connect_rejected・最終確認 2026-12-21）**: `feeds.feedburner.com` / `modelcontextprotocol.io` / `claude.dev` / `www.geekwire.com` → 回避策: 従来どおり
  - `x.ai/news`: オリジン403継続（`curl` HTTP 403・最終確認 2026-12-21）。xAI は `docs.grok.com` で読む
  - `support.claude.com/en/articles/12138966-release-notes`: 302 → `claude.com/changelog` のまま（B-098）
  - `support.google.com/a/table/7702199`: 301 → `knowledge.workspace.google.com/admin` のまま（移設先は未特定）
  - `github.com` の releases（Copilot CLI / Codex / Orca）は WebFetch で本文を取得できており障害ではない
- → **2026-12-19: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-19）。土曜のため週次復旧チェックの対象日ではない（次回 12-21）。`help.openai.com` の ChatGPT release notes は `curl` 200 で本文を取得できた（12-14・12-18 に続く）。`github.com` の releases は `curl` 403 だが WebFetch で本文取得できており障害ではない
- → **2026-12-18: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-18）。金曜のため週次復旧チェックの対象日ではない（次回 12-21）。`help.openai.com` の ChatGPT release notes は 12-14 に続き WebFetch で本文を取得できた（取得方法欄を戻すかは引き続き定着を見る）。`github.com` の releases は WebFetch で本文取得できており障害ではない
- → **2026-12-14: 週次復旧チェック（月曜）を実施。復旧 2ホスト・新規の取得障害 0件・分類の変化 0件**（最終確認 2026-12-14）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - `openai.com`（オリジン403・2026-08-03 再分類）: WebFetch で `/news/`・`/index/vulnerability-response-with-ai/`・`/safety-alignment/misalignment-reports/` の本文を取得できた（`curl` 200）→ 復旧（2026-12-14）
  - `help.openai.com`（403・2026-04-02〜）: WebFetch で ChatGPT release notes の本文（最上位 December 11, 2026）を取得できた（`curl` 200）→ 復旧（2026-12-14）。`daily-sources.md` の取得方法欄（OpenAI Blog / ChatGPT Release Notes の WebSearch プライマリ）は、B-084 と同じく数日続けて本文が取れるのを確かめてから戻す
  - 12-13 に `curl` で復旧を確かめた `aistudio.google.com` / `blog.github.com` / `docs.grok.com` は WebFetch でも本文を取得できた（定着の確認）
  - **ゲートウェイ拒否が継続（`curl` 000・agent-proxy connect_rejected・最終確認 2026-12-14）**: `feeds.feedburner.com` / `modelcontextprotocol.io` / `claude.dev` / `www.geekwire.com` → 回避策: 従来どおり
  - `x.ai`: オリジン403継続（`curl` HTTP 403・最終確認 2026-12-14）。xAI は `docs.grok.com` で読む
  - `support.claude.com/en/articles/12138966-release-notes`: 302 → `claude.com/changelog` のまま（B-098）
  - `support.google.com/a/table/7702199`: 301 → `knowledge.workspace.google.com/admin` のまま（移設先は未特定）
  - `github.com` の releases（Copilot CLI / Codex / Orca）は `curl` 403 だが WebFetch で本文を取得できており障害ではない
- → **2026-12-13: 新規の取得障害 0件・復旧 9件**（最終確認 2026-12-13）。朝の実行のあと、kit が許可ドメインを追加し、同日の再構成で本文を取得した。いずれも `curl` での確認で、WebFetch は 12-14 の週次復旧チェックで確かめる。`support.claude.com` の release notes は 302 → `claude.com/changelog` のまま（B-098）
  - `aistudio.google.com`（B-088）/ `blog.github.com`（B-096）/ `docs.grok.com`（B-095）/ `orca.dev`（B-089）/ `darioamodei.com`（B-099）: ゲートウェイ拒否 → 復旧（2026-12-13）
  - `api-docs.deepseek.com`（B-036）/ `dev.meta.ai`・`ai.meta.com`（B-037）/ `blog.cloudflare.com`（B-043）: ゲートウェイ拒否 → 復旧（2026-12-13）
  - `github.com/stablyai/orca/releases.atom` は `curl` 403 だが WebFetch で本文を取得できた（障害ではない）
- → **2026-12-12: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-12）。土曜のため週次復旧チェックの対象日ではない（次回 12-14）。`support.claude.com` の release notes は 302 → `claude.com/changelog` のまま（B-098）。`github.com` の releases は `curl` 403 だが WebFetch で本文取得できており障害ではない
  - ゲートウェイ拒否継続（最終確認 2026-12-12）: `blog.github.com`（B-096）/ `docs.grok.com`（B-095。`curl` exit 56）/ `aistudio.google.com`（B-088。`ai.google.dev` の `.md.txt` も exit 56）→ 回避策: WebSearch。Copilot は CLI の releases、Google は `blog.google` の RSS と TestingCatalog で補う
- → **2026-12-11: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-11）。金曜のため週次復旧チェックの対象日ではない（次回 12-14）。`support.claude.com` の release notes は 302 → `claude.com/changelog` のまま（B-098）。`github.com` の releases.atom は `curl` で取れない（セッションのリポジトリ範囲外の API 応答）が WebFetch で本文取得できており障害ではない
  - ゲートウェイ拒否継続（最終確認 2026-12-11）: `blog.github.com`（B-096。`github.blog/changelog/label/copilot/` は 301 のまま）/ `docs.grok.com`（B-095。`curl` exit 56）/ `aistudio.google.com`（B-088。`ai.google.dev` は 301 のまま）→ 回避策: WebSearch。Copilot は CLI の releases、Google は `blog.google` の RSS で補う
- → **2026-12-10: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-10）。木曜のため週次復旧チェックの対象日ではない（次回 12-14）。`support.claude.com` の release notes は 302 → `claude.com/changelog` のまま（B-098）。`github.com` の releases.atom は `curl` 403 だが WebFetch で本文取得できており障害ではない（fetch-flow「403 を記録する前の判定順序」）
- → **2026-12-09: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-09）。水曜のため週次復旧チェックの対象日ではない（次回 12-14）。`support.claude.com` の release notes は 302 → `claude.com/changelog` のまま（B-098）
  - ゲートウェイ拒否継続（最終確認 2026-12-10）: `blog.github.com`（B-096。`github.blog/changelog/label/copilot/` は `curl` 000）/ `docs.grok.com`（B-095。`docs.x.ai/developers/release-notes` は 301 のまま）/ `aistudio.google.com`（B-088）→ 回避策: WebSearch。Copilot は CLI の releases、Google は `blog.google` の RSS で補う
  - `curl` で 403 の `github.com` releases（Copilot CLI / Codex / Orca の Atom）は WebFetch で本文を取得できた（障害ではない・fetch-flow.md「403 を記録する前の判定順序」）
- → **2026-12-08: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-08）。火曜のため週次復旧チェックの対象日ではない（次回 12-14）。`support.claude.com` の release notes は 302 → `claude.com/changelog` のまま（B-098）
  - ゲートウェイ拒否継続（最終確認 2026-12-08）: `blog.github.com`（B-096。`github.blog/changelog/label/copilot/` は 301 のまま）/ `docs.grok.com`（B-095。`docs.x.ai/developers/release-notes` は 301 のまま）/ `aistudio.google.com`（B-088。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま）→ 回避策: WebSearch。Copilot は CLI の releases、Google は `blog.google` の RSS で補う
  - `alignment.openai.com/misalignment-reports/` は 308 → `openai.com/safety-alignment/misalignment-reports/` のまま（障害ではない・B-092）。転送先は WebFetch で本文取得
- → **2026-12-07: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 1件・分類の変化 0件**（最終確認 2026-12-07）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - `darioamodei.com`: ゲートウェイ拒否（WebFetch ENOTFOUND・`curl` 000・初出 2026-12-07 / 最終確認 2026-12-07）→ 回避策: WebSearch（二次の一致で内容を取る。ソース登録は B-099）
  - **ゲートウェイ拒否が継続（WebFetch ENOTFOUND・`curl` 000・最終確認 2026-12-07）**: `aistudio.google.com`（B-088。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま）/ `docs.grok.com`（B-095。`docs.x.ai/developers/release-notes` は 301 のまま）/ `blog.github.com`（B-096。`github.blog/changelog/label/copilot/` は 301 のまま）/ `orca.dev` / `feeds.feedburner.com` / `modelcontextprotocol.io` / `claude.dev` / `www.geekwire.com` → 回避策: 従来どおり
  - `x.ai`: オリジン403継続（`curl` HTTP 403・最終確認 2026-12-07）
  - `support.claude.com/en/articles/12138966-release-notes`: 302 → `claude.com/changelog` のまま（301 / 308 に変わっていない・B-098）
  - 一次以外の参照で `bernama.com` / `www.aljazeera.com` / `aicoder.com` も ENOTFOUND だったが、登録ソースではないので記録しない
- → **2026-12-06: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-06）。日曜のため週次復旧チェックの対象日ではない（次回 12-07）。`support.claude.com` の release notes は 302 → `claude.com/changelog` のまま（B-098）
  - `blog.github.com`: ゲートウェイ拒否継続（B-096・最終確認 2026-12-06。`github.blog/changelog/label/copilot/` は 301 のまま）→ 回避策: WebSearch（12月の Copilot changelog は見つからない）＋ Copilot CLI の releases
  - `docs.grok.com`: ゲートウェイ拒否継続（B-095・最終確認 2026-12-06）→ 回避策: WebSearch（11/19 より新しい項目は見つからない）
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-12-06。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま）→ 回避策: WebSearch と `blog.google` の RSS
  - GitHub の `releases.atom` と releases の HTML（copilot-cli / codex / orca）は 12-06 も `curl` で 403。WebFetch の releases ページは本文を取れたので障害として記録しない（B-021）
- → **2026-12-05: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-05）。土曜のため週次復旧チェックの対象日ではない（次回 12-07）。`support.claude.com` の release notes の 302 は到達できる転送なので障害ではなく B-098 で扱う
  - `blog.github.com`: ゲートウェイ拒否継続（B-096・最終確認 2026-12-05。`github.blog/changelog/label/copilot/` は 301 のまま）→ 回避策: WebSearch（12月の Copilot changelog は見つからない）＋ Copilot CLI の releases
  - `docs.grok.com`: ゲートウェイ拒否継続（B-095・最終確認 2026-12-05）→ 回避策: WebSearch（11/19 より新しい項目は見つからない）
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-12-05。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま）→ 回避策: WebSearch と `blog.google` の RSS
  - GitHub の `releases.atom`（copilot-cli / codex / orca）は 12-05 も `curl` で本文が返らない。WebFetch の releases ページは本文を取れたので障害として記録しない（B-021）
- → **2026-12-04: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-04）。金曜のため週次復旧チェックの対象日ではない（次回 12-07）。
  - `blog.github.com`: ゲートウェイ拒否継続（B-096・最終確認 2026-12-04。`github.blog/changelog/label/copilot/` は 301 のまま）→ 回避策: WebSearch（12月の Copilot changelog は見つからない）＋ Copilot CLI の releases
  - `docs.grok.com`: ゲートウェイ拒否継続（B-095・最終確認 2026-12-04。`docs.x.ai/developers/release-notes` は 301 のまま）→ 回避策: WebSearch（11/19 より新しい項目は見つからない）
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-12-04。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま）→ 回避策: WebSearch と `blog.google` の RSS（12/3 の mid-conversation instructions は RSS で検出）
  - GitHub の `releases.atom`（copilot-cli / codex / orca）は 12-04 も `curl` で 403（JSON 応答）。WebFetch の releases ページは本文を取れたので障害として記録しない（B-021）
- → **2026-12-03: 新規の取得障害 0件・復旧 0件**（最終確認 2026-12-03）。木曜のため週次復旧チェックの対象日ではない（次回 12-07）。
  - `blog.github.com`: ゲートウェイ拒否継続（B-096・最終確認 2026-12-03。`github.blog/changelog/label/copilot/` は 301 のまま）→ 回避策: WebSearch（12月の Copilot changelog は見つからない）＋ Copilot CLI の releases
  - `docs.grok.com`: ゲートウェイ拒否継続（B-095・最終確認 2026-12-03。`docs.x.ai/developers/release-notes` は 301 のまま）→ 回避策: WebSearch
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-12-03。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - GitHub の `releases.atom`（copilot-cli / codex / orca）は 12-03 も `curl` で 403（JSON 応答）。WebFetch の releases ページは本文を取れたので障害として記録しない（B-021）
- → **2026-12-02: 新規の取得障害 1件・復旧 0件**（最終確認 2026-12-02）。水曜のため週次復旧チェックの対象日ではない（次回 12-07）。
  - `blog.github.com`: ゲートウェイ拒否（WebFetch ENOTFOUND・`curl` exit 56・初出 2026-12-02 / 最終確認 2026-12-02）→ 回避策: WebSearch（12月の Copilot changelog は見つからない）＋ Copilot CLI の releases（URL の陳腐化は B-096 で別に扱う）
  - `docs.grok.com`: ゲートウェイ拒否継続（B-095・最終確認 2026-12-02。`docs.x.ai/developers/release-notes` は 301 のまま）→ 回避策: WebSearch
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-12-02。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - GitHub の `releases.atom`（copilot-cli / codex / orca）は 12-02 も `curl` で 403（JSON 応答）。WebFetch の releases ページは本文を取れたので障害として記録しない（B-021）
- → **2026-12-01: 新規の取得障害 1件・復旧 0件**（最終確認 2026-12-01）。火曜のため週次復旧チェックの対象日ではない（次回 12-07）。
  - `docs.grok.com`: ゲートウェイ拒否（WebFetch ENOTFOUND・`curl` 000・初出 2026-12-01 / 最終確認 2026-12-01）→ 回避策: WebSearch（xAI の release notes。URL の陳腐化は B-095 で別に扱う）
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-12-01）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - GitHub の `releases.atom`（copilot-cli / codex / orca）は 12-01 も `curl` で 403（JSON 応答）。WebFetch の releases ページは本文を取れたので障害として記録しない（B-021）
- → **2026-11-30: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 0件・分類の変化 0件**（最終確認 2026-11-30）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - **ゲートウェイ拒否が継続（WebFetch ENOTFOUND・`curl` 000・最終確認 2026-11-30）**: `aistudio.google.com`（B-088。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま）/ `orca.dev`（`www.onorca.dev/changelog` は 307 のまま）/ `feeds.feedburner.com` / `modelcontextprotocol.io` / `claude.dev` / `www.geekwire.com` → 回避策: 従来どおり（Gemini API は WebSearch で 10/27 より新しい項目は見つからない）
  - `x.ai`: オリジン403継続（WebFetch 403・`curl` HTTP 403・最終確認 2026-11-30）→ 回避策: `docs.x.ai/developers/release-notes`
- → **2026-11-29: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-29）。日曜のため週次復旧チェックの対象日ではない（次回 11-30）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-11-29。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま、転送先は `curl` exit 56）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - GitHub の `releases.atom`（copilot-cli / codex / orca）は 11-29 も `curl` で 403（JSON 応答）。WebFetch の releases ページは本文を取れたので障害として記録しない（B-021）
- → **2026-11-28: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-28）。土曜のため週次復旧チェックの対象日ではない（次回 11-30）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-11-28。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま、転送先は `curl` exit 56）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - GitHub の `releases.atom`（orca）は 11-28 も `curl` で 403（JSON 応答）。WebFetch の releases ページは本文を取れたので障害として記録しない（B-021）
- → **2026-11-27: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-27）。金曜のため週次復旧チェックの対象日ではない（次回 11-30）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-11-27。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま、転送先は `curl` exit 56）→ 回避策: WebSearch
  - 取りこぼし（障害ではない・B-082 の問い方の不徹底）: 11-26 のセッションは Devin release notes の最上位を「November 23, 2026 のまま」と記録したが、11/24・11/25 付があった。11-27 に初掲載
  - GitHub の `releases.atom`（copilot-cli / codex / orca）は 11-27 も `curl` で 403（JSON 応答）。WebFetch の releases ページは本文を取れたので障害として記録しない（B-021）
- → **2026-11-26: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-26）。木曜のため週次復旧チェックの対象日ではない（次回 11-30）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-11-26。`ai.google.dev/gemini-api/docs/changelog` は 301 のまま、転送先は `curl` exit 56）→ 回避策: WebSearch
  - 取りこぼし（障害ではない・B-060 の読み方の不徹底）: 11-25 のセッションは `claude.com/resources/articles` の 11/24 付を skills-over-mcp の1本と記録したが、同日付の `install-as-app` があった。`/research` も最上位を 11/17 と記録したが、11/23 付の `working-with-ai` があった。どちらも 11-26 に初掲載
  - GitHub の `releases.atom`（copilot-cli / codex / orca）は `curl` で 403（JSON 応答）。WebFetch の releases ページは本文を取れたので障害として記録しない（B-021 の判定順序）
- → **2026-11-25: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-25）。水曜のため週次復旧チェックの対象日ではない（次回 11-30）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-11-25）→ 回避策: WebSearch
  - 取りこぼし（障害ではない・B-060 の読み方の不徹底）: 11-24 のセッションは `claude.com/resources/articles` の 11/23 付記事を EFS の1本だけと記録したが、同日付で `introducing-claude-ship`・`enterprise-guide-to-securing-coding-agents`・KPMG インタビューの3本が一覧にあった。Claude Ship は 11-25 に初掲載。同日付が複数本ある一覧は、href を全件挙げさせてから日付で絞る手順を守る
  - OpenAI deprecations: WebFetch の要約が「Past deprecations」だけを読み、最新告知を 9/11 と誤答した。`.md` 版（`/api/docs/deprecations.md`）を `curl` して告知日列を数え、最新 11/18 のままと確定した（B-024 の本文版で数える手順で閉じる）

- → **2026-11-24: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-24）。火曜のため週次復旧チェックの対象日ではない（次回 11-30）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（B-088・最終確認 2026-11-24）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - `github.com/stablyai/orca/releases.atom`: `curl` 403。releases の本文は WebFetch で取得できたので障害として扱わない（B-021）

- → **2026-11-23: 週次復旧チェック（月曜）を実施。復旧 2件・新規の取得障害 0件・分類の変化 0件**（最終確認 2026-11-23）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - `openai.com` / `help.openai.com`: **WebFetch で本文取得に成功**（`openai.com/news/` の一覧・`/index/perplexity-and-intelligence/`・`/policies/usage-policies/`・`/safety-alignment/misalignment-reports/`、ChatGPT release notes の 11/20 までの項目）→ 復旧（2026-11-23）。`curl` は `help.openai.com` 200、`openai.com/news` 308（末尾スラッシュへの転送）。取得方法欄を戻すのは数日続けて本文を取れてから（B-023 / B-084 と同じ扱い）
  - `x.ai`: オリジン403継続（`curl` HTTP 403・最終確認 2026-11-23）→ 回避策: `docs.x.ai/developers/release-notes`
  - **ゲートウェイ拒否が継続（`curl` 000・最終確認 2026-11-23）**: `aistudio.google.com`（WebFetch ENOTFOUND。`ai.google.dev/gemini-api/docs/changelog.md.txt` は 301 → `aistudio.google.com/docs/changelog.md.txt`）/ `orca.dev`（`www.onorca.dev/changelog` は 307 のまま）/ `feeds.feedburner.com` / `modelcontextprotocol.io` / `claude.dev` / `www.geekwire.com` → 回避策: 従来どおり
  - `github.com/stablyai/orca/releases.atom`: `curl` 403。releases の本文は WebFetch で取得できたので障害として扱わない（B-021）
  - 恒久リダイレクト（障害ではない・B-092）: `alignment.openai.com/misalignment-reports/` 308 → `openai.com/safety-alignment/misalignment-reports/`、`deepmind.google/discover/blog/` 301 → `deepmind.google/blog/`、`support.google.com/a/table/7702199` 301 → `knowledge.workspace.google.com/admin`

- → **2026-11-22: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-22）。日曜のため週次復旧チェックの対象日ではない（次回 11-23）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`ai.google.dev/gemini-api/docs/changelog.md.txt` は 301 → `aistudio.google.com`、転送先が `curl` exit 56・最終確認 2026-11-22）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - `openai.com`: オリジン403（既知・最終確認 2026-11-22）→ 回避策: WebSearch（Usage Policies の発効日をスニペットで確認） → 復旧（2026-11-23）
  - `github.com/stablyai/orca/releases.atom`: `curl` 403。releases の本文は WebFetch で取得できたので障害として扱わない（B-021）

- → **2026-11-21: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-21）。土曜のため週次復旧チェックの対象日ではない。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`ai.google.dev/gemini-api/docs/changelog.md.txt` は 301 → `aistudio.google.com`、転送先が `curl` exit 56・最終確認 2026-11-21）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - `github.com/stablyai/orca/releases.atom`: `curl` 403。releases の本文は WebFetch で取得できたので障害として扱わない（B-021）

- → **2026-11-20: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-20）。金曜のため週次復旧チェックの対象日ではない。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`ai.google.dev/gemini-api/docs/changelog.md.txt` が `curl` exit 56・最終確認 2026-11-20）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）。Gemini 4 Neon（11/18）と Tool Retrieval（11/19）は `blog.google` の発表記事で確かめた
  - `github.com/*/releases.atom`: 本日は使わず、releases の本文を WebFetch で取得した（障害として扱わない。B-021）

- → **2026-11-17: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-17）。火曜のため週次復旧チェックの対象日ではない。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`ai.google.dev/gemini-api/docs/changelog.md.txt` が `curl` 000・最終確認 2026-11-17）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - `orca.dev`: ゲートウェイ拒否継続（`www.onorca.dev/changelog` が 307 で転送・最終確認 2026-11-17）→ 回避策: GitHub の個別リリースページ
  - `github.com/*/releases.atom`（copilot-cli / codex / orca）: `curl` HTTP 403 だが WebFetch で releases の本文取得に成功（障害として扱わない。B-021）

- → **2026-11-16: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 1件・分類の変化 0件**（最終確認 2026-11-16）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - `orca.dev`（`www.onorca.dev/changelog` の 307 転送先）: ゲートウェイ拒否（`curl` exit 56 / WebFetch ENOTFOUND・初出 2026-11-16 / 最終確認 2026-11-16）→ 回避策: GitHub の個別リリースページ（`github.com/stablyai/orca/releases/tag/<版>`）。URL の扱いは B-089 に分けた
  - `openai.com` / `help.openai.com` / `x.ai`: WebFetch 403（openai.com）、`curl` HTTP 403（オリジン403・既知・最終確認 2026-11-16）→ 回避策: WebSearch / `docs.x.ai/developers/release-notes`
  - **ゲートウェイ拒否が継続（`curl` exit 56 / 000・最終確認 2026-11-16）**: `aistudio.google.com`（WebFetch ENOTFOUND）/ `feeds.feedburner.com` / `modelcontextprotocol.io`（WebFetch ENOTFOUND）/ `claude.dev` / `www.geekwire.com` → 回避策: WebSearch / Workspace Updates の HTML / `blog.modelcontextprotocol.io`
  - GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した。Windows Command Line ブログは RSS `feed/` が `curl` 200

- → **2026-11-15: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-15）。日曜のため週次復旧チェックの対象日ではない。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`ai.google.dev/gemini-api/docs/changelog.md.txt` が `curl` 000・最終確認 2026-11-15）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - `openai.com`: オリジン403（既知・最終確認 2026-11-15）→ 回避策: WebSearch
  - `github.com/*/releases.atom`（copilot-cli / codex / orca）: `curl` HTTP 403 だが WebFetch で releases の本文取得に成功（障害として扱わない。B-021）

- → **2026-11-14: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-14）。土曜のため週次復旧チェックの対象日ではない。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`ai.google.dev/gemini-api/docs/changelog.md.txt` が `curl` 000・最終確認 2026-11-14）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - `openai.com`: オリジン403（既知・最終確認 2026-11-14）→ 回避策: WebSearch
  - `github.com/*/releases.atom`（copilot-cli / codex / orca）: `curl` HTTP 403 だが WebFetch で releases の本文取得に成功（障害として扱わない。B-021）

- → **2026-11-13: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-13）。金曜のため週次復旧チェックの対象日ではない。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`ai.google.dev/gemini-api/docs/changelog.md.txt` が `curl` 000・最終確認 2026-11-13）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - `openai.com`: オリジン403（既知・最終確認 2026-11-13）→ 回避策: WebSearch
  - `github.com/*/releases.atom`（copilot-cli / codex / orca）: `curl` HTTP 403 だが WebFetch で releases の本文取得に成功（障害として扱わない。B-021）

- → **2026-11-12: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-12）。木曜のため週次復旧チェックの対象日ではない。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`ai.google.dev/gemini-api/docs/changelog.md.txt` が `curl` 000・最終確認 2026-11-12）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - `openai.com`: オリジン403（既知・最終確認 2026-11-12）→ 回避策: WebSearch
  - `github.com/*/releases.atom`（copilot-cli / codex / orca）: `curl` HTTP 403 だが WebFetch で releases の本文取得に成功（障害として扱わない。B-021）

- → **2026-11-11: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-11）。水曜のため週次復旧チェックの対象日ではない。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`ai.google.dev/gemini-api/docs/changelog` が `curl` exit 56・最終確認 2026-11-11）→ 回避策: WebSearch（10/27 より新しい項目は見つからない）
  - `openai.com`: オリジン403（既知・最終確認 2026-11-11）→ 回避策: WebSearch
  - `github.com/*/releases.atom`（copilot-cli / codex / orca）: `curl` HTTP 403 だが WebFetch で releases の本文取得に成功（障害として扱わない。B-021）

- → **2026-11-10: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-10）。火曜のため週次復旧チェックの対象日ではない。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`ai.google.dev/.../changelog.md.txt` が `curl` 000・最終確認 2026-11-10）→ 回避策: WebSearch
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-11-10）→ 回避策: WebSearch
  - `github.com/*/releases.atom`（copilot-cli / codex / orca）: `curl` HTTP 403 だが WebFetch で releases の本文取得に成功（障害として扱わない。B-021）
  - 実例（B-086 / B-087）: Claude Fable 5.2（11/9）は Platform release notes の RSS（`feed.xml` 165→167 item）と Privacy Center の `dateModified` 変化（2026-10-30 → 2026-11-09T19:00:01Z）で検出できた。`/news` 一覧には載らず、発表は `www.anthropic.com/claude-fable-and-mythos-5-2`（最上位パス）にあった

- → **2026-11-09: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 0件・分類の変化 0件**（最終確認 2026-11-09）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - `openai.com` / `help.openai.com` / `x.ai`: WebFetch 403（openai.com）、`curl` HTTP 403（オリジン403・既知・最終確認 2026-11-09）→ 回避策: WebSearch / `docs.x.ai/developers/release-notes`
  - **ゲートウェイ拒否が継続（`curl` exit 56・最終確認 2026-11-09）**: `aistudio.google.com`（WebFetch ENOTFOUND）/ `feeds.feedburner.com` / `modelcontextprotocol.io` / `claude.dev` / `www.geekwire.com` → 回避策: WebSearch（Gemini API deprecations は検索インデックスで 11/17 停止の4モデルを確認）/ Workspace Updates の HTML / `blog.modelcontextprotocol.io`
  - `ai.google.dev/gemini-api/docs/changelog` は `curl` 301 → `aistudio.google.com/docs/changelog`（B-088 で扱う URL の陳腐化。障害行には混ぜない）
  - GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した。Windows Command Line ブログは RSS `feed/` が `curl` 200

- → **2026-11-08: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-08）。⚠️ 日曜のため週次復旧チェックの対象日ではない（次回 11-09）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`curl` exit 56・最終確認 2026-11-08）→ 回避策: WebSearch（10/30 より新しい一次項目は見つからない）
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-11-08）→ 回避策: WebSearch
  - `workspaceupdates.googleblog.com` は WebFetch 1回目が 503、再試行で本文を取得（B-029 の5xx手順どおり。障害として記録しない）。GitHub releases の `.atom`（copilot-cli / codex / orca）は `curl` 403 だが WebFetch で本文取得に成功した（B-021 どおり記録しない）

- → **2026-11-07: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-07）。⚠️ 土曜のため週次復旧チェックの対象日ではない（次回 11-09）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`curl` exit 56・最終確認 2026-11-07）→ 回避策: WebSearch（10/30 より新しい項目は見つからない）
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-11-07）→ 回避策: WebSearch
  - GitHub releases の `.atom`（copilot-cli / codex / orca）は `curl` 403 だが WebFetch で本文取得に成功した（B-021 どおり記録しない）。`www.developersdigest.tech`（二次ブログ）は ENOTFOUND だが登録ソースではないので記録しない

- → **2026-11-06: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-06）。⚠️ 金曜のため週次復旧チェックの対象日ではない（次回 11-09）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`curl` exit 56・最終確認 2026-11-06）→ 回避策: WebSearch（10/30 より新しい項目は見つからない）
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-11-06）→ 回避策: WebSearch
  - `workspaceupdates.googleblog.com` は WebFetch が 503、`curl` は 200 で本文を取れた（B-029 の5xx手順どおり。障害として記録しない）。GitHub releases の `.atom` は `curl` 403 だが WebFetch で本文取得に成功した（B-021 どおり記録しない）

- → **2026-11-05: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-05）。⚠️ 木曜のため週次復旧チェックの対象日ではない（次回 11-09）。
  - `aistudio.google.com`: ゲートウェイ拒否継続（`curl` exit 56・最終確認 2026-11-05）→ 回避策: WebSearch（10/30 より新しい項目は見つからない）
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-11-05）→ 回避策: WebSearch
  - `workspaceupdates.googleblog.com` は1回目の `curl` が 503、再試行で 200（B-029 の5xx手順どおり。障害として記録しない）。GitHub releases の `.atom` は `curl` 403 だが WebFetch で本文取得に成功した（B-021 どおり記録しない）

- → **2026-11-04: 新規の取得障害 1件・復旧 0件**（最終確認 2026-11-04）。⚠️ 水曜のため週次復旧チェックの対象日ではない（次回 11-09）。
  - `aistudio.google.com`（Gemini API Changelog の 301 転送先）: ゲートウェイ拒否（`curl` exit 56 / WebFetch ENOTFOUND・初出 2026-11-04 / 最終確認 2026-11-04）→ 回避策: WebSearch（11-04 時点で 10/30 より新しい項目は見つからない）。URL の陳腐化は B-088 に分けて起票した
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-11-04）→ 回避策: WebSearch
  - Cursor Changelog RSS は本日も `curl` 200。GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した

- → **2026-11-02: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 0件・分類の変化 0件**（最終確認 2026-11-02）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - `openai.com` / `help.openai.com` / `x.ai`: WebFetch 403、`curl` HTTP 403（オリジン403・既知・最終確認 2026-11-02）→ 回避策: WebSearch / `docs.x.ai/developers/release-notes`
  - **ゲートウェイ拒否が継続（`curl` exit 56・最終確認 2026-11-02）**: `feeds.feedburner.com` / `modelcontextprotocol.io` / `claude.dev` / `www.geekwire.com`（WebFetch は ENOTFOUND）→ 回避策: Workspace Updates の HTML / `blog.modelcontextprotocol.io`
  - `platform.openai.com/docs/changelog` は `curl` 301（ソース定義どおりの転送・障害ではない）
  - Cursor Changelog RSS は本日も `curl` 200。GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した
  - 参考（登録ソース外）: `archive.org` は `curl` exit 56

- → **2026-11-01: 新規の取得障害 0件・復旧 0件**（最終確認 2026-11-01）。⚠️ 日曜のため週次復旧チェックの対象日ではない（次回 11-02）。
  - Cursor Changelog RSS は本日も `curl` 200
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-11-01）→ 回避策: WebSearch（ChatGPT Release Notes は 10/28 の Dots テキスト送信 beta まで二次で確認）
  - GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した

- → **2026-10-31: 新規の取得障害 0件・復旧 0件**（最終確認 2026-10-31）。⚠️ 土曜のため週次復旧チェックの対象日ではない（次回 11-02）。
  - Cursor Changelog RSS は本日も `curl` 200
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-31）→ 回避策: WebSearch（ChatGPT Release Notes は 10/28 の Dots テキスト送信 beta まで二次で確認）
  - GitHub releases（copilot-cli / codex / orca）は `curl` 403・WebFetch で本文取得に成功した

- → **2026-10-30: 新規の取得障害 0件・復旧 0件**（最終確認 2026-10-30）。⚠️ 金曜のため週次復旧チェックの対象日ではない（次回 11-02）。
  - Cursor Changelog RSS は本日も `curl` 200
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-30）→ 回避策: WebSearch（ChatGPT Release Notes の最上位は 10/27 iCloud Mail / Calendar）
  - GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した
  - 参考（登録ソース外のため障害行は立てない）: `mistral.ai` は WebFetch で ENOTFOUND（許可ドメイン外）。Mistral Large 4 は HF のモデルカード（一次）と TestingCatalog（二次・価格）で記載した

- → **2026-10-27: 新規の取得障害 0件・復旧 0件**（最終確認 2026-10-27）。⚠️ 火曜のため週次復旧チェックの対象日ではない（次回 11-02）。
  - Cursor Changelog RSS は本日も `curl` 200
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-27）→ 回避策: WebSearch（ChatGPT Release Notes の最上位は 10/20 Locked chats）
  - GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した

- → **2026-10-26: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 0件・分類の変化 1件**（最終確認 2026-10-26）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - `openai.com` / `help.openai.com` / `x.ai`: WebFetch 403、`curl` HTTP 403（オリジン403・既知・最終確認 2026-10-26）→ 回避策: WebSearch / `docs.x.ai/developers/release-notes`
  - **ゲートウェイ拒否が継続（`curl` exit 56・最終確認 2026-10-26）**: `www.geekwire.com` / `claude.dev` / `modelcontextprotocol.io`
  - **分類の変化**: `feeds.feedburner.com/GoogleAppsUpdates` は「curl 000」と記録していたが、本日 `curl` exit 56（CONNECT tunnel failed, response 403）でゲートウェイ拒否と確定した → 回避策: Workspace Updates の HTML（変更なし）
  - GitHub `releases.atom`（orca）は `curl` 403（既知の挙動）。GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した
  - 参考（登録ソース外）: `www.kimi.ai` / `platform.moonshot.ai` は `curl` exit 56 のまま

- → **2026-10-25: 新規の取得障害 0件・復旧 0件**（最終確認 2026-10-25）。⚠️ 日曜のため週次復旧チェックの対象日ではない（次回 10-26）。
  - Cursor Changelog RSS は本日も `curl` 200
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-25）→ 回避策: WebSearch（ChatGPT Release Notes の最上位は 10/20 Locked chats）
  - GitHub `releases.atom`（orca）は `curl` 403（既知の挙動）。GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した
  - 参考（登録ソース外のため障害行は立てない）: `www.kimi.ai` / `platform.kimi.ai` / `platform.moonshot.ai` は `curl` exit 56（ゲートウェイ拒否）。Kimi K3.1 Pro は Simon Willison 経由の二次で記載した

- → **2026-10-24: 新規の取得障害 0件・復旧 0件**（最終確認 2026-10-24）。⚠️ 土曜のため週次復旧チェックの対象日ではない（次回 10-26）。
  - Cursor Changelog RSS は本日も `curl` 200
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-24）→ 回避策: WebSearch（ChatGPT Release Notes の 10/20 Locked chats を確認）
  - GitHub `releases.atom`（orca）は `curl` 403（既知の挙動）。GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した

- → **2026-10-23: 新規の取得障害 0件・復旧 0件**（最終確認 2026-10-23）。⚠️ 金曜のため週次復旧チェックの対象日ではない（次回 10-26）。
  - Cursor Changelog RSS は本日も `curl` 200
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-23）→ 回避策: WebSearch（ChatGPT Release Notes の索引は 10/8 まで）
  - GitHub releases / `releases.atom`（copilot-cli / codex / orca）は `curl` 403（既知の挙動）。WebFetch で本文取得に成功した

- → **2026-10-22: 新規の取得障害 0件・復旧 0件**（最終確認 2026-10-22）。⚠️ 木曜のため週次復旧チェックの対象日ではない（次回 10-26）。
  - Cursor Changelog RSS は本日 `curl` 200（`application/rss+xml`）で取得できた
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-22）→ 回避策: WebSearch（ChatGPT Release Notes の 10/16 Slides を確認）
  - GitHub releases（copilot-cli / codex / orca）は WebFetch で本文取得に成功した

- → **2026-10-21: 新規の取得障害 0件・復旧 0件**（最終確認 2026-10-21）。⚠️ 水曜のため週次復旧チェックの対象日ではない（直近実施 10-19 ／ 次回 10-26）。
  - B-084 の8ソース（TestingCatalog RSS / Simon Willison Atom / Obsidian `changelog.xml` / `docs.x.ai` / `docs.devin.ai` / `gemini.google/release-notes/` / Workspace Updates HTML / `blog.google` AI RSS）は本日も本文取得に成功（3日連続）
  - Cursor Changelog RSS / `https://cursor.com/changelog/rss.xml`: `curl` exit 35（Connection reset。09-25 と同じ形）。`cursor.com/changelog` の WebFetch で本文取得に成功したため障害としては記録しない（fetch-flow.md「403 を記録する前の判定順序」）
  - `feeds.feedburner.com/GoogleAppsUpdates`: 名前解決失敗（既知・最終確認 2026-10-21）→ 回避策: Workspace Updates の HTML
  - GitHub releases / tags（copilot-cli / codex / orca）は `curl` 403（既知の挙動）。WebFetch で本文取得に成功した

- → **2026-10-19: 週次復旧チェック（月曜）を実施。復旧 15ホスト・新規の取得障害 0件・分類の変化 1件**（最終確認 2026-10-19）
  - **ゲートウェイを通過（復旧・2026-10-19）**: `www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `docs.x.ai` / `grok.com` / `docs.devin.ai` / `cli.devin.ai` / `qwen.ai` / `azure.microsoft.com` / `gemini.google` / `www.darioamodei.com` / `microsoft.ai` / `openrouter.ai` / `the-decoder.com` / `docs.github.com` → 復旧（2026-10-19）
    - 本文取得を確認した登録ソース: TestingCatalog RSS / Simon Willison Atom / Obsidian `changelog.xml` / `docs.x.ai` release notes / `docs.devin.ai` release notes / `gemini.google/release-notes/` / Workspace Updates（HTML）/ `blog.google` AI RSS。取得方法欄の差し戻しは B-084 として起票
    - `workspaceupdates.googleblog.com` / `deepmind.google` / `blog.google` も 200
  - **ゲートウェイ拒否が継続（`curl` exit 56・最終確認 2026-10-19）**: `www.geekwire.com` / `claude.dev`
  - **分類の変化**: `x.ai` はゲートウェイを通過したが `/news`・`/build/changelog` とも HTTP 403（オリジン403・初出 2026-10-19）→ 回避策: `docs.x.ai/developers/release-notes`
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-19）→ 回避策: WebSearch
  - `feeds.feedburner.com/GoogleAppsUpdates`: curl 000（既知・最終確認 2026-10-19）→ 回避策: Workspace Updates の HTML
  - GitHub releases（copilot-cli / codex / orca）は `curl` 403（既知の挙動）。WebFetch で本文取得に成功した

- → **2026-10-13: 新規の取得障害 0件・復旧 0件**（最終確認 2026-10-13）。⚠️ 火曜のため週次復旧チェックの対象日ではない（直近実施 10-12 ／ 次回 10-19）。
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-13）→ 回避策: WebSearch
  - GitHub `releases.atom`（copilot-cli / codex）は `curl` 403（既知の挙動）。WebFetch で releases ページの本文取得に成功し、Copilot CLI 安定版 `v1.0.96`（10/12 18:52 UTC）を一次で確定した（B-082・回数加算）

- → **2026-10-12: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 1件**（最終確認 2026-10-12）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - **ゲートウェイ拒否が継続（17ホスト・`curl` exit 56・最終確認 2026-10-12）**: 前回 10-05 の一覧と同じ
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-12）→ 回避策: WebSearch
  - `claude.dev`: ゲートウェイ拒否（初出 2026-10-11 / 最終確認 2026-10-12）→ 回避策: WebSearch のスニペット。10-11 は WebFetch の `ENOTFOUND` から DNS 解決不可と記録したが、`curl` は exit 56（B-027）
  - 二次でゲートウェイ拒否を観測（記録のみ・要請対象外）: `thehackernews.com`。`techcrunch.com` は既知

- → **2026-10-05: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 0件**（最終確認 2026-10-05）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - **ゲートウェイ拒否が継続（17ホスト・`EGRESS_BLOCKED` ／ `curl` exit 56・最終確認 2026-10-05）**: 前回 09-28 の一覧と同じ
  - `openai.com` / `help.openai.com`: オリジン403（既知・最終確認 2026-10-05）→ 回避策: WebSearch
  - `support.google.com`: `curl` 200 でゲートウェイは通過したが、登録 URL `/gemini/answer/13594961` の本文が Privacy Hub でリリースノートではなかった。**本文取得の成功ではないので復旧扱いにしない**（URL 定義の問題として B-083 を起票）
  - 二次でゲートウェイ拒否を観測（記録のみ・要請対象外）: `tech-insider.org` / `securityonline.info` / `tbreak.com`（Gemini 無料枠の報道）
  - GitHub releases.atom は `curl` 403（WebFetch は成功・既知の挙動）

- → **2026-09-28: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 0件**（最終確認 2026-09-28）。WebFetch を先に当て、失敗したホストだけ `curl` で切り分けた。
  - **ゲートウェイ拒否が継続（17ホスト・`EGRESS_BLOCKED` ／ `curl` exit 56・最終確認 2026-10-04）**: `www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `x.ai` / `docs.x.ai` / `grok.com` / `docs.devin.ai` / `cli.devin.ai` / `qwen.ai` / `azure.microsoft.com` / `gemini.google` / `www.darioamodei.com` / `microsoft.ai` / `www.geekwire.com` / `openrouter.ai` / `the-decoder.com` / `docs.github.com`
  - `openai.com` / `help.openai.com`: オリジン403（既知・初出 2026-04-02 / 最終確認 2026-09-28）→ 回避策: WebSearch
  - `status.anthropic.com`: **障害ではない。** 301 → `status.claude.com` で本文取得に成功（09-21 の「301・本文未確認」を解消）。恒久リダイレクトなので、登録する場合は転送先 URL を使う
  - `blog.google`: 301 → `/innovation-and-ai/technology/ai/` で本文取得可。⚠️ 一覧に日付が出ない状態は継続（B-070）
  - 登録外・二次のみのホストでゲートウェイ拒否を観測（記録のみ・要請対象外）: `www.akamai.com`（Akamai × Anthropic の発表本文。`www.ir.akamai.com` の検索結果で代替）/ `www.npr.org` / `releasebot.io` / `aiagentsdirectory.com`。`www.axios.com` は既知
  ⚠️ **`alignment.openai.com` の 9/25 報告3本を3日遅れで検出した**（B-075・回数加算）。取得障害ではなく未登録による見落としである
  - 本日 WebFetch / API / RSS で本文取得に成功したホスト: `code.claude.com` / `registry.npmjs.org` / `platform.claude.com` / `www.anthropic.com` / `claude.com` / `support.claude.com` / `blog.modelcontextprotocol.io` / `github.blog` / `github.com` / `learn.chatgpt.com` / `developers.openai.com` / `community.openai.com` / `alignment.openai.com` / `devblogs.microsoft.com` / `ai.google.dev` / `workspaceupdates.googleblog.com` / `cursor.com` / `forum.cursor.com` / `huggingface.co` / `developer.apple.com` / `status.claude.com`

- → **2026-09-27: 新規の取得障害 0件・復旧 0件**（最終確認 2026-09-27）。⚠️ 日曜のため週次復旧チェックの対象日ではない（直近実施 09-21 ／ 次回 09-28）。
  - `x.ai` / `docs.devin.ai` / `www.testingcatalog.com` / `simonwillison.net`: ゲートウェイ拒否（EGRESS_BLOCKED・既知・最終確認 2026-09-27）
  - Claude Code: `2.1.283` が changelog に載り npm `latest` に上がった（`stable` は `2.1.274` のまま・B-035）
  - モデル退役ページ: Active を `API model name` 単位で全行列挙し 14件（B-077）
  - 各ソースを「前回記録した最上位より上」で問い、`github.blog` Copilot ラベルの 9/25 追加2本（managed settings validator / usage metrics PR review stages）を検出した（B-082）

- → **2026-09-26: 新規の取得障害 0件・復旧 1件**（最終確認 2026-09-26）。⚠️ 土曜のため週次復旧チェックの対象日ではない（直近実施 09-21 ／ 次回 09-28）。
  - Cursor Changelog RSS / `https://cursor.com/changelog/rss.xml`: `curl` 200 / `application/rss+xml` で item を取得（最上位 9/23 Rollouts and Security Review）→ 復旧（2026-09-26）
  - `learn.chatgpt.com/docs/changelog/rss.xml`: `curl` 200 / `application/xml` / 1,157,208 bytes / item 130件で本文取得（最上位 9/25 Codex CLI Release 0.157.0）。09-14 復旧済みホストの継続確認であり障害の変化ではない（B-070・回数を加算）
  - `x.ai/build/changelog` / `docs.devin.ai`: ゲートウェイ拒否（`curl` exit 56・既知・最終確認 2026-09-26）
  ⚠️ **`claude.com/blog` の 9/24 記事を前日に取りこぼした**（B-060・回数加算）。09-25 は 9/24 の Opus 5.5 記事だけを記録したが、同日付の「Claude Tag now supports personal connectors in channels」が一覧にあった。一覧が降順でないため、日付条件で問うと同日複数本の片方が落ちる
  ⚠️ **`www.anthropic.com/research` に 9/24・9/25 の2本が出た**（B-068・回数加算）。`/news` には載っておらず、`/research` を見ていなければ検出できなかった
  - Claude Code: npm `next` に `2.1.283`（9/25 18:46:11 UTC）が changelog 未記載で publish された。`stable` は `2.1.274` へ前進（B-035）
  - モデル退役ページ: Active を `API model name` 単位で全行列挙し **14件**。09-25 のサブエージェント報告（15件）は誤りで、09-23 記録の14件と一致した（B-077）
  - 本日 WebFetch / API / RSS で本文取得に成功したホスト: `code.claude.com` / `registry.npmjs.org` / `platform.claude.com` / `www.anthropic.com` / `claude.com` / `support.claude.com` / `blog.modelcontextprotocol.io` / `github.blog` / `github.com` / `developers.openai.com` / `community.openai.com` / `learn.chatgpt.com` / `cursor.com` / `forum.cursor.com` / `ai.google.dev` / `workspaceupdates.googleblog.com` / `huggingface.co` / `developer.apple.com`

- → **2026-09-25: 新規の取得障害 1件**（最終確認 2026-09-25）。⚠️ 金曜のため週次復旧チェックの対象日ではない（直近実施 09-21 ／ 次回 09-28）。
  - Cursor Changelog RSS / `https://cursor.com/changelog/rss.xml`: 接続断・timeout（`curl` exit 35 `SSL_ERROR_SYSCALL` を2回、同日の再試行で exit 28 = 25秒タイムアウト。ゲートウェイ拒否の exit 56 ではなく、オリジン403 でもない）（初出 2026-09-25 / 最終確認 2026-09-25）→ 回避策: `cursor.com/changelog` の WebFetch で本文取得に成功（9/23「Rollouts and Security Review」を検出）。WebFetch で RSS 自体を試したかは未確認なので、翌日は WebFetch から試す → 復旧（2026-09-26）
  - `x.ai` / `docs.devin.ai`: ゲートウェイ拒否（既知・最終確認 2026-09-25）
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com` / `www.anthropic.com` / `claude.com` / `support.claude.com` / `github.blog` / `github.com` / `developers.openai.com` / `community.openai.com` / `ai.google.dev` / `workspaceupdates.googleblog.com` / `cursor.com`（HTML のみ）/ `forum.cursor.com` / `blog.modelcontextprotocol.io` / `huggingface.co` / `developer.apple.com` / `registry.npmjs.org`

- → **2026-09-22: 新規の取得障害 0件。既知の分類はすべて据え置き**（最終確認 2026-09-22）。⚠️ 本日は**火曜のため週次復旧チェックの対象日ではない**（直近実施 09-21・次回 09-28）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は 09-21 のまま据え置く。
  - `x.ai` / `docs.x.ai` / `openrouter.ai` / `the-decoder.com` / `docs.github.com` / `obsidian.md`: 本日 WebFetch または `curl` を試行し、いずれもゲートウェイ拒否（`EGRESS_BLOCKED` ／ `curl` exit 56）を確認した。⚠️ **`openrouter.ai` / `the-decoder.com` / `docs.github.com` の3ホストは本日はじめて試行したもので、Grok 4.7 の API 仕様と Copilot のモデル倍率を埋めるために当てた。** いずれも要 kit 対応の許可ドメイン候補に加える（`openrouter.ai` は既に一覧にある）
  ⚠️ **xAI 一次が読めない状態でモデルの公開当日を確定できたのは、登録外の代替経路によってである**（**B-081 として本日起票**）。Grok 4.7（9/21 公開）は `github.blog` の Copilot changelog と `forum.cursor.com` の Announcements RSS の2本でのみ当日確定できた。⚠️ **同日の WebSearch 4本はいずれも「未リリース」と返しており、`fetch-flow.md` 取得手順3の WebSearch は公開当日の判定には機能しない**（`site:x.ai` 検索は `x.ai/news/grok-4-7` の URL の存在だけを返し本文を返さなかった）。
  ⚠️ **前日の記録が一次と件数で食い違っていた**（**B-080 として本日起票**）。09-21 は Copilot の 10/19 廃止を「6モデル（`GPT-5 mini` を含む）」と記録していたが、個別記事の本文は **5モデルで `GPT-5 mini` を含まない**。09-21 は一覧ページの要約から件数を拾っており個別記事を読んでいない。取得障害ではなく転記手順の不備である。
  ⚠️ **Copilot CLI の `Changed` 行は本日も `github.blog/changelog` に載っていない**（B-074・回数6）。安定版 `v1.0.87`（9/21 15:31 UTC）の本文にある Ctrl+C の挙動変更・`strictKnownMarketplaces` 空リストの扱い変更・`copilot mcp list` の出力変更は、同日の Copilot ラベル一覧（最上位は Grok 4.7 告知）に1件も無い。**リリース本文を要約させず全件列挙させる運用を続ける**。
  ⚠️ **「N日間動きなし」の記録は本日も最上位から列挙し直した**（B-024・回数48）。本日の該当は MCP ブログ31日 / Cursor changelog 12日 / `community.openai.com` 12日 / `developers.openai.com` changelog 7日 / `alignment.openai.com` 11日 / `alignment.anthropic.com` の9月新規0件で、いずれも不在を確認した。⚠️ **Cursor フォーラムは前日まで「19日間動きなし」だったが本日 9/21 の2本が出た。「動きなし」の連続日数は翌日の不在を予告しない。**
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com`（changelog） / `platform.claude.com`（release-notes/api・about-claude/model-deprecations とも） / `support.claude.com` / `claude.com`（blog 一覧・全 href 15件） / `www.anthropic.com`（`/news` 全13件・`/research` 全10件（href つき）とも） / `alignment.anthropic.com` / `alignment.openai.com` / `github.com`（copilot-cli の releases と**個別タグ `v1.0.87` 本文**・codex の releases と tags） / `github.blog`（Copilot ラベル一覧・**個別 changelog 記事3本**） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`（RSS） / `learn.chatgpt.com` / `cursor.com`（RSS・**`/blog/grok-4-7`・`/grok`**） / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `workspaceupdates.googleblog.com`（月別アーカイブ） / `developer.apple.com` / `devblogs.microsoft.com`（一覧＋href） / `huggingface.co`（API・8 org 一覧） / `registry.npmjs.org`(curl)

- → **2026-09-21: 週次復旧チェック（月曜）を実施。復旧 0件・新規の取得障害 0件**（最終確認 2026-09-21）。`fetch-flow.md`「403 を記録する前の判定順序」に従い WebFetch / RSS を先に当て、到達しないホストのみ `curl` で切り分けた。
  - **ゲートウェイ拒否が継続（14ホスト・いずれも `curl` exit 56 / `CONNECT tunnel failed, response 403`・最終確認 2026-09-21）**: `www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `x.ai` / `docs.x.ai` / `grok.com` / `docs.devin.ai` / `cli.devin.ai` / `qwen.ai` / `azure.microsoft.com` / `gemini.google` / `www.darioamodei.com` / `microsoft.ai` / `www.geekwire.com`。**許可ドメイン追加でしか解消しないので、来週の復旧チェックでも同じ結果になる見込みである**（要 kit 対応の一覧は変更なし）
  - `openai.com` / `help.openai.com`: オリジン403（既知・初出 2026-04-02 / 最終確認 2026-09-21）→ 回避策: WebSearch。本日 `openai.com/news/` と `help.openai.com/en/articles/6825453-chatgpt-release-notes` の `curl` がともに HTTP 403 を返し継続を再実測した。**`help.openai.com/en/articles/20001524-sponsored-agents-in-chatgpt-ads` への WebFetch も HTTP 403** だったが、`site:help.openai.com` 付き WebSearch で本文相当を取得できた（B-078 の根拠）
  - `status.anthropic.com`: 301（ゲートウェイ通過・本文未確認・最終確認 2026-09-21）。転送先の本文を確認していないので復旧扱いにしない
  - `blog.google`: 301（ゲートウェイ通過・最終確認 2026-09-21）。⚠️ **WebFetch の応答に日付が出ないため差分判定には使えない**状態が続く（B-070・回数8）
  - `www-cdn.anthropic.com`: ルート `/` が HTTP 404（ゲートウェイ通過・最終確認 2026-09-21）。⚠️ **404 は本文取得の成功ではない**ので B-070 の2日目未確認は継続する
  ⚠️ **5週連続で復旧0件だった週次チェックが 09-14 に5ホストを同時復旧させた一方、本日は0件だった**（B-049・回数6 / B-067・回数8）。**0件だったことを理由に次週を省略しない**——09-14 の実績がその根拠である。
  ⚠️ **HF の org 一覧の差分判定が日付では成立しないと確定した**（**B-079 として本日起票**・B-032・回数39 / B-046・回数25 / B-066・回数9）。`Qwen/Qwen-Image-2.1` は `createdAt` 2026-09-14 だが 09-15〜09-20 の6セッションの記録に1度も現れず、本日はじめて org 一覧の先頭に出た。**`createdAt` は非公開作成時刻を返すため、公開に切り替わった日には過去日付の `createdAt` を持ったまま一覧へ初登場する。** 取得障害ではなく差分判定の軸の問題である。
  ⚠️ **オリジン403ソースは検索語彙が検出可否を決める（B-028・回数32 / B-030・回数29）**。本日は **ChatGPT の Sponsored Agents（9/16 公表）を4日遅れで把握**した。登録済み OpenAI 系4ソースはいずれも扱っておらず、汎用 WebSearch の副産物でしか出ていない。**恒常の関心領域として登録されていない話題は、検索軸が立たないので続報も追えない**（B-078 として本日起票）。
  ⚠️ **Claude Code の `Changed` / `Removed` 行は本日も取りこぼしが出た（B-073・回数6）**。`2.1.277`（9/18）の **TaskOutput ツール廃止と `taskOutputMaxChars` / `TASK_MAX_OUTPUT_LENGTH` の無効化**は 09-19・09-20 のどちらのダイジェストにも無い。同版のエントリは約80行あり、`Removed` 行が `Added` / `Fixed` の大量の行に埋もれた形である。**B-073 の変更内容に `Removed` を含めること**（既出提案の趣旨に含まれるので新規起票はしない）。
  ⚠️ **「N日間動きなし」の記録は本日も疑ってかかった（B-024・回数47）**。本日の該当は MCP ブログ30日 / Cursor フォーラム19日 / Cursor changelog 11日 / `community.openai.com` 11日 / `developers.openai.com` changelog 6日 / `alignment.anthropic.com` の9月新規0件で、いずれも最上位から列挙し直して不在を確認した。
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com`（changelog・**`auto-mode-classifier-billing`（新設ドキュメント）**とも） / `platform.claude.com`（release-notes/api・about-claude/model-deprecations とも） / `support.claude.com` / `claude.com`（blog 一覧・全 href 15件） / `www.anthropic.com`（`/news` 全13件・`/research` 全10件（href つき）とも） / `alignment.anthropic.com` / `alignment.openai.com`（**notices 3件の内訳を初めて取得**） / `github.com`（copilot-cli の releases・codex の releases と tags） / `github.blog`（Copilot ラベル一覧） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`（RSS） / `learn.chatgpt.com` / `cursor.com`（RSS） / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `workspaceupdates.googleblog.com`（月別アーカイブ） / `developer.apple.com` / `devblogs.microsoft.com`（一覧＋href） / `huggingface.co`（API・org 一覧と個別リポジトリとも） / `registry.npmjs.org`(curl)

- → **2026-09-20: 新規の取得障害 0件。既知の `openai.com` オリジン403を再実測し継続を確認**（最終確認 2026-09-20）。⚠️ 本日は**日曜のため週次復旧チェックの対象日ではない**（直近実施 09-14・次回 09-21）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `openai.com`: オリジン403（既知・初出 2026-04-02 / 最終確認 2026-09-20）→ 回避策: WebSearch。本日 `/index/astra-for-law/` への WebFetch が HTTP 403、`curl` も HTTP 403 を返し継続を再実測した。既知ホストなので分類は変更しない
  - `www-cdn.anthropic.com`: **障害ではない。** ルート `/` への `curl` が HTTP 404 を返し、ゲートウェイを通過していることを確認した（exit 56 でもコード 000 でもない）。⚠️ **ただし 404 は本文取得の成功ではない**ので、B-070 が求める「本文取得の確認」は PDF の実パスを当てるまで閉じない。回数は据え置き、未確認扱いを継続する
  ✅ **前日「一次未読」として積んだ Codex CLI `0.155.1` の本文を `learn.chatgpt.com/docs/changelog` で一次確定した**（9/18 エントリ）。**併用一次が GitHub releases の本文欠落を埋めた2例目**である（1例目は前日の `0.155.0`）。内容は「新規のローカル TUI セッションが推論サマリーを既定で無効にし、サマリー無しの設定を受け付けないプロバイダーでの要求拒否を解消する。明示的な推論サマリー設定は尊重する」の1件。`github.com/openai/codex` の個別タグ本文は本日は未試行のため B-039 の回数は据え置く。
  ✅ **`www.anthropic.com/research` が本日は href を返した**（B-076・回数2）。前日は href が返らずタイトルから組み立てた URL が 404 になったが、本日は10件すべてに `/research/<slug>` が付いて返っている。**同一ソースでも応答に href が含まれるかは日によって振れる**ので、B-076 の「href の同時取得を義務づける」提案は取り下げず維持する——プロンプトで明示的に要求しない限り、返らない日を検出できない。
  ⚠️ **「N日間動きなし」の記録は本日も更新が要った**（B-024・回数46）。前日「`www.anthropic.com/news` は 9/17 の2本が最新」としていたが、本日 **9/18 の `accenture-embedded-evaluation`** が全件列挙で現れた。⚠️ あわせて **`openai.com` の Astra for Law（9/17 公表）を 09-18・09-19 の2セッションが検出できておらず、本日はじめて把握した**。オリジン403ソースは検索語彙が検出可否を決める（B-028 / B-030）という既出の申し送りがそのまま出た形で、本件は `site:` なしの汎用検索で拾えている。本日「動きなし」に該当するのは MCP ブログ29日 / Cursor フォーラム18日 / Cursor changelog 10日 / `community.openai.com` 9日 / HF 8org 9日 / `developers.openai.com` changelog 5日なので、翌日は最上位から列挙し直す。
  ⚠️ **`claude.com/blog` の全 href 件数が16件から15件へ減った**（B-060・回数16）。記事の削除ではなく応答の揺れとみられ、9/17 以降の新規は無い。**件数の増減を更新有無の判定に使わない**（増える方向だけでなく減る方向にも振れる）。
  ⚠️ **Model status 表の Active 行が記録より2件多かった**（B-077 として本日起票）。`claude-mythos-5` と `claude-mythos-5-1` が 09-01 以降ずっと落ちていた。取得障害ではなく記録形式の不備である。
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（release-notes/api・about-claude/model-deprecations とも） / `support.claude.com` / `claude.com`（blog 一覧） / `www.anthropic.com`（`/news`・`/research`・**`/news/` 個別記事1本**とも） / `alignment.anthropic.com` / `alignment.openai.com` / `raw.githubusercontent.com`（claude-code の CHANGELOG.md） / `github.com`（copilot-cli の releases・codex の tags） / `github.blog`（Copilot ラベル一覧・**個別 changelog 記事3本**） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`（RSS） / `learn.chatgpt.com` / `cursor.com`（RSS） / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `workspaceupdates.googleblog.com`（月別アーカイブ） / `developer.apple.com` / `devblogs.microsoft.com`（一覧＋href） / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-19: 新規の取得障害 0件。既知の GitHub releases 本文欠落が再発**（最終確認 2026-09-19）。⚠️ 本日は**土曜のため週次復旧チェックの対象日ではない**（直近実施 09-14・次回 09-21）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  ⚠️ **`github.com/openai/codex` の個別タグ本文が2日連続で読めなかった**（B-039・回数22 / B-063・回数12）。`releases/tag/rust-v0.155.1`（9/18 19:04 UTC・コミット `be2951e`・tagged by @celia-oai）は "There was an error while loading. Please reload this page" で本文が返らず、タグ名・コミット・時刻しか取れない。`tags` ページは 200 で `rust-v0.155.1` / `rust-v0.156.0-alpha.3` などの存在と日付を確定できたので、**版の存在は tags で閉じるが本文は閉じない**。`api.github.com` は本セッションのリポジトリスコープ外のままで B-039 の API 代替は依然使えない。
  ✅ **ただし前日「一次未読」として積んだ Codex CLI `0.155.0` の本文は、本日 `learn.chatgpt.com/docs/changelog` で一次確定できた**（9/17 エントリ）。**登録済みの併用一次が GitHub releases の欠落を実際に埋めた初の事例**であり、`daily-sources.md` の OpenAI Codex CLI Releases 項が「GitHub releases だけでは代替できない」と書いている根拠が実証された。⚠️ **同時に、前日ダイジェストが二次から引いた 0.155.0 の内容（`codex agents` ダッシュボード / `/cd` `/pwd` `/cwd` / `codex queue` / Vim 編集拡張 / `codex doctor` 改善 / SDK からの effort 上書き）は一次の記載と一致しなかった。** 一次が挙げるのは実験的 `/voice`・TUI のライブ推論要約と完了時刻・agents overview でのタスク非表示/アーカイブ/削除・ローカル TUI の MCP リクエストに対する Touch ID 確認・デーモン更新スケジュールの設定化である。**二次の版内容は一次で置き換えるまで確定として扱わない**という B-044 の運用が正しく働いた。
  ⚠️ **`www.anthropic.com/research` の一覧が href を返さず、タイトルから組み立てた URL が 404 になった**（B-041・回数22）。正しいスラッグは `claude-uplifts-biomolecular-modeling` で、見出しの `uplifting` とは動詞形が違う。取得障害ではなく取得プロンプトの不備なので **B-076 として本日起票**した。
  ✅ **`devblogs.microsoft.com/commandline` の日付食い違いは解消した**（B-041・回数22 / B-042・回数24）。本日の一覧は Intelligent Terminal 0.2.2572 を **9/14 付**として返し、**href も同時に取得できた**（`/commandline/intelligent-terminal-0-2-25-performance-reliability/`）。前日 09-18 の読み取り（9/14）と一致するため、**09-17 に記録した「8/31 付」が誤読だったと確定**する。href を同時取得させる運用（B-041）を実行した結果として閉じた。
  - `openai.com` / `help.openai.com`: オリジン403（既知・初出 2026-04-02 / 最終確認 2026-09-18）→ 回避策: WebSearch。本日は未試行のため最終確認日を据え置く

- → **2026-09-18: 新規の取得障害 0件。到達できる新規ホスト1件（`alignment.openai.com`）を確認**（最終確認 2026-09-18）。⚠️ 本日は**金曜のため週次復旧チェックの対象日ではない**（直近実施 09-14・次回 09-21）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `alignment.openai.com`: **障害ではない。** `curl` HTTP 200・WebFetch 本文取得とも成功し、`misalignment-reports/` の6件を一次で確定できた。**登録ソースに無いため B-075 として本日起票**した。⚠️ **`openai.com` がオリジン403のまま到達できないのに、同社の `alignment.` サブドメインは読める。** `blog.google` は復旧したが `gemini.google` は拒否、`microsoft.ai` は拒否だが `devblogs.microsoft.com` は読める、と同じ形であり、**同一企業・同一 TLD のホストをまとめて可否判定してはならない**という既出の申し送りがまた効いた
  - `openai.com`: オリジン403（既知・初出 2026-04-02 / 最終確認 2026-09-18）→ 回避策: WebSearch。本日 `/index/model-misalignment-reporting-framework/` への `curl` が HTTP 403 を返し継続を再実測した。既知ホストなので分類は変更しない
  ⚠️ **GitHub releases の本文が展開されない事象が再発した**（B-039・回数21 / B-063・回数11）。`github.com/openai/codex/releases/tag/rust-v0.155.0`（9/17 16:53 UTC・**9/4 の `0.153.4` 以来13日ぶりの安定版**）に2回 WebFetch したが、いずれも "Uh oh! There was an error while loading" で本文が返らず、タグ名・コミット `f0a1b8f`・publish 時刻しか取れなかった。`github.com/openai/codex/releases` の一覧側も alpha 群しか列挙せず**安定版が現れない**。⚠️ **`api.github.com` は本セッションのリポジトリスコープ外で「access to this repository is not enabled」を返すため、B-039 が挙げる API 経由の代替が使えない。** `github.com/openai/codex/tags` は 200 で `rust-v0.155.0` の存在と日付を確定できたので、**版の存在確認は tags で閉じるが本文は閉じない**。結果として 0.155.0 の内容は二次情報のみとなり、ダイジェストには「一次未読」と明記した（B-044・回数24）。
  ⚠️ **`devblogs.microsoft.com/commandline` の最上位記事の日付が前日と食い違った**（B-041・回数21 / B-042・回数23）。本日の一覧応答は Intelligent Terminal 0.2.2572 を **9/14 付**として返したが、前日の記録は**同一タイトル・同一バージョンを 8/31 付**としている。新規記事ではないので**どちらかの日付読み取りが誤っている**。個別記事 URL をタイトルから組み立てて叩いたところ **HTTP 404**（B-041 が禁じている推測 URL の典型例）で、一次確定できなかった。**一覧取得時に href を同時に取らせる**運用が未実施のままであることが原因で、取得障害ではない。
  ⚠️ **「N日間動きなし」の記録は本日も更新が要った**（B-024・回数44）。前日「`developers.openai.com/api/docs/changelog` は 9/10 が最上位のまま・6日間」と記録したが、本日同じソースの最上位は **9/15 の API キー作成ガバナンス制御**だった。**3日取りこぼしている。** 本日「動きなし」に該当するのは MCP ブログ27日 / Cursor フォーラム16日 / Cursor changelog 8日 / `community.openai.com` 7日 / HF 8org 7日 / `learn.chatgpt.com` 4日なので、翌日は最上位から列挙し直す。
  ⚠️ **`support.claude.com` の2件目以降が前日まで落ちていた**（B-024 の「同一日の2件目以降が落ちる形」）。本日は 9/15 の Salesforce in Claude の下に **9/10 の Smart reports（ベータ・Claude Enterprise）** があることを確認した。最上位だけを見る運用では検出できない。
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（release-notes/api・about-claude/model-deprecations とも） / `support.claude.com` / `claude.com`（blog 一覧・**個別記事1本**） / `www.anthropic.com`（`/news`・`/research`・**個別記事1本**とも） / `alignment.anthropic.com` / **`alignment.openai.com`（新規）** / `github.com`（copilot-cli の releases・codex の tags／⚠️ codex の個別タグ本文は失敗） / `github.blog`（Copilot ラベル一覧・**個別 changelog 記事**） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`（RSS） / `learn.chatgpt.com`（docs/changelog） / `cursor.com`（RSS） / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `blog.google` / `workspaceupdates.googleblog.com`（月別アーカイブ） / `developer.apple.com` / `devblogs.microsoft.com`（一覧のみ） / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-15: 新規ホスト3件をゲートウェイ拒否として記録。既知の障害に復旧なし**（最終確認 2026-09-15）。⚠️ 本日は**火曜のため週次復旧チェックの対象日ではない**（直近実施 09-14・次回 09-21）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `www.darioamodei.com`: ゲートウェイ拒否（初出 2026-09-15 / 最終確認 2026-09-15）→ 回避策: WebSearch のスニペット（二次記事経由）
  - `microsoft.ai`: ゲートウェイ拒否（初出 2026-09-15 / 最終確認 2026-09-15）→ 回避策: **`site:microsoft.ai` 付き WebSearch で本文相当が返る**
  - `www.geekwire.com`: ゲートウェイ拒否（初出 2026-09-15 / 最終確認 2026-09-15）→ 回避策: WebSearch のスニペット
  ⚠️ **3件とも判定順序を守って記録した**（`fetch-flow.md`「403 を記録する前の判定順序」）。まず WebFetch を試して `EGRESS_BLOCKED` を得たうえで `curl` に落とし、いずれも **exit 56 / `CONNECT tunnel failed, response 403` / HTTP コード 000** でゲートウェイ拒否と確定している。オリジン403ではないので、**サイト側の復旧を待っても解消しない**（許可ドメイン追加で対処する対象）。
  ⚠️ **前2者は本日のハイライト1の一次ホストである**（B-072 として本日起票）。Amodei の論考「We Must Pace the Frontier」は `www.darioamodei.com/essay/we-must-pace-the-frontier`、Microsoft AI の MAI モデル行動規範は `microsoft.ai/news/mai-code-of-conduct/` と `microsoft.ai/code-of-conduct/` にある。**どちらも登録済みソースの配下ではなく、`www.anthropic.com/we-must-pace-the-frontier` と `/news/we-must-pace-the-frontier` は本日いずれも HTTP 404 を返した。** つまり `anthropic.com` の全件列挙（B-060 / B-068）でも B-071 の「一覧に現れない最上位パス」でも閉じない欠落である。
  ⚠️ **ゲートウェイ拒否でも WebSearch なら本文相当が取れる例をもう1件観測した**（`learn.chatgpt.com` の先例と同型）。`site:microsoft.ai Humanist AI Code of Conduct MAI models consultation` は協議期間6週間・**現時点ではモデルの訓練に使われていない**・年末の改訂版を2027年以降の開発指針とする、という一次相当の記述を返した。**「ゲートウェイ拒否＝取得不能」と即断せず、取得手順3まで進むこと**（`fetch-flow.md` 取得手順5の「取得不能」は WebSearch まで試して失敗したときだけ）。
  ⚠️ **09-14 に復旧した5ホストのうち3ホストで2日目の本文取得を確認した**（B-070・回数2）。`learn.chatgpt.com`（`docs/changelog` の日付列）／`workspaceupdates.googleblog.com`（月別アーカイブ `2026/09/` の22件）／`alignment.anthropic.com`（投稿一覧）。**`blog.google` と `www-cdn.anthropic.com` は本日未試行なので据え置く**——とくに `blog.google` は B-070 の変更内容③の対象であり、2日目未確認のまま取得方法欄を戻してはならない。
  ⚠️ **`openai.com` のオリジン403は本日も再現した**（`/news/` への `curl` が HTTP 403）。既知ホストなので分類は変更せず、最終確認日のみ 09-15 とする。
  ⚠️ **降順でない一覧の突き合わせが本日も効いた**（B-063・回数8 / B-024・回数41）。`github.com/openai/codex/releases` の応答は `rust-v0.155.0-alpha.3.10`（9/11 15:52）を `alpha.3.9`（9/11 11:51）より**下**に並べており、日付順ではない。`tags` ページの先頭が `rust-v0.155.0-alpha.4` で一致したため、9/14 の新規 pre-release を最新と確定できた。
  ⚠️ **「N日間動きなし」の記録は本日も更新が要った**（前日の申し送りどおり最上位から列挙し直した）。Gemini API changelog は12日・MCP ブログは24日・Cursor フォーラムは13日・Cursor changelog は5日で、いずれも前日から1日ずつ伸びただけで新規は無い。一方 **`claude.com/blog` は前日「9/10 の2本が最新」だった状態から 9/14 付の3本が同時に出ており**、降順でない一覧の全件列挙（B-060・回数11）で検出した。
  ⚠️ **Claude Code の npm publish が2日間止まった**（B-035・回数30）。`registry.npmjs.org` の `time` 列は `2.1.270`（9/12 18:52 UTC）が最新で 9/13・9/14 に publish が無い。`dist-tags` も `{stable: 2.1.236, latest: 2.1.270, next: 2.1.270}` で前日と同値である。**9/8〜9/12 は毎日刻まれていた**ので、日次 publish を前提にした差分判定は本日は空振りになる。取得障害ではないので回避策欄は設けない。
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（release-notes/api・about-claude/model-deprecations とも） / `support.claude.com` / `claude.com`（blog 一覧・**個別記事2本**） / `www.anthropic.com`（`/news` 一覧） / `alignment.anthropic.com` / `github.com`（copilot-cli の releases・codex の releases と tags とも） / `github.blog`（Copilot ラベル一覧・**個別エントリ1本**） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`（RSS） / `learn.chatgpt.com`（docs/changelog） / `cursor.com`（RSS） / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `workspaceupdates.googleblog.com`（月別アーカイブ） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-14（月曜・週次復旧チェック実施日）: 新規の取得障害 0件。復旧 5件——5週連続「復旧0件」が途切れた**（最終確認 2026-09-14）。
  - `learn.chatgpt.com`: ゲートウェイ拒否（初出 2026-08-03 / 最終確認 2026-09-13）→ 回避策: `site:` 付き WebSearch → **復旧（2026-09-14）**
  - `workspaceupdates.googleblog.com`: ゲートウェイ拒否（初出 2026-04-03 / 最終確認 2026-09-13）→ 回避策: WebSearch → **復旧（2026-09-14）**
  - `blog.google`: ゲートウェイ拒否（初出 2026-04-02 / 最終確認 2026-09-13）→ 回避策: WebSearch → **復旧（2026-09-14）**
  - `alignment.anthropic.com`: ゲートウェイ拒否（初出 2026-04-02 / 最終確認 2026-09-10）→ 回避策: なし → **復旧（2026-09-14）**
  - `www-cdn.anthropic.com`: ゲートウェイ拒否（初出 2026-04-02 / 最終確認 2026-09-10）→ 回避策: なし → **復旧（2026-09-14）**
  ⚠️ **復旧の判定はすべて本文取得ベースで行った**（`fetch-flow.md`「403 を記録する前の判定順序」手順1 /「復旧チェック」手順2）。`curl` から始めず WebFetch から試行し、5ホストとも本文が返っている。`daily-sources.md` の取得方法欄は本日はまだ戻していない（**B-070 として起票**）。B-023 の先例に倣い 09-15 以降でもう1日分の本文取得を確認してから反映する。
  ⚠️ **`status.anthropic.com` は復旧扱いにしない。** `curl` が 301 を返してゲートウェイは通過したが、**本文取得を確認していない**ので手順2の条件を満たさない。最終確認日のみ 09-14 とする。
  ⚠️ **29日続いた「8月 Risk Report の一次未読」が解消した**（初出 08-17 / B-044・B-071）。`www-cdn.anthropic.com` の復旧と、一次 URL が `www.anthropic.com/aug-2026-risk-report`（307 → `www-cdn` の PDF）だと判明したことの両方が揃って読めた。**`/news`（13件）にも `/research`（11件）にも現れない最上位パス**だったことが未読の原因で、到達性だけの問題ではなかった（B-071 として本日起票）。
  ⚠️ **PDF 本文の抽出に環境側の手当てが要った。** WebFetch は 4.4MB の PDF をバイナリ保存するだけで要約を返さず、Read ツールは `pdftoppm` 不在で失敗し、素朴な zlib 抽出は埋め込みサブセットフォントのためリガチャしか返さなかった。`pip install --upgrade cffi` で壊れていた `cryptography` を回復させたうえで `pypdf` を使うと抽出できた。**次回の Risk Report でも同じ手順が要る**。
  ⚠️ **ゲートウェイ拒否が継続したホスト**（いずれも `curl` exit 56 / HTTP 000。最終確認 09-14）: `www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `x.ai` / `docs.x.ai` / `grok.com` / `docs.devin.ai` / `cli.devin.ai` / `qwen.ai` / `azure.microsoft.com` / `gemini.google`。**`blog.google` が復旧しても `gemini.google` は復旧していない**ので、`.google` TLD をまとめて扱わないこと。
  ⚠️ **`openai.com` のオリジン403は本日も再現した**（`/news/` への `curl` が HTTP 403）。ゲートウェイは通過して origin が 403 を返す形で、**`*.anthropic.com` と Google 系の復旧は `openai.com` には及んでいない**。分類は変更せず最終確認日のみ 09-14 とする。
  ⚠️ **トップページと月別アーカイブで日付がずれる形を1件観測した**（B-024 の派生）。`workspaceupdates.googleblog.com` のトップページに全件列挙を求めた応答は context-aware access の記事を 9/11 と返したが、月別アーカイブ `2026/09/` は同記事を **Tuesday, September 8** と曜日つきで返す（9/8 は火曜で整合する）。**月別アーカイブを一次にする**。また 9/10 公開の記事が `/2026/08/` 配下の URL を持つ例があり、**URL のパスから日付を推定してはならない**。
  ⚠️ **登録ソースに無い開催日が注目スケジュールから落ちていた**（B-055 と同型）。**OpenAI DevDay 本体（9/29・サンフランシスコ Fort Mason）**を本ダイジェストは一度も記録しておらず、9/17 の DevDay Exchange 応募締切と 10/16–11/11 の8都市開催だけを追っていた。本日から注目スケジュールに載せた。
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（release-notes/api・about-claude/model-deprecations とも） / `support.claude.com` / `claude.com`（blog 一覧） / `www.anthropic.com`（`/news` 一覧・`/research` 一覧・**`/aug-2026-risk-report`**） / **`www-cdn.anthropic.com`（Risk Report PDF）** / **`alignment.anthropic.com`** / `github.com`（copilot-cli の releases・codex の releases と tags とも） / `github.blog`（Copilot ラベル一覧） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`（RSS） / **`learn.chatgpt.com`（docs/changelog）** / `cursor.com`（RSS） / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / **`workspaceupdates.googleblog.com`（月別アーカイブ・個別記事3本）** / **`blog.google`（AI カテゴリ一覧）** / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-13: 新規の取得障害 0件・復旧 0件。`www.anthropic.com` の復旧が3日目も定着した**（最終確認 2026-09-13）。⚠️ 本日は**日曜のため週次復旧チェックの対象日ではない**（直近実施 09-07・次回 09-14）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `www.anthropic.com`: **復旧が3日連続で確認できた**。本日は `/news`（一覧13件）と `/research`（一覧10件）の両方で本文取得に成功している。B-067 / B-068 の反映可否は kit の判断。
  ⚠️ **3ホストは 09-11 以降3日連続で未試行のまま据え置く。** `www-cdn.anthropic.com`（論文 PDF）／`status.anthropic.com`／`alignment.anthropic.com`。**8月 Risk Report は 08-17 以降28日連続で一次未読**で、本日の `/research` 一覧10件にも現れない。
  ⚠️ **`openai.com` のオリジン403は本日も再現した**（`/index/our-decision-on-cursor-following-its-acquisition-by-spacex/` への WebFetch が HTTP 403）。既知ホストなので分類は変更せず、最終確認日のみ 09-13 とする。
  ⚠️ **二次ソースの到達不可を3件観測した**（`www.cnbc.com` / `www.techzine.eu` / `devops.com` がいずれも WebFetch で `EGRESS_BLOCKED`）。**個別行は立てない**——`www.techzine.eu` は 08-25、`devops.com` は既存の二次ソース拒否行に記録済みで、`www.cnbc.com` も同型である。本日のハイライト1は WebSearch のスニペット一致（CNBC / Yahoo Finance / Digital Trends / DevOps.com / Techzine）で書いており、**一次未読として B-044 に積む**。
  ⚠️ **同一日の N 件目が落ちる形が本日も1件出た**（B-024・回数39）。`developers.openai.com/api/docs/changelog` の 9/8 は**3件（Prompt Cache Diagnostics / GPT Image 2.5 / GPT-Rosalind の trusted-access GA）**あるが、09-08〜09-12 のどのセッションも **GPT-Rosalind を記録していなかった**（前日の `.last-check-state.md` は「9/8 の2本」と書いている）。到達はできており、原因は要約側の取りこぼしである。
  ⚠️ **登録ソースを毎日叩いた効果が出た例が1件ある**（B-055・回数13）。`developers.openai.com/api/docs/deprecations` は未登録のままだが本日も試行し、**9/11 告知の `gpt-5.4-cyber` 退役（停止 2026-10-01・移行先 `gpt-5.6-cyber`）を検出**した。告知から停止まで20日しかない期限であり、登録すれば注目スケジュールから落ちなくなる。
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（release-notes/api・about-claude/model-deprecations とも） / `support.claude.com` / `claude.com`（blog 一覧） / `www.anthropic.com`（`/news` 一覧・`/research` 一覧とも） / `github.com`（copilot-cli の releases・codex の releases と tags とも） / `github.blog`（Copilot ラベル一覧・**個別エントリ2本**） / `developers.openai.com`（api/docs/changelog・**api/docs/deprecations**） / `community.openai.com`（RSS） / `cursor.com`（RSS） / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-12: 新規の取得障害 0件・復旧 0件。`www.anthropic.com` の復旧が2日目も定着した**（最終確認 2026-09-12）。⚠️ 本日は**土曜のため週次復旧チェックの対象日ではない**（直近実施 09-07・次回 09-14）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `www.anthropic.com`: **復旧が2日連続で確認できた**。本日は `/news`（一覧10件）に加えて **`/research`（一覧）も本文取得に成功**した。B-067 の制約欄が求めていた「2日分の本文取得」と `fetch-flow.md`「復旧チェック」手順2の条件を**両方とも満たしたので、取得方法欄を戻す技術的な保留理由は無くなった**（反映可否は kit の判断）。
  ⚠️ **`/news` と `/research` は別の一覧であり、`/news` だけでは research 系の公表が落ちる**（B-068 として本日起票）。本日 `/news` の全件列挙10件に **9/10 公開の `/research/intelligence-targeting-conventional-weapons-capabilities` が含まれていなかった**一方、`/research` の Publications 欄には先頭に出ている。**到達性ではなく登録パスの欠落**なので取得障害ではない。
  ⚠️ **3ホストは 09-11・09-12 とも未試行のまま据え置く。** `www-cdn.anthropic.com`（論文 PDF）／`status.anthropic.com`／`alignment.anthropic.com`。**8月 Risk Report は 08-17 以降27日連続で一次未読**で、本日の `/research` 一覧にも現れず WebSearch でも一次 URL を特定できなかった（返るのは `thezvi` 等の二次のみ）。実体が `www-cdn` 側の PDF である可能性が残る。
  ⚠️ **`openai.com` のオリジン403は本日も再現した**（`/index/chatgpt-for-financial-services/` と `/index/ai-policy-window/` の2 URL への WebFetch がいずれも HTTP 403）。既知ホストなので分類は変更せず、最終確認日のみ 09-12 とする。**`*.anthropic.com` の復旧は `openai.com` には及んでいない。**
  ⚠️ **同一日の2件目以降が落ちる形が4ソース同時に起きていた**（B-024・回数38）。前日 09-11 のセッションが記録した 9/10 ぶんと本日の実測を突き合わせると、**`developers.openai.com/api/docs/changelog` は 9/10 に3件あるのに1件（GPT-Live 1）しか記録されず**（Agents API パブリックベータ・プロジェクト API キーの有効期限が欠落）、**`github.blog` の Copilot ラベルは 9/10 に2件あるのに1件しか記録されず**（weekly releases — September 7 が欠落）、**`claude.com/blog` も 9/10 に2件あるのに1件しか記録されず**（What 1,000 small business owners taught us about AI が欠落）、**`support.claude.com` は 9/10 の Smart reports を丸ごと落としていた**。4ソースとも到達はできており、**原因は prompt ではなく要約側の取りこぼし**である。取得障害ではないので回避策欄は設けない。
  ⚠️ **`cursor.com` の RSS も 9/10 の新規を1日遅れで検出した。** 前日は「9/2 の Self-hosted machines が最上位のまま・9日間動きなし」と記録されていたが、本日の RSS 最上位は **9/10 の Cursor Projects** である。RSS は降順なので B-024 の「最上位が落ちる形」にあたる。
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（release-notes/api・about-claude/model-deprecations とも） / `support.claude.com` / `claude.com`（blog 一覧） / **`www.anthropic.com`（`/news` 一覧・`/research` 一覧・個別研究記事とも）** / `github.com`（copilot-cli の releases・codex の releases と tags とも） / `github.blog`（Copilot ラベル一覧・個別エントリ） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`（RSS・個別スレッド） / `cursor.com`（RSS・changelog HTML） / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-11: `www.anthropic.com` が復旧。新規の取得障害 0件**（最終確認 2026-09-11）。⚠️ 本日は**金曜のため週次復旧チェックの対象日ではない**（直近実施 09-07・次回 09-14）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `www.anthropic.com`: ゲートウェイ拒否（初出 2026-04-02 / 最終確認 2026-09-07）→ 回避策: WebSearch → **復旧（2026-09-11）**
  ⚠️ **復旧の確認は本文取得ベースで行った**（`fetch-flow.md`「403 を記録する前の判定順序」手順1 / 「復旧チェック」手順2）。`curl` から始めず WebFetch から試行し、**一覧（`/news`）と個別記事2本の両方で本文取得に成功**している: `/threat-intelligence-report-september-2026`（9/10 公開）と `/research/alignment-assessment-cybersecurity-incidents`（9/9 公開）。どちらも本日のダイジェストのハイライト1の一次として使った。
  ⚠️ **`daily-sources.md` の取得方法欄は本日はまだ戻していない**（B-067 として起票）。B-023 が 08-04 の8ホスト復旧で**2日分の本文取得を確認してから欄を戻した**先例に倣い、09-12 以降のセッションでもう1日分を確認してから反映する。
  ⚠️ **同時復旧と推定してはならないホストが3つ残る。** `www-cdn.anthropic.com`（論文 PDF）／`status.anthropic.com`／`alignment.anthropic.com` は**本日未試行**であり、最終確認日は据え置く。とくに8月 Risk Report（初出 08-17・**26日連続で一次未読**）の実体が `www-cdn` 側の PDF である場合、本ホストの復旧だけでは読めない。
  ⚠️ **`www.anthropic.com/news` は日付降順ではなかった。** 本日の応答は Sep 1 → Sep 10 → Aug 31 → Aug 27 → Jul 24 → Sep 1 の順で返った。`claude.com/blog` と同じ形なので、**B-060 の全件列挙形式で問う必要がある**（回数7）。件数固定や「最上部から N 件」では 9/10 の新規を落とす。
  ⚠️ **`openai.com` のオリジン403は本日も再現した**（`openai.com/index/expanding-ai-access-us-government/` への WebFetch が HTTP 403）。既知ホストなので分類は変更せず、最終確認日のみ 09-11 とする。**`*.anthropic.com` の復旧は `openai.com` には及んでいない。**
  ⚠️ **`deploymentsafety.openai.com/gpt-live-1` は HTTP 404 を返した**（B-059・回数2）。本日 GA した GPT-Live 1 について B-059 の手順（新モデル検出日に system card を開く）を適用したが、**製品名から機械的に導いた slug が存在しなかった**。B-059 の制約欄が「過去モデルの slug 命名規則は未検証で、確認できたのは `gpt-6-astra` の1本だけ」と断っていたとおりで、**404 は「system card が無い」ことの証明ではない**（別 slug の可能性が残る）。取得障害ではないので回避策欄は設けない。
  ⚠️ **`x.ai` と `docs.devin.ai` はゲートウェイ拒否が継続した**（B-013・回数42 / B-027・回数26）。どちらも WebFetch が `EGRESS_BLOCKED` を返したため `curl` による切り分けは省略した。分類・最終確認日は週次チェック（09-14）で更新する。
  ⚠️ **降順でない一覧の突き合わせは本日も有効だった**（B-063・回数4 / B-024・回数37）。`github.com/openai/codex/tags` の上位が `0.155.0-alpha.2.1` / `alpha.2` / `alpha.1` / **`0.154.0`** / `0.154.0-alpha.11` で、releases 側の「最上部から8件」では **`0.155.0-alpha.2.1`（tags にのみ出現）**が落ちていた。⚠️ **安定版 `rust-v0.154.0`（9/9 22:35 UTC）は本文が読めた**ので、B-039 の空本文・09-10 の読み込みエラーとは違い、**安定版のリリースノートは取得できる**と分かった。
  ⚠️ **HF の org 一覧で過去セッションの記録漏れを検出した**（B-066 として本日起票 / B-046・回数15 / B-032・回数29）。`google/gnm-v3`（作成 9/1）が 09-01〜09-10 の10セッションで一度も記録されていなかった。**到達性ではなく「各 org の最新1件だけを書く」という記録粒度が原因**で、本日 `limit=4` で取ると一覧の先頭に出ている。取得障害ではないので回避策欄は設けない。
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（release-notes/api・about-claude/model-deprecations とも） / `support.claude.com` / `claude.com`（blog 一覧） / **`www.anthropic.com`（`/news` 一覧・個別記事2本とも）** / `github.com`（copilot-cli の releases と個別エントリ・codex の releases と tags とも） / `github.blog`（Copilot ラベル一覧・個別エントリ2本） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations・api/docs/pricing・api/docs/models/gpt-live-1） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API・HTML・raw とも） / `registry.npmjs.org`(curl)

- → **2026-09-09: 新規ホスト2件をゲートウェイ拒否として記録。既知の障害に復旧なし**（最終確認 2026-09-09）。⚠️ 本日は**水曜のため週次復旧チェックの対象日ではない**（直近実施 09-07・次回 09-14）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `terrytao.wordpress.com`: ゲートウェイ拒否（初出 2026-09-09 / 最終確認 2026-09-09）→ 回避策: WebSearch のスニペット
  - `www.nature.com`: ゲートウェイ拒否（初出 2026-09-09 / 最終確認 2026-09-09）→ 回避策: WebSearch のスニペット
  ⚠️ **2件とも二次ホストなので許可ドメイン要請リストには載せない**（B-013・回数41 / B-027・回数25。いずれも WebFetch が `EGRESS_BLOCKED` を返したため `curl` による切り分けは省略した）。ただし `terrytao.wordpress.com` は**当該分野の第一人者による評価が読める唯一の経路**であり、本日のハイライト1で「Alpöge–Buckmaster の成果が Córdoba–Martínez-Zoroa の構成を smooth forcing まで押し上げたものである」という位置づけは WebSearch のスニペット経由でしか取れなかった。二次だが**要請リストの次点として記録しておく**。
  ⚠️ **`openai.com` のオリジン403は本日も再現した**（`openai.com/index/navier-stokes-solution/` への WebFetch が HTTP 403）。既知ホストなので分類は変更せず、最終確認日のみ 09-09 とする。
  ⚠️ **一次ホスト2つが読めない状態で、GitHub 経由の一次確定に成功した**（B-064 として本日起票 / B-061・回数2）。`github.com/openai/NavierStokesAndEuler`（WebFetch・`raw` とも 200）と `github.com/tristanbuckmaster/fluid_lean`（**root の README は 404、`euler-blowup/README.md` が 200**）。**取得障害ではないので回避策欄は設けない。**
  ⚠️ **降順でない一覧の突き合わせは本日も有効だった**（B-063・回数2 / B-024・回数35）。`github.com/openai/codex/tags` の上位が `alpha.7` / `alpha.6` / `alpha.5` / `alpha.4` で、**`0.154.0-alpha.7`（9/8 17:44 UTC）を releases ページに依存せず検出できた**。⚠️ ただし個別タグページ（`rust-v0.154.0-alpha.7`）は**本文の読み込みに失敗し「There was an error while loading」を返した**ため、本文は依然として未確定である（B-039・回数18 が扱う空本文とは別で、こちらはページ側のエラー）。
  ⚠️ **他の降順ページでは取りこぼしを検出しなかった**（B-024）。`platform.claude.com/docs/en/release-notes/api`（9/3 → 9/1 → 8/27 → 8/26 → 8/20）、`developers.openai.com/api/docs/changelog`（9/8 → 9/3 の2本 → 9/2 → 9/1 → 8/29）、`ai.google.dev`（9/3 → 9/2 → 9/1 → 8/27 → 8/26）、`github.blog` の Copilot ラベル（9/4 の2本 → 9/3 の3本 → 9/2 の2本 → 9/1 の3本 → 8/31 の3本）はいずれも列挙形式で連続を確認した。⚠️ **`code.claude.com/docs/en/changelog` は本日の応答から `2.1.259` が抜けた**（2.1.263 → 2.1.261 → 2.1.260 → 2.1.258 → …）。`raw.githubusercontent.com` の CHANGELOG.md には `2.1.259` が存在するので**要約側の取りこぼしであり、ソース側の欠落ではない**。
  ⚠️ **`claude.com/blog` は B-060 の全件列挙形式で問い、15件が返った**（回数5）。9/8 公開の `reducing-cost-and-improving-performance-with-claude-platform` が最上位で検出できている。
  ⚠️ **HF の `downloads` は本日も正常に更新された**（B-050・回数11）。追跡8リポジトリは全て `private: false` / `gated: false` で、`DeepSeek-V4-Flash-0731` は前回記録から減少した（30日ローリングのため異常ではない）。

- → **2026-09-08: 新規ホスト5件をゲートウェイ拒否として記録。既知の障害に復旧なし**（最終確認 2026-09-08）。⚠️ 本日は**火曜のため週次復旧チェックの対象日ではない**（直近実施 09-07・次回 09-14）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `gemini.google`: ゲートウェイ拒否（初出 2026-09-08 / 最終確認 2026-09-08）→ 回避策: WebSearch のスニペット
  - `www.unite.ai`: ゲートウェイ拒否（初出 2026-09-08 / 最終確認 2026-09-08）→ 回避策: WebSearch のスニペット
  - `www.datastudios.org`: ゲートウェイ拒否（初出 2026-09-08 / 最終確認 2026-09-08）→ 回避策: WebSearch のスニペット
  - `kingy.ai`: ゲートウェイ拒否（初出 2026-09-08 / 最終確認 2026-09-08）→ 回避策: WebSearch のスニペット
  - `aiweekly.co`: ゲートウェイ拒否（初出 2026-09-08 / 最終確認 2026-09-08）→ 回避策: WebSearch のスニペット
  ⚠️ **5件のうち `gemini.google` だけは一次ホストなので許可ドメイン要請リストに載せる。** 残る4件は二次ホストなので記録のみとする（B-013・回数40 / B-027・回数24。いずれも WebFetch が `EGRESS_BLOCKED` を返したため `curl` による切り分けは省略した）。
  ⚠️ **`gemini.google/release-notes/` は登録済み Google 系ソースの代替候補として試行したものである。** 登録ソースの Gemini App Release Notes は `support.google.com/gemini/answer/13594961` でゲートウェイ拒否が継続しており、本日その代替として Gemini アプリ側の公式リリースノートを叩いたが同じく拒否された。**Google 系で到達できる一次は `ai.google.dev` のみという状態は変わっていない。**
  ⚠️ **降順でない一覧で中間エントリが落ちる形を新たに検出した**（B-063 として本日起票 / B-024・回数34）。`github.com/openai/codex/releases` に「最上部から最低8件」を求めた応答から **`0.154.0-alpha.4`（9/5 00:59 UTC）と `0.154.0-alpha.5`（9/7 15:59 UTC）が抜けていた**。`github.com/openai/codex/tags` で突き合わせて初めて存在を確認できている。前日 09-07 が「Codex CLI は 9/5・9/6 のリリースなし」と記録したのはこの形の取りこぼしにあたる。**取得障害ではないので回避策欄は設けない。**
  ⚠️ **他の降順ページでは取りこぼしを検出しなかった**（B-024）。`code.claude.com/docs/en/changelog`（2.1.263 → 2.1.261 → 2.1.260 → 2.1.259 → 2.1.258 → 2.1.257 → 2.1.252 → 2.1.251）、`platform.claude.com/docs/en/release-notes/api`（9/3 → 9/1 → 8/27 → 8/26）、`developers.openai.com/api/docs/changelog`（9/3 の2本 → 9/2 → 8/29 → 8/26 → 8/21）、`ai.google.dev`（9/3 → 9/2 → 9/1 → 8/27 → 8/26 → 8/13）、`github.blog` の Copilot ラベル（9/4 の2本 → 9/3 の3本 → 9/2 の2本 → 9/1 の3本 → 8/31）はいずれも列挙形式で連続を確認した。
  ⚠️ **`claude.com/blog` は B-060 の全件列挙形式で問い、15件が返った**（回数4）。9/2 の commerce agents 2本が最上位で、9/3 以降の新規が無いことを確定できた。
  ⚠️ **HF の `downloads` は本日も正常に更新された**（B-050・回数10）。追跡8リポジトリのうち6件が 09-07 の記録から動いた（`deepseek-ai/DeepSeek-V4-Flash-0731` と `moonshotai/Kimi-K3` は減少。30日ローリングのため減少は異常ではない）。
  ⚠️ **`openai.com` のオリジン403を本日あらためて実測した。** `openai.com/index/research-acceleration-view-inside-openai/` への WebFetch は HTTP 403 を返した（ゲートウェイ拒否ではない）。既知ホストなので分類は変更せず、最終確認日のみ 09-08 とする。
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（**docs/en/release-notes/api・about-claude/model-deprecations** とも） / `support.claude.com` / `claude.com`（blog 一覧） / `github.com`（copilot-cli / codex の releases・**codex の tags と個別タグ**とも） / `github.blog`（Copilot ラベル一覧） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations・blog） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-07（月曜・週次復旧チェック実施日）: 復旧 0件・新規の取得障害 0件。5週連続で1件も復旧していない**（最終確認 2026-09-07）。
  - **復旧チェックの対象8ホストは全件 `EGRESS_BLOCKED` のまま**（`fetch-flow.md`「復旧チェック」手順1に従い `curl` からではなく WebFetch / RSS 取得から試行した）: `www.testingcatalog.com`（`/rss/`）／ `simonwillison.net`（`/tags/ai.atom`）／ `obsidian.md`（`/changelog.xml`）／ `blog.google`（`/technology/ai/`）／ `workspaceupdates.googleblog.com`（トップ）／ `x.ai`（`/news`）／ `docs.devin.ai`（`/release-notes/overview`）／ `learn.chatgpt.com`（`/docs/changelog`）。**8ホストとも取得方法欄は WebSearch 運用のまま据え置き**、最終確認日のみ 09-07 に更新する
  - **B-049 の再実測を実施し、分類に変更が無いことを確認した**（回数4）。`curl -sS -o /dev/null -w "%{http_code}" --max-time 25` の実測値は次のとおり。**オリジン403**（HTTP レスポンスとして 403 が返る）: `openai.com/news` = 403 ／ `help.openai.com/en/articles/6825453-chatgpt-release-notes` = 403 ／ `api.github.com/repos/openai/codex/releases` = 403。**ゲートウェイ拒否**（`curl` exit 56 / `CONNECT tunnel failed, response 403`）: `www.anthropic.com/news` ／ `www-cdn.anthropic.com` ／ `status.anthropic.com` ／ `alignment.anthropic.com` の4ホスト
  - ⚠️ **`daily-sources.md` の Anthropic Blog / News 項が「オリジン403」と書いている記載は、本日の実測でもあらためて誤りであることが確認された**（B-049）。実体はゲートウェイ拒否であり、**サイト側の復旧を待っても解消しない**。許可ドメイン追加でしか解決しない類型なので、復旧チェックの対象に置き続けると空振りが続く。修正は kit の判断待ち
  - ⚠️ **本日は新規ホストへの試行が発生していない**ため、`curl` による新規の切り分けは行っていない。二次情報の取得も WebSearch のスニペットで完結した
  - ⚠️ **降順ページの取りこぼしは本日も検出されなかった**（B-024・回数33）。`code.claude.com/docs/en/changelog`（2.1.263 → 2.1.261 → 2.1.260 → 2.1.259 → 2.1.258 → 2.1.257 → 2.1.252 → 2.1.251）、`platform.claude.com/docs/en/release-notes/api`（9/3 → 9/1 → 8/27 → 8/26 → 8/20）、`developers.openai.com/api/docs/changelog`（9/3 の2本 → 9/2 → 9/1 → 8/29 → 8/26）、`ai.google.dev`（9/3 → 9/2 → 9/1 → 8/27 → 8/26 → 8/13）、`github.blog` の Copilot ラベル（9/4 の2本 → 9/3 の3本 → 9/2 の2本 → 9/1 の3本）はいずれも列挙形式で連続を確認した
  - ⚠️ **`claude.com/blog` は B-060 の全件列挙形式で問い、15件が返った**（回数3）。9/2 の commerce agents 2本が最上位で、9/3 以降の新規が無いことを確定できた
  - ⚠️ **HF の `downloads` は本日も正常に更新された**（B-050・回数9）。追跡8リポジトリのうち7件が 09-05 の記録から動いた（`deepseek-ai/DeepSeek-V4-Flash-0731` のみ 4,565,650 → 4,486,631 と減少。30日ローリングのため減少は異常ではない）
  - ⚠️ **リポジトリの `main` 履歴が孤立コミットで置き換えられていた**（B-062 として本日起票）。これは取得障害ではなくブランチ運用の事故なので本セクションの主題ではないが、**セッション開始時に `git pull` が停止し情報収集の着手が遅れた**ため記録する。内容（`digests/` 全期間・`files.json`）は保全されており、ダイジェストの連続性と GitHub Pages への反映には影響していない
  - 本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（**docs/en/release-notes/api・about-claude/model-deprecations** とも） / `support.claude.com` / `claude.com`（blog 一覧・**programs/startups** とも） / `github.com`（copilot-cli / codex の releases） / `github.blog`（Copilot ラベル一覧） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations・blog） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-06: 新規ホスト1件をゲートウェイ拒否として記録。既知の障害に復旧なし**（最終確認 2026-09-06）。⚠️ 本日は**土曜のため週次復旧チェックの対象日ではない**（直近実施 08-31・次回 09-07）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `siliconangle.com`: ゲートウェイ拒否（初出 2026-09-06 / 最終確認 2026-09-06）→ 回避策: WebSearch のスニペット、および `github.com/anthropics/fermats-last-theorem`（一次・200）
  ⚠️ **`siliconangle.com` は二次ホストなので許可ドメイン要請リストには載せない**（記録のみ）。Fermat の最終定理の形式化（9/4 公開）の詳細取得で試行したもので、一次の `www.anthropic.com`（ゲートウェイ拒否・既知）が読めないための代替経路だった。WebFetch が `EGRESS_BLOCKED` を返し `curl` も HTTP コード 000。
  ⚠️ **`www-cdn.anthropic.com` の拒否を本日あらためて実測した**（`curl` exit 56 / `CONNECT tunnel failed, response 403`）。既知ホストなので分類は変更せず、最終確認日のみ 09-06 とする。論文 PDF の直リンクでも通らない。
  ⚠️ **一次不通でも `github.com/anthropics/` 配下から一次確定できた**（B-061 として本日起票）。`github.com/anthropics/fermats-last-theorem` は WebFetch 200 で、Lean / Mathlib のバージョン・モジュール数・ライセンス・依存公理・独立カーネルでの再検証・ビルド所要資源がすべて取れた。**到達できるのに登録が無い**欠落なので本セクションには記録しない。
  ⚠️ **降順ページの取りこぼしは本日は検出されなかった**（B-024・回数32）。`code.claude.com/docs/en/changelog`（2.1.261 → 2.1.260 → 2.1.259 → 2.1.257 → 2.1.252 → 2.1.251）、`platform.claude.com/docs/en/release-notes/api`（9/3 → 9/1 → 8/27 → 8/26 → 8/20）、`developers.openai.com/api/docs/changelog`（9/3 の2本 → 9/2 → 9/1 → 8/29 → 8/26 → 8/21）、`ai.google.dev`（9/3 → 9/2 → 9/1 → 8/27 → 8/26 → 8/13）、`github.blog` の Copilot ラベル（9/4 の2本 → 9/3 の3本 → 9/2 の2本 → 9/1 の3本）はいずれも列挙形式で連続を確認した。⚠️ `github.blog` の **9/4 分2本**・Copilot CLI の `v1.0.84-0` / `-1`・Codex CLI の `0.153.4` は前日 09-05 の記録に無いが、いずれも **UTC 9/4 の 21:15〜23:25 に公開**されており、前日セッションの取得地平（Codex `0.153.3` の 19:01 UTC）より後である。**JST 早朝実行による構造的な検出遅れ**であり取りこぼしとは区別する。
  ⚠️ **`claude.com/blog` は B-060 の全件列挙形式で問い、15件が返った**（回数2）。日付条件を入れずに問う形は本日も機能しており、9/2 の commerce agents 2本が最上位で 9/3 以降の新規が無いことを確定できた。
  ⚠️ **HF の `downloads` は本日も正常に更新された**（B-050・回数8）。追跡8リポジトリのうち7件が 09-04 の記録から動いた（`moonshotai/Kimi-K3` のみ 2,639,566 → 2,552,594 と減少。30日ローリングのため減少は異常ではない）。09-03 に観測した「全件同値」の日次バッチ遅延は3日連続で再現していない。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（docs/en/release-notes/api） / `support.claude.com` / `claude.com`（blog 一覧） / `github.com`（copilot-cli / codex の releases・**`anthropics/fermats-last-theorem` の README とも**） / `github.blog`（Copilot ラベル一覧・**個別エントリ2本とも**） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-05: 新規ホスト2件をゲートウェイ拒否として記録。あわせて OpenAI の新規一次ホスト1件の到達を確認した。既知の障害に復旧なし**（最終確認 2026-09-05）。⚠️ 本日は**土曜のため週次復旧チェックの対象日ではない**（直近実施 08-31・次回 09-07）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `cli.devin.ai`: ゲートウェイ拒否（初出 2026-09-05 / 最終確認 2026-09-05）→ 回避策: なし（`docs.devin.ai` も拒否継続のため Devin は一次到達不可）
  - `azure.microsoft.com`: ゲートウェイ拒否（初出 2026-09-05 / 最終確認 2026-09-05）→ 回避策: WebSearch のスニペットで代替
  ⚠️ **`cli.devin.ai` は二次ホストではなく Devin CLI changelog の一次である。** 登録済みの `docs.devin.ai` が拒否継続で一次到達不可のため代替経路として試行したが、同じく拒否だった。WebFetch が `EGRESS_BLOCKED` を返し `curl` も HTTP コード 000。**Devin は一次・代替一次のいずれからも読めない状態が確定した**ので、要請リストへ `docs.devin.ai` と並べて載せる対象になる。`azure.microsoft.com` は GPT-6 Astra の Microsoft Foundry 提供告知の取得で試行したもので、**二次ホストなので要請リストには載せない**（記録のみ）。
  ⚠️ **`deploymentsafety.openai.com` は 200 で本文取得できたが登録ソースに無い**（B-059 として本日起票）。`openai.com` がオリジン403のまま読めない状況下で GPT-6 Astra の system card を一次確定できた経路であり、**到達できるのに登録が無い**欠落なので本セクションには記録しない。
  ⚠️ **降順ページの取りこぼしが `github.blog` の Copilot ラベルで再発した**（B-024・回数31）。前日 09-04 は 9/3 分を「1本」と記録していたが、本日「最上部から8件を列挙せよ」の形で問うと **9/3 は3本**（モデル廃止告知・Gemini 3.8 Flash 提供開始・signups 再開）で、うち2本が未記録だった。3本とも 9/3 付けで前日セッションの実行時点に存在しており、UTC / JST の時差では説明できない**1日遅れの検出**である。ラベル一覧は 200 を返しているため取得障害としては記録しない。
  ⚠️ **`claude.com/blog` は prompt の形で結果が変わることを同一セッションで実測した**（B-060 として本日起票）。「2026-09-03 以降を全て挙げよ」と問うと「該当なし」で終わったが、日付条件を外して「全 href とタイトルと日付を対にして列挙せよ」と問い直すと15件が返り、**8/26 公開の `cowork-built-in-browser` が含まれていた**（9日間未検出）。ホストは 200 を返しており取得障害ではないので記録のみとする。
  ⚠️ **Codex CLI の pre-release 本文は本日も空だった**（B-039・回数16）。`0.154.0-alpha.2` / `0.154.0-alpha.3` が一覧で本文を返さない。一方 **安定版 `0.153.1` / `0.153.2` / `0.153.3` は本文取得に成功**しており、空になるのは pre-release 側だけという 08-20 以降の傾向と一致する。ホスト到達性の問題ではないので記録のみとする。
  ⚠️ **HF の `downloads` は本日も正常に更新された**（B-050・回数は据え置き）。追跡8リポジトリのうち7件が 09-04 の記録から動いており、09-03 に観測した「全件同値」の日次バッチ遅延は2日連続で再現していない。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations） / `support.claude.com` / `claude.com`（blog 一覧・**個別記事とも**） / `github.com`（copilot-cli / codex の releases・**個別タグとも**） / `github.blog`（Copilot ラベル一覧・**個別エントリ2本とも**） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations・**api/docs/models/gpt-6-astra**） / **`deploymentsafety.openai.com`** / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-04: 二次ホスト3件をゲートウェイ拒否として新規記録。既知の障害に復旧なし**（最終確認 2026-09-04）。⚠️ 本日は**金曜のため週次復旧チェックの対象日ではない**（直近実施 08-31・次回 09-07）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  - `www.securityweek.com`: ゲートウェイ拒否（初出 2026-09-04 / 最終確認 2026-09-04）→ 回避策: WebSearch のスニペットで代替
  - `securityaffairs.com`: ゲートウェイ拒否（初出 2026-09-04 / 最終確認 2026-09-04）→ 回避策: WebSearch のスニペットで代替
  - `www.theregister.com`: ゲートウェイ拒否（初出 2026-09-04 / 最終確認 2026-09-04）→ 回避策: WebSearch のスニペットで代替
  ⚠️ **上記3件はいずれも二次ホストなので許可ドメイン要請リストには載せない**（記録のみ）。3件とも Anthropic の Enterprise Frontier Safeguards（本日のハイライト1）と OpenAI Astra の詳細取得で試行したもので、一次の `www.anthropic.com`（ゲートウェイ拒否・既知）と `openai.com`（オリジン403・既知）が読めないための代替経路だった。**二次の代替経路もゲートウェイ拒否だと、検索スニペット以外に確認手段が残らない**。
  ⚠️ **降順ページの取りこぼしが `cursor.com/changelog/rss.xml` で再発した**（B-024・回数30）。前日 09-03 は最上位を **8/27 の Start from scratch** と記録していたが、本日 RSS を引くと **9/2 の Self-hosted machines** が上に載っていた。9/2 公開なので前日セッションの実行時点で既に存在しており、UTC / JST の時差では説明できない**1日遅れの検出**である。RSS は 200 で item も取れているため取得障害としては記録しない。
  ⚠️ **HF org 一覧に「後から現れる」リポジトリがある**（B-046・回数8）。`Qwen/Qwen-Drive-1.0-4B` は **createdAt 8/27** だが、09-03 のセッションは `createdAt` 降順・`lastModified` 降順の両方を引いたうえで Qwen の最新を `Qwen3.8-Flash-Next-FP8`（8/24）と記録していた。本日は同じ2本のクエリで先頭に現れる（`lastModified` は 9/2 06:31 UTC）。**非公開で作成し後日公開へ切り替えると `createdAt` が過去日のまま一覧に出現する**ため、「前回チェック日以降に作成されたもの」だけを見ると落ちる。API は 200 で応答しており取得障害ではない。
  ⚠️ **HF の `downloads` は本日は正常に更新された**（B-050・回数は据え置き）。追跡8リポジトリ全件が 09-03 の記録から増加しており、09-03 に観測した「全件同値」の日次バッチ遅延は再現していない。
  ⚠️ **Codex CLI の pre-release 本文は本日も空だった**（B-039・回数15）。`0.154.0-alpha.1` / `0.153.0-alpha.5.1` / `alpha.6` が一覧で本文を返さない。一方 **安定版 `0.153.0` は本文取得に成功**しており、空になるのは pre-release 側だけという 08-20 以降の傾向と一致する。ホスト到達性の問題ではないので記録のみとする。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations） / `support.claude.com` / `claude.com`（blog 一覧） / `github.com`（copilot-cli / codex の releases） / `github.blog`（Copilot ラベル一覧・**個別エントリ3本とも**） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-03: 新規の取得障害なし。既知の障害に復旧なし**（最終確認 2026-09-03）。⚠️ 本日は**木曜のため週次復旧チェックの対象日ではない**（直近実施 08-31・次回 09-07）。ゲートウェイ拒否ホストへの網羅的な再試行を行っていないため、それらの最終確認日は据え置く。新規ホストへの試行が発生しなかったため `curl` による切り分けも行っていない。
  ⚠️ **`code.claude.com/docs/en/changelog` の WebFetch が1回目に 60 秒でタイムアウトしたが、同一 URL への再試行で本文取得に成功した**。ホストには到達できているので取得障害としては記録しない。**タイムアウト1回で WebSearch へ落とさず、まず同じ URL を引き直す**こと。
  ⚠️ **GitHub releases の空本文が Copilot CLI 側にも出た**（B-039・回数14）。Codex CLI の `0.153.0-alpha.4` / `alpha.5` / `alpha.6` に加え、**Copilot CLI の `v1.0.83-3`（9/2 15:14 UTC）が個別タグページでも本文を返さない**。⚠️ **`raw.githubusercontent.com/github/copilot-cli/main/changelog.md` は代替にならない**——安定版しか載せておらず最古の記載が 8/29 の `1.0.82` で、`1.0.83-*` の pre-release 群は1件も無い（09-03 実測）。「空になるのは pre-release 側だけ」という 08-20 以降の傾向は本日も成り立っており、ホスト到達性の問題ではないので記録のみとする。
  ⚠️ **降順ページの取りこぼしは本日は検出されなかった**（B-024）。`code.claude.com/docs/en/changelog`（2.1.258 / 2.1.257 / 2.1.252 / 2.1.251 / 2.1.250）、`platform.claude.com/docs/en/release-notes/api`（9/1 → 8/27 → 8/26 → 8/20 → 8/19 → 8/18）、`developers.openai.com/api/docs/changelog`（9/2 → 8/29 → 8/26 → 8/21 → 8/20 → 8/13）、`ai.google.dev`（9/2 → 9/1 → 8/27 → 8/26 → 8/13）のいずれも列挙形式で連続を確認した。⚠️ `github.blog` の Copilot ラベルは前日記録の最上位（8/31 の2本）より上に **9/1 の3本**が載っていたが、これは UTC 9/1 遅くの公開が JST 早朝実行のセッションに間に合わなかった構造的遅れであり、取りこぼしとは区別する。
  ⚠️ **`ai.google.dev/gemini-api/docs/pricing` は 200 で読めるが登録ソースに無いまま**（B-057 として本日起票）。到達できるのに登録が無い欠落なので本セクションには記録しない。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `raw.githubusercontent.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations） / `support.claude.com` / `claude.com`（blog 一覧・個別記事とも） / `github.com`（copilot-cli / codex の releases・個別タグとも） / `github.blog`（Copilot ラベル一覧・**個別エントリ3本とも**） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（**changelog.md.txt・docs/pricing** とも） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-02: 新規の取得障害なし。既知の障害に復旧なし**（最終確認 2026-09-02）。⚠️ 本日は**水曜のため週次復旧チェックの対象日ではない**（直近実施 08-31・次回 09-07）。ゲートウェイ拒否ホストへの網羅的な再試行を行っていないため、それらの最終確認日は据え置く。新規ホストへの試行が発生しなかったため `curl` による切り分けも行っていない。
  ⚠️ **`platform.claude.com/docs/en/about-claude/models/...` の 307 は取得障害ではない**。登録ソース「Claude モデルドキュメント」の URL を `curl` で確認したところ **307**（一時リダイレクト）で `docs/en/models/fable-5/...` へ転送された。`fetch-flow.md` は 302 / 307 を恒久リダイレクトの扱いから明示的に除外しており、到達性にも問題がない（転送先・`docs/en/models/overview`・`docs/en/models/fable-5-1/whats-new-fable-5-1` はいずれも 200）。**URL 定義がモデル名固定で新モデルを覆わない**という別の問題は B-056 として起票した。
  ⚠️ **降順ページの取りこぼしは本日は検出されなかった**（B-024）。`code.claude.com/docs/en/changelog`（最上位6版を列挙 → 2.1.257 / 2.1.252 / 2.1.251 / 2.1.250 / 2.1.248 / 2.1.247）、`platform.claude.com/docs/en/release-notes/api`（9/1 → 8/27 → 8/26 → 8/20 → 8/19 → 8/18 と連続）、`developers.openai.com/api/docs/changelog`（8/29 → 8/26 → 8/21 → 8/20 → 8/13 → 8/7）のいずれも前回記録の最上位と整合した。
  ⚠️ **Codex CLI の pre-release 本文は本日も空だった**（B-039・回数13）。`0.153.0-alpha.1` / `alpha.2` / `0.152.0-alpha.7.2` は一覧上で本文が展開されない。ホストには到達できているので取得障害としては記録しない。**安定版 `rust-v0.152.0` は個別タグページで本文取得に成功**しており、空になるのは pre-release 側だけという 08-20 以降の傾向と一致する。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations・**models/fable-5-1/whats-new-fable-5-1**） / `support.claude.com` / `claude.com`（blog 一覧） / `github.com`（copilot-cli / codex の releases・個別タグとも） / `github.blog`（Copilot ラベル一覧・個別エントリ2本とも） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations・blog 一覧） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`（RSS・個別スレッドとも） / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `huggingface.co`（API） / `registry.npmjs.org`(curl)

- → **2026-09-01: 新規の取得障害なし。既知の障害に復旧なし**（最終確認 2026-09-01）。⚠️ 本日は**火曜のため週次復旧チェックの対象日ではない**（直近実施 08-31・次回 09-07）。
  本日 `curl` で状態を確認した既知ホスト（分類に変更なし）: `www.testingcatalog.com` / `simonwillison.net` / `learn.chatgpt.com` / `x.ai` / `docs.devin.ai` はいずれも**ゲートウェイ拒否**（HTTP コード 000）、`openai.com` は **HTTP 403（オリジン403）**。08-31 の週次チェックおよび 08-28 の対照実測と一致しており、`daily-sources.md` の取得方法欄は変更しない。
  ⚠️ **`api-docs.deepseek.com` は本日も到達不可（ゲートウェイ拒否・初出 2026-08-02）だが、本日はじめて「登録ソース化すべき一次」であることが判明した**。`DeepSeek-V4-Flash-Vision-Exp` の API 提供開始（8/21）の一次が `api-docs.deepseek.com/news/news260821/` にあり、これを10日間検出できていない。到達性は既知の障害のまま据え置き、**ソース未登録の問題は B-054 として起票した**（`fetch-flow.md` の「URL の陳腐化と到達性を1行に混ぜない」と同じ切り分け）。
  ⚠️ **`developers.openai.com/api/docs/deprecations` は 200 で読めるが登録ソースに無いまま**（B-055 として本日起票）。到達できるのに登録が無い欠落なので本セクションには記録しない。
  ⚠️ **降順ページの取りこぼしが `developers.openai.com/api/docs/changelog` で再発した**（B-024）。前回 08-31 は最上位を 8/21 と記録していたが、本日「最上部から6件を列挙せよ」の形で問うと **8/29 の mTLS / X.509 GA と 8/26 の文字起こしモデル退役告知の2件**が上に載っていた。取得障害ではないため記録のみとする。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `raw.githubusercontent.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations） / `support.claude.com` / `claude.com`（blog 一覧） / `github.com`（copilot-cli / codex の releases） / `github.blog`（Copilot ラベル一覧・個別エントリ） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `huggingface.co`（API・モデルカード raw とも） / `registry.npmjs.org`(curl)

- → **2026-08-31（月曜・週次復旧チェック）: 1件も復旧していない（4週連続）。あわせて `*.anthropic.com` の分類をゲートウェイ拒否で確定した**（最終確認 2026-08-31）。復旧チェック対象8ホスト（`www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `blog.google` / `workspaceupdates.googleblog.com` / `x.ai` / `docs.devin.ai` / `learn.chatgpt.com`）を **WebFetch から**試行し（`curl` から始めない＝`fetch-flow.md`「403 を記録する前の判定順序」）、**全件 `EGRESS_BLOCKED` 形式で未復旧**。08-10・08-17・08-24 の結果と完全に同じで、`daily-sources.md` の取得方法欄は変更しない。
  ⚠️ **B-049 が求めていた「オリジン403として記録済みホストの分類の再実測」を本日の週次チェックで実施し、`*.anthropic.com` の4ホストがゲートウェイ拒否であることを確定した。** `www.anthropic.com` は WebFetch が `{"error_type":"EGRESS_BLOCKED","domain":"www.anthropic.com"}` を返し、`curl` も exit 56（`CONNECT tunnel failed, response 403`）。`www-cdn.anthropic.com` / `status.anthropic.com` / `alignment.anthropic.com` も同じく exit 56 で、**08-28 の実測と一致する（2点で再現）**。08-19 の「ゲートウェイ拒否 → オリジン403」への訂正のほうが誤りだったと判断してよい水準に達したので、以後は**ゲートウェイ拒否として扱い許可ドメイン要請リストに載せ続ける**。⚠️ ただし `daily-sources.md` の Anthropic Blog / News 項は依然「オリジン403（ゲートウェイは通過・HTTP 403 が返る）」と書いており、**記載と実測が食い違ったままである**（B-049 の対象・修正は kit の判断待ち）。
  ⚠️ **オリジン403という類型は今日も実在する**: 同一セッションの対照実測で `openai.com`（exit 0 / HTTP 403）と `help.openai.com`（exit 0 / HTTP 403）はゲートウェイを通過したうえで 403 を返した。食い違っているのは `*.anthropic.com` の4ホストだけという 08-28 の判断は本日も維持される。
  ⚠️ **`www.digitalapplied.com`（ゲートウェイ拒否・新規）**: Claude Code の週次上限変更（本日のハイライト1）の二次記事を WebFetch して `EGRESS_BLOCKED`。**二次ホストなので要請リストには載せない**（記録のみ）。同件の一次は `x.com/ClaudeDevs` の投稿だが `x.com` はゲートウェイ拒否が継続しており、数値・日付は BleepingComputer / Notebookcheck / MacObserver / ShiftDelete の二次一致で採った（B-044 の一次未読リストへ追加）。
  ⚠️ **`platform.openai.com/docs/changelog` は本日も 301（exit 0）で、403 ではない**。B-048 の判断（恒久リダイレクト＝ソース定義の陳腐化であり取得障害ではない）を再確認したので、本セクションには記録しない。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations） / `support.claude.com` / `claude.com`（blog 一覧） / `github.com`（copilot-cli / codex の releases・個別タグとも） / `github.blog`（Copilot ラベル一覧・個別エントリ） / `developers.openai.com`（api/docs/changelog） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`(API) / `registry.npmjs.org`(curl)

- → **2026-08-30: 新規の取得障害なし。既知の障害に復旧なし**（最終確認 2026-08-30）。⚠️ 本日は**日曜のため週次復旧チェックの対象日ではない**（直近実施 08-24・次回 08-31）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。新規ホストへの試行が発生しなかったため `curl` による切り分けも行っていない。
  本日実測した既知の障害は `workspaceupdates.googleblog.com` の1件のみで、WebFetch が `EGRESS_BLOCKED`（初出 2026-07-29・ゲートウェイ拒否のまま変化なし）。Gemini アプリのインタラクティブ可視化と Google Meet ハードウェア制御は**同ホストが一次だが到達できず、WebSearch の二次一致で採った**（B-044 の一次未読リストに追加）。
  ⚠️ **B-050（HF の `downloads` は日次バッチ遅延で前日と同値になる）が本日の実測で裏づけられた**。08-29 に追跡7リポジトリ全ての `downloads` が前日と完全同値だったが、本日 08-30 04:20 JST の実測では全件が大きく増えている（`Qwen3.8-27B-FP8` 3,974,725→4,606,343 / `Qwen3.8-27B` 3,457,687→4,028,839 / `DeepSeek-V4-Flash-0731` 3,959,575→4,330,482 / `DeepSeek-V4-Pro-0813` 90,822→111,121 / `Qwen3.8-Flash-Next` 4,810→52,341 / `GLM-5.3-Flash` 34→189,793 / `GLM-5.3-Flash-BF16` 24→4,006 / `GLM-5.3` 0→8,804）。**08-29 の同値は「伸びが止まった」ではなく集計の未反映だったことが確定した**ので、前日比を書かない運用（B-050）の根拠が実測2点で揃った。取得障害ではないため本行は記録のみとする。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations） / `support.claude.com` / `claude.com`（blog 一覧・個別記事とも） / `github.com`（copilot-cli / codex の releases・個別タグとも） / `github.blog`（Copilot ラベル一覧・個別エントリ2本とも） / `developers.openai.com`（api/docs/changelog） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`(API) / `registry.npmjs.org`(curl)

- → **2026-08-29: 新規ゲートウェイ拒否2件（提携発表の一次・二次経路）。既知の障害に復旧なし**（最終確認 2026-08-29）。⚠️ 本日は**土曜のため週次復旧チェックの対象日ではない**（直近実施 08-24・次回 08-31）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  ⚠️ **`www.salesforce.com`（ゲートウェイ拒否・新規）**: Claudeforce（Salesforce × Anthropic・8/26 発表）の一次プレスリリース `www.salesforce.com/news/press-releases/2026/08/26/salesforce-and-anthropic-announce-claudeforce/` を WebFetch したところ `{"error_type":"EGRESS_BLOCKED","domain":"www.salesforce.com"}`（`fetch-flow.md`「403 を記録する前の判定順序」どおり WebFetch から試行）。**台帳に無い新規ホスト**。Anthropic 側の一次も読めないため、既定モデルの範囲・37種の prebuilt sales skills・Bedrock 経由の Trust Boundary 配置はすべて二次一致で採った。次回の許可ドメイン追加要請に含める。ソース未登録の問題は B-051 として起票した。
  ⚠️ **`www.technology.org`（ゲートウェイ拒否・新規）**: Model Hardware Standard の二次記事を WebFetch して `EGRESS_BLOCKED`。二次ホストなので要請リストには載せない（記録のみ）。
  ⚠️ **`www.anthropic.com/news/model-hardware-standard-research-preview` は一次未読のまま**（B-044 の対象）。MHS の研究プレビュー参加条件・対応デバイス・安全性評価の内容は CNBC / Bloomberg / PYMNTS の二次一致で書いており、**一次は B-049 が指摘する分類の食い違いのため到達可否そのものが未確定**である。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `raw.githubusercontent.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations） / `support.claude.com` / `claude.com`（blog 一覧・個別記事とも） / `github.com`（copilot-cli / codex の releases・個別タグとも） / `github.blog`（Copilot ラベル一覧・個別エントリとも） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `huggingface.co`（API・モデルカード HTML とも） / `registry.npmjs.org`(curl)

- → **2026-08-28: 新規の取得障害なし。ただし `*.anthropic.com` 4ホストの分類が実態と食い違っていることが判明した**（最終確認 2026-08-28）。⚠️ 本日は**金曜のため週次復旧チェックの対象日ではない**（直近実施 08-24・次回 08-31）。ゲートウェイ拒否ホストへの網羅的な再試行は行っていないため、それらの最終確認日は据え置く。
  ⚠️ **`www.anthropic.com` / `www-cdn.anthropic.com` / `status.anthropic.com` / `alignment.anthropic.com` の4ホストが `curl` で exit 56（`CONNECT tunnel failed, response 403`）を返した**。台帳ではいずれも**オリジン403**に分類しており、`daily-sources.md` は「オリジン403は許可リスト追加では解決しない」、`.last-check-state.md` は「`status.anthropic.com` はオリジン403のため要請リストに入れない」と明記していた。**実体がゲートウェイ拒否であれば許可ドメイン追加で解決する**ため、要請リストからの除外判断が誤っていたことになる。本日の要請リストに4ホストを追加した。
  ⚠️ **分類そのものが全滅したわけではない**: 同日の対照実測で `openai.com`（HTTP 403）/ `help.openai.com`（HTTP 403）/ `api.github.com`（HTTP 403）はいずれも **exit 0 で HTTP 403** を返しており、オリジン403という類型は実在する。食い違っているのは `*.anthropic.com` の4ホストだけである。
  ⚠️ **2026-08-19 の記録と逆向きである**: 08-19 に `status.anthropic.com` を「ゲートウェイ拒否 → オリジン403」へ訂正した記録があり、本日の実測はそれを再び覆す形になる。**どちらかが誤りなのか、時期によって実際に挙動が変わっているのかは本日時点で確定していない**ので、08-19 の行は削除せず本行を積む。手順の問題は B-049 として起票した。
  ⚠️ **恒久リダイレクト2件を検出したが、本セクションには記録しない**（`fetch-flow.md`「恒久リダイレクト（301 / 308）を検出したときの扱い」どおり、取得障害ではなくソース定義の陳腐化として扱う）。① `platform.openai.com/docs/changelog` → **301** → `developers.openai.com/api/docs/changelog`（`docs/deprecations` も同様）。**同ホストを 2026-04-14 以降「403 継続」として扱ってきたのは誤りで、実際には現在の一次 URL へ転送されているだけだった** ② `developers.openai.com/codex/models` → **308** → `learn.chatgpt.com/docs/models`（転送先ホストはゲートウェイ拒否が継続・初出 2026-08-03。**URL の陳腐化と到達性は別の事実として分けて書く**）。いずれも B-048 として起票した。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations） / `support.claude.com` / `claude.com`（blog 一覧・個別記事とも） / `github.com`（copilot-cli / codex の releases・個別タグとも） / `github.blog`（Copilot ラベル一覧・個別エントリとも） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations・blog） / `community.openai.com`(RSS) / `cursor.com`（RSS・個別エントリとも） / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev`（changelog.md.txt） / `developer.apple.com` / `huggingface.co`(API) / `registry.npmjs.org`(curl) / `raw.githubusercontent.com`

- → **2026-08-27: 新規の取得障害1件（`qwen.ai`・ゲートウェイ拒否）。既知の障害に復旧なし**（最終確認 2026-08-27）。⚠️ 本日は**木曜のため週次復旧チェックの対象日ではない**（直近実施 08-24・次回 08-31）。ゲートウェイ拒否ホストへの網羅的な再試行を行っていないため、それらの最終確認日は据え置く。
  ⚠️ **`qwen.ai`（ゲートウェイ拒否・新規）**: 8/26 公開の `Qwen3.8-Flash-Next` の仕様を一次で確定するため `qwen.ai/blog?id=qwen3.8-flash-next` を WebFetch したところ `{"error_type":"EGRESS_BLOCKED","domain":"qwen.ai"}`（`fetch-flow.md`「403 を記録する前の判定順序」どおり WebFetch から試行）。**Qwen の公式ブログはこれまで一度も叩いておらず台帳に無い新規ホスト**である。パラメータ構成（総 125B / 活性 6B・N-gram 埋め込み 51B）とネイティブ context 262,144 トークンは WebSearch の二次一致で採り、**重みの公開状態・ファイル構成・ライセンスは `huggingface.co` の API で一次確定した**ため実害は仕様説明の粒度に留まる。次回の許可ドメイン追加要請に含める。⚠️ **B-036 / B-037 が提案している「オープンウェイト系ベンダー節」に Alibaba / Qwen を含める根拠がこれで1件増えた**（DeepSeek 公式3ホスト・Meta 一次3ホストと同型）。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations） / `support.claude.com` / `claude.com`（blog 一覧・個別記事とも） / `github.com`（copilot-cli / codex の releases・個別タグとも） / `github.blog`（Copilot ラベル一覧・個別エントリとも） / `developers.openai.com`（api/docs/changelog・api/docs/deprecations・blog） / `community.openai.com`（RSS・個別スレッドとも） / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev` / `developer.apple.com` / `huggingface.co`(API) / `registry.npmjs.org`(curl)

- → **2026-08-26: 新規の取得障害なし。既知の障害に復旧なし**（最終確認 2026-08-26）。本日は新規ホストへの試行が発生せず、`curl` による切り分けも行っていない。⚠️ 本日は**水曜のため週次復旧チェックの対象日ではない**（直近実施 08-24・次回 08-31）。ゲートウェイ拒否ホストへの網羅的な再試行を行っていないため、それらの最終確認日は据え置く。
  ⚠️ **`github.com` の compare が生成できない事象を新たに観測したが、本セクションには記録しない**。Codex CLI の `rust-v0.149.1...rust-v0.150.0-alpha.9`（207コミット / 1,147ファイル）と `rust-v0.150.0-alpha.8...rust-v0.150.0-alpha.9`（35コミット / 433ファイル）がいずれも `This comparison is taking too long to generate` を返した。**ホストには到達できており、GitHub 側が比較を生成しきれないだけ**なので、ゲートウェイ拒否／オリジン403のどちらにも当たらない（08-20 に releases の本文欠落について同じ判断をしている）。代替経路の粒度の話は B-039 に追記した。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `raw.githubusercontent.com` / `platform.claude.com`（docs/en/release-notes/api・about-claude/model-deprecations） / `support.claude.com` / `claude.com`（blog 一覧・個別記事とも） / `github.com`（copilot-cli / codex の releases） / `github.blog`（Copilot ラベル一覧） / `developers.openai.com`（api/docs/changelog・**api/docs/deprecations**） / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev` / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`(API) / `registry.npmjs.org`(curl)

- → **2026-08-25: 新規ゲートウェイ拒否3件（A2A / AAIF の一次確認経路）**（最終確認 2026-08-25）。`www.linuxfoundation.org` / `aaif.io` / `developers.googleblog.com` がいずれも WebFetch で `EGRESS_BLOCKED`。あわせて二次の `www.forbes.com` / `www.techzine.eu` も同形式で拒否された。**A2A が AAIF 傘下へ入ったかどうかを一次で確定できず**、二次が「8/19〜8/20 に正式参加」と「発表は 8/17・A2A は AAIF 傘下ではなく別 LF プロジェクトのまま」で正面から割れているため、`fetch-flow.md`「一次不通時の判定補助」に従いダイジェストには**未確定として記載した**。次回の許可ドメイン追加要請に3ホストを含める。
  ⚠️ 本日は**週次復旧チェックの対象日ではない**（直近実施 08-24・次回 08-31）。上記3ホストは復旧チェック対象8ホストとは別枠の新規記録である。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `platform.claude.com` / `support.claude.com` / `claude.com`（blog 一覧・個別記事とも） / `github.com`（copilot-cli / codex の releases・compare とも） / `github.blog` / `developers.openai.com` / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev` / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`(API) / `registry.npmjs.org`(curl)

- → **2026-08-24（月曜・週次復旧チェック）: 1件も復旧していない（3週連続）。あわせて新規2ホストを記録した**（最終確認 2026-08-24）。復旧チェック対象8ホスト（`www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `blog.google` / `workspaceupdates.googleblog.com` / `x.ai` / `docs.devin.ai` / `learn.chatgpt.com`）を **WebFetch から**試行し（`curl` から始めない＝`fetch-flow.md`「403 を記録する前の判定順序」）、**全件 `EGRESS_BLOCKED` 形式で未復旧**。08-10・08-17 の結果と完全に同じで、`daily-sources.md` の取得方法欄は変更しない。
  ⚠️ **新規ゲートウェイ拒否2件（Cloudflare 一次）**: `blog.cloudflare.com` と `developers.cloudflare.com` がいずれも WebFetch で `EGRESS_BLOCKED`。**8/6 公開の Kitesurf（本日のハイライト1）の一次確認経路がここで塞がっている**ため、CPU / メモリ比・所要時間・非対応機能・beta の課金条件はすべて二次一致で採った。ソース未登録の問題は B-043 として起票した。次回の許可ドメイン追加要請に含める。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `github.com`（copilot-cli / codex の releases・個別タグとも） / `platform.claude.com` / `support.claude.com` / `github.blog` / `developers.openai.com` / `community.openai.com`(RSS) / `cursor.com`(RSS) / `forum.cursor.com`(RSS) / `blog.modelcontextprotocol.io`(RSS) / `ai.google.dev` / `developer.apple.com` / `devblogs.microsoft.com` / `huggingface.co`(API) / `registry.npmjs.org`(curl)

- 主要ソース一括 WebFetch 403（Anthropic news / OpenAI / Google / Cursor / Devin 等）: 403（初出 2026-04-14 / 最終確認 2026-07-31）※ **本行に含めていた `openai.com` / `help.openai.com` は 2026-07-31 にゲートウェイ拒否と再判定済み**（上のゲートウェイ拒否行を参照。`www.anthropic.com` はオリジン 403 のまま）→ 回避策: WebSearch プライマリ運用（daily-sources.md は 2026-04-14 に更新済み）。例外: `code.claude.com/docs/en/changelog`・`github.com/*/releases`（Copilot/Codex CLI、2026-07-07 疎通確認）・`platform.claude.com`（Fable 5 ドキュメント・release-notes、2026-07-27 疎通再確認）・`raw.githubusercontent.com`（2026-07-27 疎通確認）は WebFetch 成功。help.openai.com（ChatGPT/Sora release notes）は 403 継続を 2026-07-08 に再確認
- `developers.openai.com` 配下（codex/changelog・changelog）: 403 再発（初出 2026-07-15［codex/changelog］→ 2026-07-18 に changelog へ拡大 / 最終確認 2026-07-31）→ **2026-07-31 に実体はゲートウェイ拒否と再判定**（上のゲートウェイ拒否行へ移動。サイト側の復旧待ちでは解消しない）→ 回避策: Codex CLI 情報は `github.com/openai/codex/releases`（WebFetch 安定）で完全代替可、OpenAI news/API 発表は WebSearch フォールバックで代替可・いずれも情報欠落なし
- **ゲートウェイ拒否（CONNECT 403・実行環境のネットワーク許可リスト外）**: `cursor.com` / `forum.cursor.com` / `www.testingcatalog.com` / `simonwillison.net` / `community.openai.com`（初出 2026-07-27 / 最終確認 2026-07-28）＋ **`huggingface.co` / `www.kimi.com` / `docs.devin.ai` / `devin.ai` / `www.tomshardware.com`（初出 2026-07-28）** ＋ **`github.blog` / `workspaceupdates.googleblog.com` / `techcrunch.com` / `releasebot.io` / `modelcontextprotocol.io`（初出 2026-07-29。ただし `blog.modelcontextprotocol.io` は 200 で到達可）** ＋ **`claude.com` / `support.claude.com` / `aws.amazon.com`（初出 2026-07-30。`support.claude.com` は 04-02 以降オリジン 403 と誤分類していた分の再判定。`platform.claude.com` は引き続き 200）** ＋ **`openai.com` / `help.openai.com` / `developers.openai.com` / `x.ai`（初出 2026-07-31。いずれも 04-14〜07-15 以降「403」として下記の各行に記録してきた分の再判定＝誤分類の訂正。これで登録済み OpenAI 系5ソースが全て到達不可と確定 → B-018）** ＋ 二次ソース `9to5mac.com` / `www.unite.ai` / `windowsreport.com`（初出 2026-07-31）＋ **`ai.google.dev` / `digital-strategy.ec.europa.eu` / `artificialintelligenceact.eu` / `www.deepseek.com` / `api-docs.deepseek.com` / `x.com`（初出 2026-08-02。規制の一次告知と条文、Gemini API changelog、DeepSeek 公式の3系統が新たに到達不可と判明。`huggingface.co` の到達不可と重なり、DeepSeek-V4-Flash-0731 の重み公開有無を一次で確定できなかった → B-020）** ＋ **`learn.chatgpt.com` / `thinkingmachines.ai` / `cognition.com` / `devblogs.microsoft.com` / `blog.google` / `gemini.google` / `docs.cloud.google.com` / `the-decoder.com`（初出 2026-08-03。`blog.google` は `daily-sources.md`「Google The Keyword」の登録一次 URL、`learn.chatgpt.com` は ChatGPT / Codex 統合 changelog → B-022）** ＋ **`obsidian.md` / `support.google.com` / `deepmind.google` / `platform.openai.com`（初出 2026-08-03・同日の追加実測。4件とも `daily-sources.md` の登録ソースであり、うち3件は本日まで台帳に無かった。`obsidian.md` は B-012 で 2026-07-26 に curl 200 を確認して追加した Obsidian Changelog の一次、`support.google.com` は Gemini App Release Notes と Workspace Admin Release Calendar の2ソースが同居するホスト、`deepmind.google` は Google DeepMind Blog の一次）** ＋ **`www.aisi.gov.uk` / `www.axios.com` / `www.cnn.com`（初出 2026-08-06。`www.aisi.gov.uk` は英国 AI Security Institute のインシデント報告の一次で、同日ハイライト1の出典そのもの。`www.anthropic.com`［オリジン403］と `x.com`［ゲートウェイ拒否］も読めないため、Anthropic 自身の声明まで二次経由になった → B-013）** ＋ `releasebot.io`（07-29 判定分を 08-02 に再実測し変化なし）（最終確認 2026-08-06・08-06 に `www.testingcatalog.com`・`simonwillison.net`・`obsidian.md`・`x.ai`・`docs.devin.ai` を curl で再実測し全て exit 56 のまま未復旧。08-04 に復旧した8ホストは 08-06 も本文取得に成功）（旧記録: 08-05 に `www.testingcatalog.com`・`simonwillison.net`・`obsidian.md`・`blog.google`・`x.ai`・`docs.devin.ai`・`learn.chatgpt.com` の7ホストを curl で再実測し、全て exit 56 のまま未復旧。08-04 に復旧した8ホスト［`cursor.com`・`forum.cursor.com`・`claude.com`・`support.claude.com`・`community.openai.com`・`github.blog`・`aws.amazon.com`・`devblogs.microsoft.com`］は 08-05 も本文取得に成功しており、復旧は定着している）
  → **復旧8ホストは 2026-08-08 も本文取得に成功**（`cursor.com/changelog/rss.xml`・`forum.cursor.com/c/announcements/11.rss`・`claude.com/blog/*`・`support.claude.com`・`community.openai.com/c/announcements/6.rss`・`github.blog/changelog/label/copilot/` を実測。復旧は5日連続で定着している）
  → **`cursor.com` / `forum.cursor.com` / `claude.com` / `support.claude.com` / `community.openai.com` / `github.blog` / `aws.amazon.com` / `devblogs.microsoft.com` の8ホストが復旧（2026-08-04）**: いずれも `curl` 200。**これはスケジュールタスク側の環境での実測であり、08-03 の追記が「次回実行時に確認する」としていた宿題の回答にあたる**（08-03 の復旧は許可ドメイン追加直後の別セッションでの実測だった）。同セッションで Cursor changelog・Cursor Announcements RSS（カテゴリID 11）・Claude Release Notes・`community.openai.com/c/announcements/6.rss`・`github.blog/changelog/label/copilot/` の5ソースから本文取得に成功している。取得方法欄の実態合わせは B-023 として起票した。⚠️ **未復旧**: `www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `blog.google` / `workspaceupdates.googleblog.com` / `docs.cloud.google.com` / `deepmind.google` / `docs.devin.ai` / `x.ai` / `learn.chatgpt.com` / `techcrunch.com` / `thinkingmachines.ai` / `releasebot.io` はゲートウェイ拒否のまま。`help.openai.com` / `alignment.anthropic.com` は `curl` で HTTP 403 が返るためオリジン403に再分類する
  → **2026-08-17（月曜・週次復旧チェック）: 1件も復旧していない（2週連続）。あわせて新規4ホストを記録した**（最終確認 2026-08-17）。復旧チェック対象8ホスト（`www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `blog.google` / `workspaceupdates.googleblog.com` / `x.ai` / `docs.devin.ai` / `learn.chatgpt.com`）を **WebFetch から**試行し（`curl` から始めない＝`fetch-flow.md`「403 を記録する前の判定順序」）、**全件 `EGRESS_BLOCKED` 形式で未復旧**。08-10 の結果と完全に同じで、`daily-sources.md` の取得方法欄は変更しない。
  ⚠️ **新規ゲートウェイ拒否3件（Meta 一次）**: `research.meta.ai` / `dev.meta.ai` / `ai.meta.com` がいずれも WebFetch で `EGRESS_BLOCKED`、`curl` も **exit 56 / `CONNECT tunnel failed, response 403`**（台帳に無い新規ホストのため B-027 の条件どおり `curl` で切り分けた）。**8/5 公開の Muse Code（ターミナル型コーディングエージェント・本日のハイライト1）を11セッション検出できなかった件の一次確認経路がここで塞がっている**。仕様・価格はすべて二次一致で採った。ソース未登録の問題は B-037 として起票した。
  ⚠️ **新規オリジン403 1件**: `www-cdn.anthropic.com` は `curl` が **HTTP 403**（exit 56 ではない）。`www.anthropic.com` と同じ類型で、**許可リスト追加では解決しない**。同ホストは Risk Report の PDF 実体が置かれている場所であり、`www.anthropic.com/aug-2026-risk-report`（同じく HTTP 403）と合わせて**本日のハイライト2は一次未到達のまま二次一致で書いた**。
  ⚠️ 二次ソースの到達不可も広範だった。本日 Muse Code / Risk Report の裏取りで `devops.com` / `techcrunch.com` / `www.eweek.com` / `codersera.com` / `aicybr.com` / `finance.biggo.com` / `www.digitalapplied.com` / `www.verdent.ai` / `www.layer3labs.io` / `www.techtimes.com` / `www.unite.ai` / `venturebeat.com` / `www.codex-docs.com` が WebFetch で `EGRESS_BLOCKED`。**個別行は立てない**（既存の二次ソース拒否行と同型で、`www.unite.ai` は 07-31 / `techcrunch.com` は 07-29 に記録済み）。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `raw.githubusercontent.com` / `github.com` / `platform.claude.com` / `support.claude.com` / `claude.com` / `github.blog` / `ai.google.dev` / `developers.openai.com` / `community.openai.com` / `cursor.com` / `forum.cursor.com` / `blog.modelcontextprotocol.io` / `developer.apple.com` / `huggingface.co` / `registry.npmjs.org`。**`cursor.com` の WebFetch 503 は 08-12 以降6日連続で再現していない**
  → **2026-08-18 新規: `api.github.com` をオリジン403、`status.anthropic.com` をゲートウェイ拒否として記録**（最終確認 2026-08-18）。
  ⚠️ **`api.github.com`（オリジン403）**: DeepSeek Harness の star / fork 数を一次で確定するため `api.github.com/repos/deepseek-ai/deepseek-harness` を叩いたところ、**`curl` も WebFetch も HTTP 403**（`EGRESS_BLOCKED` ではなく `The server returned HTTP 403 Forbidden.`）だった。`api.github.com/search/repositories` も空応答。**同一セッションで `github.com/deepseek-ai/deepseek-harness` と `/releases` の HTML は WebFetch で本文取得に成功しており、`github.com` は「WebFetch 安定」の分類のまま変更しない**（`fetch-flow.md`「403 を記録する前の判定順序」の警告どおり、API ホストの 403 を HTML ホストの可否に波及させない）。実害は限定的で、README・releases・`registry.npmjs.org` の3経路で仕様と版は一次確定できた。**star 数「4日で 135,042」だけが二次一致に留まった**ためダイジェスト本文にその旨を明記した。認証なしの REST API は許可リスト追加では解決しない可能性が高い（レート制限による 403 と区別できていない）。
  ⚠️ **`status.anthropic.com`（ゲートウェイ拒否）**: 8/16 の Claude 認証障害を一次で確定するため `status.anthropic.com/history` を WebFetch したが `{"error_type":"EGRESS_BLOCKED","domain":"status.anthropic.com"}`。台帳に無い新規ホストだが、**`www.anthropic.com`（オリジン403）とは別ホストであり分類も別**である。障害の発生時刻・影響範囲・解決時刻という**一次でしか確定しない種類の情報**が読めないため、36分という継続時間と 21:58〜22:34 UTC という時刻は二次一致で採った。次回の許可ドメイン追加要請に含める。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `raw.githubusercontent.com` / `github.com` / `platform.claude.com` / `support.claude.com` / `claude.com` / `github.blog` / `ai.google.dev` / `developers.openai.com` / `community.openai.com` / `cursor.com` / `forum.cursor.com` / `blog.modelcontextprotocol.io` / `developer.apple.com` / `huggingface.co` / `registry.npmjs.org`。**`cursor.com` の WebFetch 503 は 08-12 以降7日連続で再現していない**。⚠️ 本日は火曜のため週次復旧チェックは実施していない（直近 08-17・次回 08-24）。ゲートウェイ拒否ホストへの網羅的な再試行も行っていないため、他ホストの最終確認日は据え置く
  → **2026-08-19: `status.anthropic.com` をオリジン403へ再分類（前日の分類を訂正）。`grok.com` をゲートウェイ拒否として新規記録**（最終確認 2026-08-19）。
  ⚠️ **`status.anthropic.com` はゲートウェイ拒否ではなくオリジン403だった**: 本日 `curl -sS -o /dev/null -w "%{http_code}" --max-time 25 https://status.anthropic.com/history` が **HTTP 403**（exit 56 ではない）を返した。**08-18 に WebFetch の `EGRESS_BLOCKED` だけを根拠として「ゲートウェイ拒否」と記録し、許可ドメイン追加の要請リストに入れたのは誤りである**。`www.anthropic.com` と同じ類型であり、**許可リスト追加では解決しない**ので要請リストから外す（`.last-check-state.md` の要 kit 対応欄も本日修正した）。障害の発生時刻・影響範囲という一次でしか確定しない情報が読めない状態そのものは変わらない。判定手順の話は B-027 に追記した。
  ⚠️ **`grok.com`（ゲートウェイ拒否・新規）**: xAI の一次候補として `grok.com/release-notes` を WebFetch したところ `{"error_type":"EGRESS_BLOCKED","domain":"grok.com"}`、`curl` も **exit 56 / `CONNECT tunnel failed, response 403`**（台帳に無い新規ホストのため B-027 の条件どおり `curl` で切り分けた）。これで **xAI の一次は `x.ai` / `docs.x.ai` / `grok.com` の3ホストすべてが到達不可**になった。次回の許可ドメイン追加要請に含める。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `raw.githubusercontent.com` / `github.com` / `platform.claude.com` / `support.claude.com` / `claude.com` / `github.blog` / `ai.google.dev` / `developers.openai.com` / `community.openai.com` / `cursor.com` / `forum.cursor.com` / `blog.modelcontextprotocol.io` / `developer.apple.com` / `huggingface.co` / `registry.npmjs.org`。**`cursor.com` の WebFetch 503 は 08-12 以降8日連続で再現していない**。⚠️ 本日は水曜のため週次復旧チェックは実施していない（直近 08-17・次回 08-24）。ゲートウェイ拒否ホストへの網羅的な再試行も行っていないため、他ホストの最終確認日は据え置く
  → **2026-08-20 新規: 二次ソース5ホストをゲートウェイ拒否として記録**（最終確認 2026-08-20）。`dataconomy.com` / `www.ainewsblitz.com` / `www.neowin.net` / `www.kucoin.com` / `www.trendingtopics.eu` がいずれも WebFetch で `EGRESS_BLOCKED`、`curl` も **exit 56 / `CONNECT tunnel failed, response 403`**（台帳に無い新規ホストのため B-027 の条件どおり `curl` で切り分けた）。**本日のハイライト1・2の裏取り経路がまとめて塞がった形である**——① Claude Code 週次上限50%増の 8/31 延長は一次が `x.com`（ゲートウェイ拒否・初出 2026-08-02）の公式アカウント投稿で、その内容を確認できる二次のうち `www.kucoin.com` / `www.ainewsblitz.com` / `www.trendingtopics.eu` が到達不可。文面と期限は WebSearch のスニペット一致で採り、投稿時刻は投稿 ID からの算出値（2026-08-18 19:35 UTC）としてダイジェストにその旨を明記した。② ChatGPT Ads の欧州31市場展開は一次 `openai.com/index/chatgpt-ads-expands-across-europe/` が **HTTP 403（オリジン403・既存分類どおり）**で、`dataconomy.com` / `www.neowin.net` も到達不可。開始日 8/24・対象プラン（Free / Go のみ）・広告主のデータアクセス範囲は Reuters / Adweek / techxplore 系のスニペット一致で採った。⚠️ 本日は木曜のため週次復旧チェックは実施していない（直近 08-17・次回 08-24）。ゲートウェイ拒否ホストへの網羅的な再試行も行っていないため、他ホストの最終確認日は据え置く。
  ⚠️ **`github.com` の releases は到達できても本文が取れないことがある（08-20 判明）**: Copilot CLI の pre-release 3版（v1.0.81-2 / -3 / -4）は `/releases` 一覧・個別タグページ・`raw.githubusercontent.com` の `changelog.md` のいずれからも変更内容を取得できなかった。**これは取得障害ではなく GitHub 側のレンダリング / 未記載の問題**なので本セクションの分類（ゲートウェイ拒否 / オリジン403）には当たらない。代替経路の規定は B-039 として起票した。
  本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `raw.githubusercontent.com` / `github.com` / `platform.claude.com` / `support.claude.com` / `claude.com` / `github.blog` / `ai.google.dev` / `developers.openai.com` / `community.openai.com` / `cursor.com` / `forum.cursor.com` / `blog.modelcontextprotocol.io` / `developer.apple.com` / `huggingface.co` / `registry.npmjs.org`。**`cursor.com` の WebFetch 503 は 08-12 以降9日連続で再現していない**
  → **2026-08-16: 新規の取得障害なし。`learn.chatgpt.com` と DeepSeek 公式2ホストは拒否継続**（最終確認 2026-08-16）。ChatGPT & Codex changelog の一次確認のため `learn.chatgpt.com/docs/changelog` を WebFetch したが `{"error_type":"EGRESS_BLOCKED","domain":"learn.chatgpt.com"}` が返った。**台帳に既存分類（ゲートウェイ拒否・初出 2026-08-03）があるホストなので `curl` による切り分けは行っていない**（B-027 の 08-10 追記で絞った条件どおり）。Computer History・Linux デスクトップアプリ preview・Record & Replay の地域拡大はいずれも WebSearch 経由で検出しており、**`daily-sources.md` が同項に書いている「許可リストを待たず毎日 WebSearch で確認すること」が本日も機能した**。DeepSeek の料金改定を一次で裏取りするため `api-docs.deepseek.com/quick_start/pricing` / `www.deepseek.com` / `platform.deepseek.com` の3 URL を `curl` で実測したところ、**3件とも exit 56 / `CONNECT tunnel failed, response 403`**（前2者は初出 2026-08-02 の既存分類どおり、`platform.deepseek.com` は本日が初実測）。⚠️ **料金という不可逆な期限を持つ情報が二次一致でしか採れない状態**であり、ダイジェスト本文にその旨を明記した（ソース未登録の問題は B-036 として起票）。⚠️ 本日は土曜のため週次復旧チェックは実施していない（直近 08-10・次回 08-17）。ゲートウェイ拒否ホストへの網羅的な再試行も行っていないため、他ホストの最終確認日は据え置く。本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `raw.githubusercontent.com` / `github.com` / `platform.claude.com` / `support.claude.com` / `claude.com` / `github.blog` / `ai.google.dev` / `developers.openai.com` / `community.openai.com` / `cursor.com` / `forum.cursor.com` / `blog.modelcontextprotocol.io` / `developer.apple.com` / `huggingface.co` / `registry.npmjs.org`。**`cursor.com` の WebFetch 503 は 08-12 以降5日連続で再現していない**
  → **2026-08-15: 新規の取得障害なし。`docs.devin.ai` は拒否継続**（最終確認 2026-08-15）。Devin の 8/12 Side Chats を一次で確認するため `docs.devin.ai/release-notes/overview` を WebFetch したが `{"error_type":"EGRESS_BLOCKED","domain":"docs.devin.ai"}` が返った。**台帳に既存分類（ゲートウェイ拒否・初出 2026-07-28）があるホストなので `curl` による切り分けは行っていない**（B-027 の 08-10 追記で絞った条件どおり）。Side Chats は二次情報のみで記載し、ダイジェスト本文に一次未確認である旨と3日遅れの検出である旨を明記した。⚠️ 本日は土曜のため週次復旧チェックは実施していない（直近 08-10・次回 08-17）。ゲートウェイ拒否ホストへの網羅的な再試行も行っていないため、他ホストの最終確認日は据え置く。本日 WebFetch / API で本文取得に成功したホスト: `code.claude.com` / `raw.githubusercontent.com` / `github.com` / `platform.claude.com` / `support.claude.com` / `claude.com` / `github.blog` / `ai.google.dev` / `developers.openai.com` / `community.openai.com` / `cursor.com` / `forum.cursor.com` / `blog.modelcontextprotocol.io` / `developer.apple.com` / `huggingface.co` / `registry.npmjs.org`。**`cursor.com` の WebFetch 503 は 08-12 以降4日連続で再現していない**
  → **2026-08-14 新規: 二次ソース2ホストをゲートウェイ拒否として記録**（最終確認 2026-08-14）。`www.globenewswire.com` と `www.cerebras.ai` がいずれも WebFetch で `EGRESS_BLOCKED`、`curl` も **exit 56 / `CONNECT tunnel failed, response 403`**（台帳に無い新規ホストのため B-027 の条件どおり `curl` で切り分けた）。**OpenAI の Ultrafast モード（本日の OpenAI 節）で、課金レートを裏取りする経路が塞がっている**——一次 `openai.com/index/previewing-ultrafast/` は WebFetch が `The server returned HTTP 403 Forbidden.`（オリジン403・既存分類どおり）で、Cerebras 側のプレスリリースと技術ブログがこの2ホストにある。速度値（最大 14 倍・750 tokens/sec・GDP-Val で 5.6 倍）は WebSearch のスニペット一致で採れたが、**Ultrafast 階層の単価は本日時点で未確定のまま**であり、ダイジェスト本文にその旨を明記した。⚠️ 本日は木曜のため週次復旧チェックは実施していない（直近 08-10・次回 08-17）。ゲートウェイ拒否ホストへの網羅的な再試行も行っていないため、他ホストの最終確認日は据え置く。復旧8ホストのうち本日取得したもの（`claude.com/blog`・`support.claude.com`・`community.openai.com`・`github.blog`・`forum.cursor.com`・`cursor.com`）はすべて本文取得に成功し、**`cursor.com` の WebFetch 503 も再現しなかった**（08-12 以降3日連続で解消）。`ai.google.dev` も 200 で本文取得に成功している（08-03 の復旧が定着・ソース未登録の問題は B-034 として起票）
  → **2026-08-13: 新規の取得障害なし。`docs.x.ai` は拒否継続**（最終確認 2026-08-13）。Grok 4.6 の一次確認のため `docs.x.ai/developers/grok-4-6` を WebFetch したが `EGRESS_BLOCKED`（台帳に既存分類のあるホストのため `curl` は省略＝B-027 の条件に該当）。ただし**本日は xAI の到達不可が実害にならなかった**——Cursor 公式フォーラム（`forum.cursor.com/c/announcements/11.rss`・投稿者は Cursor スタッフ）が Grok 4.6 の公開を一次で告知し、`cursor.com/docs/models/grok-4-6` が価格（$2 / $0.50 / $6、Fast は $4 / $1 / $12）と effort 4段（`xhigh` / `high` / `medium` / `low`）を持っていたため、**xAI 側に到達せずに仕様を確定できた**。復旧8ホストは本日も本文取得に成功（`cursor.com` / `forum.cursor.com` / `claude.com` / `support.claude.com` / `community.openai.com` / `github.blog`）で、復旧は10日連続で定着している。⚠️ 本日は木曜のため週次復旧チェックは実施していない（直近 08-10・次回 08-17）。ゲートウェイ拒否ホストへの網羅的な再試行も行っていないため、`docs.x.ai` 以外の最終確認日は 08-10 のまま据え置く。
  ⚠️ **`developers.openai.com/changelog` の WebFetch 503 は取得障害ではなかった**: `curl` で 301 恒久リダイレクト（→ `developers.openai.com/api/docs/changelog`）と判明した。`fetch-flow.md`「恒久リダイレクト（301 / 308）を検出したときの扱い」に従い本セクションには記録せず、ソース定義の差し替えを B-033 として起票した。**転送先は同一ホストで WebFetch 200** なので到達性の問題も無い（URL の陳腐化と到達性を1行に混ぜない）
  → **2026-08-12: `cursor.com` の WebFetch 503 は解消（復旧 2026-08-12）**。`cursor.com/changelog/rss.xml` を WebFetch し **200 で本文取得に成功**（08-10・08-11 と2日連続で出ていた 503 が再現しなかった）。同一セッションの `curl` も 200 で 131,910 bytes / item 50件と3日連続で一致。**503 は固定ではなく間欠だったと確定**した（B-029 に追記）。本日は水曜のため週次復旧チェックは実施していない（直近 08-10・次回 08-17）。ゲートウェイ拒否ホストへの新規試行も行っていないため、それらの最終確認日は 08-10 のまま据え置く（最終確認 2026-08-12）
  → **2026-08-11: 既知の二次ソース2件が拒否のまま**（最終確認 2026-08-11）。`the-decoder.com`（初出 08-03）と `www.unite.ai`（初出 07-31）をいずれも WebFetch し `EGRESS_BLOCKED`。**本日のハイライト1（GPT-5.6-Cyber / Daybreak Blue・Red）の詳細を二次ソース本文で裏取りする経路が塞がっており**、応答率95%・CVE-2026-15903・Preparedness Framework の High 判定はいずれも公式フォーラム告知と WebSearch のスニペットの一致で採っている（一次 `openai.com/index/*` はオリジン403）。⚠️ 本日は火曜のため週次復旧チェックは実施していない（直近 08-10・次回 08-17）。**`cursor.com` の WebFetch 503 / `curl` 200 も 2日連続で再現**し、RSS のバイト数まで 08-10 と一致した（B-029 に追記）
  → **2026-08-10（月曜・週次復旧チェック）: 1件も復旧していない**。`www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `blog.google` / `workspaceupdates.googleblog.com` / `x.ai` / `docs.devin.ai` / `learn.chatgpt.com` の8ホストを WebFetch し、全件 `EGRESS_BLOCKED` 形式で未復旧のまま（最終確認 2026-08-10）。復旧8ホストのうち本日取得したもの（`claude.com/blog`・`support.claude.com`・`community.openai.com/c/announcements/6.rss`・`github.blog/changelog/label/copilot/`・`forum.cursor.com/c/announcements/11.rss`）はすべて本文取得に成功しており、復旧は7日連続で定着している。
  ⚠️ **`cursor.com` だけは形が違う**: `cursor.com/changelog` と `cursor.com/changelog/rss.xml` は **WebFetch が HTTP 503 を返す**一方、`curl` は**両 URL とも 200**で RSS の item 50件を取得できた。ゲートウェイ拒否でもオリジン403でもなく、WebFetch 経路に固有の 5xx である。ソース側は生きているので取得方法欄は変更せず、`curl` 併用の手順を B-029 として起票した。
  ⚠️ **`www.anthropic.com` の分類は据え置き**: WebFetch は `EGRESS_BLOCKED` を返したが `curl` は HTTP 403（exit 56 ではない）。オリジン403のまま維持する。`EGRESS_BLOCKED` を無条件にゲートウェイ拒否と読むと誤分類になる実例であり、B-027 に反例として追記した
  → **2026-08-10 新規: 二次ソース4ホストをゲートウェイ拒否として記録**。`explainx.ai` / `releases.sh` / `dig.watch` / `cybersecuritynews.com` がいずれも WebFetch で `EGRESS_BLOCKED`。**Fable 5 の生物学セーフガード更新（本日のハイライト1）の詳細な数値を二次ソース本文で裏取りする経路が塞がっており**、製品面別の削減率（Claude.ai 67% / Cowork 55% / Claude Code 17% / Platform 7%）は WebSearch のスニペットの一致でしか採れていない。一次 `www.anthropic.com` がオリジン403のままであることと重なった形である（最終確認 2026-08-10）
  → **2026-08-09 現在も変化なし**: `www.testingcatalog.com` と `simonwillison.net` を WebFetch し、2件とも `EGRESS_BLOCKED` 形式のエラーで未復旧のまま（`curl` は不要と判断。B-027 の条件に該当）。復旧8ホストのうち本日取得したもの（`claude.com/blog`・`support.claude.com`・`community.openai.com/c/announcements/6.rss`・`github.blog/changelog/label/copilot/`・`cursor.com/changelog/rss.xml`・`forum.cursor.com/c/announcements/11.rss`）はすべて本文取得に成功しており、復旧は6日連続で定着している（最終確認 2026-08-09）
  → **2026-08-08 新規: `openrouter.ai` をゲートウェイ拒否として記録**（WebFetch が `EGRESS_BLOCKED` を返した）。**Grok 4.6 のモデル ID・価格・コンテキスト長を第三者集約サイトで裏取りする経路が塞がっている**。`x.ai` / `docs.x.ai` が拒否のままなので、xAI は一次・第三者集約の双方に到達できない状態になった。同日の再実測では `www.testingcatalog.com` / `simonwillison.net` / `x.ai` / `docs.x.ai` も拒否のまま未復旧（最終確認 2026-08-08）。⚠️ **本日から WebFetch のエラー文面でゲートウェイ拒否とオリジン403を区別できる**（前者は `EGRESS_BLOCKED` ＋ ホスト名、後者は `The server returned HTTP 403 Forbidden.`）。判定手順への反映は B-027 として起票した
  → ⚠️ **2026-08-07: 上記13件の許可ドメイン追加は効果がなかったと確定した。** 設定変更後に**新規起動した**スケジュールタスクセッションで13ホストすべてを判定し、全件 `curl` exit 56 / WebFetch 403 / `recentRelayFailures` に policy denial として記録。08-06 の「変更前セッションだから反映されない」という留保は本セッションには掛からないため、これは確定的な負の結果である。**許可ドメインの保存先環境とスケジュールタスクの実行環境が同一かの確認が要る**（詳細と要対応事項は B-013 の 08-07 追記）
  → ~~**2026-08-07 新規: `developers.openai.com/codex/changelog` が `learn.chatgpt.com/docs/changelog` へ 308 恒久リダイレクト**~~ → **取得障害からは解消扱い（2026-08-07）**: 恒久リダイレクトは取得障害ではなく**ソース定義の陳腐化**であり、本セクションに書くものではない（`fetch-flow.md`「恒久リダイレクト（301 / 308）を検出したときの扱い」を同日新設）。以後は `daily-sources.md`「ChatGPT & Codex Changelog」項で追う。**行は削除しないが、復旧チェックの対象にはしない**（サイト側が復旧しても解消しないため）。転送先ホスト `learn.chatgpt.com` のゲートウェイ拒否は上のブロックに記載済みで、そちらが到達性の記録である（URL の陳腐化と到達性を混ぜない）
  → **2026-08-06 に許可ドメイン12件を追加（効果は未検証）**: kit が環境の Allowed domains に `obsidian.md` / `blog.google` / `deepmind.google` / `gemini.google` / `workspaceupdates.googleblog.com` / `support.google.com` / `docs.cloud.google.com` / `x.ai` / `docs.devin.ai` / `www.testingcatalog.com` / `simonwillison.net` / `learn.chatgpt.com` / `techcrunch.com` を追加した。**設定変更は新規セッションにのみ反映されるため、変更前に開始した 08-06 のセッションからは12ホストすべて未到達のまま**（`curl` exit 56 / WebFetch も HTTP 403 / プロキシの `recentRelayFailures` に `gateway answered 403 to CONNECT` を記録）。**効果確認は次セッションの必須宿題**として `.last-check-state.md`「週次復旧チェック」冒頭に手順を記載した。到達可能になったソースは本文取得を確認したうえで `daily-sources.md` の取得方法欄を一次へ戻す（B-023 と同じ手順）。`learn.chatgpt.com` が通れば B-022 が実行可能になる。⚠️ **同日のダイジェスト生成セッションで2度目の確認を試み、再び全ホスト未到達だった**（`www.testingcatalog.com` / `simonwillison.net` / `learn.chatgpt.com` / `x.ai` を WebFetch 優先で叩き4件とも HTTP 403、`curl` は13ホスト全て exit 56、`recentRelayFailures` にも policy denial として記録）。当該セッションも設定変更前に開始していたため、**「許可リストが効いていない」ではなく「変更前セッションには反映されない」ことの再確認**にとどまる。判定は設定変更後に新規起動したセッションでのみ有効。⚠️ **同日新規判定の `www.aisi.gov.uk` / `www.axios.com` / `www.cnn.com` はこの13件に含まれていない**（追加が判明より前だったため）。次の許可リスト更新では `www.aisi.gov.uk` を優先する
  → **`huggingface.co` 復旧（2026-08-03）** / **`ai.google.dev` 復旧（2026-08-03）**: 環境のネットワークポリシーを `Trusted` から `Custom` に変更し許可ドメインを追加した結果、両ホストとも `curl` 200。**ゲートウェイ拒否は許可リスト追加で解消できることが実証された**（B-013 の主張の裏づけ）
  → **`openai.com` / `platform.openai.com` はオリジン403へ再分類（2026-08-03）**: 許可リスト追加後、`curl` の exit 56 は消えたがゲートウェイを抜けた先で HTTP 403 が返る。**`www.anthropic.com` と同じ類型**であり、許可リストでは解決しない。WebSearch プライマリ運用を継続する（B-018 の前提は変わらない）
  ⚠️ **復旧判定の適用範囲**: 上記は許可ドメインを追加した環境の**新規セッション**での実測である。設定変更前に開始したセッションは同日でも exit 56 のままで、実際に当日の別セッションで8ドメイン全てが拒否のまま観測された。**変更は新規セッションにのみ反映される**ため、週次復旧チェックで結果が食い違った場合はセッションの開始時刻と環境を先に確認すること。スケジュールタスク側での成功確認は次回実行時に行う
  → 回避策: WebSearch のみ。**サイト側の復旧待ちでは解消しない**（`curl` exit 56・プロキシの `recentRelayFailures` に policy denial として記録）。前4者は 2026-07-26 に B-012 でローカル curl 200 を根拠に追加したソースだが、クラウド定期実行からは到達不可。`community.openai.com` は 07-18 以降「403 継続」と記録してきたが、実体はオリジン 403 ではなくゲートウェイ拒否だったと 07-27 に判明。後半 5 ホストは 07-28 に curl で新規判定（`huggingface.co` はオープンウェイト系の実質的な一次ソースであり影響が大きい → B-015）。**要対応: 実行環境のネットワークポリシーへの許可リスト追加（kit 判断）**。詳細は B-013
- `www.anthropic.com/news`: オリジン 403（ゲートウェイは通過・HTTP 403 が返る）（初出 2026-04-02 / 最終確認 2026-08-10）→ 回避策: WebSearch。※ 2026-08-01 に記事個別 URL（`/news/investigating-incidents-cybersecurity-evals`）でも HTTP 403 を確認。一覧・記事とも読めないため検索語彙の網羅性が検出可否を決める（B-019）
- xAI/SpaceXAI Grok changelog / https://x.ai/*（build/changelog・news 配下）: 403（初出 2026-07-09 / 最終確認 2026-07-31）→ **2026-07-31 に実体はゲートウェイ拒否と再判定**（上のゲートウェイ拒否行へ移動）→ 回避策: WebSearch（daily-sources.md は既に「WebFetch→失敗時 WebSearch」運用のため取得方法欄の変更は不要）
- apple.com/newsroom: 403（初出 2026-06-09 / 最終確認 2026-06-09）→ 回避策: WebSearch

## アーカイブ（採用済み・見送り）

- 2026-12-24 kit 承認により B-102・B-103 をルールへ反映した（提案ごとに別のコミット。アーカイブ移動はそれぞれ同じコミット）
- B-103: Google DeepMind Blog の取得方法を RSS 一次に戻す — **採用済み（2026-12-24・kit 承認によりルールへ反映）**。`daily-sources.md`「Google DeepMind Blog / Google Research」に RSS URL `https://deepmind.google/blog/rss.xml` を加え、取得方法を `RSS → WebFetch → WebSearch` に改めた。`research.google/blog/rss` は休止中のまま残した。日付ごとの item 数でも新着を判定すること、載せる範囲、重なる話題の寄せ方を備考に補った。最上位は 12/24 の `.last-check-state.md` に記録済み
- B-102: Google Antigravity のブログ RSS をソースに追加する — **採用済み（2026-12-24・kit 承認によりルールへ反映）**。`daily-sources.md`「高優先」に「Google Antigravity（ブログ / Changelog）」を新設した。提案の内容に、頻度（毎日）・検索キーワード・フィードが要約のみであること・`Science` カテゴリの記事を載せないこと・採用後の読み直しを補い、Changelog の URL は転送先（`/docs/changelog/`）で書いた。kit の指示で Changelog も毎日読む
- 2026-12-21 QUALITY.md の新設と B-100・B-101 を kit の指示で採用した（このアーカイブ移動と同じコミット）。5リポ共通の品質基準はリポジトリ直下の `QUALITY.md` に置いた。B-100 と B-101 は `output-style.md` の出典の書き方へ反映した
- B-101: 二次情報のみの項目に「二次のみ」を明記する（Q5 規則化） — **採用済み（2026-12-21・kit 承認によりルールへ反映）**。`output-style.md` に「二次情報のみの明示」を新設した。一次 URL が無く二次メディアだけで書いた項目の末尾に「（二次のみ）」と書き、一次 URL を併記できる項目は対象外とし、本文未読なら「一次未読」を添える
- B-100: 出典 URL を見出しから組み立てない — **採用済み（2026-12-21・kit 承認によりルールへ反映）**。`output-style.md` に「出典 URL の取り方」を新設した。出典 URL は一覧やフィードが返した href からだけ取り、保存前に curl で 200 か恒久的な転送を確かめる。404 なら href を取り直し、取れなければ「URL 未確認」と添える。ゲートウェイ拒否や 403・429 は「確認できず」扱いにし、push は止めない
- 2026-12-13 提案中の18件を kit の指示で採用した（このアーカイブ移動と同じコミット）。移設先・新設の URL は同日 `curl` で 200 と本文を確かめた。**WebFetch での取得は次のセッションで確かめる。**「既知の取得障害」の該当行（`aistudio.google.com`・`docs.grok.com`・`blog.github.com`・`orca.dev` など）は、本文を取得できたセッションが `→ 復旧` を追記する。許可ドメインは Default 環境に追加した。01〜03 のスケジュールタスクは同じ Default 環境で動いている（12/12 の実行記録で確かめた）ので、次の実行から効く
- B-099: Dario Amodei の個人サイトの論考を Anthropic Blog / News 項の副 URL と検索キーワードに加え、`darioamodei.com` の許可ドメイン追加を要請する — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。Anthropic Blog / News 項に副 URL `https://darioamodei.com/` と検索語 `Dario Amodei essay <月> 2026` を足した。Essays の一覧を週1回読み、題名の集合で新着を見る。`darioamodei.com` は同日に許可ドメインへ追加した（`curl` 200）
- B-098: Claude Release Notes の URL を `https://claude.com/changelog` に改める（302 が恒久化したら確定） — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。Claude Release Notes 項の URL を `https://claude.com/changelog` に改め、旧 URL は「旧・302 転送」として残した。302 のままなので、月曜の復旧チェックで転送コードを測り、301 / 308 に変わったら旧 URL の行を消す
- B-097: Hugging Face の対象 org に `Amazon-FMR` を加える — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。Hugging Face 項の対象 org に `Amazon-FMR` を足した
- B-096: GitHub Copilot Changelog の URL を 301 の転送先 `https://blog.github.com/changelog/?label=copilot` に改め、転送先ホストの許可ドメイン追加を要請する — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。GitHub Copilot Changelog 項の URL を `https://blog.github.com/changelog/`（Copilot ラベルは `?label=copilot`）に改めた。`blog.github.com` は同日に許可ドメインへ追加した（`curl` 200）。RSS は全ラベルの直近10件だけなので補助にとどめた。最初のセッションで 12/2 以降を読み直す
- B-095: xAI / Grok Release Notes の URL を 301 の転送先 `https://docs.grok.com/developers/release-notes` に改め、転送先ホストの許可ドメイン追加を要請する — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。xAI / Grok Release Notes 項の URL を `https://docs.grok.com/developers/release-notes`（本文は `.md`）に改めた。`docs.grok.com` は同日に許可ドメインへ追加した（`curl` 200）。月ごとの `### ` 見出しの集合で差分を取る
- B-094: changelog の件数は、`[VSCode]` や `Remote Control:` などの接頭辞・領域ラベル付きの行も含めて数え、ドキュメントページに件数があればそれに合わせ、食い違うときは件数を書かない — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。`output-style.md` に「件数の数え方」を新設した。接頭辞・領域ラベルつきの行も数え、ドキュメントの件数に合わせ、食い違うときは件数を書かない
- B-093: ハイライトを選ぶ前に、直近7日の 05 日次と一次 URL・主な識別子で突合し、既報なら新事実だけをカテゴリに「◯/◯ 既報」と書いて置く — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。01〜03 の `output-style.md` と 05 の `daily-summary.md` の「ハイライトの選定基準」の後ろに「既報の突き合わせ」を足した。直近7日の 05 日次と一次 URL・識別子で見比べ、既報なら新しい点だけをカテゴリに「◯/◯ 既報」と書く
- B-092: OpenAI Alignment / Misalignment Reports の URL を 308 の転送先 `https://openai.com/safety-alignment/misalignment-reports/` に改める — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。OpenAI Alignment 項の URL を `https://openai.com/safety-alignment/misalignment-reports/` に改めた。あわせて DeepMind Blog の URL を `/blog/` に直し、Workspace Admin Release Calendar の備考に 301 の転送先（`knowledge.workspace.google.com/admin`。カレンダー自体の移設先は未特定）を書いた。`knowledge.workspace.google.com` は同日に許可ドメインへ追加した
- B-091: OpenAI Usage Policies の発効日を `daily-sources.md` の OpenAI Blog / News 項で追い、公表日と発効日の両方を注目スケジュールに載せる — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。OpenAI Blog / News 項に副 URL `https://openai.com/policies/usage-policies/` と検索語 `OpenAI usage policies update effective 2026`（週1回）を足し、公表を検出した日に発効日を注目スケジュールへ入れると明記した
- B-090: 注目スケジュールを毎日 OpenAI deprecations の「Upcoming deprecations」表から引き直し、前日の節を写すだけにしない — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。`output-style.md` に「注目スケジュールの引き直し」を新設した（向こう60日を毎日、OpenAI の2つの表・Claude の退役一覧・Copilot の廃止告知から引き直す）。OpenAI モデル退役一覧項の備考に、両方の表の停止日の値を前日と比べる手順を書いた
- B-089: Orca の要約 URL を `orca.dev/changelog` へ改め、許可ドメインの要請を `www.onorca.dev` から `orca.dev` に差し替える — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。Orca 項の要約 URL を `https://orca.dev/changelog` に改めた。`orca.dev` は同日に許可ドメインへ追加した（`curl` 200）
- B-088: Gemini API Changelog の URL を `aistudio.google.com/docs/changelog` へ差し替え、転送先ホストの許可ドメイン追加を要請する — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。Gemini API Changelog 項の URL を `https://aistudio.google.com/docs/changelog`・`/docs/pricing`・`/docs/deprecations` に改めた。`aistudio.google.com` は同日に許可ドメインへ追加した（`curl` で3ページとも 200 / `text/markdown`）。最初のセッションで 11/4 以降の全エントリを読み直す
- B-087: Privacy Center 記事の更新日を HTML の `dateModified` で取り、本文の段落数とハッシュを `.last-check-state.md` に残す — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。Privacy Center 項の備考に、更新日を JSON-LD の `dateModified` で記録し、`<article>` の段落数・字数・sha256 を当日ブロックに残す手順を書いた
- B-086: Claude Platform release notes を `daily-sources.md` に登録し、RSS で日付ごとの項目数を前回と突き合わせる — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。最優先に「Claude Platform Release Notes」を新設した（RSS は `https://platform.claude.com/docs/en/release-notes/feed.xml`）。日付ごとの item 数を前回と突き合わせる
- B-078: ChatGPT の広告プロダクト（ChatGPT Ads / Sponsored Agents）を関心領域と検索語彙に明示し、`help.openai.com` の広告コレクションを副 URL として登録する — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。`interests/ai-tools.md` の ChatGPT 項に広告プロダクトとプラン別の広告の有無を足し、ChatGPT Release Notes 項に副 URL（`help.openai.com/en/collections/20001223`）と検索語2本を足した
- B-043: Cloudflare（`blog.cloudflare.com` / `developers.cloudflare.com`）を「エージェント実行基盤」の一次として `daily-sources.md` に追加する — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。高優先に「Cloudflare（エージェント実行基盤）」を新設した。ブログは RSS、製品 changelog は HTML で読む（changelog の RSS は約10MB あるので使わない）。週1回・AI エージェント基盤に限る
- B-037: Meta（`research.meta.ai` / `dev.meta.ai` / `ai.meta.com`）を `daily-sources.md` に登録する — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。高優先に「Meta AI / Muse」を新設した（`ai.meta.com/blog/`・`dev.meta.ai/resources/blog`・製品ページ2本・`dev.meta.ai/docs/muse-code`・HF の `meta-models`）。RSS が無いので一覧の href の集合差分で新着を見る。`research.meta.ai/blog/` はトップへ戻るので使わない。料金専用の URL は未特定
- B-036: DeepSeek を `daily-sources.md` に登録し、オープンウェイト系ベンダーの「料金ページ」を監視対象に加える — **採用済み（2026-12-13・kit の承認によりセッション内で反映）**。高優先に「DeepSeek」を新設し（料金・更新履歴・HF の `deepseek-ai`）、`fetch-flow.md` に「料金ページの差分判定」を足した。Moonshot / Z.ai / MiniMax は未登録のまま
- B-084: 週次復旧チェック（2026-10-19）で本文取得を確認した8ソースの取得方法欄を一次（WebFetch / RSS）へ戻す — **採用済み（2026-10-21・kit の承認によりセッション内で反映）**。10-19〜10-21 の3日続けて8ソースとも本文を取得できたのを確かめてから反映した。取得方法を変えたのは6項（Simon Willison は取得方法欄を新設、xAI・Devin・Gemini アプリ・Workspace Updates・The Keyword は一次へ）。TestingCatalog と Obsidian は欄がすでに一次だったので変えていない。xAI は URL を `docs.x.ai/developers/release-notes` 1本にし、オリジン403の `x.ai/news`・`x.ai/build/changelog` を外した。The Keyword の RSS URL は転送先 `blog.google/innovation-and-ai/technology/ai/rss/` に改めた
- 2026-10-20 台帳の棚卸しの続き（kit 承認）で処理した（このアーカイブ移動と同じコミット）
- B-038: 製品リポジトリ（GitHub）とパッケージレジストリ（npm / PyPI）を「エージェント製品の一次」として `daily-sources.md` に規定する — **見送り（2026-10-20・kit 判断）**。9/23 以降、新しい実例がない（約1か月）。npm の部分は B-035 で反映済み。再発したら起票し直す
- B-053: 利用枠・料金の変更告知を拾うため、ベンダー公式 SNS アカウントを `daily-sources.md` の検索軸として明示する — **見送り（2026-10-20・kit 判断）**。実例は 8/31 の1件のみで、9/1 以降の再確認がない。x.com の取得にも保証がない
- B-062: `main` の履歴が孤立コミットで置き換えられていた場合の復旧手順を `CLAUDE.md` に規定し、禁止事項に「履歴の置換」を明記する — **見送り（2026-10-20・kit 判断）**。9/7 以降、再発がない。CLAUDE.md の `--depth=1` の運用とも食い違う
- B-063: Codex CLI の版検出を releases ページの上位 N 件だけに頼らず、`github.com/openai/codex/tags` の併用として `daily-sources.md` に規定する — **見送り（2026-10-20・kit 判断）**。9/24 以降、Codex の tags を使えば防げた取りこぼしの実例がない
- B-064: B-061 の「成果物リポジトリからの一次確定」を Anthropic 以外のベンダーと著者個人のリポジトリまで広げ、README の探索を root 決め打ちにしない手順を `fetch-flow.md` に規定する — **見送り（2026-10-20・kit 判断）**。根拠は 9/9 の1例のみで、以後の実例がない
- B-069: 登録ツールに対する「他社モデルの供給停止・契約解除」を検出する検索軸を `daily-sources.md` に常設する — **見送り（2026-10-20・kit 判断）**。実例は 9/13 の1件のみで、以後の実例がない
- B-072: フロンティア各社の政策・ガバナンス文書の一次を「CEO 個人サイト」と「ベンダー別 AI ドメイン」まで広げ、`daily-sources.md` に検索軸として常設する — **見送り（2026-10-20・kit 判断）**。実例は1件のみで、9/15 以降の再確認がない
- B-085: `alignment.openai.com` の一覧は「First posted」列で差分を取り、OpenAI 退役一覧の最上位を `.last-check-state.md` に毎日残す — **採用済み（2026-10-20・kit の承認によりセッション内で反映）**。Alignment 項の備考に「表は観測日順なので First posted 列で新着を判定する」を追加し、旧記載の「最上位を記録（日付降順ページの差分判定）」を置き換えた。Deprecations 項の備考に最上位の告知を毎日1行残す規定を追加
- 2026-10-20 反証を経た再推奨（kit 承認）で6件を処理した（採用済み5・見送り1。このアーカイブ移動と同じコミット）
- B-024: 日付降順の changelog / release notes を WebFetch する際に「最新エントリの取りこぼし」を検出する手順を追加する — **採用済み（2026-10-20・kit の承認によりセッション内で反映）**。縮小して反映。daily-sources.md の参照切れ2か所を fetch-flow.md「日付降順ページの差分判定」へ付け替え、同節に「最上位が無ければ1回取り直す」「本文版は curl で項目数を数える」を追加（反証により「最低3件」の二重の問い・並び順の2通り判定・日付の欠け・多い日の規定は入れていない）
- B-029: WebFetch が 5xx を返したとき `curl` による直接取得をフォールバックに加える — **採用済み（2026-10-20・kit の承認によりセッション内で反映）**。最小限で反映。5xx は WebFetch を1回再試行し、なお失敗なら -L なしの curl で分類のみ。curl 本文の利用は RSS / Atom / JSON / .md.txt に限る
- B-044: 一次に到達できず二次スニペットで本文を書いた項目を「一次未読」として記録し、後日読み直す手順を `fetch-flow.md` に規定する — **見送り（2026-10-20・反証の結果）**。対象となる実例がほぼ無い（二次代用はすべて既知障害ホストで、週次復旧チェックが回収済み）。要点（一時的な失敗は翌日1回だけ読み直す）は B-029 の手順に1行で吸収。状態ファイルの止まった一次未読リストは削除
- B-060: `claude.com/blog` の取得プロンプトを「前回チェック日以降を全件」から「一覧の全 href とタイトルと日付を対にして全件」へ固定する — **採用済み（2026-10-20・kit の承認によりセッション内で反映）**。縮小して反映。fetch-flow.md に「特集枠つき一覧の読み方」節を新設（3一覧は位置・日付で絞らず全件列挙、href で進む、claude.dev は既知障害）。Claude Blog 項の URL を 308 の転送先 /resources/articles に差し替え
- B-079: Hugging Face の org スキャンの差分判定を「`createdAt` が前回チェック日以降か」から「前回記録したリポジトリ ID 集合との差分」へ変える — **採用済み（2026-10-20・kit の承認によりセッション内で反映）**。縮小して反映。HF の新規判定を ID 集合の差分にした（実運用の追認）。createdAt 順のみ・limit 10以上・あふれ時は limit を上げる・ID 集合は当日の記録だけに置く。lastModified 順と上位5件×2は誤検知のため入れていない
- B-080: モデル廃止・退役の告知は一覧ページの要約ではなく個別記事本文から型番を全件転記することを `fetch-flow.md` に規定する — **採用済み（2026-10-20・kit の承認によりセッション内で反映）**。1行に縮小して反映。github.blog の廃止告知と Gemini changelog の deprecation 項目は本文で項目数を数え、型番と移行先を件数つきで全件写す
- 2026-10-19 採用・追認（kit 承認）で 13 件をルールへ反映した（このアーカイブ移動と同じコミット）
- B-014: Claude Code Changelog のフォールバック URL を raw に変更 — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。Claude Code Changelog 項のフォールバック URL を raw.githubusercontent.com に差し替え
- B-033: `developers.openai.com/changelog` の 301 転送先へソース定義を差し替える — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。OpenAI Platform Changelog 項の一次 URL を 301 の転送先 /api/docs/changelog に差し替え、ChatGPT & Codex Changelog 項にモデル一覧 URL を追加（B-048 を統合）
- B-040: Anthropic Privacy Center（`privacy.claude.com`）をデータ保持・ZDR の一次として `daily-sources.md` に追加する — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。「Anthropic Privacy Center（データ保持 / ZDR）」項を週1〜2回で新設
- B-042: Windows Command Line ブログ（`devblogs.microsoft.com/commandline`）をターミナル常駐エージェントの一次として `daily-sources.md` に追加する — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。「Windows Command Line ブログ（Intelligent Terminal）」項を週1回で新設
- B-055: OpenAI の退役ページ（`developers.openai.com/api/docs/deprecations`）を `daily-sources.md` に登録する — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。「OpenAI モデル退役一覧（Deprecations）」項を毎日確認で新設
- B-057: Gemini API Changelog 項に料金ページ（`ai.google.dev/gemini-api/docs/pricing`）を副 URL として追加する — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。Gemini API Changelog 項に料金ページを副 URL として追加し、新モデル検出日だけ開く運用を明記
- B-058: OpenAI Blog / News 項の検索キーワードを1本から複数本に増やし、安全性・Preparedness 系の公表を検出軸に加える — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。OpenAI Blog / News 項の検索キーワードを4本に（前日の日付入り1本を含む。B-030 を統合）、Preparedness 系を注目点に追加
- B-059: `deploymentsafety.openai.com` を OpenAI の system card 一次として `daily-sources.md` に登録する — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。「OpenAI Deployment Safety Hub（system card）」項を新設（新モデル検出日だけ開く）
- B-065: OpenAI の料金ページ（`developers.openai.com/api/docs/pricing`）を OpenAI Platform Changelog 項の副 URL として `daily-sources.md` に追加する — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。OpenAI Platform Changelog 項に料金ページを副 URL として追加
- B-071: `www.anthropic.com` の「一覧に現れない最上位パス文書」を `daily-sources.md` に登録し、Risk Report を日付で追える形にする — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。Anthropic Blog / News 項に Risk Report（一覧外の定期文書）の月1回の WebSearch と PDF の読み方を追加
- B-074: GitHub Copilot CLI Releases 項の注目点に「安定版リリース本文に含まれる破壊的変更（CLI フラグの削除・JSON 出力形状の変更）」を明示する — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。GitHub Copilot CLI Releases 項に CLI の破壊的変更を別枠で全件拾う手順を追加
- B-075: `alignment.openai.com` を OpenAI のミスアライメント事案公表の一次として `daily-sources.md` に登録する — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。「OpenAI Alignment / Misalignment Reports」項を毎日確認で新設
- B-083: Gemini App Release Notes の登録 URL（`support.google.com/gemini/answer/13594961`）を、Gemini アプリのリリースノート本体を返す URL へ差し替える — **採用済み（2026-10-19・kit の承認によりセッション内で反映）**。Google Gemini App Release Notes 項の URL を gemini.google/release-notes/ に差し替え（取得方法欄は B-084 の範囲なので未変更）
- 2026-10-19 追認（kit 承認）で10件をルールへ反映した（このアーカイブ移動と同じコミット）
- B-035: Claude Code の版検出に npm dist-tags（`registry.npmjs.org`）を加える — **採用済み（2026-10-19・実運用の追認。kit の承認によりセッション内で反映）**。daily-sources.md の Claude Code Changelog 項に npm（registry.npmjs.org）の dist-tags 3種の毎日取得と、stable と latest のずれの注意を追加
- B-045: Claude Code Changelog 項の注目点に「管理設定（managed settings）・組織ポリシー系の追加変更」を明示する — **採用済み（2026-10-19・実運用の追認。kit の承認によりセッション内で反映）**。Claude Code Changelog 項の注目点に管理設定（managed-settings.json）と組織ポリシーを追加
- B-047: モデル退役ページ（`platform.claude.com/docs/en/about-claude/model-deprecations`）を `daily-sources.md` に登録する — **採用済み（2026-10-19・実運用の追認。kit の承認によりセッション内で反映）**。「Claude モデル退役一覧（Model deprecations）」項を新設（Not sooner than の扱い・60日前通知・Active 行の全件列挙。B-077 を統合）
- B-049: 「既知の取得障害」の分類（ゲートウェイ拒否 / オリジン403）を定期的に再実測する手順を `fetch-flow.md` に規定する — **採用済み（2026-10-19・実運用の追認。kit の承認によりセッション内で反映）**。fetch-flow.md「復旧チェック」に手順4（分類そのものを毎回測り直す）を追加
- B-052: GitHub Copilot Changelog 項の注目点に「weekly releases まとめエントリ」を明示し、IDE 側の変更経路として扱う — **採用済み（2026-10-19・実運用の追認。kit の承認によりセッション内で反映）**。GitHub Copilot Changelog 項の注目点と備考に weekly releases のまとめエントリを追加
- B-056: 「Claude モデルドキュメント」項の URL をモデル固有の紹介ページから、モデル非依存の一覧＋現行モデルの `whats-new` へ差し替える — **採用済み（2026-10-19・実運用の追認。kit の承認によりセッション内で反映）**。「Claude モデルドキュメント」項を models/overview＋現行モデルの whats-new へ差し替え
- B-067: `www.anthropic.com` の取得方法欄を WebSearch プライマリから WebFetch 一次へ戻し、台帳の分類を「ゲートウェイ拒否 → 復旧」に確定する — **採用済み（2026-10-19・実運用の追認。kit の承認によりセッション内で反映）**。Anthropic Blog / News 項の取得方法を WebFetch 一次へ戻し、備考を 9/11 の復帰に書き換え（③の状態ファイル側の要請リスト整理は行っていない）
- B-068: `www.anthropic.com/research` を `/news` とは別の一次一覧として `daily-sources.md` に登録する — **採用済み（2026-10-19・実運用の追認。kit の承認によりセッション内で反映）**。Anthropic Blog / News 項に /research を副 URL として登録し、注目点・備考を追加
- B-070: 2026-09-14 に復旧した5ホストの取得方法欄を一次（WebFetch / RSS）へ戻す — **採用済み（2026-10-19・実運用の追認。kit の承認によりセッション内で反映）**。①のみ反映: ChatGPT & Codex Changelog 項の取得方法を RSS 一次へ。②③（Workspace Updates・The Keyword）は B-084 で扱う
- B-082: 日付降順ページの差分判定を「日付が前回チェック日以降か」から「前回記録した最上位エントリより上にあるか」へ変える（B-079 の ID 集合差分を HF 以外へ広げる） — **採用済み（2026-10-19・実運用の追認。kit の承認によりセッション内で反映）**。fetch-flow.md に「日付降順ページの差分判定」節を新設し、Gemini API Changelog 項の問い方を「前回の最上位より上」に変更
- 2026-10-19 棚卸し（kit 承認）で 24 件をアーカイブした。各ブロックの全文は 6732c70 時点の「提案中」を参照
- B-013: 403 を「ゲートウェイ拒否」と「オリジン 403」に分類して記録する — **見送り（2026-10-19・棚卸し）**。2分類は fetch-flow.md「403 を記録する前の判定順序」に反映済み。週次復旧チェックから外す案は、10/19 に15ホストが復旧した実測と逆
- B-015: Hugging Face（`huggingface.co`）をオープンウェイト系の一次ソースとして `daily-sources.md` に追加する — **採用済み（2026-10-19 の棚卸しでアーカイブ）**。2026-08-27 に反映済み（daily-sources.md の HF 項）
- B-016: MCP 公式ブログ（`blog.modelcontextprotocol.io`）を最優先ソースとして `daily-sources.md` に追加する — **採用済み（2026-10-19 の棚卸しでアーカイブ）**。2026-08-27 に反映済み（daily-sources.md の MCP ブログ項）
- B-017: Claude 製品ブログ（`claude.com/blog`）を最優先ソースとして `daily-sources.md` に追加する — **採用済み（2026-10-19 の棚卸しでアーカイブ）**。2026-08-27 に反映済み（daily-sources.md の claude.com/blog 項）
- B-018: OpenAI 系ソースが全て到達不可である実態を `daily-sources.md` に明記し、料金変更の検知手段を補う — **見送り（2026-10-19・棚卸し）**。前提「OpenAI 系は全て到達不可」を 8/8 の自身の追記で撤回。料金検知の残りは B-065 が引き継ぐ
- B-027: WebFetch が返す `EGRESS_BLOCKED` を 403 の2分類判定に組み込み、`curl` での切り分けを省ける条件を明記する — **見送り（2026-10-19・棚卸し）**。10/12 からゲートウェイ拒否の文面が ENOTFOUND に変わり前提が崩れた
- B-028: Anthropic Blog / News の WebSearch キーワードに「当日・前日の日付を含む形」を必須化する — **見送り（2026-10-19・棚卸し）**。anthropic.com/news は直近14日すべて WebFetch で読めており、検索語に頼る前提が消えた
- B-030: OpenAI Blog / News の検索キーワードにも「当日・前日の日付を含む形」を必須化する — **統合（2026-10-19・棚卸し）→ B-058**。B-058 の①に日付入りの検索語が含まれる
- B-031: 一覧ページが「日付降順である」ことを前提にしない判定を B-024 の手順に加える — **統合（2026-10-19・棚卸し）→ B-024**。本文で自ら「B-024 へ統合してよい」と記載
- B-032: Hugging Face の重み公開判定で、リポジトリ ID の直接指定をやめて org 一覧 API を一次手順にする — **採用済み（2026-10-19 の棚卸しでアーカイブ）**。fetch-flow.md の HF 節（org 一覧 API を一次手順とする）に反映済み
- B-034: Gemini API changelog（`ai.google.dev/gemini-api/docs/changelog`）を最優先ソースとして `daily-sources.md` に追加する — **採用済み（2026-10-19 の棚卸しでアーカイブ）**。2026-08-27 に反映済み（daily-sources.md の Gemini API changelog 項）
- B-039: GitHub releases の本文が展開されないときの代替経路を `fetch-flow.md` に規定する — **見送り（2026-10-19・棚卸し）**。直近14日で releases 本文の欠落は0件。Codex は併用一次で埋まっている
- B-041: 一覧ページから個別記事へ進むとき、記事 URL を一覧取得時に同時取得することを `fetch-flow.md` に規定する — **統合（2026-10-19・棚卸し）→ B-060**。B-060・B-076 と同じ失敗パターン（claude.com 分は反映済み）
- B-046: オープンウェイト検出で HF org 一覧を `createdAt` 降順だけでなく `lastModified` 降順でも取る — **統合（2026-10-19・棚卸し）→ B-079**。B-079 と同じ問題（非公開で作成→後日公開）
- B-048: OpenAI 系ソースの URL 定義を、恒久リダイレクトの転送先へ揃える — **統合（2026-10-19・棚卸し）→ B-033**。①は B-033 と同じ項
- B-050: Hugging Face の `downloads` を「前日比」で書く運用をやめ、実測値と取得時刻の記録に変える — **見送り（2026-10-19・棚卸し）**。downloads の記録自体が直近14日で0件
- B-051: 提携・パートナー発表の一次を「相手企業の press release ホスト」まで広げ、`daily-sources.md` に恒常の検索軸として置く — **見送り（2026-10-19・棚卸し）**。原因だった /news の不通が解消した（直近14日すべて取得）。実例は1件
- B-054: DeepSeek 公式 news（`api-docs.deepseek.com/news/`）を `daily-sources.md` に登録し、許可ドメイン要請リストにも残す — **統合（2026-10-19・棚卸し）→ B-036**。B-036 と同じベンダー・同じホスト
- B-061: Anthropic の research 公表を `github.com/anthropics/<リポジトリ>` から一次確定する経路を `fetch-flow.md` に規定する — **統合（2026-10-19・棚卸し）→ B-064**。B-064 が吸収を宣言。前提の anthropic.com 不通は 9/11 に解消
- B-066: Hugging Face の org 一覧スキャンで「各 org の最新1件」だけを記録する運用をやめ、両ソートの上位 N 件（N≥5）と対象期間内に作成された全リポジトリを記録するよう `fetch-flow.md` に明記する — **統合（2026-10-19・棚卸し）→ B-079**。B-079 と同じ箇所
- B-073: Claude Code Changelog 項の注目点に「`Changed` で始まる行を既定・挙動の変更として別枠で拾う」ことを明記する — **見送り（2026-10-19・棚卸し）**。daily-sources.md の Claude Code 注目点「破壊的変更」と output-style.md の定義で充足している
- B-076: `www.anthropic.com/research` の一覧取得プロンプトに「href の同時取得」を義務づけ、`/news` と同じ全件列挙形式に揃える — **統合（2026-10-19・棚卸し）→ B-060**。B-041 と同じ失敗パターン
- B-077: B-047 の変更内容に「Active 行を件数ごと機械的に全件列挙する」手順を追加し、退役日が同じモデルを1行にまとめないことを明記する — **統合（2026-10-19・棚卸し）→ B-047**。本文で自ら「B-047 への追加」と記載
- B-081: xAI / Grok Release Notes 項に「Cursor Forum Announcements と GitHub Copilot Changelog を xAI モデルリリースの代替一次とする」ことを明記する — **統合（2026-10-19・棚卸し）→ B-084**。前提の xAI 一次3ホスト拒否が 10/19 に崩れた。取得方法の見直しは B-084 で扱う
- B-001: 403継続ソースの復旧チェック手順を明文化 — **採用済み（2026-06-10）**。`fetch-flow.md`「復旧チェック（週1回・月曜）」として反映。kit 判断で週1回を選択（06-04 の「月1回」記載も更新済み）
- B-002: GitHub Copilot Changelog をソース追加 — **採用済み（2026-06-10）**。`daily-sources.md` 高優先に追加
- B-003: Codex CLI changelog の疎通回復を検証し記載を実態に合わせる — **採用済み（2026-06-10）**。`daily-sources.md` 備考に疎通試行の宿題として反映
- B-004: Anthropic Institute をソース追加 — **採用済み（2026-06-10）**。`daily-sources.md` Anthropic Blog 項に副ラインとして反映
- B-005: xAI Grok の一次ソース強化 — **採用済み（2026-06-10）**。`daily-sources.md` xAI 項に候補3 URL 追加、X 検索キーワードに `Elon Musk Grok update` 追加
- B-006: Fable 5 / Mythos 5 公式ドキュメント URL をソース追加 — **採用済み（2026-06-10）**。`daily-sources.md` 最優先に宿題ソースとして追加（疎通確認は次回生成時）
- B-007: Claude Code 更新の補完ソース追加 — **採用済み（2026-06-10）**。`daily-sources.md` Claude Code Changelog 項の備考に一次ソース不通時の補完として反映
- B-008: 「企業構造 / GTM 動向」セクションの独立化 — **採用済み（2026-06-10）**。`output-style.md` フォーマット節に反映（該当ニュースがある日のみ）
- B-009: Apple 関連ソースの追加 — **採用済み（2026-06-10）**。`daily-sources.md` 高優先に追加（秋 GA 後に頻度見直し）
- B-010: Anthropic ↔ Harvey 提携の月次トラッキング — **採用済み（2026-06-10）**。`interests/ai-tools.md` に反映
- B-011: OpenAI 系ソースの拡充 — **採用済み（2026-07-08・kit の直接指示によりセッション内で反映）**。疎通確認の上で `daily-sources.md` に反映: ① OpenAI Developer Community Announcements（`community.openai.com/c/announcements/6.rss`、RSS可）を最優先に新規追加 ② OpenAI Platform Changelog の一次URLを `developers.openai.com/changelog`（WebFetch可）に変更 ③ OpenAI Developer Blog（`developers.openai.com/blog`）を高優先に新規追加 ④ Codex changelog 復旧に伴い併用一次に昇格（B-003 の宿題完了） ⑤ OpenAI Blog 項に TechCrunch OpenAI タグを補完二次ソースとして追記。help.openai.com（Sora release notes 含む）と theverge.com は取得不可のため見送り
- B-019: Anthropic Blog / News 項に安全性・インシデント公表を拾う検索キーワードを追加 — **採用済み（2026-08-02）**。`daily-sources.md` の当該項の検索キーワードを1本→5本に拡張し（safety incident / model evaluation incident / Claude Code usage limits / grant program）、注目点に「インシデント公表」「利用上限・プラン枠の変更、研究助成の開始と応募期限」を追記。備考にオリジン403ゆえ語彙の網羅性が検出可否を決める旨と、取りこぼし実例2件を記載
- B-020: 一次不通時にオープンウェイトの重み公開有無を判定する手順を追加 — **採用済み（2026-08-02）**。`fetch-flow.md` に「一次不通時の判定補助」セクションを新設（①二次情報が割れたら断定しない ②第三者の量子化リポジトリの有無を傍証にする ③未確定なら本文に明記）。根本解決は B-015 / B-013 の許可リスト追加に依存する旨も明記
- B-021: 403 の2分類判定手順に「WebFetch の成否確認」を前置する — **採用済み（2026-08-06・kit の直接指示によりセッション内で反映）**。`fetch-flow.md` に「403 を記録する前の判定順序」節を新設（① まず WebFetch を試し成功なら記録しない ② 失敗時のみ `curl` でゲートウェイ拒否／オリジン403を切り分ける ③ 分類とともに台帳へ記録）。`curl` 403 が WebFetch の可否を代表しない実例（`github.com` 配下3 URL）を⚠️付きで明記。「復旧チェック（週1回・月曜）」の手順1にも「`curl` から始めない」を追記し、`.last-check-state.md`「週次復旧チェック」の判定手順行も同内容に更新した。
  **2026-08-06 に 02_ai-news-Copilot（B-025）と 03_ai-news-industry（B-014）へも移植済み**。両リポの `fetch-flow.md` は「403 なら WebSearch へ」で終わっており2分類を持っていなかった。03 は 08-03 に `daily-sources.md`「LLM API 料金」項へ断片的に入っていた定義を `fetch-flow.md` へ集約した。02 には「MCP 経由の取得はこの判定の外にある」小節を追加（Microsoft Learn MCP が `learn.microsoft.com` のゲートウェイ拒否と無関係に取得できる理由）。04_ai-news-weekly / 05_ai-news-daily は 01/02/03 を集約するだけで外部サイトを取得しないため対象外
- B-022 / B-026: ChatGPT / Codex 統合 changelog をソース追加し、308 リダイレクト先へソース定義を移す — **採用済み（2026-08-07・kit の直接指示によりセッション内で反映。B-026 は B-022 に統合した）**。反映内容は4点。
  ① `fetch-flow.md` に「**恒久リダイレクト（301 / 308）を検出したときの扱い**」を新設（判定 → ソース定義の書き換え → 転送先の到達可否は別軸で記録 → 移設先の範囲確認）。**恒久リダイレクトは取得障害ではないので「既知の取得障害」に書かない**ことと、復旧チェックの対象にしないことを明記。混ぜたときの実害2例（01 の 308・02 の 301 で原因確定に10日）を根拠として併記した
  ② `daily-sources.md`「最優先」に **ChatGPT & Codex Changelog**（`learn.chatgpt.com/docs/changelog`）を新設。B-022 の原案には無かった **RSS URL（`/docs/changelog/rss.xml`）・プラグイン別 changelog（`/docs/security/plugin/changelog`）・日付指定形式（`?date=YYYY-MM-DD`）** を追加し、取得方法を「WebSearch → 到達回復時に RSS を一次へ昇格」とした。**B-022 原案の「許可リスト追加後に WebFetch 昇格」を待つ設計は採らない**——13ドメインの許可リスト追加が 08-07 に無効と確定しており（B-013）、WebSearch が現に機能している（8/31 の GPT-5.4 除外を検出済み）ため
  ③ 「OpenAI Codex CLI Releases」項の併用一次を新 URL に差し替え、**`github.com/openai/codex/releases` は CLI のみでアプリ / プラグイン / クラウド / モデル提供は載らない**ことを注目点に明記。**B-026 原案の「一次を GitHub releases 単独に戻す」は採らない**（Codex 非 CLI 面の登録ソースがゼロになるため）。台帳が 07-15 以降書いていた「GitHub releases で完全代替可・情報欠落なし」も誤りとして訂正した。あわせて「ChatGPT Release Notes」項の併読先 URL と冒頭注記（2026-07-08 の昇格記載の撤回）も更新
  ④ **①を 02_ai-news-Copilot（B-027）と 03_ai-news-industry（B-015）へ移植**。02 は同型の 301（Copilot Studio `planned-features` → `aka.ms/MCStoM365Roadmap`）を B-012 として抱えており、規則が直接効く。04 / 05 は外部サイトを取得しないため対象外（B-021 移植時と同じ判断）
- B-023: ゲートウェイ拒否の解消に伴い `daily-sources.md` の取得方法欄を一次へ戻す — **採用済み（2026-08-06・kit の直接指示によりセッション内で反映）**。反映前に5ソースすべてで本文取得を実測（`support.claude.com` は 7/24 Opus 5 launch、`github.blog/changelog/label/copilot/` は 8/4 Billing Preview 退役、`cursor.com/changelog/rss.xml` は 8/3 Google Workspace Plugins、`community.openai.com/c/announcements/6.rss` は 7/30 GPT-5.6 値下げ、`forum.cursor.com/c/announcements/11.rss` は Announcements カテゴリを確認）。取得方法欄を Claude Release Notes → `WebFetch → WebSearch`、OpenAI Developer Community Announcements → `RSS（疎通確認 2026-08-06）→ WebSearch`、GitHub Copilot Changelog → `WebFetch（Copilot ラベル URL）→ WebSearch`、Cursor Changelog / Cursor Forum Announcements → RSS 一次で確定、の5件に変更。Cursor Changelog の備考から「403 は未復旧扱い」「WebSearch が実質の一次」の2文を削除。冒頭に「2026-08-06更新（B-023採用）」の注記を追加し、2026-04-14 の一括変更の一部撤回であることと、未復旧ホスト・オリジン403の記載は変更していないことを明記した
- B-025: 「技術記事の型」を出力ルールに追加 — **採用済み（2026-08-06・kit の直接指示によりセッション内で反映）**。`output-style.md` に「技術記事の型」節を新設。構成（見出し＋サブタイトル / 要点5〜6行 / 比較対象ごとの本体節 / 共通する経路 / 関連）、生成手順（本文前に比較の軸を1つ宣言して章立てのみ出し、承認後に本文を書く。調査順ではなく型の順に並べる）、事実の扱い（出典に無い識別子・バージョン・日付を書かない。主題の枠組みと矛盾する日付は修正せず指摘する）を規定した。**日次ダイジェストには適用しない**旨を冒頭に明記し、既存4ルール（太字の3箇所上限 / 第1文の主体と述語 / 列挙の外形化 / ハイライト選定基準）との掛かり方を「既存ルールとの関係」に整理して矛盾を潰した。要点は「件数がゼロの対象も必ず1節を立てる（不在が情報になる）」。
  **2026-08-08 に残り4リポへも移植済み**: 02_ai-news-Copilot（B-030）・03_ai-news-industry（B-022）は `output-style.md` へ、04_ai-news-weekly・05_ai-news-daily は `output-style.md` を持たずフォーマット定義が `.claude/commands/{weekly,daily}-summary.md` に集約されているため同ファイルへ入れた。「既存ルールとの関係」はリポごとに差分がある — 03 は固有の「項目の見出し」（`タイトル — 説明`・40字以内・区切りは1項目に1回）が本型の見出し行にも掛かること、04 は `[master]` / `[copilot][industry]` の出所ラベルを本型の見出しでは使わないこと、05 は本型の節を比較対象で立てる（「カテゴリ別まとめ」のように話題領域で立てない）ことをそれぞれ追記した
