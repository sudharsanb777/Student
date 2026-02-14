import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ allowedRoles }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>; // Or a proper spinner
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to their appropriate dashboard if they try to access unauthorized route
        const dashboardMap = {
            student: '/student-dashboard',
            faculty: '/faculty-dashboard',
            admin: '/admin-dashboard'
        };
        return <Navigate to={dashboardMap[user.role] || '/login'} replace />;
    }

    return <Outlet />;
};

export default PrivateRoute;
