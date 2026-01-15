import React from "react";
import { useNavigate } from "react-router-dom";

const PaymentFailure = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-dark-700 px-4">
      <div className="bg-white rounded-lg border border-dark-600 shadow-lg p-8 max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-accent/20 p-3 rounded-full border border-accent/30">
            <svg
              className="w-8 h-8 text-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        </div>
        <h2 className="text-2xl font-semibold text-light-100 mb-2">Payment Failed</h2>
        <p className="text-light-300 mb-6">
          Your payment was unsuccessful or canceled. Please try again or contact support if the problem persists.
        </p>
        <button
          onClick={() => navigate("/")}
          className="primary-btn px-6 py-2"
        >
          Go to Homepage
        </button>
      </div>
    </div>
  );
};

export default PaymentFailure;
