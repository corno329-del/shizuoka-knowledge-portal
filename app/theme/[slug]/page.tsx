import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LinkCard } from "@/components/LinkCard";
import { MediaDot } from "@/components/MediaBadge";
import { TagChip } from "@/components/TagChip";
import {
  getEntriesByThemeGroupedByMedia,
  getMediaSource,
  getRelatedEntriesForTheme,
  getTagsForTheme,
  getThemeBySlug,
  getThemes,
} from "@/lib/data";

export function generateStaticParams() {
  return getThemes().map((theme) => ({ slug: theme.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const theme = getThemeBySlug(slug);
  if (!theme) return {};
  return {
    title: theme.label,
    description: theme.description,
  };
}

export default async function ThemePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const theme = getThemeBySlug(slug);
  if (!theme) notFound();

  const groups = getEntriesByThemeGroupedByMedia(slug);
  const tags = getTagsForTheme(slug);
  const totalCount = groups.reduce((sum, g) => sum + g.entries.length, 0);
  const relatedEntries = getRelatedEntriesForTheme(slug, 4);

  return (
    <div className="mx-auto max-w-[1040px] px-6 py-10 sm:px-8">
      <div className="border-b border-line pb-6">
        <p className="mb-2 text-[12px] text-ink-faint">
          <Link href="/" className="hover:text-accent">
            ホーム
          </Link>{" "}
          ／ テーマ
        </p>
        <h1 className="font-serif text-[24px] font-medium">{theme.label}</h1>
        <p className="mt-2 max-w-[560px] text-[13.5px] text-ink-soft">
          {theme.description}
        </p>
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <TagChip key={tag} tag={tag} />
            ))}
          </div>
        )}
      </div>

      {totalCount === 0 ? (
        <p className="py-16 text-center text-[13.5px] text-ink-faint">
          このテーマに紐づく記事・動画は、まだ登録されていません。
        </p>
      ) : (
        groups.map(({ media, entries }) => (
          <div key={media.key} className="border-t border-line px-0 py-1">
            <div className="flex items-center gap-2 py-5 text-[12px] tracking-[0.1em] text-ink-faint">
              <MediaDot media={media.key} />
              <span className="uppercase">{media.label}</span>
            </div>
            <div>
              {entries.map((entry) => (
                <LinkCard
                  key={entry.id}
                  entry={entry}
                  medias={[
                    {
                      media: media.key,
                      label: media.label,
                      url: entry.url,
                      sourceName: entry.sourceName,
                    },
                  ]}
                />
              ))}
            </div>
          </div>
        ))
      )}

      {relatedEntries.length > 0 && (
        <div className="mt-2 border-t border-line pt-2">
          <div className="py-5 text-[12px] tracking-[0.1em] text-ink-faint uppercase">
            こちらもおすすめ
          </div>
          <div>
            {relatedEntries.map((entry) => {
              const media = getMediaSource(entry.media);
              return (
                <LinkCard
                  key={entry.id}
                  entry={entry}
                  medias={[
                    {
                      media: entry.media,
                      label: media?.label ?? entry.media,
                      url: entry.url,
                      sourceName: entry.sourceName,
                    },
                  ]}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
