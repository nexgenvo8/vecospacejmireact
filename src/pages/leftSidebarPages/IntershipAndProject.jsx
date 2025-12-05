import React from "react";
import { Tab } from "@headlessui/react";

export default function InternshipTabs() {
  const tabs = [
    "Overview",
    "Post Internships",
    "Find Internships",
    "Manage Internships",
    "Internship Seekers",
  ];

  return (
    <div className="w-full bg-white shadow">
      <Tab.Group>
        {/* ---------- TOP TAB HEADERS ---------- */}
        <Tab.List className="flex border-b">
          {tabs.map((tab, index) => (
            <Tab
              key={index}
              className={({ selected }) =>
                `w-full py-3 text-sm font-medium text-center 
                ${
                  selected
                    ? "bg-[var(--primary)] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`
              }
            >
              {tab}
            </Tab>
          ))}
        </Tab.List>

        {/* ---------- TAB CONTENT AREA ---------- */}
        <Tab.Panels className="p-4 bg-white">
          {/* Overview */}
          <Tab.Panel>
            <OverviewTab />
          </Tab.Panel>

          {/* Post Internship */}
          <Tab.Panel>
            <PostInternshipTab />
          </Tab.Panel>

          {/* Find Internship */}
          <Tab.Panel>
            <FindInternshipTab />
          </Tab.Panel>

          {/* Manage Internship */}
          <Tab.Panel>
            <ManageInternshipTab />
          </Tab.Panel>

          {/* Internship Seekers */}
          <Tab.Panel>
            <InternshipSeekerTab />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
}

/*--------------------------------------------
  INDIVIDUAL TAB COMPONENTS
---------------------------------------------*/

function OverviewTab() {
  const internships = [
    {
      duration: "2",
      title: "Architecture Intern – Design & Visualization",
      posted: "28/05/2025",
      start: "28/05/2025",
      location: "Delhi",
      recruiter: "Bharti Sharma",
      role: "Training Placement Cell/Internship Coordinator",
      img: "https://i.pravatar.cc/40?img=12",
    },
    {
      duration: "2",
      title: "Global Socio Education Development Foundation",
      posted: "21/04/2025",
      start: "21/04/2025",
      location: "Delhi",
      recruiter: "Bharti Sharma",
      role: "Training Placement Cell/Internship Coordinator",
      img: "https://i.pravatar.cc/40?img=15",
    },
    {
      duration: "3",
      title: "Institute for Development and Research",
      posted: "15/04/2025",
      start: "01/04/2025",
      location: "Uttar Pradesh",
      recruiter: "Bharti Sharma",
      role: "Training Placement Cell/Internship Coordinator",
      img: "https://i.pravatar.cc/40?img=5",
    },
    {
      duration: "2",
      title: "IIT Tirupati Summer Internship 2025",
      posted: "12/03/2025",
      start: "12/05/2025",
      location: "Indian Institute of Technology Tirupati",
      recruiter: "Bharti Sharma",
      role: "Training Placement Cell/Internship Coordinator",
      img: "https://i.pravatar.cc/40?img=7",
    },
    {
      duration: "3",
      title: "Laravel Developer",
      posted: "07/10/2024",
      start: "15/10/2024",
      location: "Noida",
      recruiter: "Aishwariya Kandwal",
      role: "Software Developer at Debox Consulting",
      img: "https://i.pravatar.cc/40?img=21",
    },
  ];

  return (
    <div className="w-full">
      {/* Featured Heading */}
      <div className="relative w-full h-[250px]">
        <img
          src={`https://picsum.photos/1600/500?random=${Math.random()}`}
          alt="banner"
          className="w-full h-full object-cover"
        />

        {/* SEARCH BOX */}
        <div className="absolute bottom-6 right-10 flex shadow bg-white">
          <input
            type="text"
            placeholder="Search events, location"
            className="px-4 py-2 w-72 border-gray-300 rounded-l-md focus:outline-none"
          />
          <button className="px-5 bg-green-600 text-white hover:bg-green-700">
            Search
          </button>
        </div>
      </div>

      <h2 className="text-center text-xl font-semibold my-5">
        Featured Internships
      </h2>

      {/* Internship List */}
      <div className="space-y-4">
        {internships.map((item, index) => (
          <div
            key={index}
            className="flex bg-white border rounded shadow-sm overflow-hidden"
          >
            {/* Left Green Box */}
            <div className="bg-[var(--primary)] text-white flex flex-col items-center justify-center w-24 px-2 py-4">
              <p className="text-3xl font-bold">{item.duration}</p>
              <p className="text-sm">months</p>
            </div>

            {/* Middle Content */}
            <div className="flex flex-col justify-center flex-1 p-4">
              <h3 className="font-semibold text-lg text-gray-800">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500">
                Posted: {item.posted} &nbsp;&nbsp; Start: {item.start}
              </p>
            </div>

            {/* Location */}
            <div className="flex items-center justify-center w-40 text-gray-600 border-l">
              <div className="flex flex-col items-center text-center">
                <span className="text-2xl">📍</span>
                <p className="text-sm">{item.location}</p>
              </div>
            </div>

            {/* Recruiter */}
            <div className="flex items-center justify-center w-56 border-l p-4">
              <div className="flex items-center gap-2">
                <img
                  src={item.img}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-green-700">
                    {item.recruiter}
                  </p>
                  <p className="text-xs text-gray-600">{item.role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PostInternshipTab() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Heading */}
      <h2 className="text-2xl font-semibold text-center mb-6">
        POST A INTERNSHIP
      </h2>

      {/* Section Title */}
      <p className="text-sm font-semibold mb-2">INTERNSHIP DETAILS</p>

      {/* FORM START */}
      <div className="space-y-5">
        {/* Internship Title */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Internship title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            className="w-full border border-green-600 rounded px-3 py-2 focus:outline-none"
          />
        </div>

        {/* Industry Category */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Industry category <span className="text-red-500">*</span>
          </label>
          <select className="w-full bg-gray-100 py-3 px-3 rounded border border-gray-200 focus:outline-none">
            <option>Select</option>
          </select>
        </div>

        {/* Country */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Country <span className="text-red-500">*</span>
          </label>
          <select className="w-full bg-gray-100 py-3 px-3 rounded border border-gray-200 focus:outline-none">
            <option>Select</option>
          </select>
        </div>

        {/* City */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            City <span className="text-red-500">*</span>
          </label>
          <input
            className="w-full border rounded px-3 py-2 focus:outline-none"
            placeholder=""
          />
        </div>

        {/* Internship Start Date */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Internship Start date <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              type="date"
              className="w-full border rounded px-3 py-2 focus:outline-none"
            />
          </div>
        </div>

        {/* Preferred Location */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Preferred location of the Internship Seeker
          </label>
          <input className="w-full border rounded px-3 py-2 focus:outline-none" />
        </div>

        {/* Work Location */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Work location
          </label>
          <input className="w-full border rounded px-3 py-2 focus:outline-none" />
        </div>

        {/* Duration */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Duration of the Internship <span className="text-red-500">*</span>
          </label>
          <select className="w-full bg-gray-100 py-3 px-3 rounded border border-gray-200 focus:outline-none">
            <option>1 day</option>
          </select>
        </div>

        {/* Stipend Amount */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Stipend for the Duration
          </label>

          <div className="grid grid-cols-2 gap-3">
            <input
              className="border rounded px-3 py-2 focus:outline-none"
              placeholder="Amount"
            />
            <select className="bg-gray-100 py-3 px-3 rounded border border-gray-200 focus:outline-none">
              <option>INR</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Description <span className="text-red-500">*</span>
            <span className="text-xs text-gray-500"> max 5000 characters</span>
          </label>
          <textarea className="w-full border rounded px-3 py-2 h-28 focus:outline-none"></textarea>
        </div>

        {/* Skills */}
        <div>
          <label className="block mb-1 text-sm font-medium">
            Skills <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-3">
            <input className="w-full border rounded px-3 py-2 focus:outline-none" />
            <button className="bg-teal-600 text-white px-4 py-2 rounded">
              + Add Skill
            </button>
          </div>
        </div>
      </div>
      {/* FORM END */}
    </div>
  );
}

function FindInternshipTab() {
  const internships = [
    {
      duration: "2",
      title: "Architecture Intern – Design & Visualization",
      posted: "28/05/2025",
      start: "28/05/2025",
      location: "Delhi",
      recruiter: "Bharti Sharma",
      role: "Training Placement Cell/Internship Coordinator",
      img: "https://i.pravatar.cc/40?img=12",
    },
    {
      duration: "2",
      title: "Global Socio Education Development Foundation",
      posted: "21/04/2025",
      start: "21/04/2025",
      location: "Delhi",
      recruiter: "Bharti Sharma",
      role: "Training Placement Cell/Internship Coordinator",
      img: "https://i.pravatar.cc/40?img=16",
    },
    {
      duration: "3",
      title: "Institute for Development and Research",
      posted: "15/04/2025",
      start: "01/04/2025",
      location: "Uttar Pradesh",
      recruiter: "Bharti Sharma",
      role: "Training Placement Cell",
      img: "https://i.pravatar.cc/40?img=9",
    },
    {
      duration: "2",
      title: "IIT Tirupati Summer Internship 2025",
      posted: "12/03/2025",
      start: "12/05/2025",
      location: "Indian Institute of Technology Tirupati",
      recruiter: "Bharti Sharma",
      role: "Training Placement Cell",
      img: "https://i.pravatar.cc/40?img=17",
    },
    {
      duration: "3",
      title: "Laravel Developer",
      posted: "07/10/2024",
      start: "15/10/2024",
      location: "Noida",
      recruiter: "Aishwariya Kandwal",
      role: "Software Developer",
      img: "https://i.pravatar.cc/40?img=20",
    },
  ];

  return (
    <div className="w-full">
      {/* ====== TOP GREY SEARCH BOX ====== */}
      <div className="bg-gray-300 p-6 mb-5 rounded">
        <div className="grid grid-cols-3 gap-4">
          {/* WHAT */}
          <div>
            <label className="text-sm font-medium">
              What?{" "}
              <span className="text-gray-600">Internship name or task</span>
            </label>
            <input
              placeholder="e.g. SAP, marketing, sales, etc."
              className="w-full mt-1 border rounded px-3 py-2"
            />
          </div>

          {/* WHERE */}
          <div>
            <label className="text-sm font-medium">
              Where? <span className="text-gray-600">City or country</span>
            </label>
            <input
              placeholder="e.g. Berlin, Vienna, Berne, etc."
              className="w-full mt-1 border rounded px-3 py-2"
            />
          </div>

          {/* Nature of Internship */}
          <div>
            <label className="text-sm font-medium">Nature of Internship</label>
            <select className="w-full mt-1 border rounded px-3 py-3 bg-gray-100">
              <option>-</option>
            </select>
          </div>
        </div>

        {/* Search Button */}
        <button className="mt-4 bg-[var(--primary)] text-white px-6 py-2 rounded">
          Search
        </button>
      </div>

      {/* ====== HEADING + SORT BAR ====== */}
      <div className="flex justify-between items-center mb-4 px-1">
        <h2 className="text-xl font-semibold">
          All Internship <span className="text-gray-500">8 results</span>
        </h2>

        <select className="border rounded px-3 py-2 bg-gray-100">
          <option>Latest projects</option>
        </select>
      </div>

      {/* ====== INTERNSHIP LIST ====== */}
      <div className="space-y-4">
        {internships.map((item, index) => (
          <div
            key={index}
            className="flex bg-white border rounded shadow-sm overflow-hidden"
          >
            {/* LEFT GREEN BOX */}
            <div className="bg-[var(--primary)] text-white flex flex-col items-center justify-center w-24 px-2 py-4">
              <p className="text-3xl font-bold">{item.duration}</p>
              <p className="text-sm">months</p>
            </div>

            {/* MIDDLE CONTENT */}
            <div className="flex flex-col justify-center flex-1 p-4">
              <h3 className="font-semibold text-lg text-gray-800">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500">
                Posted: {item.posted} &nbsp;&nbsp; Start: {item.start}
              </p>
            </div>

            {/* LOCATION */}
            <div className="flex items-center justify-center w-40 text-gray-600 border-l">
              <div className="flex flex-col items-center text-center">
                <span className="text-2xl">📍</span>
                <p className="text-sm">{item.location}</p>
              </div>
            </div>

            {/* RECRUITER */}
            <div className="flex items-center justify-center w-56 border-l p-4">
              <div className="flex items-center gap-2">
                <img
                  src={item.img}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-green-700">
                    {item.recruiter}
                  </p>
                  <p className="text-xs text-gray-600">{item.role}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ManageInternshipTab() {
  const internships = [
    {
      duration: "1",
      unit: "week",
      industry: "No industry found.",
      title: "Marketing",
      posted: "07/11/2023",
      start: "20/11/2023",
      status: "Pending",
      views: 10,
      saved: 1,
    },
  ];

  return (
    <div className="w-full">
      {/* --------- TABS TOP --------- */}
      <div className="flex items-center justify-between border-b pb-3">
        {/* Left Tabs */}
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border-b-2 border-black font-medium">
            My Internship (1)
          </button>

          <button className="px-4 py-2 bg-gray-100 text-gray-600">
            Bookmarked Internship (2)
          </button>

          <button className="px-4 py-2 bg-gray-100 text-gray-600">
            Internship I am interested in (2)
          </button>
        </div>

        {/* Post button */}
        <button className="bg-green-600 text-white px-5 py-2 rounded">
          Post a Internship
        </button>
      </div>

      {/* --------- SORT + COUNT --------- */}
      <div className="flex justify-between items-center mt-4 mb-3 px-1">
        <p className="text-gray-700">1 Result</p>

        <select className="border rounded px-3 py-2 bg-gray-100">
          <option>Latest projects</option>
        </select>
      </div>

      {/* --------- INTERNSHIP LIST --------- */}
      <div className="space-y-4">
        {internships.map((item, index) => (
          <div
            key={index}
            className="flex bg-white border rounded shadow-sm overflow-hidden"
          >
            {/* LEFT GREEN BOX */}
            <div className="bg-[var(--primary)] text-white flex flex-col items-center justify-center w-24 px-2 py-4">
              <p className="text-3xl font-bold">{item.duration}</p>
              <p className="text-sm">{item.unit}</p>
            </div>

            {/* MIDDLE SECTION */}
            <div className="flex flex-col flex-1 p-4">
              <p className="text-gray-500 text-sm">{item.industry}</p>
              <h3 className="font-semibold text-lg text-gray-800">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500">
                Posted: {item.posted} &nbsp;&nbsp; Start: {item.start}
              </p>
            </div>

            {/* STATUS + VIEWS + SAVE */}
            <div className="flex items-center gap-6 px-6 border-l">
              {/* Status */}
              <span className="bg-gray-800 text-white text-xs px-3 py-1 rounded">
                {item.status}
              </span>

              {/* Views */}
              <span className="flex items-center gap-1 text-gray-700">
                👁️ {item.views}
              </span>

              {/* Bookmarked */}
              <span className="flex items-center gap-1 text-gray-700">
                🔖 {item.saved}
              </span>
            </div>

            {/* EDIT + DELETE */}
            <div className="flex items-center gap-4 px-6 border-l">
              <button className="text-green-700 text-xl">✏️</button>
              <button className="text-red-600 text-xl">🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InternshipSeekerTab() {
  const seekers = [
    {
      name: "Nikita Arora",
      service: "Graphic Design/Multimedia",
      experience: "Entry level",
      img: "https://i.pravatar.cc/80?img=25",
    },
    {
      name: "Saquib Siraj",
      service: "Administrative",
      experience: "Intermediary",
      img: "https://i.pravatar.cc/80?img=15",
    },
    {
      name: "Md Rehan Fazal Khan",
      service: "Web and Software development",
      experience: "Entry level",
      img: "https://i.pravatar.cc/80?img=30",
    },
    {
      name: "Afsana Khatoon",
      service: "Others",
      experience: "Entry level",
      img: "https://i.pravatar.cc/80?img=33",
    },
    {
      name: "Ram Kumar verma Ram",
      service: "Others",
      experience: "Mid-Level",
      img: "https://i.pravatar.cc/80?img=17",
    },
    {
      name: "Belal Rahman",
      service: "Others",
      experience: "Mid-Level",
      img: "https://i.pravatar.cc/80?img=10",
    },
  ];

  return (
    <div className="w-full">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">Internship Seekers (71)</h2>

        <button className="bg-green-600 text-white px-6 py-2 rounded">
          My Project Seeker Profile
        </button>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-3 gap-5">
        {seekers.map((user, index) => (
          <div key={index} className="border rounded shadow-sm bg-white p-4">
            {/* Top Section */}
            <div className="flex items-center gap-3 mb-4">
              <img
                src={user.img}
                className="w-12 h-12 rounded-full object-cover"
              />
              <h3 className="text-green-700 font-semibold text-lg">
                {user.name}
              </h3>
            </div>

            {/* Service Offered */}
            <div className="mb-4">
              <p className="text-sm text-gray-600">Service offered</p>
              <p className="font-semibold">{user.service}</p>
            </div>

            {/* Work Experience */}
            <div className="mb-4">
              <p className="text-sm text-gray-600">Work Experience</p>
              <p className="font-semibold">{user.experience}</p>
            </div>

            {/* View Full Profile Button */}
            <button className="w-full bg-green-700 text-white py-2 rounded">
              View Full Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
