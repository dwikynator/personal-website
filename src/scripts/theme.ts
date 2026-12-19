const DEFAULT_THEME = "data-stack";
const DARK_THEME = "grafana-dark";
const THEME_STORAGE_KEY = "dwiky-theme";
const root = document.documentElement;
const isTheme = (value: string | null | undefined) =>
  value === DEFAULT_THEME || value === DARK_THEME;

export function initThemeToggle(): void {
  const buttons =
    document.querySelectorAll<HTMLButtonElement>("[data-theme-value]");
  const apply = (theme: string, persist?: boolean): void => {
    root.dataset.theme = theme;
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {}
    }
    for (const button of buttons) {
      button.ariaPressed = String(button.dataset.themeValue === theme);
    }
  };

  apply(root.dataset.theme === DARK_THEME ? DARK_THEME : DEFAULT_THEME);
  for (const button of buttons) {
    button.onclick = () => {
      const next = button.dataset.themeValue;
      if (isTheme(next)) apply(next, true);
    };
  }
  matchMedia("(prefers-color-scheme:dark)").onchange = (event) => {
    try {
      if (!isTheme(localStorage.getItem(THEME_STORAGE_KEY))) {
        apply(event.matches ? DARK_THEME : DEFAULT_THEME);
      }
    } catch {}
  };
}
