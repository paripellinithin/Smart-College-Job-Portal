
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../features/auth/authSlice';
import { toast } from 'react-toastify';
import Spinner from '../components/ui/Spinner';

const RegisterPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [name, setName] = useState('');
    const [cgpa, setCgpa] = useState('');
    const [branch, setBranch] = useState('');
    const [skills, setSkills] = useState('');

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { loading, error, userInfo } = useSelector((state) => state.auth);

    useEffect(() => {
        if (userInfo) navigate('/dashboard/student');
        if (error) toast.error(error);
    }, [navigate, userInfo, error]);

    const submitHandler = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) { toast.error('Passwords do not match'); return; }
        dispatch(register({ email, password, name, cgpa, branch, skills }));
    };

    return (
        <div className="flex justify-center mt-10">
            <div className="w-full max-w-lg p-8 space-y-4 bg-white rounded-lg shadow-sm border">
                <h1 className="text-2xl font-bold text-center">Student Registration</h1>
                <p className="text-center text-sm text-gray-500">PLease Register Yourself.</p>
                <form className="space-y-4" onSubmit={submitHandler}>
                    <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full p-2 border rounded" />
                    <input type="email" placeholder="College Email (@vnrvjiet.in)" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full p-2 border rounded" />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full p-2 border rounded" />
                    <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="w-full p-2 border rounded" />
                    <div className="flex gap-4">
                        <input type="number" step="0.01" min="1" max="10" placeholder="CGPA (1-10)" value={cgpa} onChange={(e) => setCgpa(e.target.value)} required className="w-full p-2 border rounded" />
                        <select value={branch} onChange={(e) => setBranch(e.target.value)} required className="w-full p-2 border rounded">
                            <option value="">Select Branch</option><option value="CSE">CSE</option><option value="ECE">ECE</option><option value="EEE">EEE</option><option value="MECH">Mechanical</option><option value="IT">IT</option><option value="CIVIL">Civil</option>
                        </select>
                    </div>
                    <input type="text" placeholder="Your Skills (e.g., React, Node.js, Python)" value={skills} onChange={(e) => setSkills(e.target.value)} required className="w-full p-2 border rounded" />
                    <button type="submit" disabled={loading} className="w-full py-2 px-4 bg-blue-600 text-white rounded-md flex justify-center items-center">{loading ? <Spinner size="h-5 w-5"/> : 'Register'}</button>
                </form>
                <div className="text-center text-sm"><p>Already have an account? <Link to="/login" className="font-medium text-blue-600 hover:underline">Sign In</Link></p></div>
            </div>
        </div>
    );
};
export default RegisterPage;