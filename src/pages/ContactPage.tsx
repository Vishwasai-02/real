import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', phone: '', email: '', subject: '', message: '' });
  };

  const offices = [
    {
      city: 'Bangalore Head Office',
      address: '123 Main Road, Indiranagar, Bangalore - 560038',
      phone: '+91 98765 43210',
      email: 'bangalore@ventureplots.com',
      timings: 'Mon - Sat: 9:30 AM - 6:30 PM'
    },
    {
      city: 'Electronic City Office',
      address: '456 Tech Park, Electronic City, Bangalore - 560100',
      phone: '+91 98765 43211',
      email: 'ecity@ventureplots.com',
      timings: 'Mon - Sat: 10:00 AM - 7:00 PM'
    },
    {
      city: 'Whitefield Office',
      address: '789 IT Park Road, Whitefield, Bangalore - 560066',
      phone: '+91 98765 43212',
      email: 'whitefield@ventureplots.com',
      timings: 'Mon - Sat: 9:30 AM - 6:30 PM'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-dark-green text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Get in touch with our team to explore premium venture plots and schedule your site visit
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-dark-green mb-6">Send us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-dark-green"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-dark-green"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-dark-green"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-dark-green"
                    >
                      <option value="">Select Subject</option>
                      <option value="enquiry">General Enquiry</option>
                      <option value="site-visit">Book Site Visit</option>
                      <option value="pricing">Pricing Information</option>
                      <option value="documentation">Documentation</option>
                      <option value="investment">Investment Consultation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-dark-green"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-secondary flex items-center">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Quick Contact */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-dark-green mb-4">Quick Contact</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-gold mr-3 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Phone</p>
                    <p className="text-gray-600">+91 98765 43210</p>
                    <p className="text-gray-600">+91 98765 43211</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="w-5 h-5 text-gold mr-3 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Email</p>
                    <p className="text-gray-600">info@ventureplots.com</p>
                    <p className="text-gray-600">support@ventureplots.com</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-gold mr-3 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Office Hours</p>
                    <p className="text-gray-600">Monday - Saturday</p>
                    <p className="text-gray-600">9:30 AM - 6:30 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-500 text-white rounded-lg shadow-lg p-6 flex items-center justify-center hover:bg-green-600 transition-colors duration-300"
            >
              <MessageCircle className="w-6 h-6 mr-3" />
              <div className="text-left">
                <p className="font-bold">Chat on WhatsApp</p>
                <p className="text-sm">Get instant response</p>
              </div>
            </a>

            {/* Why Contact Us */}
            <div className="bg-cream rounded-lg p-6">
              <h3 className="text-xl font-bold text-dark-green mb-4">Why Contact Us?</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="text-gold mr-2">+</span>
                  <span className="text-gray-700">Expert guidance from experienced professionals</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">+</span>
                  <span className="text-gray-700">Free site visit arrangements</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">+</span>
                  <span className="text-gray-700">Transparent pricing and documentation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">+</span>
                  <span className="text-gray-700">Flexible payment options</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gold mr-2">+</span>
                  <span className="text-gray-700">Post-purchase support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Office Locations */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-dark-green mb-8 text-center">Our Office Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-dark-green mb-4">{office.city}</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <MapPin className="w-4 h-4 text-gold mr-2 mt-1" />
                    <span className="text-gray-700">{office.address}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 text-gold mr-2" />
                    <span className="text-gray-700">{office.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 text-gold mr-2" />
                    <span className="text-gray-700">{office.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 text-gold mr-2" />
                    <span className="text-gray-700">{office.timings}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-dark-green mb-8 text-center">Find Us on Map</h2>
          <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-600">
              <MapPin className="w-12 h-12 mx-auto mb-2" />
              <p>Interactive Map</p>
              <p className="text-sm">Bangalore Office Location</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactPage;
