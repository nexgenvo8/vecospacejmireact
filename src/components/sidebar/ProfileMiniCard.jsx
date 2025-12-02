export default function ProfileMiniCard() {
  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] rounded-xl p-4 shadow-md mb-3">

      <div className="flex gap-2 items-center">

        {/* Profile Image */}
        <div className="w-20 h-20 rounded-full mx-auto border-4 border-[var(--primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] flex-none"></div>

        <div>
          {/* Name */}
          <h2 className="text-[var(--primary)] font-bold text-lg mb-[1px]">
            Sakshi Chouhan
          </h2>

          {/* Subtitle */}
          <p className="text-sm text-[var(--text-primary)] leading-tight">
            B.A (H) Hindi Sem Developer
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 text-center mt-4">
        <div>
          <p className="text-xs">Contacts</p>
          <p className="font-bold text-[var(--primary)]">26</p>
        </div>
        <div>
          <p className="text-xs">Views</p>
          <p className="font-bold text-[var(--primary)]">10</p>
        </div>
        <div>
          <p className="text-xs">Actions</p>
          <p className="font-bold text-[var(--primary)]">0</p>
        </div>
      </div>
    </div>
  );
}
