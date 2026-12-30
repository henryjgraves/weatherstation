import React from "react";
import BackToDashboard from "../components/BackToDashboard";

const Dashboard: React.FC = ({ setPage }) => {
  return (
    <div className="page-container p-8">
      <div className="mb-8">
        {/* The back button is intentionally omitted here as this IS the dashboard */}
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Temperature Card */}
        <div className="bg-white shadow-xl rounded-xl p-6 border border-gray-100 transform hover:scale-[1.02] transition duration-300">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Temperature</h2>
          <p className="text-5xl font-bold text-indigo-600 mb-2">22°C</p>
          <p className="text-gray-500">Current temperature reading.</p>
          <button 
            onClick={() => setPage("/dashboard/temperature")} 
            className="mt-4 text-sm text-indigo-500 hover:text-indigo-700 font-medium transition duration-150"
          >
            View Details &rarr;
          </button>
        </div>

        {/* Wind Card */}
        <div className="bg-white shadow-xl rounded-xl p-6 border border-gray-100 transform hover:scale-[1.02] transition duration-300">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Wind Speed</h2>
          <p className="text-5xl font-bold text-green-600 mb-2">15 km/h</p>
          <p className="text-gray-500">Current wind speed and direction.</p>
          <button 
            onClick={() => setPage("/dashboard/wind")} 
            className="mt-4 text-sm text-green-500 hover:text-green-700 font-medium transition duration-150"
          >
            View Details &rarr;
          </button>
        </div>

        {/* Humidity Card */}
        <div className="bg-white shadow-xl rounded-xl p-6 border border-gray-100 transform hover:scale-[1.02] transition duration-300">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Humidity</h2>
          <p className="text-5xl font-bold text-yellow-600 mb-2">65%</p>
          <p className="text-gray-500">Atmospheric humidity level.</p>
          <button 
            onClick={() => setPage("/dashboard/humidity")} 
            className="mt-4 text-sm text-yellow-500 hover:text-yellow-700 font-medium transition duration-150"
          >
            View Details &rarr;
          </button>
        </div>
      </div>

      {/* Optional: Quick Stats Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Placeholder for Rainfall */}
        <div className="bg-white shadow-xl rounded-xl p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Rainfall</h2>
          <p className="text-3xl font-bold text-blue-600">1.2 mm (Today)</p>
          <p className="text-gray-500 mt-1">Last 24 hours precipitation.</p>
          <button 
            onClick={() => setPage("/dashboard/rainfall")} 
            className="mt-4 text-sm text-blue-500 hover:text-blue-700 font-medium transition duration-150"
          >
            View Graph &rarr;
          </button>
        </div>
      </div>
    </div >
  );
};

export default Dashboard;