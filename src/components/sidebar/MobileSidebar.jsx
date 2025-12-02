import { FiX } from "react-icons/fi";
import SidebarItem from "./SidebarItem";
import ProfileMiniCard from "./ProfileMiniCard";
import MentorCard from "./MentorCard";
import { sidebarMenu } from "../../data/sidebarMenu";

export default function MobileSidebar({ isOpen, onClose }) {
  return (
    <>
      {/* BACKDROP */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 
        ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      ></div>

      {/* DRAWER */}
      <div
        className={`fixed top-0 left-0 h-full w-[260px] bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-xl z-50 p-4 overflow-y-auto 
        transition-transform duration-300 
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="text-2xl text-[var(--primary)] mb-4"
        >
          <FiX />
        </button>

        {/* Profile */}
        <ProfileMiniCard />

        {/* Menu Items */}
        <div className="mt-4">
          {sidebarMenu.map((item, index) => (
            <SidebarItem key={index} title={item.title} icon={item.icon} />
          ))}
        </div>

        {/* Mentor Box */}
        <MentorCard />
      </div>
    </>
  );
}
