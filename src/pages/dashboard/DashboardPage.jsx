import ProfileCard from "../../components/user/ProfileCard";
import CreatePostBox from "../../components/feed/CreatePostBox";
import PostCard from "../../components/feed/PostCard";
import BottomNav from "../../components/navbar/BottomNav";

export default function DashboardPage() {
  return (
    <div className="w-full max-w-[750px] mx-auto">

      {/* Profile Card */}
      <ProfileCard />

      {/* Create Post */}
      <CreatePostBox />

      {/* Feed Posts */}
      <div className="mt-6 space-y-6">
        <PostCard />
        <PostCard />
        <PostCard />
      </div>

      <BottomNav />

    </div>
  );
}
