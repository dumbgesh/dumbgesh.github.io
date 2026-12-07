"use client";

import { useState, useRef, useEffect, type KeyboardEvent } from "react";

interface TerminalLine {
  id: number;
  cmd?: string;
  output: string[];
}

interface TerminalAppWindowProps {
  onOpenAbout: () => void;
  onOpenProjects: () => void;
}

export default function TerminalAppWindow({
  onOpenAbout,
  onOpenProjects,
}: TerminalAppWindowProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      output: [
        "Durgesh.OS Shell (Preview)",
        "Type 'help', 'whoami', 'about', 'projects', or 'clear'.",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const nextId = useRef(2);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) {
      setLines((prev) => [...prev, { id: nextId.current++, cmd: "", output: [] }]);
      setInput("");
      return;
    }

    if (cmd === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    let output: string[] = [];
    if (cmd === "help") {
      output = [
        "Available commands:",
        "  help       Show available commands",
        "  whoami     Display Durgesh's identity",
        "  about      Open About Me application",
        "  projects   Open Projects exhibition",
        "  clear      Clear terminal output",
      ];
    } else if (cmd === "whoami") {
      output = ["durgesh — B.Sc. Data Science @ SDBI, Mumbai"];
    } else if (cmd === "about") {
      output = ["Opening About Me..."];
      onOpenAbout();
    } else if (cmd === "projects") {
      output = ["Opening Projects..."];
      onOpenProjects();
    } else {
      output = [`${cmd}: command not found. Type 'help' for commands.`];
    }

    setLines((prev) => [
      ...prev,
      { id: nextId.current++, cmd: raw, output },
    ]);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
    }
  };

  return (
    <div
      ref={scrollRef}
      onClick={() => inputRef.current?.focus()}
      className="flex-1 min-h-0 p-4 sm:p-5 bg-[#1E293B] text-slate-100 font-mono text-xs sm:text-sm leading-relaxed overflow-y-auto os-scroll cursor-text"
      aria-label="Durgesh.OS Terminal"
    >
      <div className="space-y-3">
        {lines.map((entry) => (
          <div key={entry.id} className="space-y-1">
            {entry.cmd !== undefined && (
              <div className="flex items-center gap-1.5">
                <span className="text-amber-300 font-bold">durgesh@os</span>
                <span className="text-slate-400">:~$</span>
                <span>{entry.cmd}</span>
              </div>
            )}
            {entry.output.map((line, i) => (
              <div key={i} className="text-slate-300 whitespace-pre-wrap">
                {line}
              </div>
            ))}
          </div>
        ))}

        <div className="flex items-center gap-1.5">
          <span className="text-amber-300 font-bold shrink-0">durgesh@os</span>
          <span className="text-slate-400 shrink-0">:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Terminal input"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-slate-100 outline-none focus-visible:outline-none border-none font-mono text-xs sm:text-sm caret-amber-300"
          />
        </div>
      </div>
    </div>
  );
}
