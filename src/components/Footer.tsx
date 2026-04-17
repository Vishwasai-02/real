import React from 'react';
import { Phone, Mail, MapPin, Share2, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-gold rounded-full mr-2"></div>
              <span className="text-xl font-bold">VenturePlots</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Your trusted partner for premium venture plots. DTCP approved projects with prime locations and best prices.
            </p>
            <div className="flex space-x-4">
              <Share2 className="w-5 h-5 text-gray-300 hover:text-gold cursor-pointer transition-colors" />
              <MessageCircle className="w-5 h-5 text-gray-300 hover:text-gold cursor-pointer transition-colors" />
              <Share2 className="w-5 h-5 text-gray-300 hover:text-gold cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-gold transition-colors">Home</a></li>
              <li><a href="/projects" className="text-gray-300 hover:text-gold transition-colors">Projects</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-gold transition-colors">About Us</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-gold" />
                <span className="text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-gold" />
                <span className="text-gray-300">info@ventureplots.com</span>
              </div>
              <div className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 text-gold mt-1" />
                <span className="text-gray-300">123 Main Road, Bangalore, Karnataka 560001</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 VenturePlots. All rights reserved. | 
            <button className="hover:text-gold transition-colors ml-1 bg-transparent border-none cursor-pointer text-gray-300">Privacy Policy</button> | 
            <button className="hover:text-gold transition-colors ml-1 bg-transparent border-none cursor-pointer text-gray-300">Terms of Service</button>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
