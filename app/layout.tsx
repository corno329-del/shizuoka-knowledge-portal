import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "しずおか経営サポート Knowledge Portal",
  description: "既存の記事・動画・インタビューへ最短距離で案内する、知識の地図です。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="flex min-h-full flex-col bg-paper text-ink antialiased">
        <SiteNav />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
