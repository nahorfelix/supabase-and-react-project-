import { createBrowserRouter } from 'react-router-dom';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { ForgotPassword } from './components/ForgotPassword';
import { Dashboard } from './components/Dashboard';
import { DashboardLayout } from './components/DashboardLayout';
import PrivateRoute from './components/PrivateRoute';

export const router = createBrowserRouter([
    { path: '/', element: <Login /> },
    { path: '/login', element: <Login /> },
    { path: '/signup', element: <Register /> },
    { path: '/forgot', element: <ForgotPassword /> },
    { path: '/dashboard', element: <PrivateRoute><DashboardLayout /></PrivateRoute> },
]);
