
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { loadUser } from './features/auth/authSlice';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import StudentProfilePage from './pages/StudentProfilePage';
import StudentApplicationsPage from './pages/StudentApplicationsPage';
import TpoDashboardPage from './pages/TpoDashboardPage';
import JobDetailsPage from './pages/JobDetailsPage';
import PostJobPage from './pages/PostJobPage';
import ApplicantsPage from './pages/ApplicantsPage';
import ChatPage from './pages/ChatPage';

function App() {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <Router>
      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} />
      <div className="bg-gray-100 min-h-screen">
        <Navbar />
        <main className="container mx-auto p-6">
          <Routes>
            <Route path="/" element={!userInfo ? <LandingPage /> : (userInfo.role === 'student' ? <StudentDashboardPage /> : <TpoDashboardPage />)} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route element={<ProtectedRoute allowedRoles={['student']} />}>
              <Route path="/dashboard/student" element={<StudentDashboardPage />} />
              <Route path="/profile" element={<StudentProfilePage />} />
              <Route path="/my-applications" element={<StudentApplicationsPage />} />
              <Route path="/jobs/:id" element={<JobDetailsPage />} />
              <Route path="/chat" element={<ChatPage />} />
            </Route>
            <Route element={<ProtectedRoute allowedRoles={['tpo']} />}>
              <Route path="/dashboard/tpo" element={<TpoDashboardPage />} />
              <Route path="/post-job" element={<PostJobPage />} />
              <Route path="/jobs/:id/applicants" element={<ApplicantsPage />} />
            </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
}
export default App;


