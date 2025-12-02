export default function NoticeBoard() {
  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] rounded-xl shadow-md p-4 mb-3">

      <h3 className="text-lg font-semibold text-[var(--primary)] mb-3 flex items-center justify-between">
        Notice Board <span className="underline cursor-pointer">View More</span>
      </h3>

      <ul className="space-y-3 text-sm text-[var(--text-primary)]">

        <li className="border-b pb-2">
          <p>Admission Test form available</p>
          <span>Test form available</span>
        </li>

        <li className="border-b pb-2">
          <p>Admission Test form available</p>
          <span>Test form available</span>
        </li>

        <li className="border-b pb-2">
          <p>Admission Test form available</p>
          <span>Test form available</span>
        </li>

      </ul>

      {/* <button className="btn-outline mt-4 !w-auto px-4 py-2 block mx-auto">
        View More
      </button> */}

    </div>
  );
}
