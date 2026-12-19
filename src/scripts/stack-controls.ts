const root = document.documentElement;
const query = <T extends Element>(
  selector: string,
  scope: ParentNode = document,
) => scope.querySelector<T>(selector);

function fillPanel(
  panel: HTMLElement | null,
  title: string,
  body: string,
  layer?: string,
): void {
  if (!panel) return;
  if (layer) panel.dataset.l = layer;
  const titleEl = query("[data-t]", panel);
  const bodyEl = query("[data-b]", panel);
  if (titleEl) titleEl.textContent = title;
  if (bodyEl) bodyEl.textContent = body;
  panel.hidden = false;
}

export function initRoleTabs(): void {
  const tablist = query<HTMLElement>("[data-tabs]");
  if (!tablist) return;
  const tabs = [...tablist.querySelectorAll<HTMLButtonElement>("[role=tab]")];
  const initialRole = tabs.find((tab) => tab.ariaSelected === "true")?.dataset
    .r;
  if (initialRole) root.dataset.role = initialRole;

  const activate = (nextTab: HTMLButtonElement, focus?: boolean): void => {
    const role = nextTab.dataset.r;
    if (!role || nextTab.ariaSelected === "true") return;
    for (const tab of tabs) {
      const selected = tab === nextTab;
      tab.ariaSelected = String(selected);
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(
        tab.getAttribute("aria-controls") ?? "",
      );
      if (panel) panel.hidden = !selected;
    }
    if (focus) nextTab.focus();
    root.dataset.role = role;
  };

  tablist.onclick = (event) => {
    const tab = (event.target as Element)?.closest<HTMLButtonElement>(
      "[role=tab]",
    );
    if (tab) activate(tab);
  };

  tablist.onkeydown = (event) => {
    const tab = (event.target as Element)?.closest<HTMLButtonElement>(
      "[role=tab]",
    );
    if (!tab) return;
    const index = tabs.indexOf(tab);
    const total = tabs.length;
    const key = event.key;
    const nextIndex =
      key === "ArrowRight"
        ? (index + 1) % total
        : key === "ArrowLeft"
          ? (index - 1 + total) % total
          : key === "Home"
            ? 0
            : key === "End"
              ? total - 1
              : -1;
    if (nextIndex < 0) return;
    event.preventDefault();
    activate(tabs[nextIndex], true);
  };
}

export function initStackInspector(): void {
  const board = query<HTMLElement>("[data-board]");
  if (!board) return;
  const idleBar = query<HTMLElement>("[data-idle]", board);
  const desktopPanel = query<HTMLElement>("[data-insp]", board);
  const announcer = query<HTMLElement>("[data-ann]", board);
  let activeBtn: HTMLButtonElement | null = null;
  let activeDrawer: HTMLElement | null = null;

  const announce = (message: string): void => {
    if (announcer) announcer.textContent = message;
  };

  const close = (restoreFocus?: boolean): void => {
    if (!activeBtn) return;
    const previous = activeBtn;
    previous.ariaPressed = "false";
    if (desktopPanel) desktopPanel.hidden = true;
    if (activeDrawer) activeDrawer.hidden = true;
    if (idleBar) idleBar.hidden = false;
    activeBtn = activeDrawer = null;
    if (restoreFocus) {
      announce("Tool inspector closed.");
      previous.focus();
    }
  };

  board.onclick = (event) => {
    const target = event.target as Element | null;
    if (target?.closest("[data-close]")) return close(true);
    const button = target?.closest<HTMLButtonElement>("[data-tool]");
    if (!button) return;
    if (button === activeBtn) return close(true);
    close();
    activeBtn = button;
    button.ariaPressed = "true";
    const { layer, stage, title = "", short = "", usage = "" } = button.dataset;
    fillPanel(desktopPanel, title, usage, layer);
    if (idleBar) idleBar.hidden = true;
    activeDrawer = query<HTMLElement>(`[data-drawer="${stage}"]`, board);
    fillPanel(activeDrawer, short, usage);
    announce(`${title}: ${usage}`);
  };

  board.onkeydown = (event) => {
    if (event.key === "Escape" && activeBtn) close(true);
  };
}
