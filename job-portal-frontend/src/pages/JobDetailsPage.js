
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getJobDetails } from '../features/jobs/jobSlice';
import { applyToJob, resetApplyStatus } from '../features/applications/applicationSlice';
import { toast } from 'react-toastify';
import Spinner from '../components/ui/Spinner';

const JobDetailsPage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const { job, loading, error } = useSelector(state => state.jobs);
    const { loadingApply, success: applySuccess, error: applyError } = useSelector(state => state.applications);

    useEffect(() => { 
        dispatch(getJobDetails(id)); 
        dispatch(resetApplyStatus());
    }, [dispatch, id]);

    useEffect(() => { 
        if (applySuccess) toast.success('Applied to job successfully!'); 
        if (applyError) toast.error(applyError); 
    }, [applySuccess, applyError]);
    
    const applyHandler = () => dispatch(applyToJob(id));

    const formatDeadline = (dateString) => {
        if (!dateString) return 'N/A';
        const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleString('en-US', options);
    };

    if (loading) return <div className="flex justify-center mt-20"><Spinner /></div>;
    if (error) return <p className="text-red-500 text-center mt-10">{error}</p>;

    return (
        <div className="container mx-auto">
            {job && (
                <div className="bg-white p-8 rounded-lg shadow-sm border space-y-6">
                    <div>
                        <h1 className="text-3xl font-bold">{job.title}</h1>
                        <p className="text-xl text-gray-600">{job.company}</p>
                    </div>
                    <button onClick={applyHandler} disabled={loadingApply} className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400">{loadingApply ? 'Applying...' : 'Apply Now'}</button>
                    <div><h2 className="text-xl font-semibold border-b pb-2 mb-2">Job Description</h2><p className="text-gray-700 whitespace-pre-wrap">{job.description}</p></div>
                    <div>
                        <h2 className="text-xl font-semibold border-b pb-2 mb-2">Eligibility</h2>
                        <p><strong>Minimum CGPA:</strong> {job.eligibility?.cgpa}</p>
                        <p><strong>Allowed Branches:</strong> {job.eligibility?.branches.join(', ')}</p>
                        <p><strong>Application Deadline:</strong> {formatDeadline(job.deadline)}</p>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold border-b pb-2 mb-2">Skills Required</h2>
                        <div className="flex flex-wrap gap-2">{job.skillsRequired?.map(skill => (<span key={skill} className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm">{skill}</span>))}</div>
                    </div>
                </div>
            )}
        </div>
    );
};
export default JobDetailsPage;

