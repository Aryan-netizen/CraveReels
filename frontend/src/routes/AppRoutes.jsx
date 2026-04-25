import React from 'react'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import UserRegister from '../pages/auth/UserRegister';
import ChooseRegister from '../pages/auth/ChooseRegister';
import UserLogin from '../pages/auth/UserLogin';
import FoodPartnerRegister from '../pages/auth/FoodPartnerRegister';
import FoodPartnerLogin from '../pages/auth/FoodPartnerLogin';
import Home from '../pages/general/Home';
import Saved from '../pages/general/Saved';
import Explore from '../pages/general/Explore';
import Search from '../pages/general/Search';
import Notifications from '../pages/general/Notifications';
import Messages from '../pages/general/Messages';
import Settings from '../pages/general/Settings';
import BottomNav from '../components/BottomNav';
import Header from '../components/Header';
import CreateFood from '../pages/food-partner/CreateFood';
import Profile from '../pages/food-partner/Profile';

// Protected Route Component
const ProtectedRoute = ({ children, isAuthenticated, redirectTo = '/register' }) => {
    if (!isAuthenticated) {
        return <Navigate to={redirectTo} replace />;
    }
    return children;
};

// Food Partner Protected Route
const FoodPartnerRoute = ({ children }) => {
    const { isFoodPartnerAuthenticated } = useAuth();
    return <ProtectedRoute isAuthenticated={isFoodPartnerAuthenticated} redirectTo="/food-partner/login">{children}</ProtectedRoute>;
};

// User Protected Route
const UserRoute = ({ children }) => {
    const { isUserAuthenticated } = useAuth();
    return <ProtectedRoute isAuthenticated={isUserAuthenticated} redirectTo="/user/login">{children}</ProtectedRoute>;
};

const AppRoutes = () => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <div style={{ textAlign: 'center' }}>
                    <h2>Loading...</h2>
                </div>
            </div>
        );
    }

    return (
        <Router>
            <Routes>
                {/* Auth Routes */}
                <Route path="/register" element={<ChooseRegister />} />
                <Route path="/user/register" element={<UserRegister />} />
                <Route path="/user/login" element={<UserLogin />} />
                <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
                <Route path="/food-partner/login" element={<FoodPartnerLogin />} />

                {/* User Routes (Protected) */}
                <Route 
                    path="/" 
                    element={
                        <UserRoute>
                            <><Header /><Home /><BottomNav /></>
                        </UserRoute>
                    } 
                />
                <Route 
                    path="/saved" 
                    element={
                        <UserRoute>
                            <><Header /><Saved /><BottomNav /></>
                        </UserRoute>
                    } 
                />
                <Route 
                    path="/explore" 
                    element={
                        <UserRoute>
                            <><Header /><Explore /><BottomNav /></>
                        </UserRoute>
                    } 
                />
                <Route 
                    path="/search" 
                    element={
                        <UserRoute>
                            <><Header /><Search /><BottomNav /></>
                        </UserRoute>
                    } 
                />
                <Route 
                    path="/notifications" 
                    element={
                        <UserRoute>
                            <><Header /><Notifications /><BottomNav /></>
                        </UserRoute>
                    } 
                />
                <Route 
                    path="/messages" 
                    element={
                        <UserRoute>
                            <><Header /><Messages /><BottomNav /></>
                        </UserRoute>
                    } 
                />
                <Route 
                    path="/settings" 
                    element={
                        <UserRoute>
                            <><Header /><Settings /><BottomNav /></>
                        </UserRoute>
                    } 
                />

                {/* Food Partner Routes (Protected) */}
                <Route 
                    path="/create-food" 
                    element={
                        <FoodPartnerRoute>
                            <><Header /><CreateFood /></>
                        </FoodPartnerRoute>
                    } 
                />
                
                <Route 
                    path="/food-partner/:id" 
                    element={
                        <UserRoute>
                            <><Header /><Profile /></>
                        </UserRoute>
                    } 
                />

                {/* Catch all - redirect to home or login */}
                <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/register"} replace />} />
            </Routes>
        </Router>
    )
}

export default AppRoutes