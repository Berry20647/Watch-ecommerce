import React from "react";
import watchImage from "../../assets/landing.png";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="py-20 px-4 sm:px-6 bg-gradient-to-b from-white via-dark-700 to-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,162,39,0.05),transparent_50%)]"></div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
      
        <div className="flex-1 text-center md:text-left animate-slide-up">
          <p className="text-secondary text-base sm:text-lg mb-4 font-medium tracking-wider uppercase">Watch Collection</p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-8">
            <span className="text-gradient">GOOD WATCH</span> <br />
            <span className="text-light-100">TAKE YOU</span> <br />
            <span className="text-gradient">GOOD PLACES</span>
          </h1>
          <Link to="/product">
            <button className="primary-btn text-lg px-10 py-4 animate-glow">
              Shop Now
            </button>
          </Link>
        </div>

        
        <div className="flex-1 flex justify-center animate-fade-in">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-gold/10 to-gold-light/10 rounded-full blur-3xl"></div>
            <img
              src={watchImage}
              alt="Watch"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md object-contain relative z-10 drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
