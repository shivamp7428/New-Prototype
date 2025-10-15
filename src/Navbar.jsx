// You'll need useState and Disclosure from 'headlessui' for a proper mobile menu, 
// but for simplicity, I'm using a basic state toggle for this example.
import { useState } from 'react';
import { FaUserCircle, FaBars, FaTimes, FaCaretDown } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
export const HeaderCentered = () => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (

      <header className="flex justify-between items-center px-8 lg:px-16 py-5 bg-gray-800 shadow-xl border-b border-gray-700">
        <div className="text-3xl font-extrabold text-blue-400 tracking-wider">SkillChain</div>
        <div className="space-x-4 flex items-center">
            <button
            onClick={() => navigate("/")}
            className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-500 transition duration-300 transform hover:scale-105"
          >
            Home
          </button>
          {/* Main CTA is prominent */}
          <button
            onClick={() => navigate("/learner-login")}
            className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-500 transition duration-300 transform hover:scale-105"
          >
            Learner Login
          </button>
          
         <button
            onClick={() => navigate("/employer")}
            className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-500 transition duration-300 transform hover:scale-105"
          >
            Employer
          </button>
         <button
            onClick={() => navigate("/Admin")}
            className="px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-500 transition duration-300 transform hover:scale-105"
          >
             Admin
          </button>
        </div>
      </header>

  );
};

// Make sure to export this component and use it in your LandingPage file
// export default HeaderCentered;