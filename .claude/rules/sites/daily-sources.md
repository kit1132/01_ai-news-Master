# デイリーチェック対象サイト

## 取得方法の凡例

- **RSS**: RSS/Atom フィードを取得し、XMLから新着エントリを抽出する
- **WebFetch**: HTMLページを直接取得する
- **WebSearch**: 検索エンジン経由で情報を取得する

各ソースの「取得方法」は優先順序を示す。フォールバック条件（403/429時の挙動、リトライ手順など）の詳細は `fetch-flow.md` を参照。

RSS URLの記載がないソースはRSS未提供。「休止中」と記載のRSS URLは403が7日以上継続しているため一時的にWebSearchへ切り替え済み。WebFetch/RSSが復旧した場合は取得方法を元に戻すこと。

> **2026-04-14更新**: Claude Code Changelog を除く全ソースでWebFetch/RSS 403が7日以上継続。取得方法をWebSearchプライマリに一括変更。
>
> **2026-06-04更新**: 上記の403は2ヶ月以上継続（Anthropic news は62日連続）。WebSearchプライマリ運用は恒久化として扱う。
>
> **2026-06-10更新（B-001採用）**: WebFetch/RSSの復旧チェックは**週1回（月曜）**に実施する。手順は `fetch-flow.md`「復旧チェック」を参照（06-04時点の「月1回程度」から変更）。
> WebFetch安定が確認されている一次ソース: Claude Code Changelog、GitHub Copilot CLI Releases、OpenAI Codex CLI Releases。これらは毎日WebFetchで一次取得する。
>
> **2026-08-06更新（B-023採用）**: 2026-04-14 の「全ソース WebSearch プライマリ」一括変更を**一部撤回**する。08-04 にゲートウェイ拒否が8ホストで解消し（`cursor.com` / `forum.cursor.com` / `claude.com` / `support.claude.com` / `community.openai.com` / `github.blog` / `aws.amazon.com` / `devblogs.microsoft.com`）、08-05・08-06 も本文取得に成功して復旧が定着したため、**下記5ソースの取得方法欄を一次（WebFetch / RSS）へ戻した**: Claude Release Notes / OpenAI Developer Community Announcements / GitHub Copilot Changelog / Cursor Changelog / Cursor Forum Announcements。
> 未復旧ホスト（`www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `blog.google` / `workspaceupdates.googleblog.com` / `deepmind.google` / `support.google.com` / `docs.devin.ai` / `x.ai` / `learn.chatgpt.com` / `techcrunch.com`）と**オリジン403**（`www.anthropic.com` / `openai.com` / `platform.openai.com` / `help.openai.com`）の記載は変更していない。オリジン403は許可リスト追加では解決しないため WebSearch 運用を継続する。
>
> **2026-08-07更新（B-022 / B-026採用）**: `developers.openai.com/codex/changelog` が **308 恒久リダイレクト**で `learn.chatgpt.com/docs/changelog` へ移設された。転送先は ChatGPT と Codex を1ページで扱う統合 changelog なので、**最優先に「ChatGPT & Codex Changelog」を新設**し、Codex CLI Releases 項の併用一次を新 URL に差し替えた。
> これに伴い下の **2026-07-08更新の「codex/changelog を一次取得に昇格」は撤回する**（URL 自体が存在しない）。`developers.openai.com/changelog`（Codex なしの本体側）は 08-07 時点でも WebFetch 200 で、こちらは変更しない。
> 恒久リダイレクトは取得障害ではなくソース定義の陳腐化として扱う（`fetch-flow.md`「恒久リダイレクト（301 / 308）を検出したときの扱い」を新設。02 / 03 にも移植済み）。
>
> **2026-07-08更新（B-011採用）**: OpenAI系ソースを拡充。`developers.openai.com` 配下（changelog / codex/changelog / blog）はWebFetch疎通を確認し一次取得に昇格。`community.openai.com/c/announcements/6.rss` はRSS取得可能な公式一次ソースとして新規追加。openai.com / help.openai.com / platform.openai.com の403は継続中。
>
> **2026-08-26更新（B-016採用）**: MCP 公式ブログを最優先に追加。RSS は `https://blog.modelcontextprotocol.io/index.xml`（同日実測 200 / `application/xml` / 442,024 bytes / RSS 2.0）。`/rss.xml` は 404 なので使わない。本体ホスト `modelcontextprotocol.io` はゲートウェイ拒否のまま。`blog.` サブドメインは一覧・RSSとも到達可。
>
> **2026-08-26更新（B-017採用）**: Claude 製品ブログ（`https://claude.com/blog`）を最優先に追加。取得方法は WebFetch 一次（同日実測: 一覧 200 / 個別記事 200、RSS なし）。一覧は日付降順ではないので「最上部から N 件」は使わず、前回チェック日以降を URL 付きで全件列挙する。
>
> **2026-08-26更新（B-015 / B-032採用）**: Hugging Face を高優先のオープンウェイト一次として追加。公開判定は org 一覧 API が一次で、製品名から ID を推測して 401 を「未公開」としない。同日実測: `author=Qwen` 一覧 200（`Qwen/Qwen3.8-2.4T-A95B` が公開済み）、`Qwen/Qwen3.8-Max` 直指定は 401。
>
> **2026-08-26更新（B-034採用）**: Gemini API changelog（`https://ai.google.dev/gemini-api/docs/changelog`）を最優先に追加。同日実測 200。登録済み Google 系5ソースはゲートウェイ拒否のままなので、これが到達できる Google 一次になる。既存5ソースの置き換えではない。
>
> **2026-10-14更新（kit 指示）**: 高優先に **Orca**（Stably AI のエージェント開発環境）と **TypeSafe AI**（System One モデル Jev）を追加した。どちらも自サイトに RSS が無い。Orca は GitHub releases の Atom、TypeSafe は `sitemap.xml` の slug 集合差分で新着を取る。クラウド環境の許可ドメインに `www.onorca.dev` / `typesafe.ai` / `docs.typesafe.ai` を足すよう同日 kit に依頼した（`github.com` は既定の許可一覧に入っている）。
>
> **2026-10-21更新（B-084採用）**: 2026-10-19 の週次復旧チェックでゲートウェイ拒否が解消し、10-19〜10-21 の3日続けて本文を取得できた6項の取得方法を一次（RSS / WebFetch）へ戻した（Simon Willison・xAI・Devin・Gemini アプリ・Workspace Updates・The Keyword）。TestingCatalog と Obsidian は取得方法欄がすでに一次だったので変えていない。上の 2026-08-06 更新で「未復旧ホスト」とした `www.testingcatalog.com` / `simonwillison.net` / `obsidian.md` / `blog.google` / `workspaceupdates.googleblog.com` / `docs.devin.ai` は解消済み。`x.ai` はゲートウェイを通るようになったがオリジン403なので、xAI は `docs.x.ai` で読む。
>
> **2026-12-13更新（kit 指示）**: 高優先に **Aqua Voice**（音声入力アプリ）と **音声機能の横断確認** を追加した。Aqua Voice は公式 changelog を WebFetch で読む（changelog に RSS は無い）。音声機能は新しい URL を足さず、登録済みの各ソースから拾う。クラウド環境の許可ドメインに `aquavoice.com` を同日追加した。あわせて TestingCatalog 項の除外から、登録済みツール・ベンダーの音声機能を外した。
>
> **2026-12-13更新（提案中18件を採用・kit 指示）**: 台帳の提案中 18件（B-036 / B-037 / B-043 / B-078 / B-086〜B-099）を反映した。
> ① **URL の移設**: Gemini API Changelog は `aistudio.google.com`、xAI は `docs.grok.com`、GitHub Copilot Changelog は `blog.github.com`、Orca の要約は `orca.dev`、Claude Release Notes は `claude.com/changelog`、OpenAI Alignment は `openai.com/safety-alignment/` へ改めた。DeepMind Blog の URL も転送先に直した。
> ② **新設**: Claude Platform Release Notes（最優先）、Cloudflare・Meta AI / Muse・DeepSeek（高優先）。
> ③ **追記**: Anthropic 項に CEO 論考、OpenAI Blog 項に Usage Policies、ChatGPT Release Notes 項に広告プロダクト、Hugging Face の対象 org に `Amazon-FMR`、Privacy Center と OpenAI 退役一覧の差分の取り方。
> クラウド環境の許可ドメインに `aistudio.google.com` / `docs.grok.com` / `blog.github.com` / `orca.dev` / `darioamodei.com` / `knowledge.workspace.google.com` を同日追加した。**移設先と新設の URL は同日 `curl` で 200 と本文を確かめたが、WebFetch での取得は翌日以降のセッションで確かめる。** 届かなければ `fetch-flow.md` どおり切り分けて台帳に記録する。
>
> **2026-12-24更新（B-102採用・kit 指示）**: 高優先に **Google Antigravity**（ブログの RSS と Changelog）を追加した。Changelog も毎日読む（kit 指示）。同日 `curl` で RSS と Changelog の 200 を確かめた。**採用後の最初のセッションは、12/17 以降のエントリを読み直す。**
>
> **2026-12-24更新（B-103採用）**: Google DeepMind Blog の取得方法を RSS 一次（`deepmind.google/blog/rss.xml`）へ戻した。上の 2026-08-06 更新で「未復旧ホスト」とした `deepmind.google` は解消済み（2026-12-24 のクラウドの巡回が RSS を取得した）。`research.google/blog/rss` は休止中のまま。

---

## 最優先

### Claude Code Changelog
- URL（優先）: https://code.claude.com/docs/en/changelog
- URL（フォールバック）: https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md（B-014採用、2026-10-19。`github.com/.../blob/main/CHANGELOG.md` は UI シェルだけを返し、本文が取れない）
- URL（版検出の補助）: https://registry.npmjs.org/@anthropic-ai/claude-code
- 取得方法: WebFetch。あわせて毎日、npm の `dist-tags` の `stable` / `latest` / `next` の3つを取得する（B-035採用、2026-10-19）
- 注目点: 新バージョンリリース、破壊的変更、新機能、**管理設定（`managed-settings.json` に置ける設定キー）とサインイン方式・コスト表示・モデル提示の組織ポリシー**（B-045採用、2026-10-19）
- 頻度: 毎日確認
- 備考: WebFetch安定。GitHub版は大きいため429になることがある。サードパーティ集約ページ `claudefa.st/blog/guide/changelog`・`claudeupdates.dev` は一次ソース不通時の補完として利用可（B-007採用、2026-06-10）
  `next` タグには changelog / GitHub releases に未掲載の版が先に出る。`stable` タグは `latest` と数版〜十数版ずれることがあり、**組織が stable チャンネルに固定している場合の実効バージョンは changelog からは分からない**（B-035）。管理設定の追加は機能追加として1行に埋もれやすいが、**組織で使えるかどうかを直接決めるので個別に拾う**（B-045）

### Claude Platform Release Notes
- URL: https://platform.claude.com/docs/en/release-notes/overview
- RSS URL: https://platform.claude.com/docs/en/release-notes/feed.xml
- 検索キーワード（WebSearch用）: `Claude API release notes <月> 2026`
- 取得方法: RSS（`curl`）→ WebFetch → WebSearch
- 注目点: API の新機能と beta、破壊的変更、課金の変更、管理者設定（組織単位の無効化・ドメイン制限）、モデルの退役告知
- 頻度: 毎日確認
- 備考: B-086採用（2026-12-13）。API 側の変更の一次で、Claude Code changelog にもアプリの Release Notes にも載らない項目がある（例: Enterprise Frontier Safeguards beta、storage webhook events）。
  2026-12-13 実測: RSS 200 / `application/rss+xml` / 289,054 bytes。
  ⚠️ **既存の日付に、後から項目が足される。** 最上位の日付と見出しを比べるだけでは検出できない（10/20・10/25・11/26 の3例）。`fetch-flow.md`「日付降順ページの差分判定」の本文版の扱いに従い、**日付ごとの item 数と最上位の日付を `.last-check-state.md` に残して前回と突き合わせる**。数が増えた日付の本文を読む。
  item 数が変わらなくても、項目が別の日付へ付け替えられることがある（10/29 の例）。日付ごとの数で見る。
  追記の時刻は `pubDate`（日付 00:00 GMT 固定）からは分からない。

