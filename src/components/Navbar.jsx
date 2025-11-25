import { Link, NavLink } from "react-router-dom";
import logo from '../assets/logo.svg'
import { useState } from "react";
import menuIcon from "../assets/menuIcon.png";
import closeIcon from "../assets/cross.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const linkClasses =
    "text-[#0E1F51] hover:text-[#FF4B5C] transition text-[16px]";

  return (
    <>
      <nav className="w-full top-0 left-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          <div>
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="doList logo" className="md:w-[170px] md:h-[100px]" />
            </Link>
          </div>

          <button
            className="md:hidden block"
            onClick={() => setOpen(true)}
          >
            <img src={menuIcon} className="w-8 h-8" alt="menu" />
          </button>

          <div className="hidden md:flex justify-between gap-6">
            
            <div className="hidden md:flex items-center gap-10 font-medium">
              <NavLink to="/about" className={linkClasses}>About Us</NavLink>
              <NavLink to="/features" className={linkClasses}>Features</NavLink>
              <NavLink to="/more-option" className={linkClasses}>More Option</NavLink>
              <NavLink to="/contact" className={linkClasses}>Contact</NavLink>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/login"
                className="raleway text-base text-center flex items-center justify-center w-[130px] h-11 border border-[#FF3E54] text-[#FF3E54] rounded-[5px] hover:bg-[#ff4b5c0d] transition"
              >
                Log In
              </Link>

              <Link
                to="/signup"
                className="raleway text-base text-center flex items-center justify-center w-[130px] h-11 text-white bg-[#FF3E54] rounded-[5px] hover:bg-[#f93347] transition"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>

        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-xl z-50 
          transform ${open ? "translate-x-0" : "translate-x-full"} 
          transition-transform duration-300`}
        >
          <button
            className="absolute right-4 top-4"
            onClick={() => setOpen(false)}
          >
            <img src={closeIcon} className="w-7 h-7" alt="close" />
          </button>

          <div className="flex flex-col items-start gap-6 p-8 mt-12 text-[#170F49] text-lg">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setOpen(false)}>About Us</Link>
            <Link to="/features" onClick={() => setOpen(false)}>Features</Link>
            <Link to="/more-option" onClick={() => setOpen(false)}>More Option</Link>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>

            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="mt-4 raleway text-base w-full text-center flex items-center justify-center border border-[#FF3E54] text-[#FF3E54] rounded-[5px] h-11 hover:bg-[#ff4b5c0d] transition"
            >
              Log In
            </Link>

            <Link
              to="/signup"
              onClick={() => setOpen(false)}
              className="raleway text-base w-full text-center flex items-center justify-center bg-[#FF3E54] text-white rounded-[5px] h-11 hover:bg-[#f93347] transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar
