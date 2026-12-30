import React from 'react';

const DashboardPage = () => {
  return (
    <div
      style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}
    >
      <h2 className="text-4xl animate-spin">Dashboard</h2>
      <p>
        Welcome to the main dashboard view. Here you can see an overview of all
        sensor data.
      </p>
      {/* Dashboard content goes here */}
    </div>
  );
};

export default DashboardPage;