### Claude モデルドキュメント
- URL（優先）: https://platform.claude.com/docs/en/models/overview
- URL（副）: 現行最新モデルの `whats-new` ページ（`https://platform.claude.com/docs/en/models/<モデル slug>/whats-new-<モデル slug>`。例: `models/haiku-5-5/whats-new-haiku-5-5`）
- 検索キーワード（WebSearch用）: `Claude new model specs whats new 2026`
- 取得方法: WebFetch → 失敗時 WebSearch
- 注目点: モデルの公式仕様（コンテキスト長・料金・能力・制限）の変更・追補。**新モデルの破壊的変更（既存コードが 400 になるパラメータ）と移行手順**
- 頻度: 毎日確認
- 備考: B-006採用（2026-06-10）。当初は Fable 5 / Mythos 5 の紹介ページを登録していた（現行仕様: 1M context / 128k output / $10・$50、Fable 5 は refusal 分類器あり・Mythos 5 は無し）。公式 system card の正式URLは判明次第追記
  **新モデルが GA すると URL のモデル slug ごと変わる**ので、一覧ページから現行モデルの slug を取得してから `whats-new` を読む（B-056採用、2026-10-19）

### Claude モデル退役一覧（Model deprecations）
- URL: https://platform.claude.com/docs/en/about-claude/model-deprecations
- 取得方法: WebFetch → 失敗時 WebSearch
- 注目点: **新規の退役告知（告知日・退役日・推奨移行先）**、現行モデルの `Tentative retirement date` の変動、**API パラメータの廃止**
- 頻度: 毎日確認
- 備考: B-047採用（B-077 を統合、2026-10-19）。次の3点を守る。
  ① `Tentative retirement date` は「Not sooner than」（この日より前には退役しない）であり**確定日ではない**。ダイジェストでは確定日と区別して書く
  ② Anthropic は公開モデルの退役を**最低60日前に通知する**と明記している（ページ本文で確認）。告知の検出が退役の60日以上前であることを前提にしてよい
  ③ **Model status 表の Active 行は、退役日ではなく行数で数えて全件列挙する。** 同じ暫定退役日を共有するモデル（Fable 系と Mythos 系など）を1件に畳まない。取得時は「Active のモデルを `API model name` と `Tentative retirement date` の対で全件列挙し、件数も書け」と問う

### Anthropic Blog / News
- URL: https://www.anthropic.com/news
- URL（副・政策研究系）: https://www.anthropic.com/institute/
- URL（副・研究）: https://www.anthropic.com/research
- URL（副・定期文書）: `https://www.anthropic.com/<文書スラッグ>`（例: https://www.anthropic.com/aug-2026-risk-report）（B-071採用、2026-10-19）
- URL（副・CEO 論考）: https://darioamodei.com/ （B-099採用、2026-12-13）
- 検索キーワード（WebSearch用）: 以下6本をすべて実行する（B-019採用、2026-08-02。6本目は B-099採用、2026-12-13）
  - `Anthropic news announcement 2026`（新モデル・新プロダクト系）
  - `Anthropic safety incident report 2026`（安全性インシデント公表）
  - `Anthropic model evaluation incident 2026`（モデル評価に伴うインシデント）
  - `Claude Code usage limits change 2026`（利用上限・プラン枠の変更）
  - `Anthropic grant program application 2026`（研究助成等のプログラム開始・応募期限）
  - `Dario Amodei essay <月> 2026`（CEO 個人サイトの論考）
- 取得方法: WebFetch（一次）→ 失敗時 WebSearch（B-067採用、2026-10-19）
- 注目点: 新モデル、新プロダクト、API変更、料金変更。institute 配下の institutional position paper（B-004採用）。モデル評価・安全性に関するインシデント公表（`anthropic.com/news` 配下の incident / evaluation 系ポスト）。利用上限・プラン枠の変更、研究助成等のプログラム開始と応募期限（B-019採用、2026-08-02）。**`/research` の Publications 欄に載る評価・危険能力測定の公表**（モデル別の能力測定、オープンウェイトを含む横断評価）（B-068採用、2026-10-19）。**RSP に基づく Risk Report（3〜6ヶ月ごと）とその coverage date・リスク評価の変化**（B-071採用、2026-10-19）
- 頻度: 毎日確認
- 備考: 2026-04-02〜09-10 は到達できず WebSearch をプライマリにしていたが、**2026-09-11 に WebFetch 一次へ復帰した**（一覧・個別記事とも本文取得を確認。B-067採用、2026-10-19）。
  **`/news` と `/research` は別の一覧で、`/research` の記事は `/news` に出ないことがある。** `/news` だけを見ると research 系の公表が丸ごと落ちるので、両方を毎日 WebFetch で読む（B-068採用、2026-10-19）。どちらも先頭に特集枠が固定される一覧なので、`fetch-flow.md`「特集枠つき一覧の読み方」に従う（B-060採用、2026-10-20）。
  上の検索キーワード5本はフォールバックとして維持する。到達できなかった期間は検索語彙の網羅性がそのまま検出可否を決めており、product announcement 寄りの語彙だけでは取りこぼす実例が2件あった: ① 7/30 公開の `/news/investigating-incidents-cybersecurity-evals`（サイバー評価中の Claude 3 が実在3組織へ侵入・141,006 セッション精査）を 7/31 に検出できず 8/1 に一般報道経由で初検出 ② Claude Code の週次上限50%増の 8/19 までの延長（7/19 期限から延長）と AI for Science 希少疾患グラント（7/20 開始）が約2週間未追跡だった。**キーワードを減らさないこと**（B-019採用、2026-08-02）
  **RSP に基づく Risk Report は `/news` にも `/research` にも載らない**（B-071採用、2026-10-19）。`www.anthropic.com/<slug>` の最上位パスに置かれ、307 で `www-cdn.anthropic.com` の PDF へ転送される（2026-10-19 実測: `/aug-2026-risk-report` → `/document/aug-2026-risk-report` → PDF）。一覧の全件列挙では見つからないので、**前回の発行から3ヶ月たった月に月1回、`Anthropic Risk Report <月> <年>` を WebSearch で当てる**（前回は 2026-08-14 公開の8月版。次は 2026-11 以降）。WebFetch は PDF を要約しないので `pypdf` で本文を抜き出す（`cryptography` のエラーが出たら先に `pip install --upgrade cffi`）。⚠️ **公開版は redacted である。** 報告書に書かれていないことを「事実が無い」と読まない
  **CEO の論考も `/news` と `/research` に載らない**（B-099採用、2026-12-13）。Dario Amodei の個人サイト `darioamodei.com` のトップにある Essays の一覧を週1回読み、前回記録した題名の集合に無いものを新着とする（実例: 11/30 の「We Must Pace the Frontier, Part 2」は次のモデルの事前学習の延期に触れていたが、12-01〜12-06 の6セッションが載せなかった）。`www.darioamodei.com` は 301 で `darioamodei.com` へ転送される。2026-12-13 に `curl` 200 を確かめた

### Model Context Protocol Blog
- URL（優先）: https://blog.modelcontextprotocol.io/
- RSS URL: https://blog.modelcontextprotocol.io/index.xml
- 検索キーワード（WebSearch用）: `MCP specification revision 2026` / `Model Context Protocol breaking change 2026`
- 取得方法: RSS → WebFetch → WebSearch
- フィード本文: 要検証（RSS 2.0。詳細が必要な項目は記事 URL を WebFetch）
- 注目点: 仕様リビジョンの公開、破壊的変更、Extensions（Tasks / MCP Apps / EMA）、SDK 対応状況
- 頻度: 毎日確認
- 備考: 2026-08-26追加（B-016採用）。Claude Code / Copilot CLI / Codex CLI が依存する基盤仕様の一次。登録ソースが無かったため 2026-07-28 仕様（stateless 化）は汎用 WebSearch の副産物でしか検出できなかった。
  ⚠️ **RSS パスは `index.xml`。`rss.xml` は 404**（2026-08-26 実測）。Industry 側の `/rss.xml` 記載と混同しないこと。
  ⚠️ **本体 `modelcontextprotocol.io` はゲートウェイ拒否。** `blog.` サブドメインは一覧・RSSとも到達可（同日実測: `index.xml` 200 / `application/xml` / 442,024 bytes）。
  WebFetch フォールバック時は日付つきエントリを漏れなく列挙する（件数固定にしない）。

### Claude Release Notes（サポートサイト）
- URL: https://claude.com/changelog （B-098採用、2026-12-13）
- URL（旧・302 転送）: https://support.claude.com/en/articles/12138966-release-notes
- 検索キーワード（WebSearch用）: `Claude release notes update 2026`
- 取得方法: WebFetch → 失敗時 WebSearch
- 注目点: Claudeプロダクト全体のリリースノート（Web/Desktop/Mobile/API含む）。Changelogとは別軸の情報源
- 頻度: 毎日確認
- 備考: 2026-04-02〜08-03 は取得不可で WebSearch プライマリ運用だったが、**2026-08-04 のゲートウェイ拒否解消により WebFetch 一次へ復帰**（B-023採用、2026-08-06）。08-06 に本文取得を再確認（最上位は 7/24 の Claude Opus 5 launch）。日付降順ページなので `fetch-flow.md`「日付降順ページの差分判定」に従って問うこと（参照先を修正、B-024採用、2026-10-20）
  2026-12-05 から旧 URL が 302 で `claude.com/changelog` へ転送される（2026-12-13 も 302 のまま）。**転送先は旧ページより項目が多い**（12/1 は旧ページ2項・転送先4項）ので、転送先を一次にした。旧ページだけを読んでいた 11-24〜12-04 は「Claude Sonnet 4.6 がモデル選択から外れる（12/8）」を載せていなかった。302 は一時的な転送なので、月曜の復旧チェックで転送コードを測り、301 / 308 に変わったら旧 URL の行を消す。Claude Blog 項（`claude.com/resources/articles`）と同じホストだが一覧は別で、二つの項は統合しない（B-098採用、2026-12-13）

### Anthropic Privacy Center（データ保持 / ZDR）
- URL（一覧）: https://privacy.claude.com/
- URL（Covered Models の保持実務）: https://privacy.claude.com/en/articles/15425996-data-retention-practices-for-covered-models
- 取得方法: WebFetch（2026-08-21 に本文取得を確認）→ 失敗時 WebSearch
- 注目点: Covered Models の指定範囲、保持期間、保持先（Anthropic / AWS / GCP / Azure）、ZDR 契約の適用除外
- 頻度: 週1〜2回確認
- 備考: B-040採用（2026-10-19）。データ保持ポリシーは changelog に載らない（6/9 発効の変更も載らなかった）が、組織で導入できるかを直接決める。
  **更新日は `curl` で取った HTML の JSON-LD `"dateModified"`（ISO 日時）で記録し、前回から動いたときだけ本文を読む。** WebFetch の表示（「Updated this week」などの相対表記）は使わない。確認のたびに `<article>` の段落数・本文字数・sha256 を当日ブロックに1行で残し、`dateModified` が動いた日は前回値と突き合わせる。ハッシュは、`<article>` 内のタグを**空文字**で除いてから空白を1つに畳んだテキストで取る（タグを空白に置き換えると、本文が同じでも値が変わる）。ハッシュが動いたら本文を段落単位で読む。ハッシュはページの装飾変更でも動くので、一致＝無変更の片方向だけを信頼する（B-087採用、2026-12-13。実例: 10/30 の更新は相対表記しか残しておらず、どこが変わったかを特定できなかった）。 報道が先行したときは報道の日付と Last-Updated を突き合わせ、一次に反映済みかを判定する（実例: 2026-08-20 の Bloomberg 報道の時点で Last-Updated は 2026-07-09 のままで、「公式未確認」と書けた）。対応する公式アナウンスが `www.anthropic.com/news` にしか出ないこともある。
  ⚠️ `support.claude.com` と同じ記事 ID（15425996）を共有し、内容が重なる。**別ソースとして二重に登録しない**

