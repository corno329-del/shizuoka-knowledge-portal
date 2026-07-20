import type { Entry, EntryMediaLink } from "@/lib/types";
import { MediaDot } from "@/components/MediaBadge";
import { TagLabel } from "@/components/TagChip";

function formatDate(value?: string): string | undefined {
  if (!value) return undefined;
  return value.replaceAll("-", ".");
}

export function LinkCard({
  entry,
  medias,
}: {
  entry: Entry;
  medias: EntryMediaLink[];
}) {
  const date = formatDate(entry.publishedDate);

  return (
    <div className="group grid grid-cols-1 gap-3 border-t border-line py-[18px] first:border-t-0 sm:grid-cols-[1fr_180px] sm:gap-5">
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          {medias.map((m) => (
            <a
              key={m.media}
              href={m.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[10.5px] text-ink-faint hover:text-accent"
            >
              <MediaDot media={m.media} />
              {m.label}
            </a>
          ))}
        </div>
        <a href={entry.url} target="_blank" rel="noopener noreferrer" className="block">
          <h4 className="font-serif text-[16.5px] font-medium leading-snug text-ink transition-colors group-hover:text-accent">
            {entry.title}
          </h4>
          <p className="mt-1.5 max-w-[60ch] text-[13px] text-ink-soft">
            {entry.description}
          </p>
        </a>
        {entry.tags.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {entry.tags.map((tag) => (
              <TagLabel key={tag} tag={tag} />
            ))}
          </div>
        )}
      </div>
      <a
        href={entry.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-row items-start gap-3 text-[11.5px] text-ink-faint sm:flex-col sm:items-end sm:gap-1.5 sm:text-right"
      >
        <span className="text-ink-soft">
          {medias.length > 1 ? `${medias.length}媒体に掲載` : entry.sourceName}
        </span>
        {date && <span className="tabular-nums">{date}</span>}
        {entry.readTimeMinutes && <span>読了 {entry.readTimeMinutes}分</span>}
      </a>
    </div>
  );
}
