export type ThemeName = "data-stack" | "grafana-dark";

export const THEME_STORAGE_KEY = "dwiky-theme";

function isTheme(value: string | null | undefined): value is ThemeName {
  return value === "data-stack" || value === "grafana-dark";
}

function readStoredTheme(): ThemeName | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

export function getActiveTheme(): ThemeName {
  return document.documentElement.dataset.theme === "grafana-dark"
    ? "grafana-dark"
    : "data-stack";
}

function syncButtons(
  theme: ThemeName,
  buttons: NodeListOf<HTMLButtonElement>,
): void {
  for (const button of buttons) {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.themeValue === theme),
    );
  }
}

export function applyTheme(
  theme: ThemeName,
  persist = false,
  buttons = document.querySelectorAll<HTMLButtonElement>(
    "button[data-theme-value]",
  ),
): void {
  document.documentElement.dataset.theme = theme;
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage may be blocked in restricted browsing contexts.
    }
  }
  syncButtons(theme, buttons);
  dispatchEvent(new CustomEvent("dwiky:theme-change", { detail: { theme } }));
}

export function initThemeToggle(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>(
    "button[data-theme-value]",
  );
  syncButtons(getActiveTheme(), buttons);

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const next = button.dataset.themeValue;
      if (isTheme(next)) applyTheme(next, true, buttons);
    });
  }

  matchMedia("(prefers-color-scheme:dark)").addEventListener("change", (e) => {
    if (readStoredTheme() === null) {
      applyTheme(e.matches ? "grafana-dark" : "data-stack", false, buttons);
    }
  });
}
