import Logo from "../../assets/loginImages/logo.png"
import LoginPageImage from "../../assets/loginImages/loginpagejpg.jpg"
import MiddleImage from "../../assets/loginImages/middle-image.png"
import Companylogo from "../../assets/loginImages/Logocorrintech.png"
import { Link } from "react-router-dom"

export default function RegisterPage() {
    const bgImage = "/loginpagejpg.jpg"

    return (
        <div className="login-page">

            {/* ✔ Top Navbar */}
            <header className="">
                <div className="outer-container md:flex md:justify-between md:items-center">
                    {/* Logo */}
                    <a href="/" className="block logo md:border-none mb-3 md:mb-0">
                        <img src={Logo} alt="logo" className="logo-img" />
                    </a>
                </div>
            </header>

            <div className="relative h-[880px] md:h-[calc(100vh-76px)] bg-cover"
                style={{ backgroundImage: `url(${bgImage})` }}
            >
                {/* <img className="block" src={LoginPageImage} alt="LoginPageImage" /> */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] px-10">
                    <div className="bg-[var(--bg-primary)] text-[var(--text-primary)] rounded-2xl shadow-2xl p-5 w-full max-w-[1200px]">

                        <h1 className="text-[2rem] font-bold text-[var(--primary)] mb-4">
                            Register Now !!!
                        </h1>

                        {/* Form Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <input type="text" placeholder="First name" className="input-box" />
                            <input type="text" placeholder="Last name" className="input-box" />

                            <input type="email" placeholder="Email" className="input-box" />
                            <input type="text" placeholder="Phone" className="input-box" />

                        </div>

                        {/* Birthday */}
                        <label className="block mt-2 font-medium text-[var(--text-primary)]">
                            Birthday
                        </label>

                        <div className="grid grid-cols-3 gap-5 mt-2">
                            <select className="input-box">
                                <option>Day</option>
                            </select>

                            <select className="input-box">
                                <option>Month</option>
                            </select>

                            <select className="input-box">
                                <option>Year</option>
                            </select>
                        </div>

                        {/* Gender */}
                        <div className="mt-3 flex items-center gap-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="gender" className="accent-[var(--primary)]" />
                                Male
                            </label>

                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="gender" className="accent-[var(--primary)]" />
                                Female
                            </label>
                        </div>

                        {/* Course + Department */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-3">
                            <select className="input-box">
                                <option>Student</option>
                            </select>

                            <select className="input-box">
                                <option>Course</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-2">
                            <select className="input-box">
                                <option>Passing Year</option>
                            </select>

                            <select className="input-box">
                                <option>Department</option>
                            </select>
                        </div>

                        <input type="text" className="input-box mt-2" placeholder="Jamia Millia Islamia" />

                        {/* Terms */}
                        <div className="mt-2 flex gap-1 items-center">
                            <input type="checkbox" className="accent-[var(--primary)]" />
                            <span>
                                I accept Jamia Millia Islamia VECOSPACE's{" "}
                                <a className="hover:underline">Terms & Conditions</a>
                            </span>
                        </div>

                        {/* Register Now button */}
                        <button className="btn-primary mt-4 text-[1.6rem] py-4">
                            Register Now
                        </button>
                        {/* Login link */}
                        <span className="flex mt-1 justify-center items-center gap-1">If already registered <Link to="/" className="block hover:underline cursor-pointer">login here</Link></span>
                    </div>
                </div>
            </div>


            



            {/* Footer */}
            <footer className="md:py-5">
                <div className="outer-container">
                    <div className="inner-container md:flex md:flex-row-reverse md:justify-between md:items-center md:gap-1">

                        <div className="flex justify-center gap-6">
                            <a className="hover:underline">Privacy</a>
                            <a className="hover:underline">Terms</a>
                            <a className="hover:underline">About</a>
                            <a className="hover:underline">Contact Us</a>
                            <a className="hover:underline">FAQ’s</a>
                        </div>
                        <div className="text-center md:text-start md:flex  md:justify-center md:items-center md:gap-1">
                            <span> © 2025 Jamia Millia Islamia VECOSPACE</span>
                            <span className="flex justify-center items-center gap-1">Powered by <a href="/"><img className="w-[60px] block object-contain" src={Companylogo} alt="Companylogo" /></a></span>
                        </div>
                    </div>
                </div>

            </footer>
        </div>
    );
}




