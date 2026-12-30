import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import Temperature from "./pages/Temperature";
import Wind from "./pages/Wind";
import Humidity from "./pages/Humidity";
import Rainfall from "./pages/Rainfall";

// Component that handles the layout and routing logic
const AppContent: React.FC = () => {
  const navigate = useNavigate(); // Use useNavigate hook for safe navigation
  const [currentPage, setCurrentPage] = useState("dashboard/temperature");
  const location = useLocation();

  // Sync internal state with URL changes for Dashboard navigation
  React.useEffect(() => {
    if (location.pathname.startsWith("/dashboard")) {
      setCurrentPage(location.pathname);
    } else if (location.pathname === "/login") {
      setCurrentPage("login");
    } else if (location.pathname === "/settings") {
      setCurrentPage("settings");
    }
  }, [location.pathname]);

  // Handler for setting the page, which updates the URL and internal state
  const setPage = (path: string) => {
    // Use navigate from react-router-dom to prevent security errors
    navigate(path); 
    // Note: setCurrentPage will be updated by the useEffect hook when the path changes
  };

  return (
    <div className="app-layout">
      <Navbar setPage={setPage} />
      <main className="main-content">
        <Routes>
          {/* Login Route */}
          <Route path="/login" element={<Login />} />
          
          {/* Dashboard Routes (using nested routes for panels) */}
          <Route path="/dashboard" element={<Dashboard setPage={setPage} />} />
          <Route path="/dashboard/temperature" element={<Temperature />} />
          <Route path="/dashboard/wind" element={<Wind />} />
          <Route path="/dashboard/humidity" element={<Humidity />} />
          <Route path="/dashboard/rainfall" element={<Rainfall />} />

          {/* Settings Route */}
          <Route path="/settings" element={<Settings />} />
          
          {/* Default/Fallback Route */}
          <Route path="*" element={<Dashboard setPage={setPage} />} />
        </Routes>
      </main>
    </div >
  );
};

// Wrapper component that provides the AuthContext
const AppWrapper: React.FC = () => {
  // We use a dummy initial user state here, assuming the context handles the real state
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
};

export default AppWrapper;
