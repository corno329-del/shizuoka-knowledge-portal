export type MediaKey =
  | "hp_blog"
  | "mbp_column"
  | "mbp_interview"
  | "mbp_profile"
  | "youtube"
  | "facebook";

export type MediaSource = {
  key: MediaKey;
  label: string;
  baseUrl: string;
};

export type Theme = {
  id: string;
  slug: string;
  label: string;
  description: string;
  order: number;
};

export type Entry = {
  id: string;
  title: string;
  description: string;
  url: string;
  media: MediaKey;
  sourceName: string;
  themeIds: string[];
  tags: string[];
  publishedDate?: string;
  readTimeMinutes?: number;
  duplicateOf?: string;
};

export type EntryMediaLink = {
  media: MediaKey;
  label: string;
  url: string;
  sourceName: string;
};

export type MergedEntry = {
  primary: Entry;
  medias: EntryMediaLink[];
};
