import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
    FaUserShield, FaSignOutAlt, FaChartArea, FaLock, 
    FaShieldAlt, FaKey, FaExclamationCircle, FaClipboardList, 
    FaUsers, FaTools, FaDatabase, FaExchangeAlt, 
    FaCheckDouble
} from 'react-icons/fa';

const AdminDashboard = () => {
    const navigate = useNavigate();
    
    // --- MOCK DATA FOR ADMIN METRICS ---
    const mockMetrics = {
        totalCredentials: "2,520,200", 
        standardizationCoverage: "98.5%", 
        criticalAlerts: 7, // Focus on security alerts
        failedLoginAttempts: 22,
        unauthorizedAccessAttempts: 3,
        pendingVerifications: 1285,
        issuerVerificationStatus: "99.2%",
    };

    const handleLogout = () => {
        // Clear admin session tokens
        navigate('/'); 
    };

    return (
        // Aesthetic: High-Security Dark Mode - Deep blue/black background
        <div className="min-h-screen bg-gray-950 font-sans text-gray-200">
            
            {/* HEADER / TOP NAV BAR: Prominent Security Icon */}
            <header className="bg-gray-900 shadow-xl sticky top-0 z-20 border-b-4 border-red-600">
                <div className="max-w-8xl mx-auto px-8 py-4 flex justify-between items-center">
                    <div className="text-3xl font-extrabold flex items-center text-white">
                        <FaShieldAlt className="mr-3 text-4xl text-red-600 animate-pulse" />
                        <span className="text-red-600">SECURITY</span> CONTROL CENTER
                    </div>
                    <button
                        className="px-5 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 transition flex items-center font-medium shadow-lg"
                        onClick={handleLogout}
                    >
                        <FaSignOutAlt className="mr-2" />
                        SECURE LOGOUT
                    </button>
                </div>
            </header>
            
            <main className="max-w-8xl mx-auto px-8 py-10">
                
                <h1 className="text-4xl font-extrabold text-white mb-8">System Integrity & Access Overview</h1>

                {/* 1. SECURITY AND INTEGRITY METRICS (The most critical section) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    
                    {/* Metric 1: Critical Security Alerts (Red Flag) */}
                    <div className="bg-gray-900 p-6 rounded-xl shadow-2xl border-l-4 border-red-600">
                        <FaExclamationCircle className="text-3xl text-red-600 mb-3" />
                        <p className="text-sm font-semibold text-gray-400 uppercase">Critical Security Alerts</p>
                        <p className="text-4xl font-extrabold text-white mt-1">{mockMetrics.criticalAlerts}</p>
                        <p className="text-xs text-red-400 font-bold mt-1">Review Firewall Logs Immediately</p>
                    </div>

                    {/* Metric 2: Failed Login Attempts */}
                    <div className="bg-gray-900 p-6 rounded-xl shadow-2xl border-l-4 border-yellow-500">
                        <FaLock className="text-3xl text-yellow-500 mb-3" />
                        <p className="text-sm font-semibold text-gray-400 uppercase">Failed Login Attempts (24h)</p>
                        <p className="text-4xl font-extrabold text-white mt-1">{mockMetrics.failedLoginAttempts}</p>
                        <p className="text-xs text-gray-500 mt-1">Check for Brute Force activity</p>
                    </div>

                    {/* Metric 3: Credential Integrity Check */}
                    <div className="bg-gray-900 p-6 rounded-xl shadow-2xl border-l-4 border-green-500">
                        <FaCheckDouble className="text-3xl text-green-500 mb-3" />
                        <p className="text-sm font-semibold text-gray-400 uppercase">Issuer Verification Status</p>
                        <p className="text-4xl font-extrabold text-white mt-1">{mockMetrics.issuerVerificationStatus}</p>
                        <p className="text-xs text-green-400 font-bold mt-1">Integrity Score: Stable</p>
                    </div>

                    {/* Metric 4: Unauthorized Access */}
                    <div className="bg-gray-900 p-6 rounded-xl shadow-2xl border-l-4 border-orange-500">
                        <FaKey className="text-3xl text-orange-500 mb-3" />
                        <p className="text-sm font-semibold text-gray-400 uppercase">Unauthorized Access Attempts</p>
                        <p className="text-4xl font-extrabold text-white mt-1">{mockMetrics.unauthorizedAccessAttempts}</p>
                        <p className="text-xs text-gray-500 mt-1">Manual review of IP addresses required</p>
                    </div>
                </div>

                {/* 2. OPERATIONAL & DATA INTEGRITY PANELS */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Panel 1: Audit Log Stream (Security Focus) */}
                    <div className="lg:col-span-2 bg-gray-900 p-8 rounded-xl shadow-2xl border border-gray-700">
                        <h2 className="text-2xl font-bold text-teal-400 mb-6 flex items-center border-b border-gray-700 pb-3">
                            <FaClipboardList className="mr-3" /> REAL-TIME AUDIT LOG STREAM
                        </h2>
                        
                        <div className="h-64 overflow-y-scroll space-y-3 font-mono text-sm pr-2">
                            <p className="text-red-400 flex items-center"><FaExclamationCircle className="mr-2" /> [CRITICAL] 13:40:55 - Unverified API Key Attempted Write Operation (IP: 103.21.XX.XX)</p>
                            <p className="text-green-400 flex items-center"><FaCheckDouble className="mr-2" /> [INFO] 13:38:12 - Standardization Engine Run: 99.9% Match Rate.</p>
                            <p className="text-yellow-400 flex items-center"><FaLock className="mr-2" /> [WARNING] 13:35:01 - Admin ID 'SA-003' accessed root database. (2FA Verified)</p>
                            <p className="text-gray-500 flex items-center"><FaDatabase className="mr-2" /> [DATA] 13:30:10 - New Issuer 'SkillPath Co.' added to the Trusted List.</p>
                            <p className="text-yellow-400 flex items-center"><FaLock className="mr-2" /> [WARNING] 13:25:40 - Failed Login from 'Learner Portal' (Source: India)</p>
                            {/* Placeholder for more logs */}
                            {[...Array(5)].map((_, i) => (
                                <p key={i} className="text-gray-500 flex items-center"><FaDatabase className="mr-2" /> [DATA] 13:20:00 - Routine Credential Hash Check Passed. Block #{928345 + i}</p>
                            ))}
                        </div>

                        <button className="mt-6 px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition shadow-md flex items-center">
                            <FaTools className="mr-2" /> MANAGE AUTHENTICATION & ACCESS
                        </button>
                    </div>

                    {/* Panel 2: Data Metrics and Tools */}
                    <div className="lg:col-span-1 bg-gray-900 p-8 rounded-xl shadow-2xl border border-gray-700">
                         <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center border-b border-gray-700 pb-3">
                            <FaChartArea className="mr-3" /> DATA FLOW & VOLUME
                        </h2>
                        
                        <div className="space-y-4">
                            <div className="border-b border-gray-800 pb-3">
                                <span className="text-sm font-semibold text-gray-400">Total Volume Indexed (25202 Scale)</span>
                                <p className="text-3xl font-extrabold text-white mt-1">{mockMetrics.totalCredentials}</p>
                            </div>
                            <div className="border-b border-gray-800 pb-3">
                                <span className="text-sm font-semibold text-gray-400">Standardization Coverage</span>
                                <p className="text-3xl font-extrabold text-green-400 mt-1">{mockMetrics.standardizationCoverage}</p>
                            </div>
                            <div className="border-b border-gray-800 pb-3">
                                <span className="text-sm font-semibold text-gray-400">Pending Admin Verifications</span>
                                <p className="text-3xl font-extrabold text-yellow-400 mt-1">{mockMetrics.pendingVerifications}</p>
                            </div>
                        </div>

                        <button className="mt-6 w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition flex items-center justify-center shadow-lg">
                            <FaExchangeAlt className="mr-2" /> REVIEW MAPPING EXCEPTIONS
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;