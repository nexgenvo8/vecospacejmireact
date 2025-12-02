export default function SidebarItem({ title, icon }) {
  return (
    <div className="flex items-center gap-3 p-3 hover:bg-[var(--bg-primary)] text-[var(--text-primary)] cursor-pointer rounded-lg transition">
      <span className="text-xl">{icon}</span>
      <span className="text-[var(--text-primary)] font-medium">{title}</span>
    </div>
  );
}
