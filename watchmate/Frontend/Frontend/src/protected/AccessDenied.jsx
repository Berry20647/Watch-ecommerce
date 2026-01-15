import React from "react";
import { Link } from "react-router-dom";
import accessDeniedImage from "../assets/no.png";

const AccessDenied = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
    
      <img src={accessDeniedImage} alt="Access Denied" className="w-64 h-auto mb-6" />

      
      <h1 className="text-3xl font-bold text-accent">Access Denied</h1>
      <p className="text-light-300 mt-2">You do not have permission to view this page.</p>

      <Link to="/" className="mt-4 primary-btn px-4 py-2">
        Go to Home
      </Link>
    </div>
  );
};

export default AccessDenied;