### Claude Blog（製品側発表）
- URL: https://claude.com/resources/articles （旧 `https://claude.com/blog` は 308 で転送される。B-060採用、2026-10-20）
- 検索キーワード（WebSearch用）: `site:claude.com/blog 2026` / `Claude blog announcement <月> 2026`
- 取得方法: WebFetch（一次・疎通確認 2026-08-08、2026-08-26 再確認）→ 失敗時 WebSearch
- 注目点: Claude 本体（claude.ai / Desktop / Cowork）のプロダクト機能発表、コネクタ / MCP まわりの製品実装、Managed Agents の機能追加、Claude Code の既定変更・提供形態
- 頻度: 毎日確認
- 備考: 2026-08-26追加（B-017採用）。企業発表（`anthropic.com/news`）・API release notes・アプリ release notes・Claude Code changelog のどれにも載らない製品発表の一次。未登録のため 08-06 の self-hosted environments と 08-07 の auto mode 既定化を当日検出できなかった。
  ⚠️ **一覧は先頭に特集枠（1〜5件）が固定され、その下に日付降順の一覧が続く**（2026-10 実測）。先頭が何日も入れ替わらないので、**「最上部から N 件」も「前回の最上位より上」も使わない。** 読み方は `fetch-flow.md`「特集枠つき一覧の読み方」に従い、位置でも日付でも絞らずに全件を列挙させる（B-060採用、2026-10-20）。同一日に複数本が出るので件数固定も禁止。
  ⚠️ **記事 URL は一覧の href を使う。** タイトルから slug を組み立てない（2026-08-22 に推測 URL が4連続 404）。
  RSS は無い（`/blog/rss.xml`・`/feed.xml` とも 404、2026-08-26 実測）。当初のゲートウェイ拒否（2026-07-30）は 2026-08-04 に解消済みで、許可リスト待ちではない。

### OpenAI Blog / News
- URL: https://openai.com/news
- RSS URL（休止中）: https://openai.com/news/rss.xml
- URL（副・ポリシー）: https://openai.com/policies/usage-policies/ （B-091採用、2026-12-13。週1回、ページの「Effective date」の値を控える）
- 検索キーワード（WebSearch用）: 以下5本をすべて実行する（B-058採用、B-030 を統合、2026-10-19。5本目は B-091採用で週1回）
  - `OpenAI announcement <前日の日付（例: October 18 2026）>`（前日の発表。日付を含む形を毎日1本は必ず実行する）
  - `OpenAI announcement release 2026`（新モデル・新プロダクト系）
  - `OpenAI Preparedness Framework capability threshold 2026`（Preparedness の閾値到達）
  - `OpenAI safety model access restriction 2026`（安全性を理由にした提供制限）
  - `OpenAI usage policies update effective 2026`（Usage Policies の改定。週1回）
- 取得方法: WebSearch
- フィード本文: 要約のみ（タイトル・説明・URL）。詳細が必要な場合は記事URLをWebFetchで追加取得
- 注目点: 新モデル発表（GPT-5等）、DevDay、ポリシー変更、大型機能発表、パートナーシップ。**Usage Policies の改定（公表日・発効日・対象サービス。特にゲートウェイ・ルーター・再販の条件）。公表を検出した日に、発効日を注目スケジュールへ入れる**（B-091採用、2026-12-13。実例: 10/21 公表・11/20 発効の改定を32版のダイジェストが載せなかった）。**Preparedness Framework の閾値到達とそれに伴う提供制限（提供対象の限定・gating）**（B-058採用、2026-10-19）
- 頻度: 毎日確認
- 備考: RSS/WebFetch ともに403が2026-04-02以降継続中（2026-04-14時点）。WebSearch をプライマリに変更。RSS復旧時は取得方法を `RSS → WebSearch` に戻すこと。WebFetch可能な二次ソースとして `https://techcrunch.com/tag/openai/` を補完利用可（2026-07-08疎通確認・B-011）。theverge.com はWebFetch不可
  **`openai.com/index/` 配下はオリジン403で本文が読めないため、安全性系の公表は検索語彙の網羅性がそのまま検出可否を決める。キーワードを減らさないこと**（B-058採用、2026-10-19。実例: 9/1 の Astra の Critical サイバー閾値到達を 09-02・09-03 の2セッションが検出できなかった）。安全性系で拾うのは**モデルの提供対象・提供条件・利用制限が変わるもの**に限り、評価手法や解釈可能性の研究発表は対象外にする。日付入りの検索語はインデックス反映のラグを受けるので、年だけの語と併用する（B-030）

### OpenAI Deployment Safety Hub（system card）
- URL（一覧）: https://deploymentsafety.openai.com/
- URL（個別）: `https://deploymentsafety.openai.com/<モデル slug>`（例: https://deploymentsafety.openai.com/gpt-6-astra）
- 取得方法: WebFetch（疎通確認 2026-09-05）→ 失敗時 WebSearch
- 注目点: Preparedness Framework の分類（High / Critical）とその対象カテゴリ、講じたセーフガード、提供制限（trust ベースのアクセス階層）、プロンプトインジェクション堅牢性などの安全性ベンチマーク
- 頻度: 新モデルの発表を検出した日だけ開く
- 備考: B-059採用（2026-10-19）。`openai.com` がオリジン403でも、system card はこのホストで一次確定できる（実例: GPT-6 Astra の「Critical はサイバーのみで生物・化学は High」「chain-of-thought の監視可能性の低下」は二次記事のどれにも無かった）。
  モデル slug は一覧の href から取る（2026-10-19 実測で一覧に `/gpt-6-astra`・`/gpt-6-1-sol`・`/gpt-live-1-1` などが並ぶ）。
  ⚠️ **system card 専用で、価格・コンテキスト長・API 仕様は載らない**（それらは `developers.openai.com/api/docs/models/<id>` と料金ページで見る）

### OpenAI Alignment / Misalignment Reports
- URL（一覧）: https://openai.com/safety-alignment/misalignment-reports/ （B-092採用、2026-12-13。旧 `alignment.openai.com/misalignment-reports/` は 308 で転送される）
- 取得方法: WebFetch（疎通確認 2026-09-18）→ 失敗時 WebSearch
- 注目点: 訓練・評価中に観測されたミスアライメント事案の個別レポート、対象モデル（未公開の内部モデルを含む）、報告フレームワークの基準変更
- 頻度: 毎日確認
- 備考: B-075採用（2026-10-19）。OpenAI は 2026-09-16 に報告フレームワークを公開し、事案レポートを続けて出している。登録済みの OpenAI 系ソースはこの公表を扱わない（未登録の間、9/25 付の3本を3日遅れで検出した）。
  ⚠️ **2026-11-23 に一覧が `openai.com` 配下へ移った。`openai.com` が読めない日は一覧も読めない**ので、そのときは WebSearch に倒す。個別レポートの href は `/safety-alignment/misalignment-reports/<slug>/` の形になった。`curl -L` は転送を黙って辿るので、200 だけを見ると移設に気づかない（B-092採用、2026-12-13）。
  一覧は個別レポートへのリンク集なので、件数を固定せず href つきで全件挙げさせる。
  ⚠️ **一覧の表は観測日（左の日付列）の降順で並び、掲載日順ではない。** 最上位の比較では新着が出ない（`fetch-flow.md`「日付降順ページの差分判定」は使わない）。表の `First posted` 列を全行読み、前回チェック日以降の値を持つ行を新着とする。列順は `タイトル | 観測日 | First posted | Last updated` で、観測日が2つある行（`6/19/26 , 6/20/26`）があるので、列位置ではなく日付の個数で区切る。取得は curl 1回で足りる（B-085採用、2026-10-20。実例: 10/2・10/9・10/15 掲載の計10本を、観測日が古いため表の中ほどにあって検出できていなかった）

### OpenAI Developer Community Announcements（公式フォーラム）
- URL: https://community.openai.com/c/announcements/6
- RSS URL: https://community.openai.com/c/announcements/6.rss
- 取得方法: RSS（疎通確認済み・2026-08-06）→ 失敗時 WebSearch
- フィード本文: 要約＋本文あり（Discourse標準RSS）
- 注目点: 新モデル（GPT-5.6シリーズ等）・API新機能（Realtime等）・DevDay告知の公式アナウンス。openai.com/news がオリジン403継続の中、**RSSで直接取得できる貴重なOpenAI一次ソース**
- 頻度: 毎日確認
- 備考: 2026-07-08追加（B-011）。openai.com/news と重複する内容も多いが、API寄りの発表はこちらが先行・詳細な場合がある。2026-07-27〜08-03 はゲートウェイ拒否で到達不可だったが **08-04 に復旧し RSS 一次で確定**（B-023採用、2026-08-06。08-06 に item 取得を再確認・最上位は 7/30 の GPT-5.6 値下げ告知）。**登録済み OpenAI 系ソースで唯一到達できる一次**なので、ここが落ちると OpenAI は全て二次情報依存になる

### OpenAI Platform Changelog
- URL（一次）: https://developers.openai.com/api/docs/changelog
- URL（旧・301 転送）: https://developers.openai.com/changelog ・ https://platform.openai.com/docs/changelog（どちらも 301 で上の一次 URL へ転送される）
- URL（副・料金）: https://developers.openai.com/api/docs/pricing
- 検索キーワード（WebSearch用）: `OpenAI platform changelog API update 2026`
- 取得方法: WebFetch（一次URL・疎通確認済み 2026-07-08）→ 失敗時 WebSearch
- 注目点: モデルリリース・廃止予定、API仕様変更、料金変更、新エンドポイント追加、SDK更新。**モデル別の実単価と、コンテキスト長で単価が変わる階層構造**（料金ページ。B-065採用、2026-10-19）
- 頻度: 毎日確認
- 備考: `platform.openai.com` は 2026-07-08 時点で403だったが、新ドメイン `developers.openai.com/changelog` はWebFetch成功（2026-07-08確認、最新7/6エントリまで取得可）。一次URLを新ドメインに変更（B-011）
  2026-08-13 に `developers.openai.com/changelog` が 301 で `/api/docs/changelog` へ移ったため、一次 URL を転送先に差し替えた（B-033採用、B-048 を統合、2026-10-19。同日 301 を再確認）。転送先は同じホストで WebFetch できる。`platform.openai.com/docs/changelog` も 403 ではなく同じ転送先への 301 である。`learn.chatgpt.com` への 308（ChatGPT & Codex Changelog 項）とは別件で、こちらは API 側 changelog のパスの移設にすぎない
  **料金ページは、価格に触れる項目を書く日と、新モデルを changelog で検出した日に開く**（B-065採用、2026-10-19）。changelog は値下げ・値上げを記事として載せないことがある（7/30 の Luna 80% 値下げも載らなかった）。`openai.com` はオリジン403なので、OpenAI の価格を一次で確かめられるのはこのページだけである。⚠️ 載るのは API の従量単価だけで、ChatGPT のプラン料金・Codex クレジットは載らない。⚠️ Standard / Batch / Priority は同じページの別表なので、どのティアの値かをダイジェストに書く

