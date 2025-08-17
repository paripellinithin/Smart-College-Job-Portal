import React from 'react';
const ApplicantList = ({ applicants, onStatusChange }) => {
    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">CGPA</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resume Score</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resume</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {applicants && applicants.length > 0 ? (
                        applicants.map(app => (
                            <tr key={app._id}>
                                <td className="px-4 py-4 font-medium">{app.studentId.name}</td>
                                <td className="px-4 py-4 text-gray-600">{app.studentId.email}</td>
                                <td className="px-4 py-4 text-center">{app.studentId.cgpa}</td>
                                <td className="px-4 py-4 text-center font-semibold">{app.resumeScore}</td>
                                <td className="px-4 py-4">
                                    <a href={app.resumeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline relative z-10">View</a>
                                </td>
                                <td className="px-4 py-4">
                                    <select value={app.status} onChange={(e) => onStatusChange(app._id, e.target.value)} className="p-1 border rounded-md">
                                        <option>Applied</option><option>Reviewed</option><option>Shortlisted</option><option>Rejected</option>
                                    </select>
                                </td>
                            </tr>
                        ))
                    ) : ( <tr><td colSpan="6" className="text-center py-10 text-gray-500">No applicants for this job yet.</td></tr> )}
                </tbody>
            </table>
        </div>
    );
};
export default ApplicantList;


 