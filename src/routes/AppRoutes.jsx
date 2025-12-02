import { Routes, Route } from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import NotFound from "../pages/NotFound";

import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";
import MyProfile from "../pages/MyProfile";

export default function AppRoutes() {
    return (
        <Routes>

            {/* AUTH ROUTES */}
            <Route element={<AuthLayout />}>
                <Route path="/" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Route>

            {/* PROTECTED ROUTES */}
            <Route
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/myprofile" element={<MyProfile />} />
            </Route>

            {/* 404 PAGE */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
