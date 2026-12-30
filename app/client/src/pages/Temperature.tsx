import React from "react";
import BackToDashboard from "../components/BackToDashboard";

const Temperature: React.FC = () => {
  return (
    <div className="page-container p-8 max-w-xl mx-auto">
      <BackToDashboard />
      <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-2">
        Temperature Readings
      </h1>
      <div className="bg-white p-8 shadow-lg rounded-xl border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Current Reading</h2>
        
        {/* Large Temperature Display */}
        <div className="text-center my-10 py-8 bg-indigo-50 rounded-lg border-l-4 border-indigo-500 shadow-inner">
          <p className="text-6xl font-extrabold text-indigo-600">{/* Dynamic data here */}</p>
          <p className="text-xl text-gray-500 mt-2">Celsius</p>
        </div>

        {/* Historical Chart Placeholder */}
        <div className="mt-10">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Historical Data</h3>
            <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded-lg text-gray-500">
                [Temperature Chart Placeholder]
            </div>
        </div>
      </div>
    </div >
  );
};

export default Temperature;