### OpenAI モデル退役一覧（Deprecations）
- URL: https://developers.openai.com/api/docs/deprecations
- 取得方法: WebFetch（2026-08-26・08-28・08-29・09-01 に本文取得を確認）→ 失敗時 WebSearch
- 注目点: **新規の退役告知（告知日・停止日・推奨移行先）**、既存告知の停止日の変更、エンドポイント単位の停止（Assistants API など）
- 頻度: 毎日確認
- 備考: B-055採用（2026-10-19）。Platform Changelog は退役を必ず載せるわけではない（2026-09-01 に、注目スケジュールに無い不可逆な期限がこのページで4件見つかった）。
  ⚠️ **同名系列でも告知が分かれ、期限が違う**（例: `gpt-4o-mini-transcribe-2025-03-20` は 2027-01-20、`gpt-4o-mini-transcribe` は 2027-02-26）。型番ごとに期限と移行先を写す。
  ⚠️ **API 側の期限だけを扱う。** ChatGPT 側のモデル退役は載らないので「ChatGPT & Codex Changelog」で見る（例: o3 は ChatGPT から 8/26 に退役したが、API の `o3-2025-04-16` は 12/11 まで残る）
  最上位の告知（`YYYY-MM-DD: 見出し`）を毎日 `.last-check-state.md` の当日ブロックに1行で残す（B-085採用、2026-10-20）
  **見出しの比較だけでは足りない**（B-090採用、2026-12-13）。ページには「Upcoming deprecations」のモデル表と、その下の「Feature and endpoint deprecations」表がある。どちらも `curl` 1回とタグ除去で全行取れる（モデル表の列は `Shutdown date | Affected model | … | Notice date`）。毎日、**両方の表の全行について停止日の値そのものを前日の記録と比べる**。新しい告知の見出しが無くても、行の追加（11/18 告知・2027-01-11 停止の例）と停止日の前倒し（Self-serve fine-tuning が 2027-01-06 から 12/15 へ。Notice date は変わらなかった）が起きる。注目スケジュールへの写し方は `output-style.md`「注目スケジュールの引き直し」に従う

### ChatGPT Release Notes
- URL: https://help.openai.com/en/articles/6825453-chatgpt-release-notes
- URL（副・広告プロダクト）: https://help.openai.com/en/collections/20001223 （ChatGPT Ads のコレクション。B-078採用、2026-12-13）
- 検索キーワード（WebSearch用）: `ChatGPT release notes new features 2026` / `ChatGPT ads sponsored agents 2026` / `ChatGPT ads plan availability 2026`
- 取得方法: WebSearch → WebFetch
- 注目点: ChatGPTの新機能（Canvas、Deep Research、Memory、Voice Mode等）、UI変更、プラン別機能開放（Plus/Pro/Team/Enterprise）、モバイル対応
- 頻度: 毎日確認
- 備考: WebFetch 403が2026-04-02以降継続中（2026-04-14時点、help.openai.com 配下は Sora release notes 含め全滅を2026-07-08に再確認）。WebSearch をプライマリに変更。ChatGPTアプリ更新は下の **ChatGPT & Codex Changelog**（`learn.chatgpt.com/docs/changelog`）にも載ることがある（例: ChatGPT for iOS）ため併読すること
  **広告プロダクト（ChatGPT Ads・Sponsored Agents）とプラン別の広告の有無も追う**（B-078採用、2026-12-13）。広告は release notes に載らず、ヘルプの広告コレクションに出る（実例: 9/16 の Sponsored Agents を4日遅れで把握した）。週1回、コレクションの記事一覧を読む。コレクションは 2026-12-13 に `curl` 200 を確かめた。WebFetch で読めない日は `site:help.openai.com` 付きの WebSearch で本文相当が返る。⚠️ 拾うのは**プラン別の機能差分と課金形態の事実**で、広告倫理の議論は `interests/ai-tools.md` の除外のままにする

### ChatGPT & Codex Changelog
- URL: https://learn.chatgpt.com/docs/changelog
- RSS URL: https://learn.chatgpt.com/docs/changelog/rss.xml
- URL（プラグイン別）: https://learn.chatgpt.com/docs/security/plugin/changelog
- URL（日付指定形式）: https://learn.chatgpt.com/docs/changelog?date=YYYY-MM-DD
- URL（モデル一覧）: https://learn.chatgpt.com/docs/models（旧 `developers.openai.com/codex/models` からの 308 転送先。Codex で使えるモデルの追加・除外を確かめるときは changelog とあわせて見る。B-033採用で B-048 を統合、2026-10-19）
- 検索キーワード（WebSearch用）: `site:learn.chatgpt.com changelog 2026` / `ChatGPT Codex changelog <月> 2026` / `Codex model deprecation retirement 2026`（退役期限の検知用）
- 取得方法: RSS（`https://learn.chatgpt.com/docs/changelog/rss.xml`）→ WebFetch → WebSearch（B-070採用、2026-10-19）
- 注目点: ChatGPT 本体の機能追加とプラン別開放、Codex アプリ / プラグイン / クラウドの更新、**Codex で使えるモデルの追加・除外（退役期限）**
- 頻度: 毎日確認
- 備考: 2026-08-07 追加（B-022 / B-026 を統合して採用）。`developers.openai.com/codex/changelog` の **308 転送先**であり、登録済みソースの後継にあたる。
  ⚠️ **`github.com/openai/codex/releases` では代替できない。** あちらは CLI リポジトリのリリースのみで、アプリ / プラグイン / クラウド / モデル提供の変更は載らない。
  **ゲートウェイ拒否でも WebSearch なら本文相当が取れる**（`learn.chatgpt.com` は 2026-08-03〜09-13 に拒否が続いた。08-06 の許可ドメイン追加13件は 08-07 に無効と確定＝B-013）。実例として 8/31 の GPT-5.4 / 5.4 mini の Codex 除外・DigitalOcean Droplet プラグイン・Codex の ChatGPT Voice はいずれも WebSearch で検出できている。**RSS が取れない日は、許可リストを待たず WebSearch で確認すること。**
  2026-09-14 に到達が回復し、以後は RSS で毎日本文を取得できているので RSS を一次にした（`fetch-flow.md`「復旧チェック」手順2の扱い。B-070採用、2026-10-19）。

### Gemini API Changelog
- URL: https://aistudio.google.com/docs/changelog （B-088採用、2026-12-13。旧 `ai.google.dev/gemini-api/docs/changelog` は 301 で転送される）
- URL（副・料金）: https://aistudio.google.com/docs/pricing
- URL（副・退役）: https://aistudio.google.com/docs/deprecations
- 検索キーワード（WebSearch用）: `Gemini API changelog GA preview 2026`
- 取得方法: WebFetch（疎通確認 2026-08-03、2026-08-26 再確認）→ 失敗時 WebSearch
- 注目点: Gemini モデルの GA / preview 昇格、モデル ID、**モデル別の入出力単価と導入価格の終了日（changelog では確定できないため料金ページで突き合わせる）**（B-057採用、2026-10-19）、エンドポイント廃止日
- 頻度: 毎日確認
- 備考: 2026-08-26追加（B-034採用）。**登録済み Google 系5ソース（Workspace Updates / Gemini App Release Notes / The Keyword / DeepMind Blog / Workspace Admin Release Calendar）はゲートウェイ拒否が継続しており、`ai.google.dev` が唯一到達できる Google 一次である。** 7月以降の Gemini API 更新（3.6 Flash / 3.5 Flash-Lite GA、Robotics ER 2 preview、3.7 Flash GA と導入価格の 12/31 終了）はこのページ経由でしか一次確定できていなかった。
  本ソースは **Gemini API（開発者向け）の changelog に限る。** Gemini アプリ・Workspace 統合・DeepMind の研究発表は覆えない。既存5ソースの置き換えではなく追加。5ソースは復旧チェック対象から外さない。
  一覧は日付降順（2026-08-26 実測の見出し: August 13 / July 30 / July 21 / July 6）。WebFetch では「最上部から日付つきエントリを最低3件、日付とともに列挙せよ」と「前回記録した最上位エントリ（日付と見出し）より上にあるエントリを全件挙げよ」の両方を毎回問う。
  ⚠️ **掲載日と記載日付が一致しないことがある。** 差分は日付ではなく掲載位置で取る（`fetch-flow.md`「日付降順ページの差分判定」。B-082採用、2026-10-19）。
  `.md.txt` は同日実測 200 / `text/markdown` / 50,430 bytes。HTML が重いときの本文取得に使える。
  **新モデルの GA / preview 昇格を changelog で検出した日は、料金ページも開く**（B-057採用、2026-10-19）。changelog のエントリはモデル ID と位置づけだけを書き、単価と期限を書かない（実例: 9/2 GA の `gemini-3.8-flash` は、料金ページで初めて「$0.75 / $3.75 が 2026-12-31 まで、2027-01-01 から $1.50 / $7.50」と確定できた）。料金ページは全モデルを1ページで扱い重いので、それ以外の日は開かない。
  `ai.google.dev` は 2026-08-02 にゲートウェイ拒否、08-03 に復旧したホスト。復旧済みという位置づけは台帳に残す。
  **2026-11-04 に changelog・料金・退役の3ページが `aistudio.google.com/docs/` 配下へ 301 で移った**（B-088採用、2026-12-13）。転送先が許可ドメイン外だったため、11-04〜12-12 は Gemini API の更新を一次で確かめられなかった（11/17 の Live / TTS preview 停止、Gemini 4 の単価と導入価格の終了日を含む）。2026-12-13 に `aistudio.google.com` を許可ドメインに追加し、`curl` で3ページとも 200 を確かめた（changelog は `text/markdown` / 86,723 bytes で、見出しは `## December 11, 2026` の形の日付降順。最上位は December 11, 2026）。
  転送先は **Markdown をそのまま返す**ので、上の備考にある `.md.txt` 版は使わない（`/docs/changelog.md.txt` は 301 で `/docs/changelog.md` へ転送され、中身は `/docs/changelog` と同じ）。`curl` で取り、`## ` の日付見出しごとに項目数を数えて前回と突き合わせる。
  **採用後の最初のセッションは、11/4 以降の全エントリを読み直し**、未掲載の GA・退役・単価変更を拾う。退役の期限は退役ページを典拠にする。

### Google Workspace Updates Blog
- URL: https://workspaceupdates.googleblog.com/
- RSS URL（休止中）: https://feeds.feedburner.com/GoogleAppsUpdates
- 取得方法: WebFetch（HTML）→ WebSearch
- フィード本文: 全文あり（Blogger/FeedBurner経由のAtomフィード）
- 注目点: Gemini for Workspaceの新機能、Docs/Sheets/Slides/Gmail/Meet統合、管理者向け変更
- 頻度: 毎日確認
- 備考: FeedBurner RSS/WebFetch ともに403が2026-04-03以降継続中（2026-04-14時点）。WebSearch をプライマリに変更。RSS復旧時は取得方法を `RSS → WebFetch → WebSearch` に戻すこと
  2026-10-19 にゲートウェイ拒否が解消し、HTML の本文を取得できた（10-19〜10-21 の3日続けて確認）。取得方法を WebFetch 一次へ戻した。FeedBurner RSS は `curl` 000 のままなので休止中を維持する（B-084採用、2026-10-21）

### Google Gemini App Release Notes
- URL: https://gemini.google/release-notes/
- 検索キーワード（WebSearch用）: `Gemini app release notes update 2026`
- 取得方法: WebFetch → WebSearch
- 注目点: Geminiアプリの機能追加・変更、モデル切替、プラン別機能差分
- 頻度: 毎日確認
- 備考: WebFetch 403が2026-04-03以降継続中（2026-04-14時点）。WebSearch をプライマリに変更
  URL を `support.google.com/gemini/answer/13594961` から差し替えた（B-083採用、2026-10-19）。旧 URL はゲートウェイを通過する（2026-10-05 `curl` 200）が、WebFetch で返る本文は **Gemini Apps Privacy Hub** でリリースノートではない。**到達できることを取得成功と見なさない。** 新 URL は 2026-10-19 に日付つきのリリースノート本文を返した（最上位 2026.10.13 Gemini 4 Argon）
  本文を取得できたので（10-19〜10-21 の3日続けて確認）、取得方法を WebFetch 一次へ戻した（B-084採用、2026-10-21）

