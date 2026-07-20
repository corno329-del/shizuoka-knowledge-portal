import Link from "next/link";
import type { Theme } from "@/lib/types";

export function ThemeTile({
  theme,
  index,
  count,
}: {
  theme: Theme;
  index: number;
  count: number;
}) {
  return (
    <Link
      href={`/theme/${theme.slug}`}
      className="flex min-h-[132px] flex-col justify-between bg-paper-raised p-6 transition-colors hover:bg-accent-soft"
    >
      <span className="text-[11px] tracking-wide text-ink-faint tabular-nums">
        {String(index).padStart(2, "0")}
      </span>
      <div>
        <h3 className="font-serif text-[17px] font-medium">{theme.label}</h3>
        <span className="mt-2.5 block text-[12px] text-ink-faint">
          {count > 0 ? `${count}件の記事・動画` : "準備中"}
        </span>
      </div>
    </Link>
  );
}
