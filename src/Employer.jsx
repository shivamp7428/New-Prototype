import React, { useState , useRef} from 'react';
import {  FaSearch, FaUpload, FaEye, FaSort,  FaSpinner, FaEnvelope, FaPhoneAlt} from 'react-icons/fa';
import { FaFileUpload } from 'react-icons/fa';
// --- MOCK DATA ---
const mockProfile = {
    name: "Dr. Alisha Sharma",
    title: "AI & Machine Learning Specialist",
    email: "alisha.sharma@skillchain.ai",
    phone: "987-654-3210",
    imageUrl: "data:image/jpeg;base64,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" // Placeholder Image
};

const tableCertificates = [ 
    {
        id: 1,
        category: "Deep Learning (TensorFlow)",
        expirationDate: "10/01/2025",
        status: "In Progress", 
        verificationStatus: "Verified",
        documentUrl: "https://images.learntube.ai/first-carousel-image.webp" 
    },
    {
        id: 2,
        category: "Cloud AI Services (Azure/GCP)",
        expirationDate: "05/15/2024",
        status: "Expired",
        verificationStatus: "Not Verified",
        documentUrl: "https://static.vecteezy.com/system/resources/thumbnails/000/234/730/small_2x/multipurpose-professional-certificate-template-design-vector-il.jpg"
    },
    {
        id: 3,
        category: "Big Data Processing (Spark)",
        expirationDate: "12/31/2025",
        status: "Expiring Soon",
        verificationStatus: "Verified",
        documentUrl: "https://img.freepik.com/free-vector/flat-certificate-template_52683-61537.jpg"
    },
    {
        id: 4,
        category: "Ethics in AI",
        expirationDate: "N/A", 
        status: "Verified",
        verificationStatus: "Verified",
        documentUrl: "https://m.media-amazon.com/images/I/71WNhK2nvHL._UF894,1000_QL80_.jpg"
    },
    {
        id: 5,
        category: "Advanced React Hooks",
        expirationDate: "03/01/2025",
        status: "Expired",
        verificationStatus: "Not Verified",
        documentUrl: "https://www.shutterstock.com/image-vector/professional-modern-unique-certificate-design-600nw-2643183803.jpg" 
    },
    {
        id: 6,
        category: "Cyber Security Fundamentals",
        expirationDate: "01/10/2026",
        status: "In Progress",
        verificationStatus: "Verified",
        documentUrl: "https://media.istockphoto.com/id/1427207629/vector/certificate-of-appreciation-template-gold-and-blue-color-clean-modern-certificate-with-gold.jpg?s=612x612&w=0&k=20&c=ZTN5SJx55fIbCEdynoE5tVb9qX9MIztBp8KYfn1DPq0=" 
    },
];
// --- END MOCK DATA ---


// Helper to determine status color and text for the table
const getStatusBadge = (status) => {
    switch (status) {
        case 'Verified':
        case 'In Progress':
            return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-500/80 text-white">In Progress</span>;
        case 'Expired':
            return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-500/80 text-white">Expired</span>;
        case 'Expiring Soon':
            return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-500/80 text-gray-900">Expiring Soon</span>;
        default:
            return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-400/80 text-white">N/A</span>;
    }
};


const getVerificationStatus = (status) => {
    if (status === "Verified") {
        return <span className="text-green-600 font-semibold flex items-center justify-center">Verified</span>;
    } else if (status === "Not Verified") {
        return <span className="text-red-600 font-semibold flex items-center justify-center">Not Verified</span>;
    } else {
        return <span className="text-yellow-600 font-semibold flex items-center justify-center"><FaSpinner className="mr-1 animate-spin text-xs"/> Pending</span>;
    }
};



const ProfileHeader = ({ profile }) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between border-b border-gray-200 mb-8">
        <div className="flex items-center">
            <img src={profile.imageUrl} alt={profile.name} className="w-16 h-16 rounded-full mr-4 object-cover border-2 border-blue-400"/>
            <div>
                <h1 className="text-xl font-bold text-gray-800">{profile.name}</h1>
                <p className="text-sm text-gray-500">{profile.title}</p>
            </div>
        </div>
        <div className="flex space-x-10 text-gray-600">
            <div className="flex items-center">
                <FaEnvelope className="mr-2 text-blue-500"/>
                <span className="font-medium">{profile.email}</span>
            </div>
            <div className="flex items-center">
                <FaPhoneAlt className="mr-2 text-blue-500"/>
                <span className="font-medium">{profile.phone}</span>
            </div>
        </div>
    </div>
);



