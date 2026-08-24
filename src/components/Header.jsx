import { Search, Moon, Sun } from "lucide-react";

export default function Header({
  host,
  token,
  search,
  isDark,
  onHostChange,
  onTokenChange,
  onSearchChange,
  onToggleTheme,
}) {
  return (
    <header className="w-full border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111318]">
      <div className="flex h-[90px] w-full items-center gap-4 px-6">

        {/* Logo + Title */}
        <div className="flex shrink-0 items-center">

          <div className="pr-5">
            <span className="text-3xl font-bold tracking-tight text-[#5b2c91]">
              ◢mDSP
            </span>
          </div>

          <div className="h-10 w-px bg-slate-300 dark:bg-slate-700" />

          <div className="pl-5">
            <h1 className="whitespace-nowrap text-[22px] font-semibold text-slate-800 dark:text-slate-100">
              Reporting API
            </h1>

            <p className="text-[16px] text-slate-500 dark:text-slate-400">
              Reference · v1
            </p>
          </div>

        </div>

        {/* Host */}
        <div className="flex h-12 items-center rounded-xl border border-slate-300 bg-slate-100 px-5 dark:border-slate-700 dark:bg-[#1b1e24]">
          <span className="mr-5 text-sm font-medium tracking-wider text-slate-500 dark:text-slate-400">
            HOST
          </span>

          <span className="text-base text-slate-800 dark:text-slate-200">
            {host}
          </span>
        </div>

        {/* Token */}
        <div className="flex h-14 min-w-0 flex-1 items-center rounded-xl border border-slate-300 bg-slate-50 px-4 dark:border-slate-700 dark:bg-[#1b1e24]">

          <span className="mr-4 shrink-0 text-sm font-medium tracking-wider text-slate-500 dark:text-slate-400">
            TOKEN
          </span>

          <input
            type="text"
            value={token}
            onChange={(e) => onTokenChange(e.target.value)}
            placeholder="Enter token"
            className="min-w-0 w-full bg-transparent text-lg text-slate-800 outline-none dark:text-slate-100"
          />

        </div>

        {/* Search */}
        {/* <div className="flex h-14 min-w-0 flex-[0.85] items-center rounded-xl border border-slate-300 bg-slate-50 px-4 dark:border-slate-700 dark:bg-[#1b1e24]">

          <Search
            size={21}
            className="mr-3 shrink-0 text-slate-500 dark:text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search endpoints..."
            className="min-w-0 w-full bg-transparent text-lg text-slate-700 outline-none placeholder:text-slate-500 dark:text-slate-200"
          />

          <span className="ml-2 shrink-0 rounded-md border border-slate-300 px-2 py-0.5 text-sm text-slate-400 dark:border-slate-600 dark:text-slate-500">
            /
          </span>

        </div> */}

        {/* Theme */}
        <button
          onClick={onToggleTheme}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-slate-50 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-[#1b1e24] dark:text-slate-300"
        >
          {isDark ? <Sun size={24} /> : <Moon size={24} />}
        </button>

      </div>
    </header>
  );
}