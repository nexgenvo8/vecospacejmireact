export default function MentorCard() {
  return (
    <div className="p-4 bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-md rounded-xl flex items-center gap-3">
      <img
        src="/mentor.jpg"
        alt="mentor"
        className="w-12 h-12 rounded-full object-cover"
      />

      <div>
        <p className="text-[var(--primary)] font-bold text-sm">MENTOR</p>
        <p className="text-xs text-gray-600">Aishwarya Kandwal</p>
      </div>
    </div>
  );
}
