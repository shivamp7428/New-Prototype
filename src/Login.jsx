import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserGraduate, FaEnvelope, FaLock, FaSignInAlt, FaIdCardAlt, FaChevronLeft } from 'react-icons/fa'; // Importing icons

const LearnerLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // In a real app, you'd send credentials to a server
    console.log("Attempting login with:", email, password);
    navigate("/learner-dashboard"); // Mock navigation
  };

  return (
    // Outer Container: Dark background, full screen, centered
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
      

      {/* Login Card Container: Floating effect, modern design */}
      <div className="relative bg-gray-800 p-8 md:p-12 rounded-xl shadow-2xl w-full max-w-md border border-gray-700 transform transition-all duration-500 ease-in-out hover:scale-[1.01]">
        
        {/* Decorative Top Bar/Gradient */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-t-xl"></div>

        {/* Header with Icon */}
        <div className="flex flex-col items-center mb-8">
          <FaUserGraduate className="text-6xl text-blue-400 mb-4 animate-bounce-slow" /> {/* Larger, animated icon */}
          <h2 className="text-4xl font-extrabold text-white text-center tracking-wide">
            Learner <span className="text-blue-400">Login</span>
          </h2>
          <p className="text-gray-400 text-sm mt-2">Access your verified credentials</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          {/* Email Input */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-gray-400 transition duration-300"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-gray-400 transition duration-300"
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right text-sm">
            <a href="#" className="text-blue-400 hover:text-blue-300 transition duration-300">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg rounded-lg shadow-lg hover:from-blue-700 hover:to-cyan-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition duration-300 transform hover:scale-[1.01]"
          >
            <FaSignInAlt className="mr-3" />
            Login to SkillChain
          </button>
        </form>

        {/* OR Divider */}
        <div className="flex items-center my-8">
          <div className="flex-grow border-t border-gray-600"></div>
          <span className="flex-shrink mx-4 text-gray-500">OR</span>
          <div className="flex-grow border-t border-gray-600"></div>
        </div>

        {/* Social Login Button: DigiLocker */}
        <button
          className="w-full flex items-center justify-center py-3 bg-gray-700 text-gray-200 rounded-lg border border-gray-600 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-75 transition duration-300"
        >
          <FaIdCardAlt className="mr-3 text-lg" />
          Continue with DigiLocker
        </button>

        {/* Sign Up Link */}
        <p className="mt-8 text-center text-gray-400 text-sm">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/learner-signup")} // Assuming a signup page
            className="text-blue-400 hover:text-blue-300 cursor-pointer font-medium transition duration-300"
          >
            Sign Up Now
          </span>
        </p>
      </div>
    </div>
  );
};

export default LearnerLogin;