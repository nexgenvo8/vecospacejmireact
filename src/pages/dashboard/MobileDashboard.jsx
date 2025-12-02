import TopNavbar from "../../components/navbar/TopNavbar";
import CreatePostBox from "../../components/feed/CreatePostBox";
import PostCard from "../../components/feed/PostCard";
import BottomNav from "../../components/navbar/BottomNav";

export default function MobileDashboard() {
  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen md:hidden pb-20">

      {/* TOP NAVBAR */}
      <TopNavbar />

      {/* CONTENT */}
      <div className="p-3 mt-2 space-y-5">

        {/* Create post */}
        <CreatePostBox />

        {/* Posts */}
        <PostCard />
        <PostCard />
        <PostCard />

      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
