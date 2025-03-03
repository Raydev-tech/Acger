import { SiGoogle, SiAfterpay, SiAsana, SiDropbox, SiSpotify, SiGrammarly } from "react-icons/si";

const TrustedBrands = () => {
  return (
    <div className="mt-16">
      <p className="text-purple-500 mb-6 text-center text-lg font-semibold" data-aos="fade-up" data-aos-delay="600">
        Trusted by leading companies
      </p>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center opacity-80">
        {[
          { name: "Google", icon: <SiGoogle className="text-blue-500 w-12 h-12" /> },
          { name: "Afterpay", icon: <SiAfterpay className="text-green-500 w-12 h-12" /> },
          { name: "Asana", icon: <SiAsana className="text-pink-500 w-12 h-12" /> },
          { name: "Dropbox", icon: <SiDropbox className="text-blue-600 w-12 h-12" /> },
          { name: "Spotify", icon: <SiSpotify className="text-green-600 w-12 h-12" /> },
          { name: "Grammarly", icon: <SiGrammarly className="text-gray-600 w-12 h-12" /> },
        ].map((brand, index) => (
          <div key={brand.name} className="flex flex-col items-center" data-aos="fade-up" data-aos-delay={600 + index * 100}>
            {brand.icon}
            <span className="text-gray-700 text-sm mt-2">{brand.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustedBrands;
