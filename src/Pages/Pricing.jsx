import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { CheckCircle } from "lucide-react";

const Pricing = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, delay: 200, once: true });
  }, []);

  const pricingPlans = [
    {
      title: "Basic",
      price: "$9.99",
      description: "For individuals starting out.",
      features: ["1 Project", "Basic Support", "5GB Storage"],
      btnText: "Get Started",
      aos: "fade-right",
    },
    {
      title: "Standard",
      price: "$19.99",
      description: "For growing businesses.",
      features: ["5 Projects", "Priority Support", "50GB Storage"],
      btnText: "Choose Plan",
      aos: "fade-up",
    },
    {
      title: "Premium",
      price: "$49.99",
      description: "For professionals and teams.",
      features: ["Unlimited Projects", "24/7 Support", "200GB Storage"],
      btnText: "Go Premium",
      aos: "fade-left",
    },
  ];

  return (
    <section className="container mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-center mb-6" data-aos="fade-up">
        Choose Your Plan
      </h2>
      <p className="text-gray-100 text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
        Pick a plan that suits your needs and get started today!
      </p>

      {/* Pricing Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-lg p-8 border border-gray-200 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            data-aos={plan.aos}
          >
            <h3 className="text-2xl font-semibold text-center text-gray-800 mb-4">
              {plan.title}
            </h3>
            <p className="text-center text-gray-600 mb-6">{plan.description}</p>
            <div className="text-center">
              <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
              <span className="text-gray-500"> /month</span>
            </div>
            <ul className="mt-6 space-y-3">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="text-green-500 w-5 h-5" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full mt-8 py-3 rounded-lg text-white font-medium transition bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90">
              {plan.btnText}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
