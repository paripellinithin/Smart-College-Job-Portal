
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getPostedJobs, getDashboardStats } from '../features/tpo/tpoSlice';
import { Briefcase, Users, FileText, PlusCircle } from 'lucide-react';
import Spinner from '../components/ui/Spinner';

const TpoDashboardPage = () => {
    const dispatch = useDispatch();
    const { jobs, stats, loading, error } = useSelector(state => state.tpo);
    useEffect(() => { dispatch(getPostedJobs()); dispatch(getDashboardStats()); }, [dispatch]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">T&P Officer Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center"><Briefcase className="h-10 w-10 text-blue-500 mr-4" /><div><p className="text-gray-500 text-sm">Total Jobs Posted</p><p className="text-2xl font-bold">{stats?.totalJobs ?? '...'}</p></div></div>
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center"><FileText className="h-10 w-10 text-green-500 mr-4" /><div><p className="text-gray-500 text-sm">Total Applications</p><p className="text-2xl font-bold">{stats?.totalApplications ?? '...'}</p></div></div>
                <div className="bg-white p-6 rounded-lg shadow-sm border flex items-center"><Users className="h-10 w-10 text-indigo-500 mr-4" /><div><p className="text-gray-500 text-sm">Total Students</p><p className="text-2xl font-bold">{stats?.totalStudents ?? '...'}</p></div></div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <div className="flex justify-between items-center mb-4"><h2 className="text-xl font-bold">Your Posted Jobs</h2><Link to="/post-job" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 flex items-center text-sm"><PlusCircle className="h-5 w-5 mr-2" /> Post New Job</Link></div>
                {loading && <Spinner />}
                {error && <p className="text-red-500">{error}</p>}
                <div className="space-y-4">
                    {jobs && jobs.length > 0 ? jobs.map(job => (
                        <div key={job._id} className="border p-4 rounded-md flex justify-between items-center">
                            <div><h3 className="text-lg font-semibold text-blue-700">{job.title}</h3><p className="text-gray-600">{job.company}</p></div>
                            <Link to={`/jobs/${job._id}/applicants`} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 text-sm">View Applicants</Link>
                        </div>
                    )) : <p>You have not posted any jobs yet.</p>}
                </div>
            </div>
        </div>
    );
};
export default TpoDashboardPage;
