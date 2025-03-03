import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, delay: 200, once: true });
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent successfully! ✅");

    // Simulate sending message to email (Replace with backend API)
    setTimeout(() => {
      console.log("Message Details:", formData);
    }, 1000);

    // Clear form
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-white">
    <section className="container mx-auto px-4 py-16">
      <Toaster />

      <h2 className="text-4xl font-bold text-center text-[#4C1D95] mb-4" data-aos="fade-up">
        Get in Touch
      </h2>
      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
        Have a question or just want to say hi? Fill out the form below, and we’ll respond as soon as possible.
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info Section */}
        <div className="space-y-8" data-aos="fade-right">
          {/* Card 1 - Email */}
          <div className="flex items-center gap-4 p-6 bg-white shadow-lg rounded-lg hover:shadow-xl transition">
            <Mail className="text-red-500 w-8 h-8" />
            <div>
              <p className="text-gray-700 font-medium">Email</p>
              <a href="mailto:rahmonbalogun449@gmail.com" className="text-[#4C1D95] hover:underline">
                rahmonbalogun449@gmail.com
              </a>
            </div>
          </div>

          {/* Card 2 - Phone */}
          <div className="flex items-center gap-4 p-6 bg-white shadow-lg rounded-lg hover:shadow-xl transition">
            <Phone className="text-green-500 w-8 h-8" />
            <div>
              <p className="text-gray-700 font-medium">Phone</p>
              <a href="tel:+2349159329752" className="text-[#4C1D95] hover:underline">
                +234 915 932 9752
              </a>
            </div>
          </div>

          {/* Card 3 - Location */}
          <div className="flex items-center gap-4 p-6 bg-white shadow-lg rounded-lg hover:shadow-xl transition">
            <MapPin className="text-blue-500 w-8 h-8" />
            <div>
              <p className="text-gray-700 font-medium">Location</p>
              <p className="text-gray-500">Lagos, Nigeria</p>
            </div>
          </div>
        </div>

        {/* New Form Design */}
        <form
          className="p-8 bg-[#4C1D95] text-white rounded-lg shadow-lg"
          data-aos="fade-left"
          onSubmit={handleSubmit}
        >
          <div className="mb-6">
            <label className="block text-lg mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 bg-white text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-lg mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 bg-white text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300"
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-lg mb-2">Message</label>
            <textarea
              rows="4"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full p-3 bg-white text-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300"
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-white text-[#4C1D95] font-bold py-3 rounded-lg hover:bg-gray-100 transition duration-300 flex items-center justify-center gap-2"
          >
            Send Message <Send />
          </button>
        </form>
      </div>
    </section>
    </div>
  );
};

export default Contact;
