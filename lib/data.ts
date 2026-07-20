import themesJson from "@/data/themes.json";
import mediaSourcesJson from "@/data/media-sources.json";
import entriesJson from "@/data/entries.json";
import type { Entry, MediaSource, MergedEntry, Theme } from "@/lib/types";

const themes = themesJson as Theme[];
const mediaSources = mediaSourcesJson as MediaSource[];
const entries = entriesJson as Entry[];

export function getThemes(): Theme[] {
  return [...themes].sort((a, b) => a.order - b.order);
}

export function getThemeBySlug(slug: string): Theme | undefined {
  return themes.find((t) => t.slug === slug);
}

export function getMediaSource(key: string): MediaSource | undefined {
  return mediaSources.find((m) => m.key === key);
}

export function getEntryCountForTheme(themeSlug: string): number {
  return entries.filter((e) => e.themeIds.includes(themeSlug)).length;
}

export function getEntriesByTheme(themeSlug: string): Entry[] {
  return entries.filter((e) => e.themeIds.includes(themeSlug));
}

export function getEntriesByThemeGroupedByMedia(
  themeSlug: string
): { media: MediaSource; entries: Entry[] }[] {
  const themeEntries = getEntriesByTheme(themeSlug);
  const groups = new Map<string, Entry[]>();
  for (const entry of themeEntries) {
    const list = groups.get(entry.media) ?? [];
    list.push(entry);
    groups.set(entry.media, list);
  }
  return mediaSources
    .filter((m) => groups.has(m.key))
    .map((m) => ({ media: m, entries: groups.get(m.key)! }));
}

export function getTagsForTheme(themeSlug: string): string[] {
  const themeEntries = getEntriesByTheme(themeSlug);
  const tagSet = new Set<string>();
  for (const entry of themeEntries) {
    for (const tag of entry.tags) tagSet.add(tag);
  }
  return [...tagSet];
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  for (const entry of entries) {
    for (const tag of entry.tags) tagSet.add(tag);
  }
  return [...tagSet];
}

export function getEntriesByTag(tag: string): Entry[] {
  return entries.filter((e) => e.tags.includes(tag));
}

export function getRelatedEntries(entry: Entry, limit = 3): Entry[] {
  const scored = entries
    .filter((e) => e.id !== entry.id)
    .map((e) => ({
      entry: e,
      score: e.tags.filter((t) => entry.tags.includes(t)).length,
    }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.entry);
}

// テーマに掲載中の記事とタグを共有しつつ、そのテーマには属さない記事を
// 「こちらもおすすめ」として提示する。タグの集合演算のみで、本文生成は行わない。
export function getRelatedEntriesForTheme(themeSlug: string, limit = 4): Entry[] {
  const themeTags = new Set(getTagsForTheme(themeSlug));
  const themeEntryIds = new Set(getEntriesByTheme(themeSlug).map((e) => e.id));
  const scored = entries
    .filter((e) => !themeEntryIds.has(e.id))
    .map((e) => ({
      entry: e,
      score: e.tags.filter((t) => themeTags.has(t)).length,
    }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.entry);
}

// 経営応援ブログとマイベストプロコラムなど、複数媒体に載っている同一内容の
// 記事を1枚のカードにまとめる。duplicateOfが未設定の記事はそのまま単独表示される。
export function mergeDuplicates(list: Entry[]): MergedEntry[] {
  const groups = new Map<string, Entry[]>();
  for (const entry of list) {
    const canonicalId = entry.duplicateOf ?? entry.id;
    const group = groups.get(canonicalId) ?? [];
    group.push(entry);
    groups.set(canonicalId, group);
  }

  const merged: MergedEntry[] = [];
  for (const [canonicalId, group] of groups) {
    const primary = group.find((e) => e.id === canonicalId) ?? group[0];
    const medias = group.map((e) => ({
      media: e.media,
      label: getMediaSource(e.media)?.label ?? e.media,
      url: e.url,
      sourceName: e.sourceName,
    }));
    merged.push({ primary, medias });
  }
  return merged;
}
