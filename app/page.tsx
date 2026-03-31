"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  function handleFormat() {
    setError("");
    if (!input.trim()) {
      setOutput("");
      return;
    }
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
    } catch (e) {
      setError(e instanceof SyntaxError ? e.message : "Invalid JSON");
      setOutput("");
    }
  }

  function handleClear() {
    setInput("");
    setOutput("");
    setError("");
  }

  function handleCopy() {
    if (output) navigator.clipboard.writeText(output);
  }

  function handleMinify() {
    setError("");
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
    } catch (e) {
      setError(e instanceof SyntaxError ? e.message : "Invalid JSON");
      setOutput("");
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-zinc-950">
      <header className="w-full border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="text-2xl font-mono font-bold text-zinc-900 dark:text-zinc-100">
            {"{ }"}
          </div>
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            JSON Formatter
          </h1>
        </div>
      </header>

      <main className="flex flex-1 w-full max-w-5xl flex-col gap-6 px-6 py-8">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleFormat}
            className="px-5 py-2.5 rounded-lg bg-zinc-900 text-white font-medium text-sm hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 transition-colors cursor-pointer"
          >
            Format
          </button>
          <button
            onClick={handleMinify}
            className="px-5 py-2.5 rounded-lg bg-zinc-200 text-zinc-800 font-medium text-sm hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
          >
            Minify
          </button>
          <button
            onClick={handleCopy}
            disabled={!output}
            className="px-5 py-2.5 rounded-lg bg-zinc-200 text-zinc-800 font-medium text-sm hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            Copy Output
          </button>
          <button
            onClick={handleClear}
            className="px-5 py-2.5 rounded-lg bg-zinc-200 text-zinc-800 font-medium text-sm hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
          >
            Clear
          </button>
        </div>

        {error && (
          <div className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-mono dark:bg-red-950 dark:border-red-800 dark:text-red-400">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Input
            </label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Paste your JSON here...'
              spellCheck={false}
              className="flex-1 min-h-[400px] p-4 rounded-lg border border-zinc-200 bg-white font-mono text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 resize-none dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:ring-zinc-600"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Output
            </label>
            <pre className="flex-1 min-h-[400px] p-4 rounded-lg border border-zinc-200 bg-zinc-50 font-mono text-sm text-zinc-900 overflow-auto whitespace-pre-wrap dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100">
              {output || (
                <span className="text-zinc-400 dark:text-zinc-600">
                  Formatted JSON will appear here...
                </span>
              )}
            </pre>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="max-w-5xl mx-auto px-6 py-4 text-sm text-zinc-400 dark:text-zinc-500">
          Built with Next.js &middot; Deployed on Vercel
        </div>
      </footer>
    </div>
  );
}
