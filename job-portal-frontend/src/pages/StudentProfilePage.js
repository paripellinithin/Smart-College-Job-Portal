
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadUser } from '../features/auth/authSlice';
import ResumeUpload from '../components/student/ResumeUpload';
import { User, Mail, Award, Briefcase, Star } from 'lucide-react';
import Spinner from '../components/ui/Spinner';

const StudentProfilePage = () => {
    const dispatch = useDispatch();
    const { userProfile, loading, error } = useSelector(state => state.auth);
    useEffect(() => { dispatch(loadUser()); }, [dispatch]);

    if (loading) return <div className="flex justify-center mt-20"><Spinner /></div>;
    if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">My Profile</h1>
            {userProfile && (<>
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center"><User className="w-8 h-8 text-blue-600" /></div>
                        <div><h2 className="text-2xl font-bold">{userProfile.name}</h2><p className="text-gray-500 flex items-center"><Mail className="w-4 h-4 mr-2" />{userProfile.email}</p></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center"><Award className="w-5 h-5 mr-2 text-blue-500" /><strong>Branch:</strong><span className="ml-2">{userProfile.branch}</span></div>
                        <div className="flex items-center"><Star className="w-5 h-5 mr-2 text-yellow-500" /><strong>CGPA:</strong><span className="ml-2">{userProfile.cgpa}</span></div>
                        <div className="flex items-center col-span-1 md:col-span-2"><Briefcase className="w-5 h-5 mr-2 text-green-500" /><strong>Skills:</strong><span className="ml-2">{userProfile.skills?.join(', ') || 'Not specified'}</span></div>
                    </div>
                </div>
                <ResumeUpload currentResumeUrl={userProfile?.resumeUrl} score={userProfile?.resumeScore} />
            </>)}
        </div>
    );
};
export default StudentProfilePage;


 