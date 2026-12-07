"use client";

import { useState, useCallback, useRef } from "react";
import { WINDOW_DEFAULTS } from "@/styles/tokens";
import { ROOT_PATH, getNodeByPath } from "@/data/filesystem";
import { getProjectById } from "@/data/projects";
import type {
  ExplorerTabState,
  OsWindow,
  OsWindowAppType,
  WindowBounds,
} from "@/types/window";

const APP_ACCENTS: Record<OsWindowAppType, string> = {
  explorer: "bg-os-yellow",
  projects: "bg-os-yellow",
  "project-detail": "bg-os-blue",
  "about-me": "bg-os-yellow",
  experiments: "bg-os-mint",
  "recycle-bin": "bg-slate-100",
  "game-center": "bg-orange-50",
  connect: "bg-os-pink",
  terminal: "bg-os-blue",
};

const APP_TITLES: Record<OsWindowAppType, string> = {
  explorer: "File Explorer",
  projects: "Projects",
  "project-detail": "Project Details",
  "about-me": "about-me.txt",
  experiments: "Experiments",
  "recycle-bin": "Recycle Bin",
  "game-center": "Game Center",
  connect: "Connect",
  terminal: "Terminal",
};

function createTab(path: string, tabNum: number): ExplorerTabState {
  return {
    id: `tab-${Date.now()}-${tabNum}`,
    path,
    history: [path],
    historyIndex: 0,
    selectedNodePath: null,
  };
}

function getTopVisibleId(windows: OsWindow[], excludeId?: string): string | null {
  let topId: string | null = null;
  let maxZ = -1;
  for (const w of windows) {
    if (w.id === excludeId) continue;
    if ((w.state === "normal" || w.state === "maximized") && w.zIndex > maxZ) {
      maxZ = w.zIndex;
      topId = w.id;
    }
  }
  return topId;
}

