import { useState, useEffect } from 'react';
import type { TemperatureReading } from '@/types';

const TemperaturePage = () => {
  const LoadingString = 'Loading...';

  const [sensorData, setSensorData] = useState({
    temperature: LoadingString,
    humidity: LoadingString,
    timestamp: LoadingString,
    averageTemp: LoadingString,
    high: LoadingString,
    low: LoadingString,
  });

  const hydrate = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/temp');
      const data = await response.json();
      setSensorData({
        temperature: data.temperature.toString(),
        humidity: data.humidity.toString(),
        timestamp: new Date(data.timestamp).toLocaleTimeString(),
        averageTemp: Math.floor(data.average).toString(),
        high: data.high,
        low: data.low,
      });
    } catch (error: unknown) {
      console.error('Error fetching sensor data: ', error);
    }
  };

  useEffect(() => {
    hydrate();
  }, []);

  setTimeout(() => {
    window.location.reload();
  }, 10000);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-5xl font-extrabold text-gray-900 tracking-tight">
            Temperature Readings
          </h2>
          <p className="mt-2 text-xl text-gray-600">
            Monitoring SHT40 Temperature Readings From TM4C
          </p>
        </div>

        {/* Main Reading Card */}
        <div className="bg-white p-8 rounded-xl shadow-2xl border-l-8 border-indigo-500 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <p className="text-lg font-medium text-gray-500 uppercase tracking-wider">
                Current Temperature Reading
              </p>
              <h3 className="text-6xl font-extrabold text-gray-900 mt-1">
                {sensorData.temperature}°C
              </h3>
              <p className="text-xl text-gray-500 mt-1">
                Average Temperature: {sensorData.averageTemp}°C
              </p>
              <p className="text-xl text-gray-500 mt-1">
                Humidity: {sensorData.humidity}
              </p>
              {/* Styling testing */}
              {/*
               <h1 className="text-5xl font-bold bg-gradient-to-r from-red-500 via-yellow-400 via-green-500 via-blue-500 to-purple-500 bg-[length:400%_100%] bg-clip-text text-transparent animate-rainbow">
                Rainbow
              </h1> */}
              <p className="text-xl text-gray-500 mt-1">
                Stable reading (Last Update: {sensorData.timestamp})
              </p>
            </div>

            {/* Visual Gauge Placeholder */}
            <div className="w-full md:w-96">
              <div className="h-10 bg-gray-200 rounded-full p-1 flex items-center justify-center">
                <div
                  className="h-full bg-indigo-500 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: '80%' }}
                ></div>
              </div>
              <p className="text-sm text-gray-500 mt-2 text-center">
                (Visual representation of current temperature range)
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Metric Card 1: High/Low */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">
              High/Low
            </h3>
            <p className="text-4xl font-bold text-green-600">
              {sensorData.high}°C - {sensorData.low}°C
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Lowest and Highest temperature recordings for the last 100
              measurements.
            </p>
          </div>

          {/* Metric Card 2: Rate of Change */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">
              Rate of Change
            </h3>
            <div className="flex items-center space-x-4">
              <div className="text-4xl font-bold text-green-500">
                ▲ 0.5°C/hr
              </div>
              <p className="text-sm text-gray-500">
                Temperature is rising slowly.
              </p>
            </div>
          </div>

          {/* Metric Card 3: Historical Data */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-700 mb-3">
              Historical Data
            </h3>
            <button className="text-indigo-600 hover:text-indigo-800 font-medium transition duration-150">
              View Full Graph &rarr;
            </button>
          </div>
        </div>

        {/* Placeholder for detailed graph/chart */}
        <div className="mt-12 bg-white p-8 rounded-xl shadow-xl border border-gray-100">
          <h3 className="text-3xl font-bold text-gray-800 mb-6">
            Temperature Trend Graph
          </h3>
          <div className="h-80 bg-gray-50 flex items-center justify-center rounded-lg border border-dashed border-gray-300">
            <p className="text-gray-400">
              [Placeholder for interactive Temperature Chart/Graph]
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemperaturePage;
