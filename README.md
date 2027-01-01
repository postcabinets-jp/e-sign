<p align="center"><img src="docs/cover.png" alt="E-Sign: Prepare documents, add signers, and collect signatures by link." width="100%"></p>

# E-Sign

**Prepare documents, add signers, and collect signatures by link.** Open-source, self-hosted alternative to DocuSign.

文書に署名者を割り当て、リンクから署名を集める電子署名アプリです。DocuSignの代わりに、自分の環境で動かせるオープンソースです。

[![CI](https://github.com/postcabinets-jp/e-sign/actions/workflows/ci.yml/badge.svg)](https://github.com/postcabinets-jp/e-sign/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-111111?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-111111?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-111111?logo=supabase&logoColor=white)

[English](#english) · [日本語](#日本語)

## English

> **Early stage.** This app has not had a security review. Try it, fork it, and build on it, but don't store real customer data in it yet.

### What it does

- **Envelopes** — create and void envelopes
- **Signers** — add and remove signers
- **Signing** — signers open a personal link and submit their signature
- **Decline** — record a signer’s refusal
- **Templates** — create and update templates

### Not built yet

- **Invitation emails** — sending an envelope only changes its status, so you share the signing link yourself

### Run it locally

You need Node.js 22 and a [Supabase](https://supabase.com) project.

1. Clone and install.

   ```bash
   git clone https://github.com/postcabinets-jp/e-sign.git
   cd e-sign
   npm install
   ```

2. Run the migration in the Supabase SQL editor.

   - `supabase/migrations/20260701000000_initial_schema.sql`

3. Create `.env.local`.

   ```bash
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

   # optional / 任意
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. Start the app and open http://localhost:3000.

   ```bash
   npm run dev
   ```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpostcabinets-jp%2Fe-sign&env=NEXT_PUBLIC_SUPABASE_ANON_KEY,NEXT_PUBLIC_SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY&project-name=e-sign)

### Stack and tests

Next.js 16 · React 19 · TypeScript 5 · Supabase · Tailwind CSS 4 · Zod 4 · Vitest 4 · pdf-lib 1

`npm test` runs unit tests for input validation. There are no end-to-end tests yet.

## 日本語

> **開発の初期段階です。** セキュリティの専門的な確認は受けていません。試用や改造は自由ですが、実際の顧客データはまだ入れないでください。

### できること

- **文書**: 署名文書の作成と無効化
- **署名者**: 署名者の追加と削除
- **署名**: 署名者が専用のリンクを開いて署名
- **署名辞退**: 署名者の辞退を記録
- **テンプレート**: テンプレートを作成・更新

### まだできないこと

- **招待メール**: 送信しても状態が変わるだけなので、署名用のリンクは自分で相手に渡します

### 手元で動かす

Node.js 22と[Supabase](https://supabase.com)のプロジェクトが必要です。

1. コードを取得して、必要なパッケージを入れます。

   ```bash
   git clone https://github.com/postcabinets-jp/e-sign.git
   cd e-sign
   npm install
   ```

2. SupabaseのSQLエディタで、次のファイルを実行します。

   - `supabase/migrations/20260701000000_initial_schema.sql`

3. 上の英語の手順3と同じ内容で`.env.local`を作ります。

4. `npm run dev`で起動し、http://localhost:3000 を開きます。

`npm test`で入力チェックの単体テストが動きます。画面を通したテストはまだありません。

## License

[MIT](LICENSE)

---

Built by [POSTCABINETS](https://post-cabinets.com) in Osaka, Japan. More projects: [github.com/postcabinets-jp](https://github.com/postcabinets-jp)
