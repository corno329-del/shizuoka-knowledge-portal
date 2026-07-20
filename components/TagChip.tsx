import Link from "next/link";

export function TagChip({ tag }: { tag: string }) {
  return (
    <Link
      href={`/tag/${encodeURIComponent(tag)}`}
      className="rounded-full border border-line-strong px-3 py-1 text-[11.5px] text-ink-soft transition-colors hover:border-accent hover:text-accent"
    >
      #{tag}
    </Link>
  );
}

export function TagLabel({ tag }: { tag: string }) {
  return (
    <Link
      href={`/tag/${encodeURIComponent(tag)}`}
      className="rounded-[3px] border border-line px-1.5 py-0.5 text-[10.5px] text-ink-faint transition-colors hover:border-accent hover:text-accent"
    >
      #{tag}
    </Link>
  );
}
