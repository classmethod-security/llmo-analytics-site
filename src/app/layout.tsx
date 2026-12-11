import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://llmo.classmethod-security.jp";
const TITLE = "LLMO Analytics by ハビタス — AI ブランドガバナンスの一体サービス";
const DESCRIPTION =
  "有限会社ハビタスが提供する、AI 時代の情報ガバナンス支援。ChatGPT・Claude・Gemini などの生成 AI が自社をどう認識しているかを計測・改善する LLMO Analytics ツールと、6 ヶ月の伴走コンサルティングを一体で提供。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s — LLMO Analytics" },
  description: DESCRIPTION,
  applicationName: "LLMO Analytics",
  keywords: [
    "LLMO",
    "生成AI",
    "ハビタス",
    "ブランドガバナンス",
    "ハルシネーション",
    "シェア・オブ・ボイス",
    "JSON-LD",
    "schema.org",
    "B2B SaaS",
    "コンサルティング",
  ],
  authors: [{ name: "有限会社ハビタス" }],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE_URL,
    siteName: "LLMO Analytics by ハビタス",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
