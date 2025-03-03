import { useEffect } from "react";
import { Shield, Settings, BarChart } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const Features = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4" data-aos="fade-up">
            Smart CRM Services Built for Success
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="200">
            Our CRM features are designed to enhance productivity and streamline your business operations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-purple-100 rounded-xl p-6 hover:bg-purple-200 transition-colors cursor-pointer" data-aos="fade-up" data-aos-delay="400">
              <div className="flex items-center gap-4">
                <div className="bg-[#4C1D95] p-3 rounded-lg">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Advanced Security</h3>
                  <p className="text-gray-600">Keep your data safe with enterprise-grade security features.</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-100 rounded-xl p-6 hover:bg-purple-200 transition-colors cursor-pointer" data-aos="fade-up" data-aos-delay="600">
              <div className="flex items-center gap-4">
                <div className="bg-[#4C1D95] p-3 rounded-lg">
                  <Settings className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Set Up Your Workspace</h3>
                  <p className="text-gray-600">Customize your workspace to match your workflow.</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-100 rounded-xl p-6 hover:bg-purple-200 transition-colors cursor-pointer" data-aos="fade-up" data-aos-delay="800">
              <div className="flex items-center gap-4">
                <div className="bg-[#4C1D95] p-3 rounded-lg">
                  <BarChart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Track Progress and Optimize</h3>
                  <p className="text-gray-600">Monitor performance and make data-driven decisions.</p>
                </div>
              </div>
            </div>
          </div>

          <div data-aos="fade-left" data-aos-delay="1000">
            <img
              src="https://i.pinimg.com/474x/3b/b2/8d/3bb28d84bea8fca8ec936d85c258104e.jpg?height=400&width=500"
              alt="Dashboard Preview"
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
