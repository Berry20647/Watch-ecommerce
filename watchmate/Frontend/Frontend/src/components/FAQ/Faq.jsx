import React from "react";
import { Link as ScrollLink, Element } from "react-scroll";

const faqs = [
  {
    question: "How do I return my item?",
    id: "return-item",
    answer: `Returning your item is simple and hassle-free. If you're not completely satisfied with your watch, you can initiate a return within 14 days of delivery. Simply log into your account, go to your orders, and select the item you wish to return. Follow the prompts to generate a return label, and once we receive the item in its original condition, we'll process your refund within 5-7 business days.`,
  },
  {
    question: "What are the most common reasons for delivery delays?",
    id: "delivery-delays",
    answer: `Delivery delays can occur due to weather conditions, customs clearance, or high order volumes during festive seasons. We work closely with our shipping partners to minimize delays, but factors beyond our control can sometimes affect delivery times. You'll receive tracking updates via email, and if your order is significantly delayed, please contact our support team for assistance.`,
  },
  {
    question: "How to contact us?",
    id: "contact-us",
    answer: `You can contact us via our Help Center by submitting a support ticket, starting a live chat, or emailing our support team at WatchMate@info.com. Our customer service team is available Monday through Friday, 9 AM to 6 PM (NPT). For urgent matters, you can also call us at +977 9704520565. We typically respond within 24 hours during business days.`,
  },
  {
    question: "What is warranty policy?",
    id: "warranty-policy",
    answer: `All watches come with a 1-year warranty that covers manufacturing defects. Damage due to misuse or accidents is not covered. The warranty includes free repairs or replacement for defects in materials and workmanship. To claim warranty service, contact our support team with your order number and a description of the issue. We'll guide you through the warranty claim process.`,
  },
  {
    question: "Why am I encountering errors while placing an order?",
    id: "order-errors",
    answer: `Errors may occur due to invalid payment details, expired cards, or poor internet connectivity. Try again or contact support. Common issues include insufficient funds, incorrect billing address, or browser compatibility. If the problem persists, try using a different payment method or clearing your browser cache. Our support team is always ready to help resolve any ordering issues.`,
  },
  {
    question: "What is return policy in WatchMate?",
    id: "WatchMate-return-policy",
    answer: `WatchMate follows the same return policy—items must be returned within 14 days in original condition and packaging. The watch must be unworn, with all tags and protective films intact. Customized watches or items purchased during special sales may have different return terms, which will be clearly stated at the time of purchase. Refunds will be processed to the original payment method.`,
  },
];

export default function FAQPage() {
  return (
    <section className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,162,39,0.03),transparent_50%)]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Frequently Asked</span>{" "}
            <span className="text-light-100">Questions</span>
          </h1>
          <p className="text-light-300 text-lg max-w-2xl mx-auto">
            Find answers to common questions about our products, shipping, returns, and more.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
          {/* Sidebar Navigation */}
          <aside className="md:w-1/3 lg:w-1/4">
            <div className="bg-dark-700 rounded-lg p-6 border border-dark-600 sticky top-24">
              <h2 className="text-xl font-semibold mb-6 text-gradient">Quick Links</h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <ScrollLink
                    key={faq.id}
                    to={faq.id}
                    smooth={true}
                    duration={500}
                    offset={-100}
                    className="cursor-pointer text-base font-medium text-light-200 hover:text-primary transition-colors duration-200 border-b border-dark-600/50 pb-3 block hover:border-primary/50"
                    activeClass="text-gradient border-primary"
                  >
                    {faq.question}
                  </ScrollLink>
                ))}
              </div>
            </div>
          </aside>

          {/* FAQ Content */}
          <div className="md:w-2/3 lg:w-3/4 space-y-8">
            {faqs.map((faq, index) => (
              <Element key={faq.id} name={faq.id} className="scroll-mt-24">
                <div className="bg-dark-700 rounded-lg p-6 md:p-8 border border-dark-600 hover:border-gold transition-all duration-300 hover:shadow-md">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <h2 className="text-xl md:text-2xl font-semibold text-light-100 flex-1">
                      {faq.question}
                    </h2>
                  </div>
                  <p className="text-light-300 leading-relaxed text-base md:text-lg ml-12">
                    {faq.answer}
                  </p>
                </div>
              </Element>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
