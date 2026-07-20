import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LinkCard } from "@/components/LinkCard";
import {
  getAllTags,
  getEntriesByTag,
  getThemeBySlug,
  mergeDuplicates,
} from "@/lib/data";

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ slug: encodeURIComponent(tag) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);
  return {
    title: `#${tag}`,
    description: `「${tag}」タグが付いた記事・動画を、テーマを横断して一覧しています。`,
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);
  const entries = getEntriesByTag(tag);
  if (entries.length === 0) notFound();

  const mergedEntries = mergeDuplicates(entries);

  return (
    <div className="mx-auto max-w-[1040px] px-6 py-10 sm:px-8">
      <div className="border-b border-line pb-6">
        <p className="mb-2 text-[12px] text-ink-faint">
          <Link href="/" className="hover:text-accent">
            ホーム
          </Link>{" "}
          ／ タグ
        </p>
        <h1 className="font-serif text-[24px] font-medium">#{tag}</h1>
        <p className="mt-2 text-[13.5px] text-ink-soft">
          このタグが付いた記事・動画を、テーマを横断して一覧しています。同じ内容が複数媒体に掲載されている場合は、1枚のカードにまとめて表示します。
        </p>
      </div>

      <div>
        {mergedEntries.map(({ primary, medias }) => {
          const themeLabels = primary.themeIds
            .map((id) => getThemeBySlug(id)?.label)
            .filter(Boolean);
          return (
            <div key={primary.id}>
              <LinkCard entry={primary} medias={medias} />
              {themeLabels.length > 0 && (
                <p className="-mt-3 pb-3 text-[11px] text-ink-faint">
                  掲載テーマ: {themeLabels.join(" ・ ")}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
