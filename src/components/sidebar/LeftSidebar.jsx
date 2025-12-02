import ProfileMiniCard from "./ProfileMiniCard";
import SidebarItem from "./SidebarItem";
import MentorCard from "./MentorCard";
import { sidebarMenu } from "../../data/sidebarMenu";

export default function LeftSidebar() {
  return (
    <aside className="hidden md:block w-[260px] overflow-y-auto sticky top-[103px]">

      {/* Profile Section */}
      <ProfileMiniCard />

      {/* Menu List */}
      <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-md px-4 py-5 rounded-xl mb-3">

        {sidebarMenu.map((item, index) => (
          <>
            {console.log(item,"manish")}
            <SidebarItem key={index} title={item.title} icon={item.icon} url={item.url} />
          </>
        ))}
      </div>

      {/* Mentor Box */}
      <MentorCard />
    </aside>
  );
}
