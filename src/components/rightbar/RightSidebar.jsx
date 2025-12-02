import DateBox from "./DateBox";
import NoticeBoard from "./NoticeBoard";
import UniversityCellBox from "./UniversityCellBox";

export default function RightSidebar() {
    return (
        <aside className="hidden lg:block w-[300px] px-3">

            {/* Normal scrollable content */}
            <div className="space-y-5">
                <DateBox />
                <NoticeBoard />
            </div>

            {/* Sticky bottom box */}
            <div className="sticky top-[88px] mt-5">
                <UniversityCellBox />
            </div>

        </aside>
    );
}
