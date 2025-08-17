
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMyApplications } from '../features/applications/applicationSlice';
import Spinner from '../components/ui/Spinner';

const StatusBadge = ({ status }) => {
    const colors = { Applied: 'bg-blue-100 text-blue-800', Reviewed: 'bg-yellow-100 text-yellow-800', Shortlisted: 'bg-green-100 text-green-800', Rejected: 'bg-red-100 text-red-800' };
    return <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${colors[status]}`}>{status}</span>;
};

const StudentApplicationsPage = () => {
    const dispatch = useDispatch();
    const { applications, loading, error } = useSelector(state => state.applications);
    useEffect(() => { dispatch(getMyApplications()); }, [dispatch]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">My Applications</h1>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
                {loading && <Spinner />}
                {error && <p className="text-red-500 text-center">{error}</p>}
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Job Title</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applied On</th><th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {applications && applications.length > 0 ? (
                                applications.map(app => (
                                    <tr key={app._id}>
                                        <td className="px-4 py-4">{app.jobId.company}</td><td className="px-4 py-4">{app.jobId.title}</td><td className="px-4 py-4">{new Date(app.appliedDate).toLocaleDateString()}</td><td className="px-4 py-4"><StatusBadge status={app.status} /></td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="4" className="text-center py-10 text-gray-500">You have not applied to any jobs yet.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default StudentApplicationsPage;


