# llmo-analytics-site

Marketing landing for **LLMO Analytics** — published to `https://llmo.classmethod-security.jp`.

LLMO Analytics は[有限会社ハビタス](https://habitus.co.jp)が提供する、AI 時代の情報ガバナンス支援。
本サイトは「ツール (LLMO Analytics) + コンサルティング (Habitus Logic / Web Director)」の
一体サービスとして打ち出している。料金等の情報は habitus.co.jp/llmoapproach と同期する。

- Next.js 15 App Router, static export (`output: "export"`)
- Tailwind CSS v4
- Deployed via AWS Amplify Hosting (manual deploy of `out/` is also supported)

## Run locally

```
npm install
npm run dev
```

## Build

```
npm run build
# emits ./out/
```

## Env vars

- `NEXT_PUBLIC_PORTAL_URL` — production portal URL (default: `https://portal.llmo.classmethod-security.jp`)
