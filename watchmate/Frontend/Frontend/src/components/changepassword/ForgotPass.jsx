import { useState } from "react";
import { FiMail } from "react-icons/fi";
import { default as watch } from "../../assets/watchlogo.png";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

export default function ForgotPass() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // Loading state

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axios.post("http://localhost:3000/api/users/forgot-password", { email });
      toast.success("Reset link sent! Check your email.");
      setEmail("");
    } catch (error) {
      setError(error.response?.data?.error || "Failed to send reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-start justify-center bg-dark-700 px-4 md:px-6 pt-16 md:pt-20 gap-0">
      {/* Left Section */}
      <div className="w-full md:w-[45%] p-3 bg-accent flex flex-col items-center justify-start rounded-lg shadow-lg self-start">
        <h1 className="text-white text-4xl font-bold mb-4 self-start ml-4">
          WatchMate<span className="text-gold">.</span>
        </h1>
        <img
          src={watch}
          alt="watch"
          className="max-w-xs w-full object-contain"
        />
      </div>

      {/* Right Section */}
      <div className="w-full md:w-[50%] p-3 md:pl-1 flex flex-col items-center justify-center self-start">
        <h2 className="text-3xl font-bold mb-2 text-light-100 text-center">
          Forgot Password
        </h2>
        <p className="text-light-300 text-center mb-6">
          Check your mail to change password
        </p>

        {error && <p className="text-accent text-sm text-center mb-2 bg-accent/10 border border-accent/30 rounded-lg py-2 px-4">{error}</p>}

        <form className="w-full max-w-sm space-y-4" onSubmit={handleSubmit}>
          {/* Email Input */}
          <div className="relative">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-modern w-full pl-10 pr-3 py-3"
            />
            <div className="absolute inset-y-0 left-3 flex items-center text-light-300 pointer-events-none">
              <FiMail size={20} />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`primary-btn w-full flex items-center justify-center gap-2 ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5 text-dark-900"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                ></path>
              </svg>
            )}
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {/* Sign In link */}
        <p className="mt-6 text-light-300 text-sm text-center">
          Remember the password?{" "}
          <Link to="/login" className="text-gold hover:text-gold-light">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
