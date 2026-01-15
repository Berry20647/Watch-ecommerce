import { useState } from "react";
import { toast } from "react-hot-toast";
import { FiHelpCircle, FiMail, FiPhone } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/api/contact/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message);
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      console.error("Error submitting the form:", error);
      toast.error("Failed to submit. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-dark-700 flex flex-col md:flex-row items-center justify-center px-4 md:px-16 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(201,162,39,0.03),transparent_50%)]"></div>

      {/* Left Section - Contact Form */}
      <div className="w-full md:w-1/2 bg-white rounded-lg shadow-lg p-8 md:p-10 mb-10 md:mb-0 border border-dark-600 relative z-10">
        <h2 className="text-5xl font-bold text-light-100 mb-3">
          Get in <span className="text-gradient">Touch</span>
        </h2>
        <p className="text-base text-light-300 mb-8">
          Send the message, ask question related to watch, we are always here for you!
        </p>

        <form className="space-y-5" onSubmit={submitForm}>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className="input-modern w-full"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="input-modern w-full"
          />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone number"
            className="input-modern w-full"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            rows="5"
            className="input-modern w-full resize-none"
          />
          <button
            type="submit"
            className="primary-btn w-full"
          >
            SEND
          </button>
        </form>

        {/* Contact Info */}
        <div className="mt-10 flex flex-col sm:flex-row sm:justify-between text-sm text-light-300 space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="flex items-center space-x-3">
            <FiPhone className="text-lg text-primary" />
            <span>9704520565</span>
          </div>
          <div className="flex items-center space-x-3">
            <FiMail className="text-lg text-primary" />
            <span>info@WatchMate.com</span>
          </div>
          <div className="flex items-center space-x-3">
            <FiHelpCircle className="text-lg text-primary" />
            <a href="/faq" className="hover:text-primary transition-colors">FAQ</a>
          </div>
        </div>
      </div>

      {/* Right Section - Map */}
      <div className="w-full md:w-1/2 px-0 md:px-6 relative z-10">
        <iframe
          title="Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.387690830764!2d85.33623877531636!3d27.705102125358845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb199e091c56a3%3A0x1468d146930b2c9b!2sBaba%20Oil%20Store!5e0!3m2!1sen!2snp!4v1685621302144!5m2!1sen!2snp"
          className="w-full h-96 md:h-[480px] rounded-2xl border border-dark-600/50"
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}