### Google The Keyword（AI カテゴリ）
- URL: https://blog.google/technology/ai/
- RSS URL: https://blog.google/innovation-and-ai/technology/ai/rss/ （旧 `blog.google/technology/ai/rss` はここへ転送される）
- 検索キーワード（WebSearch用）: `Google AI announcement Gemini 2026`
- 取得方法: RSS → WebSearch
- フィード本文: 要検証（XML応答確認済み、本文の有無は初回実行時に確認すること）
- 注目点: Geminiモデルリリース、Google I/O発表、プロダクト統合の公式アナウンス
- 頻度: 毎日確認
- 備考: RSS 403が2026-04-02以降継続中（2026-04-14時点）。WebSearch をプライマリに変更。リダイレクト先は `blog.google/innovation-and-ai/technology/ai/rss`。RSS復旧時は取得方法を `RSS → WebSearch` に戻すこと
  2026-10-19 にゲートウェイ拒否が解消し、RSS の本文を取得できた（10-19〜10-21 の3日続けて確認）。RSS URL を転送先に改め、取得方法を RSS 一次へ戻した（B-084採用、2026-10-21）

## 高優先

### Hugging Face モデルリリース
- URL（一覧）: https://huggingface.co/models?sort=trending
- URL（org 一覧 API）: https://huggingface.co/api/models?author=<org>&sort=createdAt&direction=-1&limit=<N>
- URL（個別）: https://huggingface.co/api/models/<org>/<repo>
- 取得方法: WebFetch（API JSON・疎通確認 2026-08-03、2026-08-26 再確認）→ 失敗時 WebSearch
- 注目点: オープンウェイトの重み公開（`private` / `gated` / safetensors 規模 / ライセンス）、新規チェックポイント
- 頻度: 毎日確認
- 備考: 2026-08-26追加（B-015 / B-032採用）。`interests/ai-tools.md` のオープンソース／ローカルLLMの一次。判定手順の本文は `fetch-flow.md`「オープンウェイトの公開判定は org 一覧から入る」。
  ① org の作成日降順一覧（`limit` 10以上）を取り、**前回記録したリポジトリ ID の集合に無いものを、名前と日付を問わず全て見る**（B-079採用、2026-10-20） ② 候補の個別 API で `private` / `gated` / safetensors / license を確定する ③ ①に該当が無いときに限り「未公開」。
  ⚠️ **製品名から ID を推測して 401 / 404 を「未公開」の根拠にしない。** HF の 401（`Invalid username or password.`）は「非公開」ではなく「その ID が存在しない」場合にも返る。2026-08-26 再実測: `Qwen/Qwen3.8-Max` は 401、org 一覧には公開済みの `Qwen/Qwen3.8-2.4T-A95B` がある。
  対象 org（登録ベンダーから機械的に導く。ベンダー登録が増えたらこの列を更新する）: `Qwen` / `moonshotai` / `deepseek-ai` / `meta-models` / `mistralai` / `zai-org` / `openai` / `google` / `Amazon-FMR`（B-097採用、2026-12-13。AWS は kit の利用ツールなので登録ベンダーとして扱う。実例: `Amazon-FMR/Ergo` は作成 11/23 で、二次が 12/1 に報じるまで検出できなかった。2026-12-13 時点の一覧は `Ergo` と派生3件の計4件）
  第三者量子化（`-GGUF` / `-AWQ` / `-MLX` 等）の存在を公開の根拠にしない。当初のゲートウェイ拒否は 2026-08-03 に解消済みで、許可リスト待ちではない。

### GitHub Copilot CLI Releases
- URL（一次）: https://github.com/github/copilot-cli/releases
- URL（参考）: https://github.com/github/copilot-cli/blob/main/changelog.md
- 取得方法: WebFetch（毎日）→ 失敗時 WebSearch
- 注目点: 安定版（`vX.Y.Z`）と pre-release（`-0` / `-1` サフィックス）の両方。pre-release は日次で刻まれる。**安定版のリリース本文から、CLI フラグの削除・サブコマンドの再編・JSON 出力形状の変更を別枠で全件拾う。これらは `github.blog/changelog` には載らない**（B-074採用、2026-10-19）
- 頻度: 毎日確認
- 備考: WebFetch安定継続。**pre-releaseはWebSearchでは拾いにくいため必ずWebFetchで取得すること**。`changelog.md` よりreleasesページの方が新しい情報が載る場合があるため、releasesページを一次ソースとする。pre-releaseはダイジェスト上では安定版と1項目に集約してよい
  安定版が数日〜2週間ぶりに出たときは、その間の pre-release の破壊的変更が1版にまとまる。リリース本文は要約させず全件列挙させ、該当する変更は「新機能」に混ぜず「破壊的変更」として書く（B-074。実例: 9/16 の `v1.0.85` で `copilot plugins list --json` の出力が配列に変わり、`--kind` / `--scope` が削除された）

### GitHub Copilot Changelog（github.blog）
- URL: https://blog.github.com/changelog/ （B-096採用、2026-12-13。旧 `github.blog/changelog/` は 301 で転送される）
- URL（Copilot ラベル）: https://blog.github.com/changelog/?label=copilot
- RSS URL（補助・全ラベル）: https://blog.github.com/changelog/feed/
- 検索キーワード（WebSearch用）: `GitHub Copilot changelog update 2026`
- 取得方法: WebFetch（Copilot ラベル URL）→ 失敗時 WebSearch
- 注目点: Copilot App / CLI / 対応モデル追加（Fable 5 GA 等）の大型アップデート、**および `GitHub Copilot weekly releases — <月日>` のまとめエントリ**（B-052採用、2026-10-19）。公式一次ソースの中で最速の傾向
- 頻度: 毎日確認
- 備考: 2026-06-05〜06-10 の改善メモで3回提案され採用（B-002、2026-06-10）。2026-07-29〜08-03 はゲートウェイ拒否だったが **08-04 に復旧し WebFetch 一次へ復帰**（B-023採用、2026-08-06）。08-04 の復旧直後に Copilot からの Gemini 2.5 Pro / Gemini 3 Flash 廃止と Enterprise teams model policy targeting を検出しており、**WebSearch 運用では取りこぼしていた項目が一次取得で拾えている**。08-06 に本文取得を再確認（最上位は 8/4 の Billing Preview app 退役）。ラベル URL のほうが Copilot 項目に絞れるので一次はそちらを使う
  **weekly releases のまとめエントリは、VS Code / Visual Studio / JetBrains / Copilot CLI の各リリース内容を集約しており、個別の changelog エントリにも各リポジトリの releases にも載らない項目を含む。** IDE 側の変更を拾う唯一の経路なので、まとめエントリは必ず本文まで開く（B-052）
  **2026-12-02 に `github.blog/changelog/` が 301 で `blog.github.com/changelog/` へ移った**（B-096採用、2026-12-13）。転送先が許可ドメイン外だったため、12-02〜12-12 は一次を読めなかった。2026-12-13 に `blog.github.com` を許可ドメインに追加し、`curl` で一覧と Copilot ラベルの 200 を確かめた（最上位は 12/12）。**採用後の最初のセッションは、12/2 以降の Copilot ラベルの全エントリを読み直す。**
  RSS（`/changelog/feed/`）は 200 / `application/rss+xml` だが、**全ラベルの直近10件しか入らない**（ラベル別の feed URL も同じフィードへ転送される）。1日に10件を超える日は取りこぼすので、一次は Copilot ラベルの HTML にし、RSS は見出しの照合に使う。個別記事の URL（`/changelog/2026-…`）が同じ転送を受けるかは未測定

### Windows Command Line ブログ（Intelligent Terminal）
- URL: https://devblogs.microsoft.com/commandline/
- 取得方法: WebFetch（2026-08-23 に一覧・個別記事とも本文取得を確認）→ 失敗時 WebSearch
- 注目点: Intelligent Terminal の版更新、組み込みエージェントの追加と入れ替え、ローカルモデル（BYOM）対応、WSL 内でのエージェント実行、エージェント選択のポリシー制御
- 頻度: 週1回確認（更新は月1本程度）
- 備考: B-042採用（2026-10-19）。未登録だったため Intelligent Terminal 0.2（8/10）を13日間検出できなかった。
  **GitHub Copilot Changelog では代替できない。** Intelligent Terminal は Copilot 以外のエージェント（OpenCode など）を載せる側の製品で、`github.blog/changelog` には載らない。
  ⚠️ **AI / エージェント関連に限って取り上げる。** PowerToys・WSL・Run ダイアログなど AI と関係のない Windows ツールの記事が過半を占める（実例: 8/25 の PowerToys 0.101）。最上位が動いても AI と無関係なら載せない

### Cloudflare（エージェント実行基盤）
- URL（発表）: https://blog.cloudflare.com/
- RSS URL: https://blog.cloudflare.com/rss/
- URL（製品 changelog）: https://developers.cloudflare.com/changelog/
- 検索キーワード（WebSearch用）: `Cloudflare AI agent browser sandbox <月> 2026` / `Cloudflare Workers MCP <月> 2026`
- 取得方法: RSS（ブログ）→ WebFetch（changelog）→ WebSearch
- 注目点: エージェント向けブラウザとサンドボックス実行環境の提供開始と料金、既存の Playwright / Puppeteer / CDP / MCP 統合との互換性、Workers 上の MCP サーバー機能、Workers AI のモデル追加
- 頻度: 週1回確認
- 備考: B-043採用（2026-12-13）。未登録だったため、8/6 公開の Kitesurf（エージェント専用のブラウザランタイム）を18日間検出できなかった。
  2026-12-13 実測（`curl`）: ブログ RSS 200 / `application/rss+xml`、changelog の HTML 200。提案時（8/24）は両ホストとも許可ドメイン外だったが、現在は届く。
  ⚠️ **AI エージェント基盤に限って取り上げる。** ブログはネットワーク・セキュリティ・DDoS レポートが過半を占める。
  ⚠️ changelog の RSS（`/changelog/rss/index.xml`）は約10MB・1,616件あるので使わない。HTML の一覧を読む。

### OpenAI Codex CLI Releases
- URL（一次）: https://github.com/openai/codex/releases
- URL（併用一次）: https://learn.chatgpt.com/docs/changelog （→ 上の「ChatGPT & Codex Changelog」項を参照）
- 取得方法: WebFetch（GitHub releases・毎日）→ 失敗時 WebSearch。併用一次は「ChatGPT & Codex Changelog」項の手順（WebSearch）に従う
- 注目点: Codex CLI の新バージョン、機能追加、モデル切替
  - ⚠️ **このページは CLI リポジトリのリリースのみ。** Codex アプリ / プラグイン / クラウド / モデル提供の変更は載らないので、併用一次と必ず両方見る
- 頻度: 毎日確認
- 備考: GitHub releases は WebFetch 安定。併用一次は 2026-07-08 に `developers.openai.com/codex/changelog` を昇格させたが（B-003 / B-011）、**2026-08-07 に同 URL が `learn.chatgpt.com/docs/changelog` へ 308 恒久リダイレクトしたため差し替えた**（B-022 / B-026）。
  ⚠️ **台帳が 2026-07-15 以降書いていた「Codex CLI 情報は GitHub releases で完全代替可・情報欠落なし」は成り立たない。** それは changelog が併用一次として生きている間の話で、8/31 の GPT-5.4 除外・DigitalOcean Droplet プラグイン・Codex の ChatGPT Voice はいずれも CLI releases に載っていない。
  `raw.githubusercontent.com/openai/codex/main/CHANGELOG.md` も代替にならない（releases へのリンクだけで中身がない・2026-08-07 実測）。
  GitHub releases 側は pre-release（`-alpha` 系）の検出に使う。

