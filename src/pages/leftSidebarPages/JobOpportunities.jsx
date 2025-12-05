export default function JobOpportunities() {
  return (
    <div className="bg-white w-full">

      {/* ---------- TOP IMAGE ---------- */}
      <div className="w-full h-72 overflow-hidden">
        <img
          src={`https://picsum.photos/1600/500?random=${Math.random()}`}
          alt="banner"
          className="w-full h-full object-cover"
        />
      </div>

      {/* ---------- TITLE ---------- */}
      <h2 className="text-xl md:text-2xl font-semibold border-b px-4 py-3">
        How It Works
      </h2>

      {/* ---------- TEXT CONTENT ---------- */}
      <div className="px-6 py-6 space-y-5 text-gray-700 leading-7">
        <p>
          Searching for Job opportunities through Jamia Millia Islamia VECOSPACE is a first in 
          its own setup to redesign the way job market shall be looked upon and catch hold of 
          the best for oneself.
        </p>

        <p>
          Using this feature of JMI VECOSPACE students will have ample opportunities for themselves 
          to look for a job position and offer available on the portal.
        </p>

        <p>
          A well laid out page for Job description along with a Company profile and Contact Details 
          such as: Contact Person Name, Address, Contact No. and Email Address will be available 
          regarding a given job position and offer.
        </p>
      </div>

      {/* ---------------------------------- */}
      {/* ---------- JOB LEVEL GRID -------- */}
      {/* ---------------------------------- */}
      <div className="w-full bg-white">

        <h2 className="text-center text-2xl font-bold py-6">
          Jobs By Career Levels
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
          {[
            { img: "https://i.imgur.com/HGZ2Aq3.jpeg", title: "Student/Intern" },
            { img: "https://i.imgur.com/m4w8XLS.jpeg", title: "Entry Level" },
            { img: "https://i.imgur.com/BOSi6x0.jpeg", title: "Professional/Experienced" },
            { img: "https://i.imgur.com/8pGohYQ.jpeg", title: "Manager (Manager/Supervisor)" },
            { img: "https://i.imgur.com/JEW9rC9.jpeg", title: "Executive (VP, SVP, etc.)" },
            { img: "https://i.imgur.com/6iCchFh.jpeg", title: "Senior Executive (CEO, CFO, President)" }
          ].map((item, index) => (
            <div key={index} className="border rounded-lg overflow-hidden shadow-sm bg-white">
              <div className="relative h-40 w-full">
                <img src={item.img} className="w-full h-full object-cover" />
                <div className="absolute bottom-3 left-3 bg-black/70 px-4 py-1 text-white text-sm rounded">
                  {item.title}
                </div>
              </div>
              <div className="px-4 py-3 text-green-600 font-medium hover:underline cursor-pointer">
                View all
              </div>
            </div>
          ))}
        </div>

        {/* ---------- CATEGORIES ---------- */}
        <h2 className="text-center text-2xl font-bold py-6 mt-6">
          Most Popular Categories
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 pb-10">
          {[
            "Energy, water and environment", "Architecture and planning", "Health and social",
            "Internet and IT", "Automotive and vehicle manufacturing", "Telecommunication",
            "Banking and financial services", "Insurance", "Hospitality",
            "Medical services", "Transport and logistics", "Manufacturing",
            "Tourism and food service", "Media and publishing", "Art, culture and sport",
            "Retail", "Marketing, PR and design", "Real Estate"
          ].map((item, index) => (
            <div key={index} className="flex items-center text-gray-700">
              <span className="text-green-600 text-xl mr-2">•</span>
              {item}
            </div>
          ))}
        </div>

        {/* ---------- FEATURED JOBS ---------- */}
        <h2 className="text-center text-2xl font-bold py-6">
          Featured Jobs
        </h2>

        <div className="px-6 space-y-6 pb-10">

          {/* Job card 1 */}
          <div className="border rounded-lg p-4 flex items-start justify-between bg-white shadow-sm">
            <div>
              <h3 className="text-xl text-green-700 font-semibold">Marketing Executive</h3>
              <p className="text-gray-600 mt-1">
                Student/Intern • 📍 India, Uttar Pradesh • <span className="text-gray-500">2 years ago</span>
              </p>
              <p className="text-gray-600 mt-2 leading-6">
                1) B2B marketing expertise in the social impact (livelihoods, health, education)…
              </p>
            </div>
            <button className="border border-green-700 text-green-700 px-5 py-2 rounded hover:bg-green-700 hover:text-white mt-[27px] !w-[177px]">
              View Details
            </button>
          </div>

          {/* Job card 2 */}
          <div className="border rounded-lg p-4 flex items-start justify-between bg-white shadow-sm">
            <div>
              <h3 className="text-xl text-green-700 font-semibold">Senior Sales Executive</h3>
              <p className="text-gray-600 mt-1">
                Professional/Experienced • 📍 India, Uttar Pradesh • <span className="text-gray-500">11 months ago</span>
              </p>
              <p className="text-gray-600 mt-2 leading-6">
                Job Summary: We are seeking a seasoned Sales & Marketing professional…
              </p>
            </div>
    <button className="border border-green-700 text-green-700 px-5 py-2 rounded 
            hover:bg-green-700 hover:text-white transition-all duration-300 shadow-sm mt-[27px] !w-[177px]">
  View Details
</button>

             
          </div>

        </div>
      </div>

    </div>
  );
}
