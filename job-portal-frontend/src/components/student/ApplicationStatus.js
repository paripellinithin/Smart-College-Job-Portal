import React from 'react';

const StatusBadge = ({ status }) => {
    const colors = {
        Applied: 'bg-blue-100 text-blue-800',
        Reviewed: 'bg-yellow-100 text-yellow-800',
        Shortlisted: 'bg-green-100 text-green-800',
        Rejected: 'bg-red-100 text-red-800',
    };
    return <span className={`px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${colors[status]}`}>{status}</span>;
};


const ApplicationStatus = ({ application }) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex justify-between items-center">
            <div>
                <h4 className="font-bold text-lg">{application.jobId.title}</h4>
                <p className="text-gray-600">{application.jobId.company}</p>
                <p className="text-xs text-gray-500 mt-1">Applied on: {new Date(application.appliedDate).toLocaleDateString()}</p>
            </div>
            <div>
                <StatusBadge status={application.status} />
            </div>
        </div>
    );
};

export default ApplicationStatus;
