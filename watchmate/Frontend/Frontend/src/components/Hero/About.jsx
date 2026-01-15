import React from "react";
import greenWatch from "../../assets/about1.png";
import blueWatch from "../../assets/about2.png";
import missionImg from "../../assets/mission.png";
import visionImg from "../../assets/vision.png";
import {
  FaStar,
  FaClock,
  FaHandshake,
  FaShieldAlt,
  FaBolt,
  FaLeaf,
} from "react-icons/fa";

export default function About() {
  return (
    <div className="min-h-screen bg-white px-4 md:px-10 py-20 flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,162,39,0.03),transparent_50%)]"></div>
      {/* Who We Are & Why Us */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-6xl justify-items-center relative z-10">
        {/* Who We Are */}
        <div className="flex flex-col md:items-start items-center text-center md:text-left px-4">
          <h2 className="text-5xl font-extrabold text-gradient mb-6 w-full">
            Who We Are
          </h2>
          <p className="text-light-300 mb-8 text-lg max-w-md text-justify leading-relaxed">
            Established in <strong className="text-primary">2025</strong>, <strong className="text-primary">WatchMate</strong> has been dedicated to creating unforgettable experiences. Our journey started with a simple idea: to make time extraordinary. Today, we continue to turn dreams into reality.
          </p>
          <img
            src={greenWatch}
            alt="Green Watch"
            className="w-64 md:w-80 object-contain drop-shadow-2xl"
          />
        </div>

        {/* Why Us */}
        <div className="flex flex-col md:items-start items-center text-center md:text-left px-4 mt-10 md:mt-24">
          <h2 className="text-5xl font-extrabold text-gradient mb-6 w-full">
            Why Us
          </h2>
          <p className="text-light-300 mb-8 text-lg max-w-md text-justify leading-relaxed">
            What makes us unique is our unwavering commitment to excellence. We're not just a brand; we're your trusted time companion. Discover why watch lovers choose us for their timeless style and quality.
          </p>
          <img
            src={blueWatch}
            alt="Blue Watch"
            className="w-64 md:w-80 object-contain drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Our Core Values */}
      <div className="mt-24 w-full max-w-6xl px-4 relative z-10">
        <h2 className="text-5xl font-extrabold text-gradient text-center mb-12">
          Our Core Values
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            {
              icon: <FaStar className="text-gold text-4xl mb-4" />,
              title: "Quality",
              desc: "Premium craftsmanship in every watch we deliver.",
            },
            {
              icon: <FaClock className="text-primary text-4xl mb-4" />,
              title: "Timeliness",
              desc: "We value your time by ensuring quick, on-time service.",
            },
            {
              icon: <FaHandshake className="text-secondary text-4xl mb-4" />,
              title: "Trust",
              desc: "Long-lasting customer relationships built on honesty.",
            },
            {
              icon: <FaShieldAlt className="text-primary text-4xl mb-4" />,
              title: "Integrity",
              desc: "We maintain transparency in every aspect of our brand.",
            },
            {
              icon: <FaBolt className="text-accent text-4xl mb-4" />,
              title: "Innovation",
              desc: "Constantly evolving with modern designs and tech.",
            },
            {
              icon: <FaLeaf className="text-secondary text-4xl mb-4" />,
              title: "Sustainability",
              desc: "Eco-conscious practices to support a greener future.",
            },
          ].map((val, i) => (
            <div
              key={i}
              className="card-modern text-center hover:scale-105 transition-transform duration-300"
            >
              {val.icon}
              <h4 className="text-xl font-semibold text-light-100 mb-3">
                {val.title}
              </h4>
              <p className="text-light-300 text-sm leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mission and Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-6xl justify-items-center mt-24 relative z-10">
        {/* Our Mission */}
        <div className="flex flex-col md:items-start items-center text-center md:text-left px-4">
          <h2 className="text-5xl font-extrabold text-gradient mb-6 w-full">
            Our Mission
          </h2>
          <p className="text-light-300 mb-8 text-lg max-w-md text-justify leading-relaxed">
            Our mission is to redefine the perception of time by offering stylish, reliable, and customizable watches that empower individuals to express their identity.
          </p>
          <img
            src={missionImg}
            alt="Mission"
            className="w-64 md:w-80 object-contain drop-shadow-2xl"
          />
        </div>

        {/* Our Vision */}
        <div className="flex flex-col md:items-start items-center text-center md:text-left px-4 mt-10 md:mt-24">
          <h2 className="text-5xl font-extrabold text-gradient mb-6 w-full">
            Our Vision
          </h2>
          <p className="text-light-300 mb-8 text-lg max-w-md text-justify leading-relaxed">
            We envision becoming a global icon for personalized timepieces  where innovation, heritage, and artistry blend to inspire generations.
          </p>
          <img
            src={visionImg}
            alt="Vision"
            className="w-64 md:w-80 object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
}
