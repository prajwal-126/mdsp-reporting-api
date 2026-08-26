import { useEffect, useState } from "react";

import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import ApiDetails from "./components/ApiDetails.jsx";

import { initialApis } from "./data/apis.js";
import { apiConfig } from "./data/apiDefinitions.js";

export default function App() {
  const apis = initialApis;

  const [selectedApi, setSelectedApi] = useState(initialApis[0]);
  const [token, setToken] = useState("");
  const [isDark, setIsDark] = useState(false);

  const config = {
    host: apiConfig.host,
    token,
  };

  const handleSelectApi = (api) => {
    setSelectedApi(api);

    const element = document.getElementById(`api-${api.id}`);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  useEffect(() => {
    const documentationContainer =
      document.getElementById("documentation-container");

    if (!documentationContainer) return;

    const handleScroll = () => {
      let currentApi = null;

      for (const api of apis) {
        const element = document.getElementById(`api-${api.id}`);

        if (!element) continue;

        const containerRect =
          documentationContainer.getBoundingClientRect();

        const elementRect =
          element.getBoundingClientRect();

        const relativeTop =
          elementRect.top - containerRect.top;

        if (relativeTop <= 150) {
          currentApi = api;
        }
      }

      if (currentApi) {
        setSelectedApi(currentApi);
      }
    };

    documentationContainer.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    handleScroll();

    return () => {
      documentationContainer.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, [apis]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="h-screen w-full overflow-hidden bg-white text-slate-900 dark:bg-[#111318] dark:text-white">

        {/* HEADER */}
        <header className="fixed left-0 right-0 top-0 z-50 h-[90px]">
          <Header
            host={apiConfig.host}
            token={token}
            setToken={setToken}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
        </header>

        {/* SIDEBAR */}
        <aside className="fixed bottom-0 left-0 top-[90px] z-40 w-72">
          <Sidebar
            apis={apis}
            selectedApi={selectedApi}
            onSelect={handleSelectApi}
          />
        </aside>

        {/* DOCUMENTATION */}
        <main
          id="documentation-container"
          className="absolute bottom-0 left-72 right-0 top-[90px] overflow-y-auto overflow-x-hidden bg-slate-50 dark:bg-[#111318]"
        >
          <ApiDetails
            apis={apis}
            config={config}
          />
        </main>

      </div>
    </div>
  );
}