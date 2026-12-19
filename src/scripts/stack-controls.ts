import type { RoleTrack } from "../domain/types";

export const ROLE_CHANGE_EVENT = "dwiky:role-change";

function isRoleTrack(value: string | undefined): value is RoleTrack {
  return value === "data" || value === "backend";
}

function setActiveTab(
  tabs: NodeListOf<HTMLButtonElement>,
  nextTab: HTMLButtonElement,
  focusTab = false,
): void {
  const track = nextTab.dataset.roleTab;
  if (!isRoleTrack(track)) return;
  if (nextTab.getAttribute("aria-selected") === "true") return;

  for (const tab of tabs) {
    const active = tab === nextTab;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    const panelId = tab.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    if (panel) panel.hidden = !active;
  }
  if (focusTab) nextTab.focus();
  document.documentElement.dataset.role = track;
  dispatchEvent(new CustomEvent(ROLE_CHANGE_EVENT, { detail: { track } }));
}

export function initRoleTabs(): void {
  const list = document.querySelector<HTMLElement>("[data-role-tablist]");
  if (!list) return;
  const tabs = list.querySelectorAll<HTMLButtonElement>("button[role='tab']");
  if (!tabs.length) return;

  const initial = list.querySelector<HTMLButtonElement>(
    "button[role='tab'][aria-selected='true']",
  );
  if (initial && isRoleTrack(initial.dataset.roleTab)) {
    document.documentElement.dataset.role = initial.dataset.roleTab;
  }

  list.addEventListener("click", (event) => {
    const tab = (event.target as Element | null)?.closest<HTMLButtonElement>(
      "button[role='tab']",
    );
    if (tab && list.contains(tab)) setActiveTab(tabs, tab);
  });

  list.addEventListener("keydown", (event) => {
    const tab = (event.target as Element | null)?.closest<HTMLButtonElement>(
      "button[role='tab']",
    );
    if (!tab) return;
    const len = tabs.length;
    const cur = [...tabs].indexOf(tab);
    let idx = -1;
    switch (event.key) {
      case "ArrowRight":
        idx = (cur + 1) % len;
        break;
      case "ArrowLeft":
        idx = (cur - 1 + len) % len;
        break;
      case "Home":
        idx = 0;
        break;
      case "End":
        idx = len - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    const next = tabs[idx];
    if (next) setActiveTab(tabs, next, true);
  });
}
