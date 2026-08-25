export default function Sidebar({
  apis,
  selectedApi,
  onSelect,
}) {
  const categories = [
    ...new Set(apis.map((api) => api.category)),
  ];

  return (
    <aside className="flex h-full w-full flex-col border-r border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#15181d]">

      {/* Sidebar Header */}

      <div className="shrink-0 border-b border-slate-200 px-6 py-6 dark:border-slate-800">

        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          API Documentation
        </h1>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          API Reference
        </p>

      </div>


      {/* API List */}

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">

        {categories.map((category) => (

          <div key={category}>

            <h2 className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              {category}
            </h2>

            {apis
              .filter((api) => api.category === category)
              .map((api) => {

                const isActive =
                  selectedApi?.id === api.id;

                return (
                  <button
                    key={api.id}
                    onClick={() => onSelect(api)}
                    className={`w-full rounded-lg px-3 py-3 text-left transition ${
                      isActive
                        ? "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400"
                        : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                    }`}
                  >

                    <div className="flex items-center gap-3">

                      <span
                        className="text-[11px] font-bold text-blue-600"
                      >
                        POST
                      </span>

                      <span className="text-sm font-medium">
                        {api.name}
                      </span>

                    </div>

                  </button>
                );
              })}

          </div>

        ))}

      </div>

    </aside>
  );
}