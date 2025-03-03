import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import Features from "./Features";
import TrustedBrands from "./TrustedBrands";
import Pricing from "./Pricing";
import Blog from "./Blog";
import Contact from "./Contact";

const HomePage = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="bg-[#4C1D95] text-white pt-20 pb-16 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8" data-aos="fade-up">
            <div>
              <p className="text-purple-200 mb-2">Trusted by 2k+ users</p>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Manage Your Business with a Smarter CRM
              </h1>
              <p className="text-purple-100 text-lg">
                Empower your team with tools to manage leads, track progress, and deliver exceptional customer
                experiences. Grow your business with our all-in-one solution.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4" data-aos="fade-up" data-aos-delay="200">
              <div className="relative flex-1">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <button className="bg-white text-[#4C1D95] px-8 py-3 rounded-full font-medium hover:bg-purple-100 flex items-center justify-center">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4" data-aos="fade-up" data-aos-delay="400">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <img
                      key={i}
                      src="https://i.pinimg.com/236x/36/50/9e/36509e7a8483b9b476adec74dee4f493.jpg?height=32&width=32"
                      alt={`User ${i}`}
                      className="w-8 h-8 rounded-full border-2 border-white"
                    />
                  ))}
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative" data-aos="fade-left">
            <img
              src="https://i.pinimg.com/236x/83/a6/0a/83a60a1943ff4f52103720a58740b124.jpg"
              alt="CRM Dashboard"
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -right-4 top-1/4 bg-white rounded-lg p-3 shadow-lg">
              <div className="text-[#4C1D95] font-bold">$5,210</div>
              <div className="text-gray-500 text-sm">New Donations</div>
            </div>
          </div>
        </div>

        <TrustedBrands />
      </div>
      <Features />
      <Pricing />
      <Blog />
      <Contact />
    </div>
  );
};

export default HomePage;
