
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { postNewJob } from '../features/tpo/tpoSlice';
import Spinner from '../components/ui/Spinner';

const PostJobPage = () => {
    const [title, setTitle] = useState('');
    const [company, setCompany] = useState('');
    const [description, setDescription] = useState('');
    const [cgpa, setCgpa] = useState('');
    const [branches, setBranches] = useState([]);
    const [skills, setSkills] = useState('');
    const [deadline, setDeadline] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading } = useSelector(state => state.tpo);

    const handleBranchChange = (e) => setBranches([...e.target.selectedOptions].map(o => o.value));
    const submitHandler = (e) => {
        e.preventDefault();
        const jobData = { title, company, description, eligibility: { cgpa, branches }, skillsRequired: skills.split(',').map(s => s.trim()), deadline };
        dispatch(postNewJob({ jobData, navigate }));
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Post a New Job</h1>
            <form onSubmit={submitHandler} className="bg-white p-8 rounded-lg shadow-sm border space-y-4">
                <input type="text" placeholder="Job Title" value={title} onChange={e => setTitle(e.target.value)} required className="w-full p-2 border rounded"/>
                <input type="text" placeholder="Company Name" value={company} onChange={e => setCompany(e.target.value)} required className="w-full p-2 border rounded"/>
                <textarea placeholder="Job Description" value={description} onChange={e => setDescription(e.target.value)} required className="w-full p-2 border rounded h-32"/>
                <input type="number" step="0.1" placeholder="Minimum CGPA" value={cgpa} onChange={e => setCgpa(e.target.value)} required className="w-full p-2 border rounded"/>
                <label className="block text-sm font-medium text-gray-700">Eligible Branches (Hold Ctrl/Cmd to select multiple)</label>
                <select multiple value={branches} onChange={handleBranchChange} required className="w-full p-2 border rounded h-32">
                    <option value="CSE">CSE</option><option value="ECE">ECE</option><option value="EEE">EEE</option><option value="MECH">Mechanical</option><option value="IT">IT</option><option value="CIVIL">Civil</option>
                </select>
                <input type="text" placeholder="Required Skills (comma-separated)" value={skills} onChange={e => setSkills(e.target.value)} required className="w-full p-2 border rounded"/>
                <div>
                    <label htmlFor="deadline" className="block text-sm font-medium text-gray-700">Application Deadline</label>
                    <input id="deadline" type="datetime-local" value={deadline} onChange={e => setDeadline(e.target.value)} required className="w-full p-2 border rounded mt-1"/>
                </div>
                <button type="submit" disabled={loading} className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex justify-center items-center">{loading ? <Spinner size="h-5 w-5"/> : 'Post Job'}</button>
            </form>
        </div>
    );
};
export default PostJobPage;

