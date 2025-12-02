import { FiHome, FiUsers, FiGrid, FiUser } from "react-icons/fi";
import { useState } from "react";

export default function BottomNav() {
  const [active, setActive] = useState("home");

  const navItems = [
    { id: "home", icon: <FiHome />, label: "Home" },
    { id: "contacts", icon: <FiUsers />, label: "Contacts" },
    { id: "groups", icon: <FiGrid />, label: "Groups" },
    { id: "profile", icon: <FiUser />, label: "Profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-xl py-2 flex justify-around md:hidden z-50">

      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActive(item.id)}
          className={`flex flex-col items-center gap-1 text-sm transition ${
            active === item.id
              ? "text-[var(--primary)] font-semibold"
              : "text-[var(--text-primary)]"
          }`}
        >
          <span className="text-2xl">{item.icon}</span>
          <span className="text-xs">{item.label}</span>
        </button>
      ))}

    </div>
  );
}
