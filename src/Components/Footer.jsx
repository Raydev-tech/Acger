import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, delay: 200, once: true });
  }, []);

  return (
    <footer className="bg-[#4C1D95] text-white py-12 mt-16" data-aos="fade-up">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Logo & Description */}
          <div data-aos="fade-right">
            <h2 className="text-3xl font-bold">Acger</h2>
            <p className="text-purple-200 mt-2">
              Empowering businesses with technology and innovation. Stay ahead with Acger.
            </p>
          </div>

          {/* Useful Links */}
          <div data-aos="fade-up">
            <h3 className="text-xl font-semibold">Quick Links</h3>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="#features" className="hover:text-purple-300 transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-purple-300 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-purple-300 transition">
                  Contact
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-purple-300 transition">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div data-aos="fade-left">
            <h3 className="text-xl font-semibold">Follow Us</h3>
            <div className="flex justify-center md:justify-start mt-3 space-x-4">
              <a href="https://facebook.com" target="_blank" className="hover:text-purple-300 transition">
                <Facebook size={24} />
              </a>
              <a href="https://twitter.com" target="_blank" className="hover:text-purple-300 transition">
                <Twitter size={24} />
              </a>
              <a href="https://instagram.com" target="_blank" className="hover:text-purple-300 transition">
                <Instagram size={24} />
              </a>
              <a href="https://linkedin.com" target="_blank" className="hover:text-purple-300 transition">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm text-purple-200 mt-8">
          © {new Date().getFullYear()} Acger. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
