"use client";

import { ChalkIcon } from "@/components/icons/ChalkIcons";
import { ROOT_PATH } from "@/data/filesystem";
import type { ChalkIconKey } from "@/types/filesystem";

interface SidebarLocation {
  id: string;
  label: string;
  path: string;
  icon: ChalkIconKey;
}

const SIDEBAR_LOCATIONS: SidebarLocation[] = [
  { id: "home", label: "Home", path: ROOT_PATH, icon: "home" },
  {
    id: "featured",
    label: "Featured",
    path: `${ROOT_PATH}/Projects/Featured`,
    icon: "projects",
  },
  {
    id: "uncooked-dishes",
    label: "Uncooked Dishes",
    path: `${ROOT_PATH}/Projects/Uncooked Dishes`,
    icon: "experiments",
  },
  {
    id: "more",
    label: "More",
    path: `${ROOT_PATH}/Projects/More`,
    icon: "folder",
  },
];

interface NavigationSidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function NavigationSidebar({
  currentPath,
  onNavigate,
}: NavigationSidebarProps) {
  return (
    <aside
      aria-label="File Manager Navigation"
      className="md:w-44 shrink-0 bg-os-cream border-b md:border-b-0 md:border-r border-slate-900/8 p-2.5 flex md:flex-col gap-1 overflow-x-auto md:overflow-y-auto os-scroll"
    >
      {SIDEBAR_LOCATIONS.map((loc) => {
        const isActive = currentPath === loc.path;
        return (
          <button
            key={loc.id}
            type="button"
            onClick={() => onNavigate(loc.path)}
            aria-current={isActive ? "page" : undefined}
            className={`shrink-0 flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
              isActive
                ? "bg-os-yellow text-slate-900 font-semibold"
                : "text-slate-600 hover:bg-slate-900/5 hover:text-slate-900"
            }`}
          >
            <ChalkIcon
              icon={loc.icon}
              className="w-4 h-4 shrink-0"
              variant="light"
            />
            <span className="truncate whitespace-nowrap">{loc.label}</span>
          </button>
        );
      })}
    </aside>
  );
}
