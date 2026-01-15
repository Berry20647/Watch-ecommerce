import React from "react";
import Slider from "react-slick";
import user1 from "../../assets/test.png";
import user2 from "../../assets/sandip.jpg";
import user3 from "../../assets/man.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TestimonialsData = [
  {
    id: 1,
    name: "preeti",
    location: "Kathmandu",
    text: "Don’t waste time, just order! This is the best website to purchase watches. Best e-commerce site in Nepal. I liked the service of WatchMate.",
    img: user1,
  },
  {
    id: 2,
    name: "Manish",
    location: "Lalitpur",
    text: "Smooth checkout, great customer support and beautiful watches. Highly recommend WatchMate to everyone looking for quality timepieces.",
    img: user2,
  },
  {
    id: 3,
    name: "Sandip",
    location: "Bhaktapur",
    text: "Best user experience I’ve had on a watch site. Their delivery is super fast and the packaging is also classy. Loved it!",
    img: user3,
  },
];

const Testimonial = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,162,39,0.03),transparent_50%)]"></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gradient">What People Say About Us</h2>
          <p className="text-light-300 mt-3 text-base md:text-lg">
            Real reviews from our happy customers
          </p>
        </div>

        <Slider {...settings}>
          {TestimonialsData.map((item) => (
            <div key={item.id} className="px-3 sm:px-5">
              <div className="card-modern p-8 h-full flex flex-col justify-between transition-all duration-300 ease-in-out hover:scale-105">
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-full border-2 border-gold"
                  />
                  <div>
                    <p className="text-lg font-semibold text-light-100">{item.name}</p>
                    <p className="text-light-300 text-sm">{item.location}</p>
                  </div>
                </div>
                <p className="text-light-300 text-base mb-5 leading-relaxed">{item.text}</p>
                <div className="text-gold text-lg">★★★★★</div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Testimonial;
