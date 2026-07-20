import Link from "next/link";

export function SiteNav() {
  return (
    <div className="flex items-center justify-between border-b border-line px-7 py-[18px]">
      <Link href="/" className="font-serif text-[15px] leading-tight">
        しずおか経営サポート
        <span className="mt-0.5 block font-sans text-[10px] tracking-[0.16em] text-ink-faint">
          KNOWLEDGE PORTAL
        </span>
      </Link>
      <nav className="flex items-center gap-6 text-[13px] text-ink-soft">
        <Link href="/" className="hover:text-accent">
          ホーム
        </Link>
        <Link href="/about" className="hover:text-accent">
          このサイトについて
        </Link>
      </nav>
    </div>
  );
}
