import React from "react";
import { FaShippingFast, FaHeadphonesAlt, FaRegMoneyBillAlt } from "react-icons/fa";

const whyChooseUsData = [
  {
    id: 1,
    icon: <FaShippingFast className="text-white text-2xl" />,
    title: "Free And Fast Delivery",
    subtitle: "Free delivery for all orders over $140",
  },
  {
    id: 2,
    icon: <FaHeadphonesAlt className="text-white text-2xl" />,
    title: "24/7 CUSTOMER SERVICE",
    subtitle: "Friendly 24/7 customer support",
  },
  {
    id: 3,
    icon: <FaRegMoneyBillAlt className="text-white text-2xl" />,
    title: "MONEY BACK GUARANTEE",
    subtitle: "We return money within 30 days",
  },
];

const WhyChooseUs = () => {
  return (
    <div className="py-20 px-4 bg-dark-700 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,162,39,0.03),transparent_50%)]"></div>
       <div className="text-center max-w-xl mx-auto mb-12 relative z-10">
          <h2 className="text-4xl font-bold mb-3 text-gradient">Why Choose Us</h2>
        </div>
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-3 text-center relative z-10">
        {whyChooseUsData.map((item) => (
          <div key={item.id} className="flex flex-col items-center gap-5 card-modern p-8 hover:scale-105 transition-transform duration-300">
            {/* Icon circle */}
            <div className="bg-gold p-5 rounded-full">
              {item.icon}
            </div>
            {/* Title & Subtitle */}
            <h3 className="text-xl font-semibold text-light-100">{item.title}</h3>
            <p className="text-light-300 text-base">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyChooseUs;
