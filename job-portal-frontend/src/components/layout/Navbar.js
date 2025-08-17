import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../features/auth/authSlice';
import { Briefcase, User, LogOut, MessageSquare } from 'lucide-react';

const Navbar = () => {
    const dispatch = useDispatch();
    const { userInfo } = useSelector((state) => state.auth);
    const logoutHandler = () => dispatch(logout());

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-6 py-3 flex justify-between items-center">
                <Link to="/" className="text-xl font-bold text-blue-600 flex items-center">
                    <Briefcase className="mr-2 h-5 w-5"/>
                    VNRVJIET Jobs
                </Link>
                <div className="flex items-center space-x-4 text-sm font-medium">
                    {userInfo ? (
                        <>
                            {userInfo.role === 'student' && (
                                <>
                                    <Link to="/dashboard/student" className="text-gray-600 hover:text-blue-600">Dashboard</Link>
                                    <Link to="/my-applications" className="text-gray-600 hover:text-blue-600">Applications</Link>
                                    <Link to="/chat" className="text-gray-600 hover:text-blue-600">Chatbot</Link>
                                    <Link to="/profile" className="text-gray-600 hover:text-blue-600"><User className="h-5 w-5" /></Link>
                                </>
                            )}
                            {userInfo.role === 'tpo' && (
                                 <>
                                    <Link to="/dashboard/tpo" className="text-gray-600 hover:text-blue-600">Dashboard</Link>
                                    <Link to="/post-job" className="text-gray-600 hover:text-blue-600">Post Job</Link>
                                </>
                            )}
                            <button onClick={logoutHandler} className="text-red-500 hover:text-red-700"><LogOut className="h-5 w-5"/></button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-blue-600">Login</Link>
                            <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};
export default Navbar;

