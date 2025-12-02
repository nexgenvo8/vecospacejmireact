import { FiImage } from "react-icons/fi";

export default function CreatePostBox() {
  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-md rounded-xl p-4 md:p-5 mt-4">

      {/* Input Box */}
      <textarea
        placeholder="What's in your mind"
        className="input-box h-[90px] md:h-[110px] resize-none"
      ></textarea>

      {/* ACTION ROW */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mt-3">

        {/* LEFT — Post Picture Button */}
        <button className="btn-outline !w-auto px-4 py-2 flex items-center gap-2">
          <FiImage className="text-xl" />
          Post Picture
        </button>

        {/* RIGHT — Public Dropdown + Post Button */}
        <div className="flex items-center gap-3">

          <select className="input-box !w-auto !py-2 !px-3 text-sm">
            <option>Public</option>
            <option>Private</option>
            <option>Only Me</option>
          </select>

          <button className="btn-primary !w-auto px-6 py-2">
            Post
          </button>
        </div>

      </div>
    </div>
  );
}
