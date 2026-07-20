"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export type PaletteItem = {
  type: "theme" | "tag";
  label: string;
  href: string;
};

export function CommandPalette({ items }: { items: PaletteItem[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  function close() {
    setOpen(false);
    setQuery("");
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const source = q
      ? items.filter((item) => item.label.toLowerCase().includes(q))
      : items;
    return source.slice(0, 8);
  }, [items, query]);

  function go(href: string) {
    close();
    router.push(href);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-[4px] border border-line px-2.5 py-1.5 text-[12px] text-ink-faint transition-colors hover:border-line-strong hover:text-ink-soft"
      >
        探す
        <kbd className="rounded-[3px] border border-line-strong px-[5px] py-[1px] font-sans text-[10.5px]">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 pt-[15vh]"
          onClick={close}
        >
          <div
            role="dialog"
            aria-label="テーマ・タグ検索"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] overflow-hidden rounded-[6px] border border-line-strong bg-paper-raised shadow-lg"
          >
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="テーマ・タグを検索"
              className="w-full border-b border-line bg-transparent px-4 py-3 text-[14px] text-ink outline-none placeholder:text-ink-faint"
            />
            <ul className="max-h-[320px] overflow-y-auto py-1">
              {filtered.length === 0 && (
                <li className="px-4 py-3 text-[13px] text-ink-faint">
                  見つかりませんでした
                </li>
              )}
              {filtered.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => go(item.href)}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-[13.5px] text-ink transition-colors hover:bg-accent-soft"
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] text-ink-faint">
                      {item.type === "theme" ? "テーマ" : "タグ"}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
