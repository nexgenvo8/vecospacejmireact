import { Routes, Route } from "react-router-dom";

import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import NotFound from "../pages/NotFound";
import MyProfile from "../pages/MyProfile";

// Layouts
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import SidebarLayout from "../layouts/SidebarLayout";
import BasicLayout from "../layouts/BasicLayout";

import ProtectedRoute from "./ProtectedRoute";
import FIndMentor from "../pages/leftSidebarPages/FindMentor";
import Articles from "../pages/leftSidebarPages/Articles";
import EventCalender from "../pages/leftSidebarPages/EventCalender";
import IntershipAndProject from "../pages/leftSidebarPages/IntershipAndProject";
import JobOpportunities from "../pages/leftSidebarPages/JobOpportunities";

export default function AppRoutes() {
    return (
        <Routes>

            {/* ========================= */}
            {/* AUTH ROUTES (NO SIDEBARS) */}
            {/* ========================= */}
            <Route element={<AuthLayout />}>
                <Route path="/" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Route>


            {/* ===================================================== */}
            {/* FULL DASHBOARD ROUTES (Left + Feed + Right Sidebars) */}
            {/* ===================================================== */}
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


            {/* ============================================ */}
            {/* SIDEBAR-ONLY ROUTES (LeftSidebar + Main only) */}
            {/* Example: Settings, Edit Profile, Resume Page   */}
            {/* ============================================ */}
            <Route
                element={
                    <ProtectedRoute>
                        <SidebarLayout />
                    </ProtectedRoute>
                }
            >
                <Route path="/find-mentor" element={<FIndMentor />} />
                <Route path="/articles" element={<Articles/>}/>
                
                <Route  path="/eventcalender" element={<EventCalender/>}/>
                  <Route  path="/intershipandproject" element={<IntershipAndProject/>}/>
                  <Route path="job-opportunites" element={<JobOpportunities/>}/>
                  
                <Route path="/edit-profile" element={<div>Edit Profile</div>} />
                <Route path="/resume" element={<div>Resume Page</div>} />
            </Route>


            {/* ======================================= */}
            {/* BASIC LAYOUT ROUTES (ONLY MAIN CONTENT) */}
            {/* Example: Privacy, Terms, Static pages    */}
            {/* ======================================= */}
            <Route element={<BasicLayout />}>
                <Route path="/privacy" element={<div>Privacy Page</div>} />
                <Route path="/terms" element={<div>Terms Page</div>} />
            </Route>


            {/* 404 PAGE */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
