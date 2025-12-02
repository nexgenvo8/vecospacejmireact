import { FiChevronDown } from "react-icons/fi";

export default function ProfileCard() {
  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-md rounded-xl p-2 md:p-4 mb-4">

      <div className="flex gap-4 items-center">

        {/* Profile Image */}
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[var(--bg-primary)] text-[var(--text-primary)] border-4 border-[var(--primary)] flex-none"></div>

        {/* User Details */}
        <div className="flex-1">
          <h2 className="text-md md:text-lg font-bold text-[var(--primary)]">
            Sakshi Chouhan
          </h2>

          <p className="text-sm text-gray-600">
            B.A (H) Hindi Sem • Developer
          </p>

          <p className="text-xs text-[var(--text-primary)]">
            Debox
          </p>
        </div>

      </div>

    </div>
  );
}
