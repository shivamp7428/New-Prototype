import React from "react";

const LearnerDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="flex justify-between items-center px-8 py-4 bg-white shadow">
        <h1 className="text-xl font-bold text-blue-800">Welcome, Learner</h1>
        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Settings
        </button>
      </div>

      <div className="flex mt-8 px-8 space-x-8">
        {/* Sidebar */}
        <aside className="w-64 bg-white p-6 rounded shadow space-y-4">
          <div className="font-semibold text-gray-700 cursor-pointer hover:text-blue-600">
            Dashboard
          </div>
          <div className="font-semibold text-gray-700 cursor-pointer hover:text-blue-600">
            Upload
          </div>
          <div className="font-semibold text-gray-700 cursor-pointer hover:text-blue-600">
            My Portfolio
          </div>
          <div className="font-semibold text-gray-700 cursor-pointer hover:text-blue-600">
            Verification Status
          </div>
        </aside>

        {/* Main Cards */}
        <main className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded shadow text-center hover:shadow-lg transition">
            <div className="text-4xl mb-2">✅</div>
            <h3 className="font-semibold">Verified Credentials</h3>
          </div>
          <div className="p-6 bg-white rounded shadow text-center hover:shadow-lg transition">
            <div className="text-4xl mb-2">⏳</div>
            <h3 className="font-semibold">Pending Verification</h3>
          </div>
          <div className="p-6 bg-white rounded shadow text-center hover:shadow-lg transition">
            <div className="text-4xl mb-2">➕</div>
            <h3 className="font-semibold">Add Credential</h3>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LearnerDashboard;
