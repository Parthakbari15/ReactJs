import React from "react";
import { useNavigate } from "react-router-dom";
const About = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-sky-500 text-white py-20">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 bg-white text-sky-600 px-4 py-2 rounded-lg font-medium shadow hover:bg-gray-100 transition"
        >
          ← Back
        </button>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">About Aim2Excel</h1>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            Empowering organizations through smart digital solutions,
            innovation, and excellence.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <h2 className="text-3xl font-semibold mb-4">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Aim2Excel is a technology-driven company focused on delivering
              scalable, secure, and user-friendly digital solutions. We help
              businesses streamline operations, enhance productivity, and
              achieve sustainable growth.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our team combines industry expertise with modern technology to
              build solutions that are reliable, efficient, and future-ready.
            </p>
          </div>

          {/* Image / Illustration */}
          <div className="flex justify-center">
            <div className="w-full max-w-md h-64 bg-white rounded-xl shadow-md flex items-center justify-center text-gray-400">
             <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/aim2excel-HWGWZHJ53K86bHVsuLEeZDabncGiwf.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To deliver innovative digital solutions that empower businesses to
              operate smarter, faster, and more efficiently.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-3">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To become a trusted technology partner for organizations worldwide
              by consistently delivering value-driven solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold text-center mb-12">
          Our Core Values
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              title: "Innovation",
              desc: "We embrace new ideas and technology.",
            },
            {
              title: "Integrity",
              desc: "We act with honesty and transparency.",
            },
            { title: "Excellence", desc: "We strive for the highest quality." },
            {
              title: "Collaboration",
              desc: "We grow together with our clients.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition"
            >
              <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-sky-500 text-white py-14">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-semibold mb-3">
            Let’s Build Something Great Together
          </h3>
          <p className="opacity-90 mb-6">
            Partner with Aim2Excel to transform your ideas into impactful
            digital solutions.
          </p>
          <button className="bg-white text-sky-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
