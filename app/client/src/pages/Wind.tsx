import React from "react";
import BackToDashboard from "../components/BackToDashboard";

const Wind: React.FC = () => {
  return (
    <div className="page-container p-8 max-w-xl mx-auto">
      <BackToDashboard />
      <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-2">
        Wind Speed Readings
      </h1>
      <div className="bg-white p-8 shadow-lg rounded-xl border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Current Speed & Direction</h2>
        
        {/* Wind Data Display */}
        <div className="flex flex-col md:flex-row items-center justify-between my-10 py-8 bg-green-50 rounded-lg border-l-4 border-green-500 shadow-inner">
          <div className="text-center mb-4 md:mb-0">
            <p className="text-6xl font-extrabold text-green-600">{/* Dynamic data here */}</p>
            <p className="text-xl text-gray-500 mt-2">km/h</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-medium text-gray-700">Direction: North-East</p>
            <p className="text-sm text-gray-500">Wind Source: Local Anemometer</p>
          </div>
        </div>

        {/* Visualization Placeholder */}
        <div className="mt-10">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Wind Pattern History</h3>
            <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded-lg text-gray-500">
                [Wind Graph Placeholder]
            </div>
        </div>
      </div>
    </div >
  );
};

export default Wind;