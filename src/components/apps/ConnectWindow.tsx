"use client";

import { useState } from "react";
import { AppHeader, AppSectionHeading } from "./AppShellPrimitives";

export default function ConnectWindow() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sentNote, setSentNote] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSentNote(true);
    setName("");
    setMessage("");
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#FFFDF8] text-slate-900 overflow-y-auto os-scroll">
      <AppHeader
        title="Connect"
        subtitle="Reach out, explore my repositories, or leave a quick note."
        badge="Mumbai, India"
        accentDotClass="bg-pink-400"
      />

      <div className="px-5 sm:px-8 py-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {/* Direct Channels */}
        <section className="space-y-3">
          <AppSectionHeading>Direct Channels</AppSectionHeading>
          <div className="space-y-2.5">
            <a
              href="https://github.com/dumbgesh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3.5 rounded-xl bg-white border border-slate-900/10 hover:border-slate-900/25 transition-colors"
            >
              <div>
                <div className="font-sans font-semibold text-sm text-slate-900">
                  GitHub
                </div>
                <div className="font-mono text-xs text-slate-500">
                  github.com/dumbgesh
                </div>
              </div>
              <span className="font-mono text-xs text-slate-600">&#8599;</span>
            </a>

            <div className="p-3.5 rounded-xl bg-os-cream border border-dashed border-slate-300 space-y-0.5">
              <div className="font-sans font-semibold text-sm text-slate-700">
                Email &amp; Socials
              </div>
              <div className="text-xs text-slate-500">
                Additional verified links can be added here when ready.
              </div>
            </div>
          </div>
        </section>

        {/* Classroom Note Composer (UI-only) */}
        <section className="space-y-3">
          <AppSectionHeading>Quick Note</AppSectionHeading>
          <form
            onSubmit={handleSubmit}
            className="p-4 rounded-xl bg-white border border-slate-900/10 space-y-3"
          >
            <div>
              <label
                htmlFor="connect-name"
                className="block font-mono text-[11px] text-slate-500 mb-1"
              >
                Your Name
              </label>
              <input
                id="connect-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSentNote(false);
                }}
                placeholder="Visitor"
                className="w-full px-3 py-1.5 rounded-lg bg-os-cream border border-slate-900/10 text-xs text-slate-800"
              />
            </div>

            <div>
              <label
                htmlFor="connect-msg"
                className="block font-mono text-[11px] text-slate-500 mb-1"
              >
                Message
              </label>
              <textarea
                id="connect-msg"
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setSentNote(false);
                }}
                placeholder="Say hello..."
                className="w-full px-3 py-1.5 rounded-lg bg-os-cream border border-slate-900/10 text-xs text-slate-800 resize-none"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-os-orange hover:bg-orange-600 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Send Note
              </button>
              {sentNote && (
                <span className="font-mono text-[11px] text-emerald-700">
                  Note previewed locally (backend coming later).
                </span>
              )}
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
