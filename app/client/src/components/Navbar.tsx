import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface NavbarProps {
  setPage: (path: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ setPage }) => {
  const { isAuthenticated, user, logout } = useAuth();

  // Handler for setting the page, which updates the URL and internal state
  const handleDashboardClick = (path: string) => {
    setPage(path);
  };

  // Handler for setting the page, which updates the URL and internal state
  const handleSettingsClick = () => {
    setPage("/settings");
  };

  // Handler for setting the page, which updates the URL and internal state
  const handleLoginClick = () => {
    setPage("/login");
  };

  // Handler for setting the page, which updates the URL and internal state
  const handleLogoutClick = () => {
    logout();
    setPage("/login");
  };

  return (
    <nav className="navbar bg-gray-800 shadow-lg p-4 flex justify-between items-center">
      <div className="navbar-left">
        {user ? (
          <span className="text-sm text-gray-300">
            Logged in as: <strong className="text-indigo-400">{user.username}</strong>
          </span>
        ) : (
          <span className="text-sm text-gray-300">Guest</span>
        )}
      </div>
      <div className="navbar-center">
        <h1 className="text-2xl font-bold text-white">Weather Station</h1>
      </div>
      <div className="navbar-right flex space-x-4 items-center">
        <button onClick={handleSettingsClick} className="nav-button bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition duration-150">
          Settings
        </button>
        {isAuthenticated ? (
          <button onClick={handleLogoutClick} className="nav-button bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition duration-150">
            Logout
          </button>
        ) : (
          <button onClick={handleLoginClick} className="nav-button bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition duration-150">
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;