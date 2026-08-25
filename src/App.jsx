import { useEffect, useState } from "react";

import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import ApiDetails from "./components/ApiDetails.jsx";
/// changed names
import AddApiModal from "./components/AddApiModal.jsx";

import { initialApis } from "./data/apis.js";

import { apiConfig } from "./data/apiDefinitions.js";

export default function App() {
  const [apis, setApis] = useState(initialApis);
  const [selectedApi, setSelectedApi] = useState(initialApis[0]);

  const [token, setToken] = useState("");
  const [search, setSearch] = useState("");

  const [isDark, setIsDark] = useState(false);
  const [showAddApi, setShowAddApi] = useState(false);

  const config = {
    host: apiConfig.host,
    token,
  };

  const filteredApis = apis.filter((api) => {
    const value = search.toLowerCase();

    return (
      api.name.toLowerCase().includes(value) ||
      api.path.toLowerCase().includes(value) ||
      api.category.toLowerCase().includes(value)
    );
  });

  /*
   * Scroll to endpoint when clicking sidebar
   */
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

  /*
   * Detect currently visible endpoint
   *
   * IMPORTANT:
   * We listen to the documentation container,
   * NOT window scroll.
   */
  useEffect(() => {
    const documentationContainer =
      document.getElementById("documentation-container");

    if (!documentationContainer) return;

    const handleScroll = () => {
      let currentApi = null;

      for (const api of filteredApis) {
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
  }, [filteredApis]);

  /*
   * Add API
   */
  const handleAddApi = (api) => {
    setApis((prev) => [...prev, api]);

    setSelectedApi(api);

    setShowAddApi(false);

    setTimeout(() => {
      const element = document.getElementById(`api-${api.id}`);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 100);
  };

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  return (
    <div className={isDark ? "dark" : ""}>

      <div className="h-screen w-full overflow-hidden bg-white text-slate-900 dark:bg-[#111318] dark:text-white">

        {/* =====================================================
            FIXED HEADER
        ===================================================== */}

        <header className="fixed left-0 right-0 top-0 z-50 h-[90px]">
          <Header
            host={apiConfig.host}
            token={token}
            setToken={setToken}
            search={search}
            setSearch={setSearch}
            onToggleTheme={toggleTheme}
          />
        </header>


        {/* =====================================================
            FIXED SIDEBAR
        ===================================================== */}

        <aside className="fixed bottom-0 left-0 top-[90px] z-40 w-72">
          <Sidebar
            apis={filteredApis}
            selectedApi={selectedApi}
            onSelect={handleSelectApi}
            onAddApi={() => setShowAddApi(true)}
          />
        </aside>


        {/* =====================================================
            SCROLLABLE DOCUMENTATION
        ===================================================== */}

        <main
          id="documentation-container"
          className="absolute bottom-0 left-72 right-0 top-[90px] overflow-y-auto overflow-x-hidden"
        >
          <ApiDetails
            apis={apis}
            config={config}
          />
        </main>


        {/* =====================================================
            ADD API MODAL
        ===================================================== */}

        {showAddApi && (
          <AddApiModal
            onClose={() => setShowAddApi(false)}
            onAdd={handleAddApi}
          />
        )}

      </div>
    </div>
  );
}