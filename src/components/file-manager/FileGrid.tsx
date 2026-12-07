"use client";

import { ChalkIcon } from "@/components/icons/ChalkIcons";
import type { FsNode } from "@/types/filesystem";

interface FileGridProps {
  items: FsNode[];
  selectedPath: string | null;
  onSelect: (node: FsNode) => void;
  onOpen: (node: FsNode) => void;
  onContextAction: (e: React.MouseEvent, node: FsNode) => void;
}

export default function FileGrid({
  items,
  selectedPath,
  onSelect,
  onOpen,
  onContextAction,
}: FileGridProps) {
  if (items.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-400">
        <p className="font-hand text-xl text-slate-500">Nothing here yet</p>
        <p className="text-xs mt-1 text-slate-400">
          This folder is currently empty.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 p-5 content-start">
      {items.map((node) => {
        const isSelected = selectedPath === node.path;

        if (node.kind === "project") {
          return (
            <button
              key={node.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(node);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                onOpen(node);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  onOpen(node);
                }
              }}
              aria-pressed={isSelected}
              className={`group flex flex-col text-left rounded-2xl border overflow-hidden transition-all cursor-pointer ${
                isSelected
                  ? "bg-os-blue/45 border-sky-400 shadow-sm"
                  : "bg-white border-slate-900/8 hover:border-slate-900/18 hover:shadow-xs"
              }`}
            >
              {/* Clean Project Card Thumbnail Header */}
              <div
                className="h-24 w-full flex items-center justify-center relative border-b border-slate-900/6"
                style={{
                  backgroundColor: node.accentColor
                    ? `${node.accentColor}16`
                    : "#EBF6FF",
                }}
              >
                <ChalkIcon
                  icon="project"
                  className="w-11 h-11 transition-transform group-hover:scale-105"
                  variant="light"
                />
                {node.accentColor && (
                  <span
                    className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: node.accentColor }}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Project Name & Short Description */}
              <div className="p-3.5 space-y-1">
                <h3 className="font-sans font-semibold text-sm text-slate-900 leading-snug">
                  {node.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {node.description}
                </p>
              </div>
            </button>
          );
        }

        return (
          <button
            key={node.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(node);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              onOpen(node);
            }}
            onContextMenu={(e) => onContextAction(e, node)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onOpen(node);
              }
            }}
            aria-pressed={isSelected}
            className={`group flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
              isSelected
                ? "bg-os-blue/45 border-sky-400 shadow-xs"
                : "bg-white border-slate-900/8 hover:border-slate-900/18 hover:shadow-xs"
            }`}
          >
            <div className="p-2 rounded-xl bg-os-yellow/55 shrink-0 transition-transform group-hover:-translate-y-0.5">
              <ChalkIcon icon={node.icon} className="w-8 h-8" variant="light" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <div className="font-sans font-semibold text-sm text-slate-900 truncate">
                {node.name}
              </div>
              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                {node.previewText ?? node.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
