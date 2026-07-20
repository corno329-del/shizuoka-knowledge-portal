"use client";

function toggleTheme() {
  const root = document.documentElement;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const current = root.dataset.theme || (prefersDark ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  window.localStorage.setItem("kp-theme", next);
}

export function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="表示テーマ(ライト・ダーク)を切り替え"
      className="theme-toggle text-[11px] tracking-wide text-ink-faint transition-colors hover:text-accent"
    >
      <span className="show-in-light">DARK</span>
      <span className="show-in-dark">LIGHT</span>
    </button>
  );
}
