"use client";

import { useState } from "react";
import ExplorerTabs from "./ExplorerTabs";
import Breadcrumbs from "./Breadcrumbs";
import NavigationSidebar from "./NavigationSidebar";
import FileGrid from "./FileGrid";
import { ROOT_PATH, getNodeByPath } from "@/data/filesystem";
import type { FsNode } from "@/types/filesystem";
import type { OsWindow, OsWindowAppType } from "@/types/window";

interface FileExplorerProps {
  win: OsWindow;
  onNavigateTab: (winId: string, path: string) => void;
  onGoBack: (winId: string) => void;
  onSelectTab: (winId: string, tabId: string) => void;
  onCloseTab: (winId: string, tabId: string) => void;
  onNewTab: (winId: string, path?: string) => void;
  onSelectNode: (winId: string, nodePath: string | null) => void;
  onOpenNewWindow: (path: string) => void;
  onOpenProject: (projectId: string) => void;
  onOpenApp: (
    app: Exclude<
      OsWindowAppType,
      "explorer" | "projects" | "project-detail"
    >
  ) => void;
}

export default function FileExplorer({
  win,
  onNavigateTab,
  onGoBack,
  onSelectTab,
  onCloseTab,
  onNewTab,
  onSelectNode,
  onOpenNewWindow,
  onOpenProject,
  onOpenApp,
}: FileExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    node: FsNode;
  } | null>(null);

  const tabs = win.tabs ?? [];
  const activeTab = tabs.find((t) => t.id === win.activeTabId) ?? tabs[0];

  if (!activeTab) return null;

  const currentFolder = getNodeByPath(activeTab.path);
  const folderChildren = currentFolder?.children ?? [];

  // Search filters the current folder's contents
  const q = searchQuery.trim().toLowerCase();
  const items = q
    ? folderChildren.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      )
    : folderChildren;

  const handleOpenNode = (node: FsNode) => {
    setSearchQuery("");
    if (node.kind === "project" && node.projectId) {
      onOpenProject(node.projectId);
      return;
    }
    if (node.kind === "app" && node.appTarget) {
      onOpenApp(node.appTarget);
      return;
    }
    if (node.kind === "folder") {
      onNavigateTab(win.id, node.path);
      return;
    }
    onSelectNode(win.id, node.path);
  };

  const handleContextAction = (e: React.MouseEvent, node: FsNode) => {
    if (node.kind !== "folder") return;
    e.preventDefault();
    e.stopPropagation();
    setContextMenu({ x: e.clientX, y: e.clientY, node });
  };

  return (
    <div
      className="flex-1 min-h-0 flex flex-col bg-os-cream relative"
      onClick={() => setContextMenu(null)}
    >
      {/* Tabs only appear when multiple tabs are open */}
      {tabs.length > 1 && (
        <ExplorerTabs
          tabs={tabs}
          activeTabId={activeTab.id}
          onSelectTab={(tabId) => onSelectTab(win.id, tabId)}
          onCloseTab={(tabId) => onCloseTab(win.id, tabId)}
          onNewTab={() => onNewTab(win.id, ROOT_PATH)}
        />
      )}

      {/* Compact Header */}
      <Breadcrumbs
        currentPath={activeTab.path}
        canGoBack={activeTab.historyIndex > 0}
        searchQuery={searchQuery}
        onBack={() => onGoBack(win.id)}
        onNavigate={(path) => {
          setSearchQuery("");
          onNavigateTab(win.id, path);
        }}
        onSearchChange={setSearchQuery}
        onNewTab={() => onNewTab(win.id, activeTab.path)}
      />

      {/* Minimal Two-Column Body: Left Sidebar + Main Content Grid */}
      <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
        <NavigationSidebar
          currentPath={activeTab.path}
          onNavigate={(path) => {
            setSearchQuery("");
            onNavigateTab(win.id, path);
          }}
        />

        <div
          className="flex-1 min-h-0 overflow-y-auto os-scroll bg-[#FFFDF8]"
          onClick={() => onSelectNode(win.id, null)}
        >
          <FileGrid
            items={items}
            selectedPath={activeTab.selectedNodePath}
            onSelect={(node) => onSelectNode(win.id, node.path)}
            onOpen={handleOpenNode}
            onContextAction={handleContextAction}
          />
        </div>
      </div>

      {/* Folder Context Menu */}
      {contextMenu && (
        <div
          role="menu"
          style={{
            position: "fixed",
            left: `${contextMenu.x}px`,
            top: `${contextMenu.y}px`,
          }}
          onClick={(e) => e.stopPropagation()}
          className="z-50 w-44 py-1 rounded-xl bg-white border border-slate-900/15 shadow-xl text-xs text-slate-800"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onNewTab(win.id, contextMenu.node.path);
              setContextMenu(null);
            }}
            className="w-full text-left px-3 py-1.5 hover:bg-os-blue cursor-pointer"
          >
            Open in New Tab
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onOpenNewWindow(contextMenu.node.path);
              setContextMenu(null);
            }}
            className="w-full text-left px-3 py-1.5 hover:bg-os-yellow cursor-pointer"
          >
            Open in New Window
          </button>
        </div>
      )}
    </div>
  );
}
