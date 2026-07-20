import { ThemeTile } from "@/components/ThemeTile";
import { getEntryCountForTheme, getThemes } from "@/lib/data";

export default function Home() {
  const themes = getThemes();

  return (
    <div className="mx-auto max-w-[1040px] px-6 py-10 sm:px-8">
      <div className="mb-8">
        <h1 className="font-serif text-[22px] font-medium">
          何について知りたいですか
        </h1>
        <p className="mt-1.5 text-[13px] text-ink-faint">
          テーマを選ぶと、既存の記事・動画・インタビューを媒体を横断して一覧できます。このサイト自体は記事を持ちません。
        </p>
      </div>
      <div className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 md:grid-cols-3">
        {themes.map((theme) => (
          <ThemeTile
            key={theme.id}
            theme={theme}
            index={theme.order}
            count={getEntryCountForTheme(theme.slug)}
          />
        ))}
      </div>
    </div>
  );
}
