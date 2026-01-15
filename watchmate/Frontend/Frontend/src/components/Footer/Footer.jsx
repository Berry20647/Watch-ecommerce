import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../../assets/logo1.png"; // Adjust this path as needed

const Footer = () => {
  return (
    <div className="bg-accent border-t border-dark-600">
      <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-4 gap-y-12 gap-x-16">
        {/* Brand & Testimonial */}
        <div>
          <img
            src={logo}
            alt="WatchMate Logo"
            className="w-40 h-auto object-contain brightness-0 invert opacity-90"
          />
          <p className="mt-6 text-sm leading-relaxed text-white/70">
            Don't waste time, just order! This is the best website to purchase
            watches. Best e-commerce site in Nepal. I liked the service of
            WatchMate.
          </p>

          <div className="flex gap-4 mt-8">
            <a
              href="#"
              className="bg-white/10 hover:bg-gold w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 border border-white/20"
            >
              <FaFacebookF className="text-white text-base" />
            </a>
            <a
              href="#"
              className="bg-white/10 hover:bg-gold w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 border border-white/20"
            >
              <FaTwitter className="text-white text-base" />
            </a>
            <a
              href="#"
              className="bg-white/10 hover:bg-gold w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 border border-white/20"
            >
              <FaInstagram className="text-white text-base" />
            </a>
            <a
              href="#"
              className="bg-white/10 hover:bg-gold w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 border border-white/20"
            >
              <FaYoutube className="text-white text-base" />
            </a>
          </div>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-lg font-semibold mb-6 text-gold">Support</h2>
          <p className="text-sm text-white/70 mb-2">Kalanki, Kathmandu</p>
          <p className="text-sm mb-2 text-white/70">WatchMate@info.com</p>
          <p className="text-sm mb-2 text-white/70">+977 9704520565</p>
          <Link to="/faq">
            <p className="text-sm mt-2 text-white/70 hover:text-gold transition-colors duration-200 cursor-pointer">
              Frequently Asked Questions
            </p>
          </Link>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-6 text-gold">Quick Links</h2>
          <ul className="space-y-3 text-sm text-white/70">
            <li>
              <Link to="/" className="hover:text-gold transition-colors duration-200">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-gold transition-colors duration-200">
                Products
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gold transition-colors duration-200">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gold transition-colors duration-200">
                Contacts
              </Link>
            </li>
          </ul>
        </div>

        {/* Google Map */}
        <div>
          <h2 className="text-lg font-semibold mb-6 text-gold">Google Maps</h2>
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.207617926562!2d85.28493277462759!3d27.70895527619113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198ed174aef5%3A0x37c163c2ea2e267b!2sKalanki!5e0!3m2!1sen!2snp!4v1688229345211!5m2!1sen!2snp"
            width="100%"
            height="150"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-xl border border-white/20"
          ></iframe>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 text-center py-6 text-sm text-white/60">
        Copyright © 2025 | <span className="text-gold font-semibold">WatchMate</span>
      </div>
    </div>
  );
};

export default Footer;
