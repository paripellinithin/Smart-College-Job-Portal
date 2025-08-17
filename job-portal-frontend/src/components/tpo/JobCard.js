import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Calendar, Users } from 'lucide-react';

const JobCard = ({ job }) => {
   
    const applicantCount = job.applicantCount || 0; 

    return (
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200">
            <h3 className="text-xl font-bold text-blue-700">{job.title}</h3>
            <p className="text-gray-600 font-semibold flex items-center mt-1">
                <Briefcase className="mr-2 h-4 w-4"/>{job.company}
            </p>
            <div className="mt-4 space-y-2 text-sm text-gray-500">
                <p className="flex items-center">
                    <Calendar className="mr-2 h-4 w-4"/>
                    Deadline: {new Date(job.deadline).toLocaleDateString()}
                </p>
                <p className="flex items-center">
                    <Users className="mr-2 h-4 w-4"/>
                    {applicantCount} Applicants
                </p>
            </div>
            <div className="mt-6">
                 <Link 
                    to={`/jobs/${job._id}/applicants`} 
                    className="w-full text-center block bg-gray-100 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-200 font-semibold"
                >
                    View Applicants
                </Link>
            </div>
        </div>
    );
};

export default JobCard;