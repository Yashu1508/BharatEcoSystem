import React from "react";
import { FaLinkedin, FaTwitter, FaInstagram, FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-(--color-minsk-950) text-gray-200 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start space-y-8 md:space-y-0">
        {/* Brand / About */}
        <div className="flex flex-col space-y-4">
          <h2 className="text-xl font-bold">Bharat Ecosystem</h2>
          <p className="text-gray-400 max-w-md">
            Building and supporting a vibrant startup ecosystem across India — join us, connect, and grow.
          </p>

          <div className="flex items-center space-x-4 text-xl">
            <a href="#" aria-label="LinkedIn" className="hover:text-white">
              <FaLinkedin />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-white">
              <FaTwitter />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-white">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-white">
              <FaFacebook />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-lg font-semibold">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-white transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-white transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="/startup" className="hover:text-white transition-colors">
                Startups
              </a>
            </li>
            <li>
              <a href="/resources" className="hover:text-white transition-colors">
                Resources
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-lg font-semibold">Get in Touch</h3>
          <p>
            Email: <a href="mailto:support@bharatecosystem.com" className="hover:text-white">support@bharatecosystem.com</a>
          </p>
          <p>
            Phone: <a href="tel:+919876543210" className="hover:text-white">+91 98765 43210</a>
          </p>
          <p>Address: 123 Startup Street, Innovation City, New Delhi, India</p>
        </div>
      </div>

      <div className="mt-10 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Bharat Ecosystem. All rights reserved.
      </div>
    </footer>
  );
}
