import type { Metadata } from "next";
import Script from "next/script";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "しずおか経営サポート Knowledge Portal",
    template: "%s | しずおか経営サポート Knowledge Portal",
  },
  description: "既存の記事・動画・インタビューへ最短距離で案内する、知識の地図です。",
};

const THEME_INIT_SCRIPT = `
try {
  var stored = localStorage.getItem("kp-theme");
  if (stored === "light" || stored === "dark") {
    document.documentElement.dataset.theme = stored;
  }
} catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full" suppressHydrationWarning>
      <body className="flex min-h-full flex-col bg-paper text-ink antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <SiteNav />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
