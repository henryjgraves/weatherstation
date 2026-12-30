import React from "react";
import BackToDashboard from "../components/BackToDashboard";

const Settings: React.FC = () => {
  return (
    <div className="page-container p-8 max-w-2xl mx-auto">
      <BackToDashboard />
      <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-2">
        Account Settings
      </h1>
      <div className="bg-white p-8 shadow-lg rounded-xl border border-gray-200 space-y-8">
        <h2 className="text-2xl font-semibold text-gray-700 border-b pb-2 mb-4">Profile Details</h2>
        <div className="space-y-4">
            <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
                <input
                    id="username"
                    type="text"
                    required
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="Enter your username"
                />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input
                    id="email"
                    type="email"
                    required
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="you@example.com"
                />
            </div>
        </div>
        <div className="pt-4 border-t">
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150">
            Save Changes
          </button>
        </div>
      </div>
    </div >
  );
};

export default Settings;