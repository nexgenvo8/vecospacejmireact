import { AiOutlineSearch } from "react-icons/ai";

export default function EventCalender() {
  const featured = [
    {
      title: "The Art of Lifelong Learning: Prep...",
      date: "Thu, 6 Jun 2024 - Thu, 6 Jun 2024",
      country: "India",
      image: "event1.jpg",
    },
    {
      title: "RSM USI Campus Placement Drive",
      date: "Wed, 18 Sep 2024 - Wed, 18 Sep 2024",
      country: "India",
      image: "",
    }
  ];

  const recommendations = [
    {
      title: "Possibilities with Steel – Beyond C...",
      date: "Mon, 21 Apr 2025 - Mon, 21 Apr 2025",
      country: "India",
      image: "",
    },
    {
      title: "Educating India",
      date: "Tue, 24 Sep 2024 - Tue, 24 Sep 2024",
      country: "India",
      image: "",
    },
    {
      title: "SMART Academy for Digital Techn...",
      date: "Mon, 23 Sep 2024 - Wed, 25 Sep 2024",
      country: "India",
      image: "",
    },
    {
      title: "RSM USI Campus Placement Drive",
      date: "Wed, 18 Sep 2024 - Wed, 18 Sep 2024",
      country: "India",
      image: "",
    },
    {
      title: "Homecentre Campus Placement d...",
      date: "Wed, 11 Sep 2024 - Wed, 11 Sep 2024",
      country: "India",
      image: "",
    },
    {
      title: "The Art of Lifelong Learning: Prep...",
      date: "Thu, 6 Jun 2024 - Thu, 6 Jun 2024",
      country: "India",
      image: "event1.jpg",
    },
  ];

  return (
    <div className="w-full bg-white rounded-lg shadow-sm">

      {/* GREEN TAB BAR */}
      <div className="w-full bg-green-600 flex items-center">

        {/* All Events */}
         <div>
        <button className="px-6 py-3 bg-white text-gray-700 font-medium border-r border-gray-300">
          All Events
        </button>
        </div>

        {/* My Events */}
        <div>
        <button className="px-6 py-3 text-white font-medium border-r border-gray-300 bg-green-600">
          My Events
        </button>
        </div>

        

        {/* Post Button */}
        <div className="ml-auto pr-4">
          <button className="px-2 py-1 whitespace-nowrap bg-white text-gray-700 rounded-md shadow-sm hover:bg-gray-100 text-sm">
          + Post an event
        </button>
        </div>
      </div>

      {/* TOP BANNER */}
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

      {/* FEATURED EVENTS */}
      <div className="">
        
        <h2 className="text-[18px] font-semibold mb-2">Featured Events</h2>

        {/* Top Divider */}
        <div className="border mb-6"></div>

        <div className="grid grid-cols-2 ">
          {featured.map((e, i) => (
            <div key={i}>
              <div className="flex border items-start gap-4 px-6 py-6">

                {e.image ? (
                  <img
                    src={e.image}
                    alt="iamge"
                    className="w-[80px] h-[80px] border border-gray-400 rounded-md object-cover"
                  />
                ) : (
                  <div className="w-[80px] h-[80px] border border-gray-400 rounded-md flex items-center justify-center">
                    <img
                src={e.image}
                className="w-[80px] h-[80px] border rounded-md object-cover"
                alt="image"
              />
                  </div>
                )}

                <div>
                  <h3 className="text-[16px] font-semibold text-green-700 hover:underline cursor-pointer">
                    {e.title}
                  </h3>
                  <p className="text-gray-600 text-[14px]">{e.date}</p>
                  <p className="text-gray-500 text-[13px]">{e.country}</p>
                </div>

              </div>

              {/* Bottom Divider */}
              {/* <div className="mt-4 border-b border-gray-300"></div> */}
            </div>
          ))}
        </div>
      </div>

      {/* RECOMMENDATION TABS */}
      <div className="flex border-b">
        <button className="px-6 py-3 text-gray-700 font-medium bg-white border-r">
          Recommendations
        </button>
        <button className="px-6 py-3 bg-green-600 text-white font-medium">
          Your contacts' events
        </button>
      </div>

      {/* RECOMMENDATION LIST */}
      <div className="grid grid-cols-2">
        {recommendations.map((e, i) => (
          <div key={i} className="flex items-start gap-4 border py-6 px-6">

            {e.image ? (
              <img
                src={e.image}
                className="w-[80px] h-[80px] border rounded-md object-cover"
                alt="image"
              />
            ) : (
              <div className="w-[80px] h-[80px] border rounded-md flex items-center justify-center">
                <img
                src={e.image}
                className="w-[80px] h-[80px] border rounded-md object-cover"
                alt="image"
              />
              </div>
            )}

            <div>
              <h3 className="text-[16px] font-semibold text-green-700 hover:underline cursor-pointer">
                {e.title}
              </h3>
              <p className="text-gray-600 text-[14px]">{e.date}</p>
              <p className="text-gray-500 text-[13px]">{e.country}</p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
