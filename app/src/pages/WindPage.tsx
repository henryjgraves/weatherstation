import React from 'react';

const WindPage = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight">
            Wind Speed Data
          </h2>
          <p className="mt-2 text-xl text-gray-600">
            Monitoring wind speed, direction, and gusts for safety and planning.
          </p>
        </div>

        {/* Main Reading Card */}
        <div className="bg-white p-8 rounded-xl shadow-2xl border-l-8 border-green-500 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <p className="text-lg font-medium text-gray-500 uppercase tracking-wider">Current Speed</p>
              <h3 className="text-6xl font-extrabold text-gray-900 mt-1">
                15 km/h
              </h3>
              <p className="text-xl text-gray-500 mt-1">Average Wind Speed</p>
            </div>

            {/* Direction Indicator */}
            <div className="w-full md:w-96 flex flex-col items-center">
              <div className="text-6xl font-mono text-green-600 mb-2">NW</div>
              <p className="text-lg text-gray-600">
                Direction: Northwest
              </p>
              <div className="mt-4 text-sm text-gray-500">
                <span className="font-semibold">Gusts:</span> 25 km/h (Max)
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Metric Card 1: Wind Direction */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">Direction Compass</h3>
            <div className="flex justify-center items-center space-x-4">
                <div className="text-5xl font-bold text-green-600">NW</div>
                <div className="text-gray-400 text-xl">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21v-6m0 0l-3-3m3 3l3-3m-3 3l-3-3"></path></svg>
                </div>
            </div>
            <p className="text-sm text-gray-500 mt-4">
                Wind direction is stable, minimal change detected.
            </p>
          </div>

          {/* Metric Card 2: Wind Gusts */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">Gust Potential</h3>
            <p className="text-4xl font-bold text-red-500">25 km/h</p>
            <p className="text-sm text-gray-500 mt-2">
              Be aware of sudden increases in wind force.
            </p>
          </div>

          {/* Metric Card 3: Wind Speed Graph */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">Speed Trend</h3>
            <button className="text-indigo-600 hover:text-indigo-800 font-medium transition duration-150">
                View Full Graph &rarr;
            </button>
          </div>
        </div>

        {/* Placeholder for detailed graph/chart */}
        <div className="mt-12 bg-white p-8 rounded-xl shadow-xl border border-gray-100">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Wind Speed vs. Time Graph</h3>
            <div className="h-80 bg-gray-50 flex items-center justify-center rounded-lg border border-dashed border-gray-300">
                <p className="text-gray-400">
                    [Placeholder for interactive Wind Speed Chart/Graph]
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default WindPage;
