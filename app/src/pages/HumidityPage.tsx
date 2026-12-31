import React from 'react';

const HumidityPage = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight">
            Humidity Levels
          </h2>
          <p className="mt-2 text-xl text-gray-600">
            Monitoring atmospheric moisture content for optimal environment control.
          </p>
        </div>

        {/* Main Reading Card */}
        <div className="bg-white p-8 rounded-xl shadow-2xl border-l-8 border-yellow-500 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <p className="text-lg font-medium text-gray-500 uppercase tracking-wider">Current Reading</p>
              <h3 className="text-6xl font-extrabold text-gray-900 mt-1">
                65%
              </h3>
              <p className="text-xl text-gray-500 mt-1">Relative Humidity</p>
            </div>
            
            {/* Visual Gauge Placeholder */}
            <div className="w-full md:w-96">
              <div className="h-10 bg-gray-200 rounded-full p-1 flex items-center justify-center">
                <div 
                  className="h-full bg-yellow-500 rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: '65%' }}
                ></div>
              </div>
              <p className="text-sm text-gray-500 mt-2 text-center">
                (Visual representation of current level)
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Metric Card 1: Optimal Range */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">Optimal Range</h3>
            <p className="text-4xl font-bold text-green-600">40% - 60%</p>
            <p className="text-sm text-gray-500 mt-2">
              The ideal range for comfort and equipment longevity.
            </p>
          </div>

          {/* Metric Card 2: Trend */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">Trend (24h)</h3>
            <div className="flex items-center space-x-4">
                <div className="text-4xl font-bold text-red-500">▼ 5%</div>
                <p className="text-sm text-gray-500">
                    Slight decrease observed since yesterday.
                </p>
            </div>
          </div>

          {/* Metric Card 3: History */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">Historical Data</h3>
            <button className="text-indigo-600 hover:text-indigo-800 font-medium transition duration-150">
                View Full Graph &rarr;
            </button>
          </div>
        </div>

        {/* Placeholder for detailed graph/chart */}
        <div className="mt-12 bg-white p-8 rounded-xl shadow-xl border border-gray-100">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Humidity Over Time</h3>
            <div className="h-80 bg-gray-50 flex items-center justify-center rounded-lg border border-dashed border-gray-300">
                <p className="text-gray-400">
                    [Placeholder for interactive Humidity Chart/Graph]
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default HumidityPage;
