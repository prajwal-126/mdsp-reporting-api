import { Moon, Sun, KeyRound, Server } from "lucide-react";

export default function Header({
  host,
  token,
  setToken,
  isDark,
  onToggleTheme,
}) {
  return (
    <header className="w-full border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111318]">
      <div className="flex h-[90px] w-full items-center gap-5 px-6">

        {/* Logo + Title */}
        <div className="flex shrink-0 items-center">
          <div className="flex items-center pr-5">
            <img
              src="/mdsp-logo.png"
              alt="mDSP"
              className="h-10 w-auto object-contain"
            />
          </div>

          <div className="h-10 w-px bg-slate-300 dark:bg-slate-700" />

          <div className="pl-5">
            <h1 className="whitespace-nowrap text-[22px] font-semibold text-slate-800 dark:text-slate-100">
              Reporting API
            </h1>

            <p className="whitespace-nowrap text-[14px] text-slate-500 dark:text-slate-400">
              API Reference · v1
            </p>
          </div>
        </div>


        {/* API Host */}
        <div className="flex h-16 shrink-0 items-center rounded-xl border border-slate-300 bg-slate-100 px-4 dark:border-slate-700 dark:bg-[#1b1e24]">

          <Server
            size={20}
            className="mr-3 shrink-0 text-slate-500 dark:text-slate-400"
          />

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              API Host
            </p>

            <p className="text-base font-medium text-slate-800 dark:text-slate-200">
              {host}
            </p>
          </div>

        </div>


        {/* Authorization Token */}
        <div className="flex h-16 min-w-0 flex-1 items-center rounded-xl border border-slate-300 bg-slate-50 px-4 dark:border-slate-700 dark:bg-[#1b1e24]">

          <KeyRound
            size={20}
            className="mr-3 shrink-0 text-slate-500 dark:text-slate-400"
          />

          <div className="min-w-0 flex-1">

            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Authorization Token
            </p>

            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Enter your API token"
              className="mt-0.5 w-full min-w-0 bg-transparent text-base font-medium text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-600"
            />

          </div>

        </div>


        {/* Theme */}
        <button
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-slate-50 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-slate-300 dark:hover:bg-[#252932]"
        >
          {isDark ? <Sun size={22} /> : <Moon size={22} />}
        </button>

      </div>
    </header>
  );
}