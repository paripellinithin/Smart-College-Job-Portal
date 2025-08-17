import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles }) => {
    const { userInfo } = useSelector((state) => state.auth);
    if (!userInfo) return <Navigate to="/login" replace />;
    return allowedRoles.includes(userInfo.role) ? <Outlet /> : <Navigate to="/" replace />;
};
export default ProtectedRoute;
