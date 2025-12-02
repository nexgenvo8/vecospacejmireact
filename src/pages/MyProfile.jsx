
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import Modal from "../components/common/Modal";
import { useState } from "react";

const MyProfile = () => {
    const completion = 75;
    const [openTagline, setTaglineOpen] = useState(false);
    const [openProfessionalExperience, setProfessionalExperienceOpen] = useState(false);
    return (
        <div className="flex flex-col gap-6">
            <div className="bg-[var(--bg-primary)] shadow-md rounded-lg p-6 flex flex-col md:flex-row md:justify-between md:items-center gap-6">

                {/* LEFT SIDE */}
                <div className="flex gap-5 items-start">

                    {/* PROFILE IMAGE */}
                    <div className="flex flex-col items-center">
                        <img
                            src="https://via.placeholder.com/90"
                            className="w-20 h-20 rounded-full object-cover border overflow-hidden"
                            alt="profile"
                        />

                        <span className="text-red-600 block cursor-pointer mt-2">Delete Photo</span>
                    </div>

                    {/* USER INFO */}
                    <div>
                        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                            Sakshi Chouhan
                        </h2>
                        <span className="block">Developer</span>
                        <span className="block">Noida, Delhi India</span>

                    </div>


                </div>

                {/* RIGHT SIDE — PROGRESS PART */}
                <div className="text-center md:text-right w-full md:w-auto ">
                    <span className="mb-3 bg-[var(--primary)] block w-25 ms-auto cursor-pointer text-white px-2 py-1 rounded flex items-center gap-2 active:scale-95 transition">
                        <FiEdit2 /> Edit Profile
                    </span>
                    <h1 className="text-[29px] leading-none font-bold text-[var(--primary)]">
                        {completion}%
                    </h1>

                    {/* Progress Bar */}
                    <div className="w-full md:w-[250px] h-1 bg-gray-300 rounded mt-2">
                        <div
                            className="h-full bg-[var(--primary)] rounded"
                            style={{ width: `${completion}%` }}
                        ></div>
                    </div>

                    <span className="text-center block text-gray-500 mt-2 tracking-wider">
                        COMPLETED PROFILE
                    </span>
                </div>

            </div>


            <div className="bg-[var(--bg-primary)] shadow-md rounded-lg p-6 ">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
                    <span>
                        <strong>Tagline:</strong> Let people know what describes you best (in max 50 words)
                    </span>
                    <span
                        onClick={() => setTaglineOpen(true)}
                        className="bg-[var(--primary)] block cursor-pointer text-white px-2 py-1 rounded flex items-center gap-2 active:scale-95 transition"
                    >
                        <FiEdit2 /> Edit
                    </span>

                </div>
                <p>
                    Hi everyone, I am Sakshi Chouhan completed my post-graduation in MCA. Currently working as Digital Marketer at DeBox Global
                </p>
            </div>


            <div className="bg-[var(--bg-primary)] shadow-md rounded-lg p-6">

                {/* Header + Add Button */}
                <div className="flex justify-between mb-5">
                    <h2 className="text-lg font-semibold text-[var(--text-primary)] whitespace-nowrap">
                        Professional experience
                    </h2>

                    <span
                        onClick={() => setProfessionalExperienceOpen(true)}
                        className="bg-[var(--primary)] block cursor-pointer text-white px-2 py-1 rounded flex items-center gap-2 active:scale-95 transition"
                    >
                        <FiPlus /> Add
                    </span>
                </div>

                {/* EXPERIENCE CARD */}
                <div className="flex gap-6 relative">

                    {/* LEFT — Green Circle */}
                    <div className="w-28 h-28 rounded-full bg-[var(--primary)] flex flex-col items-center justify-center text-white text-sm leading-tight">
                        <span className="text-lg font-semibold">3 years</span>
                        <span>0 month</span>
                    </div>

                    {/* RIGHT — EXPERIENCE DETAILS */}
                    <div className="flex-1">

                        {/* Job Title + Edit/Delete Buttons */}
                        <div className="flex items-start justify-between">

                            {/* Job Title & Company */}
                            <div>
                                <h3 className="text-md font-semibold text-[var(--text-primary)]">
                                    Developer
                                </h3>
                                <p className="text-[var(--primary)] text-sm cursor-pointer hover:underline">
                                    Debox
                                </p>
                            </div>

                            {/* Edit + Delete Buttons */}
                            <div className="flex items-center flex-col gap-3 hidden">

                                {/* Edit */}
                                <button className="p-1 border rounded-full transition">
                                    <FiEdit2 className="text-[var(--primary)]" />
                                </button>

                                {/* Delete */}
                                <button className="p-1 border rounded-full transition">
                                    <FiTrash2 className="text-red-500" />
                                </button>

                            </div>
                        </div>

                        {/* DATE RANGE */}
                        <span className="text-gray-500 mt-1">3/2022 - 3/2025</span>

                        {/* Details */}
                        <div className="mt-2 text-sm leading-relaxed">
                            <span className="block">
                                <strong>Industry:</strong> Education and science
                            </span>
                            <span className="block">
                                <strong>Location:</strong> noida
                            </span>
                            <span className="block">
                                <strong>Description:</strong> Sr. Developer
                            </span>
                        </div>

                    </div>
                </div>
            </div>





            {/* MODAL */}
            <Modal
                isOpen={openTagline}
                onClose={() => setTaglineOpen(false)}
                title="Edit Tagline"
                maxWidth="max-w-lg"
            >
                <textarea
                    placeholder="What's in your mind"
                    className="input-box h-[90px] md:h-[110px] resize-none"
                ></textarea>

                <div className="mt-4 flex justify-end w-50 ms-auto gap-2">
                    <button
                        className="px-4 py-1 bg-[var(--primary)] text-white rounded"
                        onClick={() => setTaglineOpen(false)}
                    >
                        Close
                    </button>
                    <button
                        className="px-4 py-1 bg-[var(--primary)] text-white rounded"
                        onClick={() => setTaglineOpen(false)}
                    >
                        Save
                    </button>
                </div>
            </Modal>


            <Modal
                isOpen={openProfessionalExperience}
                onClose={() => setProfessionalExperienceOpen(false)}
                title="Professional experience"
                maxWidth="max-w-lg"
            >
                <div className="space-y-5">

                    {/* Job Title */}
                    <div>
                        <label className="block font-medium mb-1">
                            Job title<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className="input-box !h-[45px]"
                            placeholder="Enter job title"
                        />
                    </div>

                    {/* Company Name */}
                    <div>
                        <label className="block font-medium mb-1">
                            Company name<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className="input-box !h-[45px]"
                            placeholder="Enter company"
                        />
                    </div>

                    {/* Industry */}
                    <div>
                        <label className="block font-medium mb-1">
                            Industry<span className="text-red-500">*</span>
                        </label>

                        <select className="input-box !h-[45px]">
                            <option>Select</option>
                            <option>IT</option>
                            <option>Healthcare</option>
                            <option>Education</option>
                            <option>Finance</option>
                        </select>
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block font-medium mb-1">
                            Location<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            className="input-box !h-[45px]"
                            placeholder="City, Country"
                        />
                    </div>

                    {/* PERIOD */}
                    <div>
                        <p className="font-medium mb-2">Period</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

                            {/* From Month */}
                            <div>
                                <label className="text-sm">From*</label>
                                <select className="input-box !h-[45px] mt-1">
                                    <option>Month</option>
                                    <option>Jan</option>
                                    <option>Feb</option>
                                </select>
                            </div>

                            {/* From Year */}
                            <div>
                                <label className="text-sm opacity-0">Year</label>
                                <select className="input-box !h-[45px] mt-1">
                                    <option>Year</option>
                                    <option>2020</option>
                                    <option>2021</option>
                                </select>
                            </div>

                            {/* To Month */}
                            <div>
                                <label className="text-sm">To*</label>
                                <select className="input-box !h-[45px] mt-1">
                                    <option>Month</option>
                                    <option>Jan</option>
                                    <option>Feb</option>
                                </select>
                            </div>

                            {/* To Year */}
                            <div>
                                <label className="text-sm opacity-0">Year</label>
                                <select className="input-box !h-[45px] mt-1">
                                    <option>Year</option>
                                    <option>2023</option>
                                    <option>2024</option>
                                </select>
                            </div>

                        </div>

                        {/* CURRENT POSITION */}
                        <div className="mt-3 flex items-center gap-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <label className="text-sm">Current position</label>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block font-medium mb-1">Description:</label>
                        <textarea
                            rows="4"
                            className="input-box resize-none"
                            placeholder="Short description..."
                        ></textarea>
                    </div>

                </div>

                <div className="mt-4 flex justify-end w-50 ms-auto gap-2">
                    <button
                        className="px-4 py-1 bg-[var(--primary)] text-white rounded"
                        onClick={() => setProfessionalExperienceOpen(false)}
                    >
                        Close
                    </button>
                    <button
                        className="px-4 py-1 bg-[var(--primary)] text-white rounded"
                        onClick={() => setProfessionalExperienceOpen(false)}
                    >
                        Save
                    </button>
                </div>
            </Modal>
        </div>
    )
}

export default MyProfile