### OpenAI Developer Blog
- URL: https://developers.openai.com/blog
- 検索キーワード（WebSearch用）: `OpenAI developer blog Codex API 2026`
- 取得方法: WebFetch（疎通確認済み・2026-07-08）→ 失敗時 WebSearch
- 注目点: Codex・API・MCP・Realtime等の開発者向け機能解説・ベストプラクティス・活用事例
- 頻度: 週1〜2回確認（月数回更新のため）
- 備考: 2026-07-08追加（B-011）。ニュース速報性は低いが、Codex Remote等の新機能の詳細解説が出る場所。大型発表時は必ず確認

### xAI / Grok Release Notes
- URL: https://docs.grok.com/developers/release-notes （B-095採用、2026-12-13。旧 `docs.x.ai/developers/release-notes` は 301 で転送される）
- URL（本文・軽い）: https://docs.grok.com/developers/release-notes.md
- 検索キーワード（WebSearch用）: `xAI Grok release update 2026` / `Grok new features 2026`
- 取得方法: WebFetch → 失敗時 WebSearch
- 注目点: Grok新バージョン、Custom Skills等の機能追加、API変更、料金変更
- 頻度: 毎日確認
- 備考: **疎通未確認の宿題ソース**（2026-05-28〜06-03で複数回改善メモに記録）。次回ダイジェスト生成時にWebFetch疎通を試行し、結果に応じて取得方法欄を更新すること。`x.ai/build/changelog` は 2026-06-07 のメモで一次ページと確認済み（B-005採用）。WebFetch失敗時はWebSearch運用（Musk の X 投稿で予告 → 公式ドキュメントで詳細確認のパターンが多い）
  疎通の宿題は解消した。`docs.x.ai` は 2026-10-19 にゲートウェイ拒否が解消し、日付つきの本文を取得できた（10-19〜10-21 の3日続けて確認）。WebSearch 運用では 10/14 の版更新・退役を5日間検出できていなかった。旧候補の `x.ai/news`・`x.ai/build/changelog` はオリジン403で、許可リストに足しても読めないので URL から外した（B-084採用、2026-10-21）
  **2026-12-01 に `docs.x.ai` が 301 で `docs.grok.com` へ移った**（B-095採用、2026-12-13）。転送先が許可ドメイン外だったため、12-01〜12-12 は一次を読めなかった。2026-12-13 に `docs.grok.com` を許可ドメインに追加し、`curl` で HTML と `.md` 版（`text/markdown` / 20,225 bytes）の 200 を確かめた。`.md` 版の見出しは `## November` のような月単位で、その下に `### 項目名` が並ぶ（最上位は `## November` の `grok-build-0.1 end of life`）。**日付ではなく、月ごとの `### ` 見出しの集合を前回と比べる。** 同じ移設で Cursor は製品名を Grok Build に改めたと告知している。`cursor.com` 側の URL は、転送を検出してから扱う

### Google DeepMind Blog / Google Research
- URL: https://deepmind.google/blog/ （旧 `/discover/blog/` は 301 で転送される。B-092採用の関連、2026-12-13）
- RSS URL: https://deepmind.google/blog/rss.xml （B-103採用、2026-12-24）
- RSS URL（休止中）: https://research.google/blog/rss
- 検索キーワード（WebSearch用）: `Google DeepMind Gemini research 2026`
- 取得方法: RSS → WebFetch → WebSearch
- フィード本文: 要検証（XML応答確認済み、本文の有無は初回実行時に確認すること）
- 注目点: 新モデル（Gemini Ultra/Pro/Flash）の技術発表、ベンチマーク結果
- 頻度: 毎日確認
- 備考: RSS 403が2026-04-03以降継続中（2026-04-14時点）。WebSearch をプライマリに変更。RSS復旧時は取得方法を `RSS → WebSearch` に戻すこと。DeepMind固有の記事がフィードに含まれない場合は `deepmind.google/blog/rss.xml` の疎通を再調査すること
  2026-12-24 に RSS の一次として `deepmind.google/blog/rss.xml` を加え、取得方法を RSS 一次へ戻した（B-103採用、2026-12-24）。同日のクラウドの巡回がこの RSS から 12/22 の「Bringing real-time security oversight to AI agents」を拾い、12/24 号に載せた（The Keyword の RSS には無い記事）。2026-12-24 実測（`curl`）: 200 / `application/xml` / 100件。上の「RSS 403」は `research.google/blog/rss` の記録で、こちらは休止中のまま残す。
  新着は、`.last-check-state.md` に残した最上位（日付と slug）に加えて、日付ごとの item 数でも判定する（「Claude Platform Release Notes」と同じ軸）。過去の日付で後から入る項目があるとみられる（「Introducing Gemini Helium」の `pubDate` は 12/08 だが、提供開始は 12/18 だった）。
  載せるのは、製品・API・安全機構の提供に関わる記事に限る。The Keyword・Gemini API Changelog・Google Antigravity と重なる話題は1件に寄せる。

### Google Antigravity（ブログ / Changelog）
- URL: https://antigravity.google/blog/
- RSS URL: https://antigravity.google/blog/rss.xml
- URL（Changelog）: https://antigravity.google/docs/changelog/ （`https://antigravity.google/changelog` は 301 でここへ転送される）
- 検索キーワード（WebSearch用）: `Google Antigravity changelog 2026` / `Google Antigravity new features <月> 2026`
- 取得方法: RSS（ブログ）→ WebFetch → WebSearch。Changelog は毎日 WebFetch で読み、`Latest` の版が読み取れなければ `curl` で取る
- フィード本文: 要約のみ（`description` は 60〜157 字で、`content:encoded` は無い）。本文は記事 URL を WebFetch で読む
- 注目点: App / CLI / モバイルの新機能、対応モデル、プラン別の提供範囲と地域制限
- 頻度: 毎日確認
- 備考: B-102採用（2026-12-24）。Google のコーディングエージェントの一次で、`interests/ai-tools.md` の「AIエージェント全般」に当たるが、登録ソースが無かった（実例: 12/17 の「Introducing Agent View in Antigravity CLI」と 12/18 の「Gemini Helium in Google Antigravity」は、12/24 号まで載っていない）。
  2026-12-24 実測（`curl`）: RSS 200 / `text/xml` / 44件、Changelog 200 / `text/html` / 764,272 bytes。
  `<category>` が `Science` の記事（研究事例。12/15 の3本など）は載せない。
  **Changelog も毎日読む（kit 指示、2026-12-24）。** ブログに出ない変更がある（実例: 12/22 の App `v2.43.0` は Remote Agents を個人向けの全プランに広げたが、ブログには無い）。Changelog は製品ごとの節（Antigravity App / Antigravity CLI / IDE extensions / Antigravity SDK / Antigravity IDE）に分かれ、IDE extensions はエディタ別にさらに分かれる。各系列の最新版には `Latest` の印が付く（2026-12-24 時点で10系列）。系列ごとに `Latest` の版と日付を `.last-check-state.md` に残し、翌日は前回の版より上にある版と、版番号の無い `Model launch` の項目を全件読む（`fetch-flow.md`「日付降順ページの差分判定」）。載せるのは機能追加と提供範囲（プラン・地域・対応モデル）の変更で、修正だけの版は載せない。
  **採用後の最初のセッションは、ブログと Changelog の 12/17 以降のエントリを読み直す。**
  掲載節: `## Google`。

### Google Workspace Admin Release Calendar
- URL: https://support.google.com/a/table/7702199
- 取得方法: WebFetch → WebSearch
- 注目点: Workspace管理者向けリリース予定一覧。ロードマップに相当
- 頻度: 週1〜2回確認（更新頻度が低いため）
- 備考: 2026-11-23 以降、この URL は 301 で `knowledge.workspace.google.com/admin`（管理者向けヘルプのトップ）へ転送される。**リリースカレンダーそのものの移設先は特定できていない。** 許可ドメインに `knowledge.workspace.google.com` を 2026-12-13 に追加した。移設先のページを見つけたら URL を差し替える。それまでは WebSearch（`Google Workspace release calendar <月> 2026`）で確かめる（B-092採用の関連、2026-12-13）

### Cursor Changelog
- URL（優先）: https://cursor.com/changelog
- URL（フォールバック）: https://cursor.com/blog
- RSS URL: https://cursor.com/changelog/rss.xml
- 検索キーワード（WebSearch用）: `Cursor changelog new features 2026`
- 取得方法: RSS（changelog/rss.xml）→ WebFetch（changelog）→ WebSearch
- 注目点: 新機能、エージェント改善（Subagents / Cloud Agents / Router）、IDE統合、料金変更、Team/Enterprise 管理機能
- 頻度: 毎日確認
- 備考: **公式RSS を 2026-07-26 に発見**（B-012採用）。curl 実測 200 / `application/rss+xml` / 138,344 bytes / item 50件 / `content:encoded` に本文全文（＝RSS 1回で要約まで完結し追加 WebFetch は不要）。HTML 側に `<link rel="alternate" type="application/rss+xml">` 宣言がないため自動検出では見つからない。
  **2026-08-04 に復旧し RSS 一次で確定**（B-023採用、2026-08-06）。07-26〜08-03 は「ローカル200・クラウド403」の併存で未復旧扱いとしていたが、08-04 にスケジュールタスク側の環境で 200 を確認し、以降 08-05 / 08-06 も本文取得に成功している（08-06 実測 131,910 bytes・最上位は 8/3 の Google Workspace Plugins）。
  ⚠️ この 8/3 エントリは 08-04 のセッションで取りこぼし 08-05 に1日遅れで検出した。降順ページなので `fetch-flow.md`「日付降順ページの差分判定」を必ず適用する（参照先を修正、B-024採用、2026-10-20）。
  `cursor-changelog.com/feed`（旧・代替候補）は**削除した**。応答なし（curl exit 92 / HTTPコード 000）で、DNS がドメインパーキング系への CNAME になっており内容を信頼できない。

### Cursor Forum Announcements
- URL（優先）: https://forum.cursor.com/c/announcements/11.rss
- URL（フォールバック）: https://forum.cursor.com/c/announcements/11.json
- RSS URL: https://forum.cursor.com/c/announcements/11.rss
- 検索キーワード（WebSearch用）: `Cursor forum announcements model now available 2026`
- 取得方法: RSS → JSON → WebSearch
- 注目点: **新モデルの Cursor 提供開始告知**とその価格・CursorBench スコア・Zero Data Retention 対応可否。changelog と重複する記事（Cursor Router 等）は片方に統合する
- 頻度: 毎日確認
- 備考: 2026-07-26 追加（B-012採用）。curl 実測 200 / `application/rss+xml` / 81,504 bytes / item 25件。投稿者は Cursor スタッフのみで一次情報。
  2026-07-27〜08-03 はゲートウェイ拒否で到達不可だったが、**08-04 に復旧し RSS 一次で確定**（B-023採用、2026-08-06。08-06 に Announcements カテゴリの item 取得を再確認）。
  **changelog との役割が違う**: changelog RSS 全50件を全文検索して `Opus 5` 0件 / `GPT-5.6` 0件 / `Sonnet 5` 0件 / `Zero Data Retention` 0件。**モデル提供開始告知はフォーラム側にしか出ない**（例: `Claude Opus 5 now available!` 2026-07-24）。changelog だけでは「Cursor で Opus 5 が使えるようになった」を取り逃す。
  ⚠️ カテゴリIDは **11**。`/c/announcements/8.rss` は 301 で `/c/support/help/8.rss` に転送され Help カテゴリが 200 で返るため、バイト数だけ見ると成功に見える。IDは https://forum.cursor.com/categories.json で確認できる。

