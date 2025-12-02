import { Outlet } from "react-router-dom";
import LeftSidebar from "../components/sidebar/LeftSidebar";
import RightSidebar from "../components/rightbar/RightSidebar";
import TopNavbar from "../components/navbar/TopNavbar";

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[var(--mainbg-primary)] text-[var(--text-primary)]">

      

      {/* FULL WIDTH HEADER */}
      <TopNavbar />

      {/* CENTER CONTAINER (LinkedIn style) */}
      <div className="app-container mt-4 flex gap-4">

        {/* LEFT SIDEBAR */}
        <div className="hidden md:block">
          <LeftSidebar />
        </div>

        {/* MAIN FEED */}
        <div className="flex-1">
          <Outlet />
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="hidden lg:block">
          <RightSidebar />
        </div>

      </div>
    </div>
  );
}
