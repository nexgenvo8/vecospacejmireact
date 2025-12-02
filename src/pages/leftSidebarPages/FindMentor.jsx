import { IoSearch } from "react-icons/io5";
import { AiOutlineCheckCircle } from "react-icons/ai";

const FindMentor = () => {
  const mentor = {
    name: "Aishwariya Kandwal",
    role:
      "Full Stack Java Developer (Software Engineer)- Arjun Singh Centre for Distance and Online Education, JMI",
    info: "Software Developer at Debox Global",
    selected: true,
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-sm">
      {/* Heading */}
      <div className="flex justify-between items-center">
        <h2 className="text-[20px] font-[700] text-gray-700">FIND YOUR MENTOR</h2>

        {/* Search Box */}
        <div className="relative w-64">
          <input
            type="text"
            placeholder="Search by Name"
            className="w-full border border-gray-300 rounded-lg px-4 py-[6px] pr-10 text-sm focus:outline-none"
          />

          <IoSearch
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-[19px] 
            hover:text-green-600 cursor-pointer"
          />
        </div>
      </div>

      <hr className="border-gray-300 my-3" />

      {/* Mentor Card */}
      <ul>
        <li className="flex justify-between items-center border border-gray-300 rounded-lg p-4 bg-white width: 702px; ">
          {/* Left Section */}
          <div className="flex gap-4 items-start">
            {/* Image */}
            <img
              src="image.jpg"
              alt=""
              className="w-[80px] h-[80px] object-cover border border-gray-400 rounded-full"
            />

            {/* Details */}
            <div>
              <h3 className="text-[17px] font-semibold text-gray-800">{mentor.name}</h3>

              <p className="text-[13px] text-gray-600 leading-4 w-[85%]">{mentor.role}</p>

              <p className="text-[13px] text-gray-600 leading-4">{mentor.info}</p>

{/* Selected Badge */}
<button className="bg-gray-400 text-white text-xs px-3 py-1 rounded-md w-[88px] mt-2" style={{ width: '100px' }}>Selected</button>

            </div>
          </div>

          {/* Right Green Tick */}
          <AiOutlineCheckCircle className="text-green-600 text-[26px]" />
        </li>
      </ul>

      <hr className="border-green-600 mt-6" />

      <p className="text-center text-gray-600 py-1 text-sm">No Contacts.</p>
    </div>
  );
};

export default FindMentor;
