import React from "react";
import BackToDashboard from "../components/BackToDashboard";

const Humidity: React.FC = () => {
  return (
    <div className="page-container p-8 max-w-xl mx-auto">
      <BackToDashboard />
      <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-2">
        Humidity Readings
      </h1>
      <div className="bg-white p-8 shadow-lg rounded-xl border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6">Current Reading</h2>
        
        {/* Humidity Gauge/Display */}
        <div className="text-center my-10 py-8 bg-yellow-50 rounded-lg border-l-4 border-yellow-500 shadow-inner">
          <p className="text-6xl font-extrabold text-yellow-700">{/* Dynamic data here */}</p>
          <p className="text-xl text-gray-500 mt-2">Percent (%)</p>
        </div>

        {/* Trend Indicator */}
        <div className="mt-10 p-6 bg-gray-50 rounded-lg shadow-inner">
            <h3 className="text-xl font-semibold text-gray-700 mb-3">Humidity Trend</h3>
            <p className="text-lg text-gray-600">The current trend shows a slight decrease in humidity over the last hour.</p>
        </div>
      </div>
    </div >
  );
};

export default Humidity;