const CertificationsTable = ({ certifications, openCertModal }) => {
    
    // Function to handle viewing the document
    const handleViewDocument = (url) => {
        if (url) {
            openCertModal(url);
        } else {
            alert("No document uploaded for this certification yet.");
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            {/* Tab Navigation */}
            <div className="flex border-b border-gray-200 mb-6 text-gray-700 font-semibold">
                <button className="px-6 py-3 border-b-2 border-transparent hover:border-blue-400">Personal Information</button>
                <button className="px-6 py-3 border-b-2 border-blue-600 text-blue-600">Certifications</button>
                <button className="px-6 py-3 border-b-2 border-transparent hover:border-blue-400">Peer Reviews</button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                CATEGORY <FaSort className="inline ml-1 text-gray-400"/>
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                EXPIRATION DATE <FaSort className="inline ml-1 text-gray-400"/>
                            </th>
                            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">STATUS</th>
                            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">UPLOAD</th>
                            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">VIEW</th>
                            <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">VERIFICATION</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {certifications.map((cert) => (
                            <tr key={cert.id} className="hover:bg-gray-50 transition duration-150">
                                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{cert.id}</td>
                                
                                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-700">
                                    {cert.category}
                                </td>
                                
                                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                                    {cert.expirationDate}
                                </td>
                                
                                <td className="px-4 py-3 whitespace-nowrap text-center">
                                    {getStatusBadge(cert.status)}
                                </td>
                                
                                {/* Upload Icon */}
                                <td className="px-4 py-3 whitespace-nowrap text-center">
                                    <button 
                                        className="text-gray-400 hover:text-blue-600" 
                                        title="Upload Document"
                                    >
                                        <FaUpload className="text-lg"/>
                                    </button>
                                </td>
                                
                                {/* View Icon */}
                                <td className="px-4 py-3 whitespace-nowrap text-center">
                                    {cert.documentUrl ? (
                                        <button 
                                            className="text-blue-600 hover:text-blue-800" 
                                            title="View Document"
                                            onClick={() => handleViewDocument(cert.documentUrl)}
                                        >
                                            <FaEye className="text-lg"/>
                                        </button>
                                    ) : (
                                        <FaEye className="text-gray-300 text-lg"/>
                                    )}
                                </td>
                                
                                {/* Verification Status */}
                                <td className="px-4 py-3 whitespace-nowrap text-center">
                                    {getVerificationStatus(cert.verificationStatus)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};



const CertificateModal = ({ url, onClose }) => {
    if (!url) return null;

    return (
        <div 
            className="fixed inset-0  bg-opacity-80 z-50 flex justify-center items-center"
            onClick={onClose} 
        >
            <div 
                className="bg-gray-100 w-11/12 md:w-3/4 h-5/6 rounded-lg shadow-2xl flex flex-col"
                onClick={(e) => e.stopPropagation()} 
            >
                <div className="p-4 flex justify-between items-center bg-white border-b border-gray-300 rounded-t-lg">
                    <h3 className="text-xl font-bold text-gray-800">CERTIFICATE DOCUMENT PREVIEW</h3>
                    <button     
                        onClick={onClose} 
                        className="text-gray-500 hover:text-red-600 text-2xl"
                        title="Close"
                    >
                        &times;
                    </button>
                </div>
                
                <div className="flex-grow p-1">
                    <iframe
                        src={url}
                        title="Certificate Document"
                        className="w-full h-full border-0 rounded-b-lg bg-white"
                        
                    />
                </div>
            </div>
        </div>
    );
};

const CertificationsPage = () => {
    const [selectedCertUrl, setSelectedCertUrl] = useState(null); 
      const fileInputRef = useRef(null);
       const handleButtonClick = () => {
        fileInputRef.current.click();
    };
    const openCertModal = (url) => {
        setSelectedCertUrl(url);
    };
    
    const closeCertModal = () => {
        setSelectedCertUrl(null);
    };
    
    return (
        // Main Container matching the image background color
        <div className="min-h-screen bg-gray-100 flex">
            
            {/* Main Content Area */}
            <div className=" flex-1">
                
                {/* Top Header (Nav/Search Bar) */}
                <header className="bg-white p-4 shadow-md flex justify-between items-center">
                    {/* Search Input */}
                    <div className="relative w-1/3">
                        <input 
                            type="text" 
                            placeholder="Search Provider..." 
                            className="w-full py-2 pl-10 pr-4 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500 text-sm"
                        />
                        <FaSearch className="absolute left-3 top-3 text-gray-400"/>
                    </div>
                    
                    {/* Right Icons/Profile */}
                    <div className="flex items-center border border-gray-300 rounded-lg p-2 space-x-4 bg-white shadow-sm">

            <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={(e) => {
                    if (e.target.files.length > 0) {
                        alert(`Selected file: ${e.target.files[0].name}`)
                    }
                }}
            />
            <button
                onClick={handleButtonClick}
                className="flex items-center justify-center space-x-2 px-4 py-2 
                           bg-blue-600 text-white font-semibold rounded-md 
                           hover:bg-blue-700 transition duration-200 cursor-pointer"
            >
                <FaFileUpload className="text-lg" />
                <span>Add Document</span>
            </button>
        </div>
                </header>

                {/* Page Content */}
                <main className="p-8">
                    
                    {/* Profile Header Block */}
                    <ProfileHeader profile={mockProfile} />
                    
                    {/* Certifications Table Block */}
                    <CertificationsTable 
                        certifications={tableCertificates}
                        openCertModal={openCertModal}
                    />

                </main>
            </div>
            
            {/* Certificate Modal */}
            <CertificateModal url={selectedCertUrl} onClose={closeCertModal} />

        </div>
    );
};

export default CertificationsPage;