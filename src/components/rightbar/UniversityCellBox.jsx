export default function UniversityCellBox() {
  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-md rounded-xl p-4 mb-5 text-center">

      <button className="bg-[var(--primary)] text-white py-3 px-2 rounded-lg w-full text-sm font-semibold">
        UNIVERSITY PLACEMENT CELL
      </button>

      <div className="mt-4 space-x-4 text-sm text-gray-600">
        <a className="hover:text-[var(--primary)] cursor-pointer">Privacy</a>
        <a className="hover:text-[var(--primary)] cursor-pointer">Terms</a>
        <a className="hover:text-[var(--primary)] cursor-pointer">About</a>
        <a className="hover:text-[var(--primary)] cursor-pointer">FAQs</a>
      </div>

    </div>
  );
}
