import React from "react";
import BackToDashboard from "../components/BackToDashboard";

const Rainfall: React.FC = () => {
  return (
    <div className="page-container p-8 max-w-xl mx-auto">
      <BackToDashboard />
      <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-2">
        Rainfall Data
      </h1>
      <div className="bg-white p-8 shadow-lg rounded-xl border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Precipitation Summary</h2>
        
        {/* Rainfall Data */}
        <div className="mb-8">
            <p className="text-3xl font-bold text-blue-600">Total Today: 1.2 mm</p>
            <p className="text-lg text-gray-500 mt-1">Average rate: 0.1 mm/hr</p>
        </div>

        {/* Chart Placeholder */}
        <div className="w-full">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Rainfall Graph (Last 24 Hours)</h3>
            <div className="w-full h-80 bg-gray-200 flex items-center justify-center rounded-lg text-gray-500">
                [Rainfall Graph Placeholder]
            </div>
        </div>
      </div>
    </div >
  );
};

export default Rainfall;