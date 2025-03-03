"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS styles

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, delay: 200, once: true });
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-[#4C1D95] text-white shadow-lg"
      data-aos="fade-down"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="text-2xl font-extrabold tracking-wide">
              Acger
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-6">
              <a href="features" className="hover:text-purple-200 transition">
                Features
              </a>
              <a href="#pages" className="hover:text-purple-200 transition">
                Pages
              </a>
              <a href="blog" className="hover:text-purple-200 transition">
                Blog
              </a>
              <a href="contact" className="hover:text-purple-200 transition">
                Contact
              </a>
              <a
                href="/login"
                className="bg-white text-[#4C1D95] px-4 py-2 rounded-full font-semibold hover:bg-purple-100 transition"
              >
                Log In
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md transition hover:text-purple-200 hover:bg-purple-800"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#4C1D95] p-4 space-y-2 rounded-b-lg shadow-md" data-aos="fade-down">
          <a href="features" className="block px-4 py-2 hover:bg-purple-800 rounded-md">
            Features
          </a>
          <a href="#pages" className="block px-4 py-2 hover:bg-purple-800 rounded-md">
            Pages
          </a>
          <a href="blog" className="block px-4 py-2 hover:bg-purple-800 rounded-md">
            Blog
          </a>
          <a href="contact" className="block px-4 py-2 hover:bg-purple-800 rounded-md">
            Contact
          </a>
          <a href="/login" className="block px-4 py-2 bg-white text-[#4C1D95] rounded-md font-medium text-center">
            Log In
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
