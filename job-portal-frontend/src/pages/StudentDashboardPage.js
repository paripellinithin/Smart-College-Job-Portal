
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { listJobs } from '../features/jobs/jobSlice';
import { Link } from 'react-router-dom';
import { Briefcase, Calendar, CheckSquare } from 'lucide-react';
import Spinner from '../components/ui/Spinner';

const StudentDashboardPage = () => {
    const dispatch = useDispatch();
    const { loading, error, jobs } = useSelector(state => state.jobs);
    useEffect(() => { dispatch(listJobs()); }, [dispatch]);

    const formatDeadline = (dateString) => {
        if (!dateString) return 'N/A';
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Eligible Jobs</h1>
            {loading && <Spinner />}
            {error && <p className="text-red-500">{error}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs && jobs.map(job => (
                    <div key={job._id} className="bg-white p-6 rounded-lg shadow-sm border space-y-3">
                        <h2 className="text-lg font-bold text-blue-700">{job.title}</h2>
                        <p className="text-gray-600 font-medium flex items-center"><Briefcase className="mr-2 h-4 w-4"/>{job.company}</p>
                        <div className="text-sm text-gray-500">
                            <p className="flex items-center"><CheckSquare className="mr-2 h-4 w-4"/>CGPA: {job.eligibility.cgpa}+</p>
                            <p className="flex items-center mt-1"><Calendar className="mr-2 h-4 w-4"/>Deadline: {formatDeadline(job.deadline)}</p>
                        </div>
                         <Link to={`/jobs/${job._id}`} className="mt-2 inline-block bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700">View Details</Link>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default StudentDashboardPage;


 