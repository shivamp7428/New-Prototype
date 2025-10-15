import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserPlus, FaEnvelope, FaLock, FaPhone, FaChevronLeft, FaPaperPlane } from 'react-icons/fa'; // Importing relevant icons

const LearnerSignup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [number, setNumber] = useState(""); // State for the phone number

  const handleSignup = (e) => {
    e.preventDefault();
    // Mock registration: navigate to dashboard or a verification page
    console.log("Attempting sign up with:", { name, email, password, number });
    navigate("/learner-dashboard"); // Mock navigation
  };

  return (
    // Outer Container: Dark background, full screen, centered
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
      
   

      {/* Sign Up Card Container: Elevated, refined design */}
      <div className="relative bg-gray-800 p-8 md:p-12 rounded-xl shadow-2xl w-full max-w-lg border border-gray-700">
        
        {/* Decorative Top Bar/Gradient */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-500 to-teal-500 rounded-t-xl"></div>

        {/* Header with Icon (Green/Teal accent for 'Create') */}
        <div className="flex flex-col items-center mb-8">
          <FaUserPlus className="text-6xl text-green-400 mb-4" /> 
          <h2 className="text-4xl font-extrabold text-white text-center tracking-wide">
            <span className="text-green-400">Create</span> Your Account
          </h2>
          <p className="text-gray-400 text-sm mt-2">Start showcasing your verified skills today.</p>
        </div>

        {/* Sign Up Form */}
        <form onSubmit={handleSignup} className="space-y-6">
          
          {/* Full Name Input */}
          <div className="relative">
            <FaUserPlus className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-400 transition duration-300"
            />
          </div>

          {/* Email Input */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-400 transition duration-300"
            />
          </div>
          
          {/* Phone Number Input (with country code area placeholder) */}
          <div className="relative">
            <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <div className="flex bg-gray-700 rounded-lg border border-gray-600 focus-within:border-green-500 focus-within:ring-1 focus-within:ring-green-500 transition duration-300">
                {/* Country Code Prefix */}
                <span className="flex items-center pl-10 pr-2 py-3 text-gray-400">
                    +91 | 
                </span>
                <input
                    type="tel"
                    placeholder="Mobile Number"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    required
                    className="flex-grow pr-4 py-3 bg-transparent text-white rounded-lg focus:outline-none placeholder-gray-400"
                />
            </div>
          </div>

          {/* Password Input */}
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
            <input
              type="password"
              placeholder="Set Password (min 8 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white rounded-lg border border-gray-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-400 transition duration-300"
            />
          </div>

          {/* Terms and Conditions Checkbox */}
          <div className="flex items-start pt-2">
            <input type="checkbox" id="terms" required className="mt-1 mr-3 h-4 w-4 text-green-500 bg-gray-700 border-gray-600 rounded focus:ring-green-500" />
            <label htmlFor="terms" className="text-gray-400 text-sm">
              I agree to the <a href="#" className="text-green-400 hover:text-green-300">Terms of Service</a> and <a href="#" className="text-green-400 hover:text-green-300">Privacy Policy</a>.
            </label>
          </div>

          {/* Sign Up Button (Primary CTA) */}
          <button
            type="submit"
            className="w-full flex items-center justify-center py-3 bg-gradient-to-r from-green-600 to-teal-500 text-gray-900 font-bold text-lg rounded-lg shadow-lg shadow-green-500/30 hover:from-green-700 hover:to-teal-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75 transition duration-300 transform hover:scale-[1.01]"
          >
            <FaPaperPlane className="mr-3" />
            Register Account
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-8 text-center text-gray-400 text-sm">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/learner-login")}
            className="text-blue-400 hover:text-blue-300 cursor-pointer font-medium transition duration-300"
          >
            Login Here
          </span>
        </p>
      </div>
    </div>
  );
};

export default LearnerSignup;