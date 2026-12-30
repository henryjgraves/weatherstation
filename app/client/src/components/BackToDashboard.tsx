import React from "react";
import { useNavigate } from "react-router-dom";

/**
 * A reusable Back button that navigates the user back to the main dashboard.
 * @returns {JSX.Element} The Back button component.
 */
const BackToDashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    // Navigates to the main dashboard overview
    navigate("/dashboard");
  };

  return (
    <button 
      onClick={handleBack} 
      style={{ marginBottom: "20px", padding: "8px 15px", cursor: "pointer" }}
    >
      &larr; Back to Dashboard
    </button>
  );
};

export default BackToDashboard;