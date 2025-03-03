"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const blogPosts = [
  {
    id: 1,
    title: "The Future of Web Development",
    description: "Discover the latest trends and innovations in web development for 2025.",
    image: "https://i.pinimg.com/736x/d8/ad/52/d8ad5249bf027b1610f3089b7f2c6d95.jpg",
    date: "Feb 10, 2025",
    author: "John Doe",
  },
  {
    id: 2,
    title: "How UI/UX Shapes User Experience",
    description: "Learn how great design improves user engagement and satisfaction.",
    image: "https://i.pinimg.com/736x/49/4b/ba/494bbac1db9c9d6753c5c1ab93ffeb66.jpg",
    date: "Jan 28, 2025",
    author: "Jane Smith",
  },
  {
    id: 3,
    title: "Mastering JavaScript in 2025",
    description: "A guide to staying ahead with JavaScript frameworks and libraries.",
    image: "https://i.pinimg.com/236x/bd/3f/ea/bd3fea8ac7d290c204ef3c5fcbd52451.jpg",
    date: "Jan 15, 2025",
    author: "Michael Johnson",
  },
];

const Blog = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, delay: 200, once: true });
  }, []);

  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-4xl font-bold text-center mb-6 text-[#ddd]" data-aos="fade-up">
        Latest Blog Posts
      </h2>
      <p className="text-black text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
        Stay updated with the latest insights and trends in technology, UI/UX, and web development.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, index) => (
          <div
            key={post.id}
            className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-2xl transition-transform transform hover:scale-105"
            data-aos="fade-up"
            data-aos-delay={index * 100}
          >
            <img src={post.image} alt={post.title} className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-[#4C1D95]">{post.title}</h3>
              <p className="text-gray-500 mt-2">{post.description}</p>
              <div className="mt-4 flex items-center justify-between text-gray-400 text-sm">
                <span>{post.date}</span>
                <span>By {post.author}</span>
              </div>
              <a
                href={`/blog/${post.id}`}
                className="mt-4 inline-block bg-[#4C1D95] text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition"
              >
                Read More
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;