### Meta AI / Muse
- URL（発表）: https://ai.meta.com/blog/
- URL（開発者ブログ）: https://dev.meta.ai/resources/blog
- URL（製品）: https://dev.meta.ai/products/muse-code ・ https://dev.meta.ai/products/meta-model-api
- URL（ドキュメント）: https://dev.meta.ai/docs/muse-code
- URL（重み公開）: https://huggingface.co/api/models?author=meta-models&sort=createdAt&direction=-1&limit=10
- 検索キーワード（WebSearch用）: `Meta Muse Code release <月> 2026` / `Meta Muse Spark model release <月> 2026`
- 取得方法: WebFetch（ブログ一覧2本）→ WebSearch。重み公開は Hugging Face 項の手順
- 注目点: Muse Code（ターミナル型コーディングエージェント）の更新と提供形態、Meta Model API の料金ティアとデータ利用条件、Muse Spark / Ember / Glimmer 系の新版
- 頻度: 毎日確認
- 備考: B-037採用（2026-12-13）。未登録だったため、8/5 公開の Muse Code を11セッション検出できなかった。以後も Muse Ember（11/9）や Ember 1.1（12/8）を二次だけで載せている。
  2026-12-13 実測（`curl`）: 上の5 URL はすべて 200。提案時（8/17）は3ホストとも許可ドメイン外だったが、現在は届く。`ai.meta.com/blog/` と `dev.meta.ai/resources/blog` は HTML に記事リンクが入っている。
  ⚠️ **RSS は無い**（`ai.meta.com/blog/rss/` はトップへ転送される）。一覧の href の集合を `.last-check-state.md` に残し、前回との集合差分で新着を判定する（B-079 と同じ軸）。
  ⚠️ **料金専用の URL は特定できていない**（`dev.meta.ai/pricing`・`/docs/pricing` は 404）。単価は Meta Model API の製品ページとモデル別ページ（`dev.meta.ai/models/<slug>`。例: `/models/muse-ember`）で確かめる。同じモデルに標準と Contributor（入出力を学習に使わせる代わりに安い）の2ティアがあるので、どちらの値かを書く。
  `research.meta.ai/blog/` は 308 でトップへ戻るので、研究側の一覧には使わない。
  掲載節: `## Cursor / xAI / Devin / その他エージェント`（ビューアのカテゴリでは「Cursor / xAI」に入る）。

### DeepSeek
- URL（料金）: https://api-docs.deepseek.com/quick_start/pricing/
- URL（更新履歴）: https://api-docs.deepseek.com/updates/
- URL（重み公開）: https://huggingface.co/api/models?author=deepseek-ai&sort=createdAt&direction=-1&limit=10
- 検索キーワード（WebSearch用）: `DeepSeek API pricing change <月> 2026` / `DeepSeek V4 release weights <月> 2026`
- 取得方法: WebFetch（更新履歴・料金）→ WebSearch。重み公開は Hugging Face 項の手順
- 注目点: 新チェックポイントの重み公開、API 料金の改定とその発効日時、context と output の上限
- 頻度: 毎日確認（更新履歴）。料金ページは、更新履歴が料金に触れた日と週1回
- 備考: B-036採用（2026-12-13）。未登録だったため、8/13 告知・8/16 発効の値上げ（最大 1,100%）を発効当日まで検出できなかった。値上げは changelog 型のソースには載らないので、料金ページを別に見る。
  2026-12-13 実測（`curl`）: 料金 200、更新履歴 200（最上位は `Date: 2026-11-13`）。提案時（8/16）は許可ドメイン外だったが、現在は届く。末尾のスラッシュが無い URL は 302 でスラッシュつきへ転送される。
  更新履歴は `Date: YYYY-MM-DD` の日付降順なので、`fetch-flow.md`「日付降順ページの差分判定」に従う。料金は `fetch-flow.md`「料金ページの差分判定」に従う。
  同じ型の欠落が他のオープンウェイト系ベンダー（Moonshot / Z.ai / MiniMax）にもある。足すときは本項と同じ3点（料金・更新履歴・重み公開）で1項にまとめる。
  掲載節: `## Cursor / xAI / Devin / その他エージェント`。

### Orca（Stably AI・エージェント開発環境）
- URL（一次）: https://github.com/stablyai/orca/releases
- RSS URL: https://github.com/stablyai/orca/releases.atom
- URL（見出しつきの要約）: https://orca.dev/changelog （B-089採用、2026-12-13。旧 `www.onorca.dev/changelog` は 307 で転送される）
- 検索キーワード（WebSearch用）: `Orca ADE Stably AI release 2026`
- 取得方法: RSS（releases.atom）→ WebFetch（GitHub releases）→ WebFetch（orca.dev/changelog）→ WebSearch
- 注目点: デスクトップ版 `vX.Y.Z` の新機能、対応エージェントの追加（Claude Code / Codex / Cursor CLI など）、エージェント連携の破壊的変更、`orca` CLI、SSH リモート実行
- 頻度: 毎日確認
- 備考: 2026-10-14 追加（kit 指示）。複数のコーディングエージェントを git worktree ごとに並列実行するデスクトップアプリで、kit が作業環境として使っている。GitHub `stablyai/orca`（MIT）。
  2026-10-14 ローカル実測: `releases.atom` 200 / `application/atom+xml` / 1,790,902 bytes / entry 10件 / `content` にリリース本文の全文。GitHub releases の HTML も WebFetch で本文が展開される。
  ⚠️ **クラウドからの到達は未検証。** `github.com` は既定の許可一覧に入っているので通る見込み。`www.onorca.dev` は許可ドメインの追加を 10-14 に依頼した。拒否されたら `fetch-flow.md` どおり切り分けて台帳に記録する。
  ⚠️ **同じ一覧にモバイル版（`mobile-android-vX.Y.Z`・pre-release）が混ざる。** デスクトップ版の新着判定から外し、別系統として扱う。
  ⚠️ **Atom の `<updated>` は公開時刻ではなく最終編集時刻である**（例: `v1.4.223` は公開 10/8 22:09Z、`<updated>` は 10/9 01:15Z）。新着は日付ではなく、前回記録した版番号より上にある版で判定する（B-082 と同じ軸）。
  ⚠️ **1版の本文が最大約18万字と重い**（`v1.4.224` は 181,876 字）。WebFetch では先頭しか読めないので、版番号は Atom から取り、要約は `onorca.dev/changelog` の見出しと箇条書きを使う。
  ⚠️ **`onorca.dev/changelog` は間引きされた要約である。** 2026-10-14 時点で `1.4.222`（10/7）が載っていない。版の有無は GitHub で判定し、changelog は見出しを取る用途に限る。個別ページは `/changelog/1-4-224` 形式。
  **2026-11-16 に要約ページが `orca.dev/changelog` へ移った**（B-089採用、2026-12-13）。旧 `www.onorca.dev/changelog` は 307 で `orca.dev/changelog?__orca_moved=1&` へ転送される。上の備考の `onorca.dev/changelog` は `orca.dev/changelog` に読み替える。2026-12-13 に `orca.dev` を許可ドメインに追加し、`curl` 200 を確かめた（最上位は December 12, 2026 の `1.4.308`）。307 は一時的な転送だが、クエリがドメイン移転を示すので URL を先に改めた。
  リリース間隔は1〜2日に1版（10/2〜10/10 で6版）。`onorca.dev` に RSS は無い（`/rss.xml`・`/feed.xml`・`/changelog/rss.xml` とも 404）。`api.github.com` はクラウドでは対象外リポジトリを 403 にするので使わない。
  掲載節: `## Cursor / xAI / Devin / その他エージェント`（ビューアのカテゴリでは「Cursor / xAI」に入る）。

### TypeSafe AI（System One モデル Jev）
- URL（一次・新着検出）: https://typesafe.ai/sitemap.xml
- URL（ブログ一覧）: https://typesafe.ai/blog
- URL（モデル仕様・料金）: https://docs.typesafe.ai/models
- URL（docs 目次）: https://docs.typesafe.ai/llms.txt
- 検索キーワード（WebSearch用）: `TypeSafe AI Jev announcement 2026` / `TypeSafe "System One" model update 2026`
- 取得方法: WebFetch（sitemap.xml で新しい `/blog/<slug>` を検出 → 個別記事）→ WebFetch（docs/models）→ WebSearch
- 注目点: Jev の新版（`jev-1.x`）とエイリアス（`jev-latest` / `jev-preview`）の移動、料金、コンテキスト長、レート制限、早期アクセスから一般提供への移行、資金調達・提携（ブログの Company News）
- 頻度: 毎日確認（2026-10-14 時点で記事は sitemap 全体で7本。差分が無い日は記録だけにする）
- 備考: 2026-10-14 追加（kit 指示）。文章を生成せず、型付きの質問（Choice / Score / Noul）に確率と confidence つきの答えを返す「System One」モデルの API。2026-10-14 時点の `docs/models` は `jev-1.13.0`（`jev-latest`・`jev-preview` とも同じ版）、入力 $0.042 / 100万トークン・出力無料、リクエスト全体 64k トークン、レート制限 100K トークン/秒・80 リクエスト/秒。
  2026-10-14 ローカル実測: `sitemap.xml` 200 / `text/xml`、`llms.txt` 200 / `text/plain` / 16,655 bytes。
  ⚠️ **クラウドでは許可ドメイン（`typesafe.ai` / `docs.typesafe.ai`）が要る。** 10-14 に kit へ追加を依頼した。拒否されたら `fetch-flow.md` どおり WebSearch に倒し、台帳に記録する。
  ⚠️ **RSS は無い**（`/rss.xml`・`/feed.xml`・`/blog/rss.xml`・`/blog/feed.xml` とも 404）。
  ⚠️ **一覧にも個別記事にも公開日が無い。** ページ下部の「Oct 13, 2026, 11:26 PM UTC」はサイトのビルド時刻で、確認した4記事とも同じ値だった。これを公開日として書かない。新着は sitemap の `/blog/<slug>` 集合を `.last-check-state.md` に残し、前回との集合差分で判定する（B-079 と同じ軸）。出来事の日付は記事本文か二次で確定する。
  ⚠️ **一覧に出ない記事がある。** `/blog/jack-jill-jev-case-study` は sitemap にだけ載っていた。sitemap を正とする。
  `docs.typesafe.ai` は Mintlify。`/changelog`・`/release-notes`・`/pricing` は 404 なので、仕様の変化は `docs/models` と `llms.txt` の内容で見る。`GET https://api.typesafe.ai/v1/models` は API キーが要るので使わない。
  掲載節: `## Cursor / xAI / Devin / その他エージェント`（ビューアのカテゴリでは「Cursor / xAI」に入る）。