export function useOsWindowManager() {
  const [windows, setWindows] = useState<OsWindow[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const nextZRef = useRef(40);
  const cascadeRef = useRef(0);
  const idCounterRef = useRef(1);

  const allocateZ = useCallback(() => {
    const z = nextZRef.current;
    nextZRef.current += 1;
    return z;
  }, []);

  const focusWindow = useCallback(
    (id: string) => {
      const z = allocateZ();
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id && w.state !== "closed" && w.state !== "minimized"
            ? { ...w, zIndex: z }
            : w
        )
      );
      setActiveWindowId(id);
    },
    [allocateZ]
  );

  const openExplorerWindow = useCallback(
    (initialPath: string = ROOT_PATH, forceNewWindow: boolean = false) => {
      const z = allocateZ();
      const targetNode = getNodeByPath(initialPath);
      const safePath = targetNode ? targetNode.path : ROOT_PATH;

      setWindows((prev) => {
        if (!forceNewWindow) {
          const existing = prev.find(
            (w) =>
              w.appType === "explorer" &&
              w.state !== "closed" &&
              w.tabs?.some((t) => t.path === safePath)
          );
          if (existing) {
            setActiveWindowId(existing.id);
            return prev.map((w) =>
              w.id === existing.id
                ? {
                    ...w,
                    state:
                      w.state === "minimized" ? w.restoreState : w.state,
                    zIndex: z,
                  }
                : w
            );
          }
        }

        const step = (cascadeRef.current % 5) * 26;
        cascadeRef.current += 1;
        const winId = `explorer-${idCounterRef.current++}`;
        const tab = createTab(safePath, idCounterRef.current++);
        const folderLabel = targetNode?.name ?? "File Explorer";

        const newWin: OsWindow = {
          id: winId,
          appType: "explorer",
          title: folderLabel === "Durgesh.OS" ? "File Explorer" : folderLabel,
          state: "normal",
          restoreState: "normal",
          bounds: {
            x: 260 + step,
            y: 44 + step,
            width: WINDOW_DEFAULTS.explorer.width,
            height: WINDOW_DEFAULTS.explorer.height,
          },
          minWidth: WINDOW_DEFAULTS.explorer.minWidth,
          minHeight: WINDOW_DEFAULTS.explorer.minHeight,
          zIndex: z,
          accentBg: APP_ACCENTS.explorer,
          tabs: [tab],
          activeTabId: tab.id,
        };

        setActiveWindowId(winId);
        return [...prev, newWin];
      });
    },
    [allocateZ]
  );

  const openAppWindow = useCallback(
    (appType: Exclude<OsWindowAppType, "explorer" | "project-detail">) => {
      const z = allocateZ();
      setWindows((prev) => {
        const existing = prev.find(
          (w) => w.appType === appType && w.state !== "closed"
        );
        if (existing) {
          setActiveWindowId(existing.id);
          return prev.map((w) =>
            w.id === existing.id
              ? {
                  ...w,
                  state: w.state === "minimized" ? w.restoreState : w.state,
                  zIndex: z,
                }
              : w
          );
        }

        const step = (cascadeRef.current % 5) * 26;
        cascadeRef.current += 1;
        const winId = `${appType}-${idCounterRef.current++}`;
        const isProjects = appType === "projects";
        const isWideApp =
          isProjects || appType === "about-me" || appType === "experiments";
        const newWin: OsWindow = {
          id: winId,
          appType,
          title: APP_TITLES[appType],
          state: "normal",
          restoreState: "normal",
          bounds: {
            x: isProjects ? 160 + step : isWideApp ? 200 + step : 320 + step,
            y: isProjects ? 28 + step : isWideApp ? 36 + step : 72 + step,
            width: isProjects
              ? 1020
              : isWideApp
              ? 820
              : WINDOW_DEFAULTS.app.width,
            height: isProjects
              ? 600
              : isWideApp
              ? 560
              : WINDOW_DEFAULTS.app.height,
          },
          minWidth: isWideApp ? 400 : WINDOW_DEFAULTS.app.minWidth,
          minHeight: isWideApp ? 340 : WINDOW_DEFAULTS.app.minHeight,
          zIndex: z,
          accentBg: APP_ACCENTS[appType],
        };

        setActiveWindowId(winId);
        return [...prev, newWin];
      });
    },
    [allocateZ]
  );

  const openProjectWindow = useCallback(
    (projectId: string) => {
      const project = getProjectById(projectId);
      if (!project) return;

      const z = allocateZ();
      setWindows((prev) => {
        const existing = prev.find(
          (w) =>
            w.appType === "project-detail" &&
            w.projectId === projectId &&
            w.state !== "closed"
        );
        if (existing) {
          setActiveWindowId(existing.id);
          return prev.map((w) =>
            w.id === existing.id
              ? {
                  ...w,
                  state:
                    w.state === "minimized" ? w.restoreState : w.state,
                  zIndex: z,
                }
              : w
          );
        }

        const step = (cascadeRef.current % 5) * 26;
        cascadeRef.current += 1;
        const winId = `project-${projectId}-${idCounterRef.current++}`;
        const newWin: OsWindow = {
          id: winId,
          appType: "project-detail",
          title: project.name,
          projectId: project.id,
          state: "normal",
          restoreState: "normal",
          bounds: {
            x: 240 + step,
            y: 36 + step,
            width: 760,
            height: 540,
          },
          minWidth: 380,
          minHeight: 320,
          zIndex: z,
          accentBg: APP_ACCENTS["project-detail"],
        };

        setActiveWindowId(winId);
        return [...prev, newWin];
      });
    },
    [allocateZ]
  );

  const switchWindowProject = useCallback((winId: string, projectId: string) => {
    const project = getProjectById(projectId);
    if (!project) return;

    setWindows((prev) =>
      prev.map((w) =>
        w.id === winId
          ? { ...w, projectId: project.id, title: project.name }
          : w
      )
    );
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const next = prev.map((w) =>
        w.id === id && w.state !== "closed" && w.state !== "minimized"
          ? {
              ...w,
              restoreState: (w.state === "maximized" ? "maximized" : "normal") as
                | "normal"
                | "maximized",
              state: "minimized" as const,
            }
          : w
      );
      const nextActive = getTopVisibleId(next, id);
      setActiveWindowId((curr) => (curr === id ? nextActive : curr));
      return next;
    });
  }, []);

  const toggleMaximizeWindow = useCallback(
    (id: string) => {
      const z = allocateZ();
      setWindows((prev) =>
        prev.map((w) => {
          if (w.id !== id || w.state === "closed") return w;
          const nextState = w.state === "maximized" ? "normal" : "maximized";
          return {
            ...w,
            state: nextState,
            restoreState: nextState,
            zIndex: z,
          };
        })
      );
      setActiveWindowId(id);
    },
    [allocateZ]
  );

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const next = prev.filter((w) => w.id !== id);
      const nextActive = getTopVisibleId(next, id);
      setActiveWindowId((curr) => (curr === id ? nextActive : curr));
      return next;
    });
  }, []);

  const updateWindowBounds = useCallback((id: string, bounds: WindowBounds) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, bounds } : w))
    );
  }, []);

  // Explorer Tab & Navigation Actions
  const updateExplorerTabs = useCallback(
    (
      winId: string,
      updater: (
        tabs: ExplorerTabState[],
        activeTabId: string
      ) => { tabs: ExplorerTabState[]; activeTabId: string; title?: string }
    ) => {
      setWindows((prev) =>
        prev.map((w) => {
          if (w.id !== winId || !w.tabs || !w.activeTabId) return w;
          const res = updater(w.tabs, w.activeTabId);
          return {
            ...w,
            tabs: res.tabs,
            activeTabId: res.activeTabId,
            title: res.title ?? w.title,
          };
        })
      );
    },
    []
  );

  const navigateTab = useCallback(
    (winId: string, targetPath: string) => {
      const node = getNodeByPath(targetPath);
      if (!node || node.kind === "document" || node.kind === "project") return;

      updateExplorerTabs(winId, (tabs, activeTabId) => {
        const nextTabs = tabs.map((tab) => {
          if (tab.id !== activeTabId) return tab;
          const sliced = tab.history.slice(0, tab.historyIndex + 1);
          const updated =
            sliced[sliced.length - 1] === targetPath
              ? sliced
              : [...sliced, targetPath];
          return {
            ...tab,
            path: targetPath,
            history: updated,
            historyIndex: updated.length - 1,
            selectedNodePath: null,
          };
        });
        return {
          tabs: nextTabs,
          activeTabId,
          title: node.name === "Durgesh.OS" ? "File Explorer" : node.name,
        };
      });
    },
    [updateExplorerTabs]
  );

  const goTabBack = useCallback(
    (winId: string) => {
      updateExplorerTabs(winId, (tabs, activeTabId) => {
        const nextTabs = tabs.map((t) => {
          if (t.id !== activeTabId || t.historyIndex <= 0) return t;
          const idx = t.historyIndex - 1;
          return {
            ...t,
            path: t.history[idx],
            historyIndex: idx,
            selectedNodePath: null,
          };
        });
        const active = nextTabs.find((t) => t.id === activeTabId);
        const node = active ? getNodeByPath(active.path) : null;
        return {
          tabs: nextTabs,
          activeTabId,
          title: node?.name === "Durgesh.OS" ? "File Explorer" : node?.name,
        };
      });
    },
    [updateExplorerTabs]
  );

  const goTabForward = useCallback(
    (winId: string) => {
      updateExplorerTabs(winId, (tabs, activeTabId) => {
        const nextTabs = tabs.map((t) => {
          if (
            t.id !== activeTabId ||
            t.historyIndex >= t.history.length - 1
          ) {
            return t;
          }
          const idx = t.historyIndex + 1;
          return {
            ...t,
            path: t.history[idx],
            historyIndex: idx,
            selectedNodePath: null,
          };
        });
        const active = nextTabs.find((t) => t.id === activeTabId);
        const node = active ? getNodeByPath(active.path) : null;
        return {
          tabs: nextTabs,
          activeTabId,
          title: node?.name === "Durgesh.OS" ? "File Explorer" : node?.name,
        };
      });
    },
    [updateExplorerTabs]
  );

  const openNewTab = useCallback(
    (winId: string, path: string = ROOT_PATH) => {
      const newTab = createTab(path, idCounterRef.current++);
      const node = getNodeByPath(path);
      updateExplorerTabs(winId, (tabs) => ({
        tabs: [...tabs, newTab],
        activeTabId: newTab.id,
        title: node?.name === "Durgesh.OS" ? "File Explorer" : node?.name,
      }));
    },
    [updateExplorerTabs]
  );

  const switchTab = useCallback(
    (winId: string, tabId: string) => {
      updateExplorerTabs(winId, (tabs) => {
        const target = tabs.find((t) => t.id === tabId);
        const node = target ? getNodeByPath(target.path) : null;
        return {
          tabs,
          activeTabId: tabId,
          title: node?.name === "Durgesh.OS" ? "File Explorer" : node?.name,
        };
      });
    },
    [updateExplorerTabs]
  );

  const closeTab = useCallback(
    (winId: string, tabId: string) => {
      const targetWin = windows.find((w) => w.id === winId);
      if (!targetWin?.tabs || targetWin.tabs.length <= 1) {
        closeWindow(winId);
        return;
      }

      updateExplorerTabs(winId, (tabs, activeTabId) => {
        const idx = tabs.findIndex((t) => t.id === tabId);
        const nextTabs = tabs.filter((t) => t.id !== tabId);
        const nextActiveId =
          activeTabId === tabId
            ? nextTabs[Math.max(0, idx - 1)].id
            : activeTabId;
        const activeTab = nextTabs.find((t) => t.id === nextActiveId);
        const node = activeTab ? getNodeByPath(activeTab.path) : null;
        return {
          tabs: nextTabs,
          activeTabId: nextActiveId,
          title: node?.name === "Durgesh.OS" ? "File Explorer" : node?.name,
        };
      });
    },
    [windows, closeWindow, updateExplorerTabs]
  );

  const selectTabNode = useCallback(
    (winId: string, nodePath: string | null) => {
      updateExplorerTabs(winId, (tabs, activeTabId) => ({
        tabs: tabs.map((t) =>
          t.id === activeTabId ? { ...t, selectedNodePath: nodePath } : t
        ),
        activeTabId,
      }));
    },
    [updateExplorerTabs]
  );

  return {
    windows,
    activeWindowId,
    focusWindow,
    openExplorerWindow,
    openAppWindow,
    openProjectWindow,
    switchWindowProject,
    minimizeWindow,
    toggleMaximizeWindow,
    closeWindow,
    updateWindowBounds,
    navigateTab,
    goTabBack,
    goTabForward,
    openNewTab,
    switchTab,
    closeTab,
    selectTabNode,
  };
}
