import { useState } from "react";
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { default as watch } from "../../assets/watchlogo.png";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const navigate = useNavigate();

  const validateField = (name, value) => {
    let message = "";

    if (name === "username" && value.length < 5) {
      message = "Username must be at least 5 characters.";
    }

    if (name === "email" && !value.endsWith("@gmail.com")) {
      message = "Email must end with @gmail.com";
    }

    if (name === "password" && value.length < 8) {
      message = "Password must be at least 8 characters.";
    }

    if (name === "confirmPassword" && value !== formData.password) {
      message = "Passwords do not match.";
    }

    setErrors((prev) => ({ ...prev, [name]: message }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (Object.values(errors).some((err) => err)) {
      setSubmitError("Please fix validation errors.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setSubmitError("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/users/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Registration successful! Redirecting to login...");
        setFormData({ username: "", email: "", password: "", confirmPassword: "" });
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setSubmitError(data.error || "Registration failed. Please try again.");
      }
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-700 px-4 py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(201,162,39,0.05),transparent_50%)]" />

      <div className="relative z-10 flex flex-col md:flex-row w-full max-w-6xl gap-8">
        {/* LEFT SECTION */}
        <div className="w-full md:w-[45%] max-h-[520px] bg-accent rounded-lg shadow-xl flex flex-col items-center justify-center p-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,162,39,0.1),transparent)]" />
          
          <div className="relative z-10 w-full text-center">
            <h1 className="text-white text-5xl font-bold mb-6">
              WatchMate<span className="text-gold">.</span>
            </h1>
            <img
              src={watch}
              alt="watch"
              className="max-w-[260px] w-full mx-auto object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="w-full md:w-[50%] max-h-[520px] flex flex-col items-center justify-center p-6">
          <h2 className="text-4xl font-bold mb-2 text-light-100 text-center">
            Create your account!
          </h2>
          <p className="text-light-300 text-center mb-6">
            Sign Up to Get Started
          </p>

          {submitError && (
            <p className="text-accent text-sm text-center mb-4 bg-accent/10 border border-accent/30 rounded-lg py-2 px-4 w-full max-w-sm">
              {submitError}
            </p>
          )}

          <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
            {/* Username */}
            <div>
              <div className="relative">
                <input
                  type="text"
                  name="username"
                  placeholder="Full Name"
                  value={formData.username}
                  onChange={handleChange}
                  className="input-modern w-full pl-10 pr-3 py-3"
                  required
                />
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-light-300" size={20} />
              </div>
              {errors.username && <p className="text-accent text-sm mt-1">{errors.username}</p>}
            </div>

            {/* Email */}
            <div>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-modern w-full pl-10 pr-3 py-3"
                  required
                />
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-light-300" size={20} />
              </div>
              {errors.email && <p className="text-accent text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="input-modern w-full pl-10 pr-10 py-3"
                  required
                />
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-light-300" size={20} />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-light-300 hover:text-primary"
                  tabIndex={-1}
                >
                  {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                </button>
              </div>
              {errors.password && <p className="text-accent text-sm mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="input-modern w-full pl-10 pr-10 py-3"
                  required
                />
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-light-300" size={20} />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-light-300 hover:text-primary"
                  tabIndex={-1}
                >
                  {showConfirmPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-accent text-sm mt-1">{errors.confirmPassword}</p>
              )}
            </div>

            <button type="submit" className="primary-btn w-full">
              Register
            </button>
          </form>

          <p className="mt-6 text-light-300 text-sm">
            Already Have an Account?{" "}
            <Link to="/login" className="text-primary hover:text-secondary font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
