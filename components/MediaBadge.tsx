import type { MediaKey } from "@/lib/types";

const DOT_VAR: Record<MediaKey, string> = {
  hp_blog: "var(--dot-hp_blog)",
  mbp_column: "var(--dot-mbp_column)",
  mbp_interview: "var(--dot-mbp_interview)",
  mbp_profile: "var(--dot-mbp_profile)",
  youtube: "var(--dot-youtube)",
  facebook: "var(--dot-facebook)",
};

export function MediaDot({ media }: { media: MediaKey }) {
  return (
    <span
      aria-hidden
      className="inline-block h-[7px] w-[7px] rounded-full"
      style={{ background: DOT_VAR[media] }}
    />
  );
}
