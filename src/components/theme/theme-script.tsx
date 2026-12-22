/**
 * Runs before paint to align `html.dark` with stored theme / system preference.
 * Must stay in sync with `ThemeProvider` (next-themes, storage key `theme`).
 */
export function ThemeScript() {
  const script = `
(function () {
  try {
    var root = document.documentElement;
    var stored = localStorage.getItem("theme");
    if (stored === "dark") {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
      return;
    }
    if (stored === "light") {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
      return;
    }
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (prefersDark) {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }
  } catch (e) {}
})();
`.trim();

  return (
    <script
      dangerouslySetInnerHTML={{ __html: script }}
      suppressHydrationWarning
    />
  );
}