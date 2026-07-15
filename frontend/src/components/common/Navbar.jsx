import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { FaRobot } from "react-icons/fa";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Features", path: "/#features" },
    { name: "How it Works", path: "/#how" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl px-4 py-3">
        <div className="backdrop-blur-md bg-white/80 border border-slate-200/60 shadow-sm rounded-2xl px-6 py-2.5 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 whitespace-nowrap">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-sm">
              <FaRobot className="text-white text-lg" />
            </div>

            <div>
              <h1 className="text-slate-800 text-lg font-bold leading-none whitespace-nowrap">
                FoodVision AI
              </h1>
              <p className="text-slate-500 text-[10px] mt-1 font-medium">
                AI Nutrition Advisor
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className="text-slate-600 hover:text-blue-600 font-medium text-sm transition"
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              to="/login"
              className="px-3.5 py-2 rounded-xl text-slate-650 hover:text-blue-600 font-semibold text-sm transition whitespace-nowrap"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm shadow-sm hover:scale-105 transition duration-300 whitespace-nowrap"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            className="lg:hidden text-slate-800 p-1 hover:bg-slate-50 rounded-lg transition"
            onClick={() => setOpen(!open)}
          >
            {open ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden mt-2 bg-white/95 border border-slate-200 shadow-lg rounded-2xl p-5 backdrop-blur-md">
            <div className="flex flex-col gap-4">

              {links.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="text-slate-600 hover:text-blue-600 font-medium text-sm"
                >
                  {link.name}
                </NavLink>
              ))}

              <div className="h-px bg-slate-100 my-1" />

              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="text-center border border-slate-200 rounded-xl py-2.5 text-slate-700 hover:bg-slate-50 font-medium text-sm"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setOpen(false)}
                className="text-center rounded-xl py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition"
              >
                Get Started
              </Link>

            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;