import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://llmo.yotsuyanagi.net";
const TITLE = "LLMO Analytics — AI に正しく認識される、AI ブランドガバナンス";
const DESCRIPTION =
  "ChatGPT・Claude・Gemini など生成 AI が自社をどう認識しているかを計測し、誤認を改善するためのプラットフォーム。ハルシネーション計測、シェア・オブ・ボイス、外部権威性、改善提案、JSON-LD 出力まで一気通貫。";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s — LLMO Analytics" },
  description: DESCRIPTION,
  applicationName: "LLMO Analytics",
  keywords: [
    "LLMO",
    "生成AI",
    "ブランドガバナンス",
    "ハルシネーション",
    "シェア・オブ・ボイス",
    "JSON-LD",
    "schema.org",
    "B2B SaaS",
  ],
  authors: [{ name: "LLMO Analytics" }],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: SITE_URL,
    siteName: "LLMO Analytics",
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
