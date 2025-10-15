import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./Home";
import LearnerLogin from "./Login";
import LearnerDashboard from "./Dashboard";
import { HeaderCentered } from "./Navbar";
import LearnerSignup from "./Sign";
import EmployerPage from "./Employer";
import AdminDashboard from "./Admin";


function App() {
  return (
    <Router>
      <HeaderCentered/>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/learner-login" element={<LearnerLogin />} />
        <Route path="/learner-dashboard" element={<LearnerDashboard />} />
        <Route path="/learner-signup" element={<LearnerSignup />} />
          <Route path="/employer" element={<EmployerPage />} />
          <Route path="/Admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
