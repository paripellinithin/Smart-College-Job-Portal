
import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, UserCheck, Award } from 'lucide-react';

const LandingPage = () => (
    <div className="text-center py-16">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to the VNRVJIET Job Portal</h1>
        <p className="text-lg text-gray-600 mt-4">Your one-stop destination for campus placements, powered by AI.</p>
        <div className="mt-10 flex justify-center gap-4">
            <Link to="/login" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-sm hover:bg-blue-700">Login</Link>
            <Link to="/register" className="px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-md shadow-sm hover:bg-gray-300">Register</Link>
        </div>
        <div className="mt-20 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6"><Briefcase className="w-10 h-10 mx-auto text-blue-600"/><h3 className="text-lg font-bold mt-4">Find Your Dream Job</h3><p className="text-gray-600 mt-2">Access exclusive job listings from top companies.</p></div>
            <div className="p-6"><UserCheck className="w-10 h-10 mx-auto text-blue-600"/><h3 className="text-lg font-bold mt-4">AI-Powered Resume Analysis</h3><p className="text-gray-600 mt-2">Get instant feedback to improve your resume.</p></div>
            <div className="p-6"><Award className="w-10 h-10 mx-auto text-blue-600"/><h3 className="text-lg font-bold mt-4">Streamlined Process</h3><p className="text-gray-600 mt-2">Apply and track your status all in one place.</p></div>
        </div>
    </div>
);
export default LandingPage;
