
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../features/auth/authSlice';
import { toast } from 'react-toastify';
import Spinner from '../components/ui/Spinner';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo) navigate(userInfo.role === 'student' ? '/dashboard/student' : '/dashboard/tpo');
    if (error) toast.error(error);
  }, [navigate, userInfo, error]);

  const submitHandler = (e) => { e.preventDefault(); dispatch(login({ email, password })); };

  return (
    <div className="flex justify-center mt-10">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-sm border">
        <h1 className="text-2xl font-bold text-center">Sign In</h1>
        <form className="space-y-6" onSubmit={submitHandler}>
          <div><label className="text-sm font-medium">Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 border rounded mt-1" required /></div>
          <div><label className="text-sm font-medium">Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 border rounded mt-1" required /></div>
          <button type="submit" disabled={loading} className="w-full py-2 px-4 bg-blue-600 text-white rounded-md flex justify-center items-center">{loading ? <Spinner size="h-5 w-5"/> : 'Sign In'}</button>
        </form>
        <div className="text-center text-sm"><p>New Student? <Link to="/register" className="font-medium text-blue-600 hover:underline">Register here</Link></p></div>
    </div></div>
  );
};
export default LoginPage;


 


 