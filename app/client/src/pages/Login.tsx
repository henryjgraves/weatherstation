import React from "react";
import BackToDashboard from "../components/BackToDashboard";

const Login: React.FC = () => {
  return (
    <div className="page-container p-8 max-w-md mx-auto">
      <BackToDashboard />
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">User Login</h1>
      <div className="bg-white p-8 shadow-lg rounded-xl border border-gray-200">
        <form className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter your username"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Password"
            />
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150">
            Sign In
          </button>
        </form>
      </div>
    </div >
  );
};

export default Login;