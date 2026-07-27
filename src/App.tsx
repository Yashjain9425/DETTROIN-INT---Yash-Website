import { useState, useEffect } from "react";
import { Home } from "./pages/Home";
import { Overview } from "./pages/Overview";

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  // SPA Route Matching
  if (currentPath === "/overview" || currentPath === "/overview/") {
    return <Overview />;
  }

  return <Home />;
}

export default App;
