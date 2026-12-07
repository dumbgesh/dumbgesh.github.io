"use client";

import { useState, useRef } from "react";
import DesktopBackground from "./DesktopBackground";
import ChalkboardCanvas, { type ChalkboardHandle } from "./ChalkboardCanvas";
import DesktopIcons from "./DesktopIcons";
import DesktopShelf from "./DesktopShelf";
import { useClassroomLayout } from "./useClassroomLayout";
import Avatar from "@/components/avatar/Avatar";
import WindowFrame from "@/components/windows/WindowFrame";
import FileExplorer from "@/components/file-manager/FileExplorer";
import ProjectDetailWindow from "@/components/file-manager/ProjectDetailWindow";
import ProjectsExhibition from "@/components/projects/ProjectsExhibition";
import AboutMeWindow from "@/components/apps/AboutMeWindow";
import ExperimentsWindow from "@/components/apps/ExperimentsWindow";
import ConnectWindow from "@/components/apps/ConnectWindow";
import GameCenterWindow from "@/components/apps/GameCenterWindow";
import TerminalAppWindow from "@/components/apps/TerminalAppWindow";
import RecycleBinWindow from "@/components/apps/RecycleBinWindow";
import { useOsWindowManager } from "@/components/windows/WindowManager";
import type { ChalkColorId, ChalkStrokeSize } from "@/types/chalkboard";
import type { DesktopIconConfig, ShelfAppConfig } from "@/types/desktop";

