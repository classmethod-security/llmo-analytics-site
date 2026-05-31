# llmo-analytics-site

Marketing landing for **LLMO Analytics** — published to `https://llmo.yotsuyanagi.net`.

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

- `NEXT_PUBLIC_PORTAL_URL` — production portal URL (default: `https://portal.llmo.yotsuyanagi.net`)
