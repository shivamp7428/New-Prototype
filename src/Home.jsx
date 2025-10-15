import React from "react";
import { useNavigate } from "react-router-dom";
import { FaGraduationCap, FaCheckCircle, FaBriefcase, FaUserShield } from 'react-icons/fa';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    // Heavy design: Dark background, modern font-family, min-h-screen
    <div className="min-h-screen flex flex-col bg-gray-900 text-white font-sans">

    
      {/* Hero Section - Bold and Centered */}
      <main className="flex-grow flex flex-col md:flex-row items-center justify-center px-8 lg:px-16 py-20 lg:py-32">
        
        {/* Left - Text and Primary Call to Action */}
        <div className="md:w-3/5 lg:w-1/2 space-y-6 text-center md:text-left">
          {/* Heavy Design Typography: Large, gradient-text title */}
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Verified & Stackable
            </span> 
            <br />
            <span className="text-white">Micro-Credentials Platform</span>
          </h1>

          <p className="text-gray-400 text-xl max-w-xl mx-auto md:mx-0">
            Empower your career with a **unified digital portfolio** showcasing **blockchain-verified skills** from trusted global institutions.
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-6 justify-center md:justify-start">
            <button
              onClick={() => navigate("/learner-login")}
              className="px-8 py-3 bg-blue-600 text-white font-bold text-lg rounded-full shadow-lg shadow-blue-500/50 hover:bg-blue-500 transition duration-300 transform hover:scale-105 border-2 border-blue-600"
            >
              Start as a Learner
            </button>
            <button className="px-8 py-3 bg-transparent text-blue-400 font-semibold text-lg rounded-full border-2 border-blue-400 hover:bg-blue-400 hover:text-gray-900 transition duration-300">
              Partner as Employer
            </button>
          </div>
        </div>

        {/* Right - Dynamic Illustration Placeholder */}
        <div className="md:w-2/5 lg:w-1/2 mt-16 md:mt-0 flex justify-center">
          {/* Replace the simple static image with a more modern, abstract illustration */}
          <div className="w-80 h-80 bg-gray-800 rounded-full flex items-center justify-center border-4 border-blue-400/50 shadow-2xl shadow-blue-500/20 animate-pulse">
             <FaGraduationCap className="text-9xl text-blue-400 opacity-70" />
          </div>
        </div>
      </main>

      {/* Features Section - Grid with heavy card design */}
      <section className="py-20 bg-gray-800 px-8 lg:px-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-blue-400">Why SkillChain?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Feature Card 1 */}
          <div className="p-8 bg-gray-900 rounded-xl shadow-2xl border border-gray-700 hover:border-blue-500 transition duration-300 transform hover:-translate-y-1">
            <FaCheckCircle className="text-4xl mb-4 text-green-400" />
            <h3 className="font-bold text-xl mb-2">Blockchain Verification</h3>
            <p className="text-gray-400 text-sm">Skills are cryptographically signed and immutable, ensuring zero fraud.</p>
          </div>
          
          {/* Feature Card 2 */}
          <div className="p-8 bg-gray-900 rounded-xl shadow-2xl border border-gray-700 hover:border-blue-500 transition duration-300 transform hover:-translate-y-1">
            <FaGraduationCap className="text-4xl mb-4 text-yellow-400" />
            <h3 className="font-bold text-xl mb-2">Trusted Global Network</h3>
            <p className="text-gray-400 text-sm">Credentials issued only by accredited educational and industry partners.</p>
          </div>
          
          {/* Feature Card 3 */}
          <div className="p-8 bg-gray-900 rounded-xl shadow-2xl border border-gray-700 hover:border-blue-500 transition duration-300 transform hover:-translate-y-1">
            <FaBriefcase className="text-4xl mb-4 text-red-400" />
            <h3 className="font-bold text-xl mb-2">Employer Ready</h3>
            <p className="text-gray-400 text-sm">Instantly shareable, stackable skills map directly to in-demand jobs.</p>
          </div>

          {/* Feature Card 4 */}
          <div className="p-8 bg-gray-900 rounded-xl shadow-2xl border border-gray-700 hover:border-blue-500 transition duration-300 transform hover:-translate-y-1">
            <FaUserShield className="text-4xl mb-4 text-indigo-400" />
            <h3 className="font-bold text-xl mb-2">Learner Ownership</h3>
            <p className="text-gray-400 text-sm">Full control and ownership of your digital identity and learning journey.</p>
          </div>
        </div>
      </section>

      {/* Footer - Subtle and professional */}
      <footer className="py-6 bg-gray-900 text-center border-t border-gray-700">
        <p className="text-gray-500 text-sm">© 2025 SkillChain. All rights reserved. | <span className="text-blue-400 hover:text-blue-300 cursor-pointer">Privacy Policy</span></p>
      </footer>
    </div>
  );
};

export default LandingPage;