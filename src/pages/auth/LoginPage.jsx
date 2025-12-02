import Logo from "../../assets/loginImages/logo.png"
import LoginPageImage from "../../assets/loginImages/loginpagejpg.jpg"
import MiddleImage from "../../assets/loginImages/middle-image.png"
import Companylogo from "../../assets/loginImages/Logocorrintech.png"
import { Link, useNavigate } from "react-router-dom"
import RegisterPage from "./RegisterPage"

export default function LoginPage() {
    const bgImage = "/loginpagejpg.jpg"
    const navigation = useNavigate()

    return (
        <div className="login-page">

            {/* ✔ Top Navbar */}
            <header className="py-2">
                <div className="outer-container md:flex md:justify-between md:items-center">
                    {/* Logo */}
                    <a href="/" className="block logo border-b-1 md:border-none mb-3 md:mb-0">
                        <img src={Logo} alt="logo" className="logo-img" />
                    </a>
                    <div className="">
                        <div className="inner-container md:!w-[640px]">
                            <div className="md:flex md:items-center md:gap-2">
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="input-box mb-3 md:mb-0"
                                />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className="input-box"
                                />
                                <div>

                                    <a className="hover:underline text-end block mb-3 md:hidden" href="/">Forgot Password?</a>


                                    <button className="btn-primary md:!w-[100px]" onClick={() => { navigation("/dashboard") }}>
                                        Log in
                                    </button>
                                    <span className="text-center block md:hidden">Don't have an account? <Link to="/register" className="hover:underline">Register</Link></span>
                                </div>
                            </div>
                        </div>
                        <div className=" hidden md:block md:flex md:justify-end md:items-end md:flex-col mr-[110px]">
                            <span className="text-center hidden md:block">Don't have an account? <Link to="/register" className="hover:underline">Register</Link></span>
                            <a className="hover:underline text-end hidden md:block" href="/">Forgot Password?</a>
                        </div>
                    </div>
                </div>



            </header>

            <div className="relative h-[calc(100vh-320px)] md:h-[calc(100vh-76px)] bg-cover"
                style={{ backgroundImage: `url(${bgImage})` }}
            >
                {/* <img className="block" src={LoginPageImage} alt="LoginPageImage" /> */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] px-10">
                    <img src={MiddleImage} alt="MiddleImage" />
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
