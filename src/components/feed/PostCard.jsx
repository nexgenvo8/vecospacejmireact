import { FiMoreHorizontal } from "react-icons/fi";

export default function PostCard() {
  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-md rounded-xl p-4 md:p-5 mt-5">

      {/* USER INFO ROW */}
      <div className="flex justify-between items-start">

        {/* Profile + name */}
        <div className="flex gap-3">
          {/* User image */}
          <img
            src="/user.png"
            alt="profile"
            className="w-12 h-12 rounded-full border-2 border-[var(--primary)] object-cover"
          />

          {/* Name + subtitle */}
          <div>
            <h3 className="font-bold text-lg text-[var(--text-primary)]">
              Sakshi Chouhan
            </h3>
            <p className="text-sm text-[var(--text-primary)]">
              Developer at Debox · 6 days ago
            </p>
          </div>
        </div>

        {/* 3-dot icon */}
        <button className="text-xl text-gray-600">
          <FiMoreHorizontal />
        </button>
      </div>

      {/* POST HEADING */}
      <h2 className="mt-4 text-[var(--primary)] font-semibold text-lg leading-snug">
        How AI Tutors Are Changing the Learning Landscape
      </h2>

      {/* DESCRIPTION */}
      <p className="text-[var(--text-primary)] mt-2 text-[0.9rem] leading-relaxed">
        The education sector is undergoing a massive transformation with
        Artificial Intelligence (AI)...
        <span className="text-[var(--primary)] cursor-pointer"> read more</span>
      </p>

      {/* IMAGE */}
      <img
        src="/post-image.jpg"
        alt="post content"
        className="mt-4 w-full rounded-lg object-cover"
      />

      {/* STATS ROW */}
      <div className="flex justify-between text-gray-600 text-sm mt-4">
        <span>10 Likes</span>
        <span>1 Comment</span>
        <span>0 Share</span>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex justify-around text-[var(--primary)] mt-3 pt-3 border-t">

        <button className="flex items-center gap-1 text-sm">
          👍 Like
        </button>

        <button className="flex items-center gap-1 text-sm">
          💬 Comment
        </button>

        <button className="flex items-center gap-1 text-sm">
          🔗 Share
        </button>

      </div>
    </div>
  );
}