export default function DesktopScene() {
  const [selectedIconId, setSelectedIconId] = useState<string | null>(null);
  const [chalkColor, setChalkColor] = useState<ChalkColorId>("white");
  const [strokeSize, setStrokeSize] = useState<ChalkStrokeSize>("md");
  const [isEraser, setIsEraser] = useState(false);
  const [canUndoBoard, setCanUndoBoard] = useState(false);

  const workspaceRef = useRef<HTMLElement>(null);
  const chalkboardRef = useRef<ChalkboardHandle>(null);
  const { boardBounds, avatarBottom, avatarRight } = useClassroomLayout();

  const {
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
    openNewTab,
    switchTab,
    closeTab,
    selectTabNode,
  } = useOsWindowManager();

  const handleOpenDesktopIcon = (config: DesktopIconConfig) => {
    setSelectedIconId(config.id);
    if (config.targetApp === "explorer") {
      openExplorerWindow(config.fsPath);
    } else {
      openAppWindow(config.targetApp);
    }
  };

  const handleActivateShelfApp = (app: ShelfAppConfig) => {
    if (app.targetApp === "explorer") {
      const existing = windows.find(
        (w) =>
          w.appType === "explorer" &&
          w.state !== "closed" &&
          w.tabs?.some((t) => t.path.startsWith(app.fsPath ?? ""))
      );
      if (existing) {
        if (existing.state === "minimized") {
          openExplorerWindow(app.fsPath);
        } else if (activeWindowId === existing.id) {
          minimizeWindow(existing.id);
        } else {
          focusWindow(existing.id);
        }
      } else {
        openExplorerWindow(app.fsPath);
      }
      return;
    }

    const existingApp = windows.find(
      (w) => w.appType === app.targetApp && w.state !== "closed"
    );
    if (existingApp) {
      if (existingApp.state === "minimized") {
        openAppWindow(app.targetApp);
      } else if (activeWindowId === existingApp.id) {
        minimizeWindow(existingApp.id);
      } else {
        focusWindow(existingApp.id);
      }
    } else {
      openAppWindow(app.targetApp);
    }
  };

  return (
    <main
      ref={workspaceRef}
      onClick={() => setSelectedIconId(null)}
      className="relative w-screen h-dvh overflow-hidden bg-[linear-gradient(to_bottom,#bfe394_0%,#bfe394_55%,#6d4d1d_55%,#4c3412_100%)] sm:bg-[linear-gradient(to_bottom,#bfe394_0%,#bfe394_85%,#5b3f16_100%)]"
      aria-label="Durgesh.OS Desktop Scene"
    >
      {/* Static Chalkboard Wallpaper Layer */}
      <DesktopBackground />

      {/* Interactive Chalkboard Drawing Layer (z-[5]: above wallpaper, below icons/avatar/shelf/windows) */}
      <ChalkboardCanvas
        ref={chalkboardRef}
        bounds={boardBounds}
        colorId={chalkColor}
        strokeSize={strokeSize}
        isEraser={isEraser}
        onHistoryChange={(canUndo) => setCanUndoBoard(canUndo)}
      />

      {/* Chalkboard Desktop Icons (Fixed 4x2 Grid inside chalkboard inner area) */}
      <DesktopIcons
        boardBounds={boardBounds}
        selectedId={selectedIconId}
        onSelect={setSelectedIconId}
        onOpen={handleOpenDesktopIcon}
      />

      {/* Floating Application Windows */}
      {windows.map((win) => (
        <WindowFrame
          key={win.id}
          win={win}
          isActive={activeWindowId === win.id}
          workspaceRef={workspaceRef}
          onFocus={focusWindow}
          onMinimize={minimizeWindow}
          onToggleMaximize={toggleMaximizeWindow}
          onClose={closeWindow}
          onUpdateBounds={updateWindowBounds}
        >
          {win.appType === "explorer" ? (
            <FileExplorer
              win={win}
              onNavigateTab={navigateTab}
              onGoBack={goTabBack}
              onSelectTab={switchTab}
              onCloseTab={closeTab}
              onNewTab={openNewTab}
              onSelectNode={selectTabNode}
              onOpenNewWindow={(path) => openExplorerWindow(path, true)}
              onOpenProject={openProjectWindow}
              onOpenApp={openAppWindow}
            />
          ) : win.appType === "projects" ? (
            <ProjectsExhibition onOpenProject={openProjectWindow} />
          ) : win.appType === "project-detail" && win.projectId ? (
            <ProjectDetailWindow
              projectId={win.projectId}
              onBackToProjects={() => openAppWindow("projects")}
              onSelectProject={(nextId) => switchWindowProject(win.id, nextId)}
            />
          ) : win.appType === "about-me" ? (
            <AboutMeWindow />
          ) : win.appType === "experiments" ? (
            <ExperimentsWindow onOpenProject={openProjectWindow} />
          ) : win.appType === "connect" ? (
            <ConnectWindow />
          ) : win.appType === "game-center" ? (
            <GameCenterWindow />
          ) : win.appType === "terminal" ? (
            <TerminalAppWindow
              onOpenProjects={() => openAppWindow("projects")}
              onOpenAbout={() => openAppWindow("about-me")}
            />
          ) : (
            <RecycleBinWindow />
          )}
        </WindowFrame>
      ))}

      {/* Foreground Character Layer — Bottom-Right on Wooden Floor */}
      <div
        style={{ right: avatarRight, bottom: avatarBottom }}
        className="pointer-events-auto fixed z-20"
      >
        <Avatar />
      </div>

      {/* Slim Wooden Classroom Shelf (Taskbar + Duster & Chalk Tray) */}
      <DesktopShelf
        windows={windows}
        activeWindowId={activeWindowId}
        onActivateShortcut={handleActivateShelfApp}
        onSelectWindow={focusWindow}
        chalkColor={chalkColor}
        strokeSize={strokeSize}
        isEraser={isEraser}
        canUndo={canUndoBoard}
        onSelectChalkColor={(c) => {
          setChalkColor(c);
          setIsEraser(false);
        }}
        onSelectStrokeSize={setStrokeSize}
        onToggleEraser={() => setIsEraser((prev) => !prev)}
        onUndoBoard={() => chalkboardRef.current?.undo()}
        onClearBoard={() => chalkboardRef.current?.clear()}
      />
    </main>
  );
}
