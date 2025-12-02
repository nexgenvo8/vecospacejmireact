import TopNavbar from "../components/navbar/TopNavbar";
import { Outlet } from "react-router-dom";

export default function BasicLayout() {
  return (
    <div className="min-h-screen bg-[var(--mainbg-primary)]">
      <TopNavbar />

      <div className="app-container mt-6">
        <Outlet />
      </div>
    </div>
  );
}
