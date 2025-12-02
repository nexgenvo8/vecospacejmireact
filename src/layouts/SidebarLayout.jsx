import TopNavbar from "../components/navbar/TopNavbar";
import LeftSidebar from "../components/sidebar/LeftSidebar";
import { Outlet } from "react-router-dom";

export default function SidebarLayout() {
  return (
    <div className="min-h-screen bg-[var(--mainbg-primary)]">

      <TopNavbar />

      <div className="app-container flex gap-4 mt-4">
        <div className="hidden md:block w-[260px]">
          <LeftSidebar />
        </div>

        <div className="flex-1">
          <Outlet />
        </div>
      </div>

    </div>
  );
}
