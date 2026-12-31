import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Navbar from '@/components/Navbar';

const DashboardPage = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight">
            Dashboard Overview
          </h2>
          <p className="mt-2 text-xl text-gray-600">
            Welcome back! Here you can see an overview of all sensor data.
          </p>
        </div>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Temperature */}
          <Link to="/temperature" className="block">
            <Card
              title="Temperature"
              icon={
                <svg
                  className="w-8 h-8 text-indigo-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c2 1 4 1 6 0z"
                  />
                </svg>
              }
              value="22.5°C"
              description="Stable reading over the last hour."
              iconColorClass="text-indigo-400"
              titleColorClass="text-indigo-600"
            />
          </Link>

          {/* Card 2: Rainfall */}
          <Link to="/rainfall" className="block">
            <Card
              title="Rainfall"
              icon={
                <svg
                  className="w-8 h-8 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3"
                  />
                </svg>
              }
              value="5 mm"
              description="Accumulated in the last 24 hours."
              iconColorClass="text-blue-400"
              titleColorClass="text-blue-600"
            />
          </Link>

          {/* Card 3: Wind */}
          <Link to="/wind" className="block">
            <Card
              title="Wind Speed"
              icon={
                <svg
                  className="w-8 h-8 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              }
              value="15 km/h"
              description="Direction: NW"
              iconColorClass="text-green-400"
              titleColorClass="text-green-600"
            />
          </Link>

          {/* Card 4: Humidity */}
          <Link to="/humidity" className="block">
            <Card
              title="Humidity"
              icon={
                <svg
                  className="w-8 h-8 text-yellow-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3"
                  />
                </svg>
              }
              value="65%"
              description="Optimal range maintained."
              iconColorClass="text-yellow-400"
              titleColorClass="text-yellow-600"
            />
          </Link>

          {/* Placeholder Card 5 (System Status) */}
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border border-gray-100 cursor-pointer col-span-full lg:col-span-1">
            <h3 className="text-2xl font-semibold text-gray-700">
              System Status
            </h3>
            <p className="mt-2 text-gray-500">
              All systems operational. Last updated:{' '}
              {new Date().toLocaleTimeString()}
            </p>
          </div>

          {/* Placeholder Card 6 (Alerts) */}
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border border-gray-100 cursor-pointer col-span-full lg:col-span-1">
            <h3 className="text-2xl font-semibold text-gray-700">Alerts</h3>
            <p className="mt-2 text-red-500 font-medium">
              No critical alerts detected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
