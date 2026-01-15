import { useState, useContext } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { default as watch } from "../../assets/watchlogo.png";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:3000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);

      const userResponse = await fetch("http://localhost:3000/api/users/me", {
        headers: { Authorization: `Bearer ${data.token}` },
      });

      if (userResponse.ok) {
        const userData = await userResponse.json();
        setUser(userData);
      }

      setSuccess("Login successful! Redirecting...");
      setTimeout(() => navigate("/"), 2000);
    } catch {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-700 px-4 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(201,162,39,0.05),transparent_50%)]"></div>
      <div className="w-full max-w-5xl bg-white rounded-lg shadow-xl grid md:grid-cols-2 overflow-hidden border border-dark-600 relative z-10">
        
        {/* Left Section */}
        <div className="hidden md:flex flex-col items-center justify-center bg-accent p-10 border-r border-dark-600 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,162,39,0.1),transparent)]"></div>
          <div className="relative z-10">
            <h1 className="text-white text-5xl font-extrabold mb-8">
              WatchMate<span className="text-gold">.</span>
            </h1>
            <img
              src={watch}
              alt="watch"
              className="w-72 object-contain drop-shadow-2xl"
            />
            <p className="text-white/80 mt-8 text-center max-w-xs text-lg">
              Crafted for Every Second
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
          <h2 className="text-4xl font-bold text-light-100 mb-2">
            Welcome Back
          </h2>
          <p className="text-light-300 mb-8">
            Login to continue to your account
          </p>

          {error && (
            <div className="mb-4 text-sm text-accent bg-accent/10 border border-accent/30 rounded-xl p-4">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 text-sm text-secondary bg-secondary/10 border border-secondary/30 rounded-xl p-4">
              {success}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-light-300" />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-modern w-full pl-11 pr-4 py-3"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-light-300" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-modern w-full pl-11 pr-12 py-3"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-light-300 hover:text-primary transition-colors"
                tabIndex={-1}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <div className="flex justify-end">
              <Link
                to="/forgotpass"
                className="text-sm text-primary hover:text-secondary transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="primary-btn w-full"
            >
              Login
            </button>
          </form>

          <p className="mt-8 text-sm text-center text-light-300">
            Don't have an account?{" "}
            <Link to="/register" className="text-primary hover:text-secondary transition-colors font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
