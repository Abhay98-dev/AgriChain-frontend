import { useState } from "react";
import AuthPage from "./components/auth/AuthPage";
import FarmerDashboard from "./components/farmer/FarmerDashboard";
import Marketplace from "./components/buyer/Marketplace";
import WarehouseDashboard from "./components/warehouse/WarehouseDashboard";
import Traceability from "./components/Traceability";

export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")); }
    catch { localStorage.removeItem("user"); return null; }
  });
  const [view, setView] = useState("farmer");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  if (!localStorage.getItem("token") || !user) {
    return <AuthPage setIsAuthenticated={() => {}} setUser={setUser} />;
  }

  if (user.role === "ADMIN") {
    return <WarehouseDashboard onLogout={logout} />;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <strong className="brand">AgriChain</strong>
        <button className={`nav-button ${view === "farmer" ? "active" : ""}`} onClick={() => setView("farmer")}>Farmer</button>
        <button className={`nav-button ${view === "marketplace" ? "active" : ""}`} onClick={() => setView("marketplace")}>Marketplace</button>
        <button className={`nav-button ${view === "trace" ? "active" : ""}`} onClick={() => setView("trace")}>Trace crop</button>
        <button className="logout" onClick={logout}>Logout</button>
      </header>
      <main className="page">
        {view === "farmer" && <FarmerDashboard />}
        {view === "marketplace" && <Marketplace />}
        {view === "trace" && <Traceability />}
      </main>
    </div>
  );
}
