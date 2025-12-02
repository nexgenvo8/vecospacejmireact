import {
  FiMenu, FiSearch, FiHome,
  FiMessageSquare,
  FiBell,
  FiUsers,
  FiBookOpen,
  FiUser, FiSettings, FiHelpCircle, FiLogOut
} from "react-icons/fi";
import MobileSidebar from "../sidebar/MobileSidebar";
import Logo from "../../assets/loginImages/logo.png";
import ThemeToggle from "../ThemeToggle"
import { Menu, Transition } from '@headlessui/react'
import { Fragment, useEffect, useRef, useState } from 'react'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { useNavigate } from "react-router-dom";


export default function TopNavbar() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="w-full bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-md px-4 py-3 sticky top-0 z-50">

        <div className="app-container flex items-center justify-between">

          {/* Left Section */}
          <div className="flex items-center gap-3">
            {/* Mobile Menu */}
            <button
              className="md:hidden text-lg text-[var(--primary)]"
              onClick={() => setOpen(true)}
            >
              <FiMenu />
            </button>

            {/* Logo */}
            <img src={Logo} alt="logo" className="w-60 object-contain" />
          </div>

          {/* Search (Desktop) */}
          <div className="hidden md:flex items-center bg-[var(--bg-primary)] text-[var(--text-primary)] rounded-full px-4 py-2 w-[350px] border">
            <FiSearch className="text-[var(--text-primary)] mr-2" />
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>

          {/* Icons */}
          {/* <div className="flex items-center gap-5 text-[var(--primary)] text-xl">
            <FiSearch className="block md:hidden" />
            <FiMessageSquare />
            <FiBell />
            <FiUser className="hidden md:block" />
            <ThemeToggle />
          </div> */}
          <div className="hidden md:flex items-center gap-10">

            {/* Nav Items */}
            <div className="flex items-center gap-6">

              {/* HOME (Active) */}
              <button onClick={() => { navigate("/dashboard") }} className="flex flex-col items-center text-[var(--primary)]">
                <FiHome className="text-lg" />
                <span className="text-sm mt-1">Home</span>
              </button>

              {/* Messages */}
              <button className="flex flex-col items-center text-gray-500 hover:text-[var(--primary)] transition">
                <FiMessageSquare className="text-lg" />
                <span className="text-sm mt-1">Messages</span>
              </button>

              {/* Notifications */}
              <button className="flex flex-col items-center text-gray-500 hover:text-[var(--primary)] transition">
                <FiBell className="text-lg" />
                <span className="text-sm mt-1">Notifications</span>
              </button>

              {/* Contacts */}
              <button className="flex flex-col items-center text-gray-500 hover:text-[var(--primary)] transition">
                <FiUsers className="text-lg" />
                <span className="text-sm mt-1">Contacts</span>
              </button>

              {/* Knowledge Hub */}
              <button className="flex flex-col items-center text-gray-500 hover:text-[var(--primary)] transition">
                <FiBookOpen className="text-lg" />
                <span className="text-sm mt-1 nowrap whitespace-nowrap">Knowledge Hub</span>
              </button>




              <Menu as="div" className="relative inline-block text-left">
                <div>
                  <Menu.Button className="flex flex-col items-center text-gray-500 hover:text-[var(--primary)] transition">
                    {/* Profile */}
                    <FiUser className="text-lg" />
                    <span className="text-sm mt-1">Profile</span>
                  </Menu.Button>
                </div>
                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <Menu.Items className="absolute right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
                    <div className="">
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            onClick={() => {
                              navigate("/myprofile")
                            }}

                            // className={`${active ? 'bg-violet-500 text-white' : 'text-gray-900'
                            //   } group flex w-full items-center rounded-md px-1 py-1 text-sm`}
                            className="bg-[var(--bg-primary)] text-[var(--text-primary)] group flex w-full items-center rounded-md px-3 py-2 text-sm"
                          >
                            {/* {active ? (
                              <ArchiveActiveIcon
                                className="mr-2 h-5 w-5"
                                aria-hidden="true"
                              />
                            ) : (
                              <ArchiveInactiveIcon
                                className="mr-2 h-5 w-5"
                                aria-hidden="true"
                              />
                            )} */}
                            <FiUsers className="text-md mr-2" />
                            My Profile
                          </button>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            // className={`${active ? 'bg-violet-500 text-white' : 'text-gray-900'
                            //   } group flex w-full items-center rounded-md px-1 py-1 text-sm`}
                            className="bg-[var(--bg-primary)] text-[var(--text-primary)] group flex w-full items-center rounded-md px-3 py-2 text-sm"
                          >
                            {/* {active ? (
                              <ArchiveActiveIcon
                                className="mr-2 h-5 w-5"
                                aria-hidden="true"
                              />
                            ) : (
                              <ArchiveInactiveIcon
                                className="mr-2 h-5 w-5"
                                aria-hidden="true"
                              />
                            )} */}
                            <FiSettings className="text-md mr-2" />
                            Settings
                          </button>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            // className={`${active ? 'bg-violet-500 text-white' : 'text-gray-900'
                            //   } group flex w-full items-center rounded-md px-1 py-1 text-sm`}
                            className="bg-[var(--bg-primary)] text-[var(--text-primary)] group flex w-full items-center rounded-md px-3 py-2 text-sm"
                          >
                            {/* {active ? (
                              <ArchiveActiveIcon
                                className="mr-2 h-5 w-5"
                                aria-hidden="true"
                              />
                            ) : (
                              <ArchiveInactiveIcon
                                className="mr-2 h-5 w-5"
                                aria-hidden="true"
                              />
                            )} */}
                            <FiHelpCircle className="text-md mr-2" />
                            FAQ's
                          </button>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            // className={`${active ? 'bg-violet-500 text-white' : 'text-gray-900'
                            //   } group flex w-full items-center rounded-md px-1 py-1 text-sm`}
                            className="bg-[var(--bg-primary)] text-[var(--text-primary)] group flex w-full items-center rounded-md px-3 py-2 text-sm"
                          >
                            {/* {active ? (
                              <ArchiveActiveIcon
                                className="mr-2 h-5 w-5"
                                aria-hidden="true"
                              />
                            ) : (
                              <ArchiveInactiveIcon
                                className="mr-2 h-5 w-5"
                                aria-hidden="true"
                              />
                            )} */}
                            <FiLogOut className="text-md mr-2" />
                            Logout
                          </button>
                        )}
                      </Menu.Item>
                    </div>
                  </Menu.Items>
                </Transition>
              </Menu>




            </div>

          </div>

        </div>

      </nav>

      {/* Mobile Drawer Sidebar */}
      <MobileSidebar isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