### Aqua Voice（音声入力アプリ）
- URL（一次）: https://aquavoice.com/changelog
- RSS URL（ブログ）: https://aquavoice.com/blog/rss.xml
- URL（料金）: https://aquavoice.com/pricing
- URL（API 仕様）: https://aquavoice.com/docs/api
- 検索キーワード（WebSearch用）: `Aqua Voice changelog 2026` / `Aqua Voice Avalon model update 2026`
- 取得方法: WebFetch（changelog）→ RSS（ブログ）→ WebSearch
- 注目点: デスクトップ版（Mac・Windows）、iOS、Android、CLI の新機能、音声認識モデル Avalon の版、料金とプラン、API の変更、Claude・ChatGPT・Cursor・Codex への入力に関わる機能
- 頻度: 毎日確認
- 備考: 2026-12-13 追加（kit 指示）。kit が作業環境として使っている音声入力アプリ。
  2026-12-13 実測（クラウド・`curl`）: `changelog` 200 / `text/html`（日付つきエントリ62件。最上位は `November 22, 2026 · 1.1.17 · iOS`、次が `November 14, 2026 · 0.21.51 · Mac, Windows` の Aqua Pen）、`blog/rss.xml` 200 / `application/rss+xml` / 57件（最上位は 11/23）、`pricing` 200、`docs/api` 200。許可ドメインに `aquavoice.com` を同日追加した。
  changelog は日付降順で、見出しは `日付 · 版 · OS` の形。OS ごとに版番号の系列が違う（デスクトップ `0.21.x`、iOS `1.1.x`、Android `0.1.x`）ので、新着は `fetch-flow.md`「日付降順ページの差分判定」に従い、前回記録した最上位エントリ（日付と版と OS）より上で判定する。
  ⚠️ **changelog に RSS は無い**（`/changelog/rss.xml`・`/rss.xml`・`/feed.xml` とも 404）。ブログの RSS は使い方の解説記事（`iPad Dictation` など）が半分ほど混ざるので、`Introducing` や版の告知だけを拾う。
  ⚠️ **Avalon はサーバー側で更新され、アプリの版に現れないことがある。** モデルの版は changelog とブログの記述で確かめる（2026-12-13 時点の既定は Avalon 1.5）。
  料金の基準値（2026-12-13）: Free は 2,000語まで、Pro は月 $12（年払い $10）、Max は月 $24（年払い $19）、Business は年払いで1席 $19。料金ページは changelog が料金に触れた日だけ開く。
  `withaqua.com/changelog` は旧サイトの古い changelog なので使わない。
  掲載節: `## Cursor / xAI / Devin / その他エージェント`（ビューアのカテゴリでは「Cursor / xAI」に入る）。

### 音声機能の横断確認（登録済みソースから拾う）
- 取得方法: 新しい URL は足さない。下の対応表のソースを読むときに、音声の項目を落とさず拾う
- 注目点: 音声入力、音声対話、リアルタイム音声 API、文字起こしの新機能、料金（音声入出力の単価）、対応プランと地域、退役
- 頻度: 毎日確認（各ソースの巡回に含める）
- 備考: 2026-12-13 追加（kit 指示）。音声は `interests/ai-tools.md` の「クリエイティブ系」の除外に入れない。
  対応表（ツール: 音声が載るソース）:
  - ChatGPT の音声（ChatGPT Voice・Live Dictation）: ChatGPT Release Notes ／ ChatGPT & Codex Changelog
  - OpenAI の音声 API（Realtime API・GPT-Live 系）: OpenAI Platform Changelog・料金ページ ／ OpenAI モデル退役一覧
  - Codex の音声通話: OpenAI Codex CLI Releases ／ ChatGPT & Codex Changelog
  - Claude の音声モード: Claude Release Notes ／ Claude Blog。Claude Code の音声入力は Claude Code Changelog
  - Gemini Live: Gemini App Release Notes。Live API と音声の単価は Gemini API Changelog と料金ページ。Meet の音声翻訳は Workspace Updates
  - Grok Voice: xAI / Grok Release Notes
  - Cursor の Voice Chat: Cursor Changelog
  - Orca の音声入力: Orca の releases
  - Devin: Devin Release Notes
  - Microsoft（Copilot の音声・MAI-Voice・MAI Transcribe）: 02_ai-news-Copilot の担当
  音声専用の節は作らず、各ツールの節に置く（ビューアのカテゴリを増やさない）。更新タグは他の項目と同じ基準で付ける。
  TestingCatalog など二次で音声の新機能を見つけたら、上の表の一次ソースで確かめてから載せる。登録していない会社の音声合成・文字起こし（ElevenLabs / DeepL Voice 等）は載せない。

### Obsidian Changelog（AI連携に限定）
- URL（優先）: https://obsidian.md/changelog/
- URL（フォールバック）: https://obsidian.md/feed.xml （公式ブログ）
- RSS URL: https://obsidian.md/changelog.xml
- 検索キーワード（WebSearch用）: `Obsidian MCP AI plugin API 2026`
- 取得方法: RSS（changelog.xml）→ WebFetch（changelog/）→ WebSearch
- 注目点: **AI連携に限定する。** MCP 対応、AIプラグイン向け API、プラグイン API の破壊的変更、Web Clipper、AI関連の商用・チームライセンス条件。
  エディタ挙動・テーマ・同期の細目・個別コミュニティプラグインの更新は**取り上げない**。
  タイトル末尾の `(Early access)` / `(Public)` でインサイダー限定か一般公開かを必ず区別する
- 頻度: 週1〜2回確認
- 備考: 2026-07-26 追加（B-012採用）。curl 実測: `changelog.xml` → 200 / `application/xml` / 940,832 bytes / Atom entry 469件。`obsidian.md/feed.xml` → 200 / entry 42件。403なし。
  ⚠️ **AI関連の産出量は極小**: 2026年の41エントリを全文走査して AI / LLM / MCP / Claude / ChatGPT / Copilot / agent の言及は **0件**（2026-07-26 実測）。公式ブログ側も42件中2件のみ（`The future of Obsidian plugins`・`2024 Gems of the year winners`）。**該当がない週は掲載しないのが正常**であり、無理に載せないこと。
  ⚠️ リリース間隔は月1.7件相当（2026-04 は0件、03-23→05-28 に66日の空白）。毎日確認する根拠はない。
  ⚠️ `obsidian.md/changelog/rss.xml` と `obsidian.md/blog/feed.xml` は 404。正しいパスは `changelog.xml` と `feed.xml`。フォーラム（forum.obsidian.md）に **announcements カテゴリは存在しない**（Help / Bug reports / Feature requests / Developers: Plugin & API 等のみ）ので公式アナウンス経路は changelog とブログだけ。

### TestingCatalog
- URL（優先）: https://www.testingcatalog.com/
- URL（フォールバック）: https://www.testingcatalog.com/feed/
- RSS URL: https://www.testingcatalog.com/rss/
- 検索キーワード（WebSearch用）: `TestingCatalog new feature launch 2026`
- 取得方法: RSS → WebFetch（個別記事URLで詳細取得）→ WebSearch
- 注目点: AIツールの機能追加・段階的ロールアウトを追う専門メディア。403 で WebSearch 運用中の一次ソースに対する**クロスチェック**として使う
- 頻度: 毎日確認
- 備考: 2026-07-26 追加（B-012採用）。curl 実測 200 / `text/xml` / 83,831 bytes / entry 100件。前面は openresty + Fastly（Cloudflare ではない）。直近7日18件 / 直近30日71件＝**1日 2.4件**。`description` は平均138字なので詳細が必要な項目のみ記事URLを WebFetch する。
  ★**除外フィルタ必須**: タイトルに `tests` / `develops` / `preparing` / `set to` / `previews` / `to get` / `working on` を含む記事は**未発表・社内限定・リリース日なし**。実測で直近7日18件のうち10件（56%）がこれに該当した。「今日から使えるもの」として扱わず、載せるなら「近日」枠に明示する。
  ★主要4社（OpenAI / Google / Anthropic / Microsoft）以外の画像生成（FLUX / Seedream 等）と、動画・音楽の生成、登録していない会社の音声合成・文字起こしは `interests/ai-tools.md` の除外基準に該当するので落とす。主要4社の画像生成（MAI-Image 等）は対象（2026-11-06 変更）。登録済みのツール・ベンダーの音声機能も対象（2026-12-13 変更）。
  `ICYMI:` プレフィックスは既報の再掲なので重複判定に使える（公式発表の2〜3日遅れで出ることがある）。

### Simon Willison's Weblog
- URL（優先）: https://simonwillison.net/tags/ai.atom
- URL（フォールバック）: https://simonwillison.net/atom/everything/
- RSS URL: https://simonwillison.net/tags/ai.atom
- 検索キーワード（WebSearch用）: `Simon Willison Claude Code 2026`
- 取得方法: RSS（Atom）→ WebSearch
- 注目点: **新機能を実際に動かした検証結果とコード例**、公式リリースノートに載らない実装上の落とし穴。既存ダイジェストで繰り返し引用している実績あり
- 頻度: 週1〜2回確認
- 備考: 2026-07-26 追加（B-012採用）。curl 実測 200 / `application/xml` / 184,282 bytes。
  `Quoting ...` 形式（中の人の発言引用のみ）と非AIの個人投稿は落とす。
  2026-10-19 にゲートウェイ拒否が解消し、Atom の本文を取得できた（10-19〜10-21 の3日続けて確認）。取得方法欄が無かったので足した（B-084採用、2026-10-21）

### Devin Release Notes
- URL: https://docs.devin.ai/release-notes/overview
- 検索キーワード（WebSearch用）: `Devin AI release notes update 2026`
- 取得方法: WebFetch → WebSearch
- 注目点: 新機能、モデル更新、料金変更
- 頻度: 毎日確認
- 備考: WebFetch 403が2026-04-02以降継続中（2026-04-14時点）。WebSearch をプライマリに変更
  2026-10-19 にゲートウェイ拒否が解消し、本文を取得できた（10-19〜10-21 の3日続けて確認）。取得方法を WebFetch 一次へ戻した（B-084採用、2026-10-21）

### Apple Developer News / iOS 27 Release Notes
- URL: https://developer.apple.com/news/
- URL（release notes）: https://developer.apple.com/documentation/ios-ipados-release-notes
- 検索キーワード（WebSearch用）: `Apple Intelligence Extensions developer 2026` / `iOS 27 release notes AI`
- 取得方法: WebSearch → WebFetch
- 注目点: Apple Intelligence Extensions の API 仕様・Claude 統合の続報、iOS 27 / macOS 27 の AI 機能
- 頻度: 毎日確認（秋の iOS 27 GA まで。GA 後に頻度見直し）
- 備考: WWDC 2026 を機に追加（B-009採用、2026-06-10）。`apple.com/newsroom` は 403 のため WebSearch プライマリ

### X (トレンド検索)
- 取得方法: WebSearch
- 検索キーワード例:
  - `AI new tool release`
  - `LLM update announcement`
  - `Claude Code`
  - `AI agent launch`
  - `AIツール 新機能`
  - `coding agent release`
  - `Elon Musk Grok update`
- 注目点: 話題のAIツール、バズっている技術トピック
- 頻度: 毎日確認

---

## 大型イベント期間中の追加運用

Microsoft Build / Google I/O / OpenAI DevDay / Anthropic イベント等の大型カンファレンス期間中は、公式アジェンダ・プレビュー記事・リアルタイムレポートが並列で発生するため、通常の日次取得では取りこぼしが多い。**イベント当日と翌日は以下の追加検索を必須手順とする**。

### 追加WebSearchクエリ（テンプレート）

イベント名を `<event>` に置き換えて以下を順に実行：

- `<event> <YYYY-MM-DD> day <N> announcement`
- `<event> <YYYY-MM-DD> recap`
- `<event> <YYYY-MM-DD> live blog`
- `<event> keynote announcement <YYYY>`
- `site:techcrunch.com <event> <YYYY>` / `site:theverge.com <event> <YYYY>`

### 主要イベントの想定タイミング

- **Microsoft Build**: 例年5月中下旬
- **Google I/O**: 例年5月中旬
- **OpenAI DevDay**: 例年10月前後（不定期に追加開催あり）
- **Anthropic イベント**: 不定期（モデルリリースに合わせて開催）

### クラウドパートナー発表の検出

AWS / Azure / GCP がAnthropic・OpenAI等のモデル提供を開始する発表は、**公式 news ページの WebSearch では拾えないことがある**（例: 2026-06 の AWS Bedrock × OpenAI モデル提供開始は `openai.com/index/` 経由で初検出）。期間中は以下も併用：

- `site:aws.amazon.com/blogs <Anthropic|OpenAI> <YYYY>`
- `site:openai.com/index <partnership|integration> <YYYY>`
- `site:anthropic.com <AWS|Azure|GCP> <YYYY>`