
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getApplicantsForJob, updateApplicationStatus, aiFilterApplicants, sendDeadlineReminder, downloadShortlistedCSV } from '../features/tpo/tpoSlice';
import { getJobDetails } from '../features/jobs/jobSlice';
import ApplicantList from '../components/tpo/ApplicantList';
import Spinner from '../components/ui/Spinner';
import { Zap, Download, Bell } from 'lucide-react';
import { toast } from 'react-toastify';

const ApplicantsPage = () => {
    const { id: jobId } = useParams();
    const dispatch = useDispatch();
    const { applicants, loading, error, loadingFilter, loadingReminder } = useSelector(state => state.tpo);
    const { job } = useSelector(state => state.jobs);

    useEffect(() => { 
        dispatch(getApplicantsForJob(jobId)); 
        dispatch(getJobDetails(jobId));
    }, [dispatch, jobId]);

    const handleStatusChange = (appId, status) => dispatch(updateApplicationStatus({ appId, status }));
    const handleDownloadCSV = () => dispatch(downloadShortlistedCSV({ jobId, jobTitle: job.title }));
    const handleAiFilter = () => { if (window.confirm('Are you sure? This will automatically Shortlist or Reject all "Applied" candidates.')) dispatch(aiFilterApplicants(jobId)); };
    const handleSendReminder = async () => {
        if (window.confirm('This will email all eligible students who have not yet applied. Continue?')) {
            try {
                const message = await dispatch(sendDeadlineReminder(jobId)).unwrap();
                toast.success(message);
            } catch (err) { toast.error(err); }
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-start">
                <div><h1 className="text-3xl font-bold">Applicants</h1><p className="text-lg text-gray-600">For job: {job?.title || '...'}</p></div>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                    <button onClick={handleSendReminder} disabled={loadingReminder || loading} className="flex items-center justify-center px-4 py-2 bg-orange-500 text-white font-semibold rounded-md hover:bg-orange-600 disabled:bg-gray-400"><Bell className="w-5 h-5 mr-2" />{loadingReminder ? 'Sending...' : 'Send Reminder'}</button>
                    <button onClick={handleAiFilter} disabled={loadingFilter || loading} className="flex items-center justify-center px-4 py-2 bg-purple-600 text-white font-semibold rounded-md hover:bg-purple-700 disabled:bg-gray-400"><Zap className="w-5 h-5 mr-2" />{loadingFilter ? 'Analyzing...' : 'AI Filter'}</button>
                    <button onClick={handleDownloadCSV} className="flex items-center justify-center px-4 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700"><Download className="w-5 h-5 mr-2" />Download CSV</button>
                </div>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
                {loading && !loadingFilter ? <Spinner /> : null}
                {error && <p className="text-red-500 text-center">{error}</p>}
                <ApplicantList applicants={applicants} onStatusChange={handleStatusChange} />
            </div>
        </div>
    );
};
export default ApplicantsPage;


 