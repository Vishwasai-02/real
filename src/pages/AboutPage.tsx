import React from 'react';
import { Award, Users, Building, Check, Target, Eye } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AboutPage = () => {
  const stats = [
    { number: '15+', label: 'Years Experience', icon: Award },
    { number: '500+', label: 'Happy Customers', icon: Users },
    { number: '50+', label: 'Projects Completed', icon: Building },
    { number: '1000+', label: 'Plots Sold', icon: Building }
  ];

  const certifications = [
    { name: 'DTCP Approved', icon: Check },
    { name: 'RERA Registered', icon: Check },
    { name: 'ISO Certified', icon: Check },
    { name: 'Government Approved', icon: Check }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-dark-green text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About VenturePlots</h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Your trusted partner for premium venture plots in Bangalore. We are committed to providing 
            the best real estate solutions with transparency and integrity.
          </p>
        </div>
      </div>

      {/* Company Overview */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-dark-green mb-6">Our Story</h2>
              <p className="text-gray-700 mb-4">
                Founded in 2009, VenturePlots has emerged as one of Bangalore's most trusted real estate 
                companies specializing in plotted developments. Our journey began with a simple mission: 
                to provide affordable and premium land options to home buyers and investors.
              </p>
              <p className="text-gray-700 mb-4">
                Over the years, we have successfully delivered more than 50 projects, helping over 500 
                families realize their dream of owning land. Our commitment to quality, transparency, and 
                customer satisfaction has made us a preferred choice for real estate investments in Bangalore.
              </p>
              <p className="text-gray-700">
                We specialize in DTCP and RERA approved projects, ensuring that every investment you make 
                with us is secure and legally compliant. Our team of experienced professionals is dedicated 
                to providing you with the best service and guidance throughout your buying journey.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center">
                      <div className="w-16 h-16 bg-dark-green rounded-full flex items-center justify-center mx-auto mb-3">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <p className="text-3xl font-bold text-gold mb-1">{stat.number}</p>
                      <p className="text-gray-600">{stat.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-cream rounded-lg p-8">
              <div className="flex items-center mb-4">
                <Target className="w-8 h-8 text-dark-green mr-3" />
                <h3 className="text-2xl font-bold text-dark-green">Our Mission</h3>
              </div>
              <p className="text-gray-700">
                To provide premium, legally compliant plotted developments that offer excellent value 
                and investment potential. We strive to make land ownership accessible and hassle-free 
                for everyone through transparent dealings and exceptional customer service.
              </p>
            </div>
            
            <div className="bg-cream rounded-lg p-8">
              <div className="flex items-center mb-4">
                <Eye className="w-8 h-8 text-dark-green mr-3" />
                <h3 className="text-2xl font-bold text-dark-green">Our Vision</h3>
              </div>
              <p className="text-gray-700">
                To become the most trusted real estate company in Bangalore by consistently delivering 
                quality projects, maintaining transparency in all dealings, and building long-term 
                relationships with our customers based on trust and satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark-green mb-4">Our Core Values</h2>
            <p className="text-gray-600 text-lg">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-dark-green mb-2">Integrity</h3>
              <p className="text-gray-600">
                We conduct business with honesty and transparency in all our dealings
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-dark-green mb-2">Quality</h3>
              <p className="text-gray-600">
                We never compromise on quality and deliver the best to our customers
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-dark-green mb-2">Customer First</h3>
              <p className="text-gray-600">
                Our customers are at the heart of every decision we make
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 text-center">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-dark-green mb-2">Innovation</h3>
              <p className="text-gray-600">
                We continuously innovate to provide better real estate solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Approvals */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark-green mb-4">Certifications & Approvals</h2>
            <p className="text-gray-600 text-lg">
              We are fully compliant with all regulatory requirements
            </p>
          </div>
          
          <div className="bg-cream rounded-lg p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {certifications.map((cert, index) => (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <cert.icon className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-dark-green">{cert.name}</h3>
                </div>
              ))}
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-gray-700 max-w-3xl mx-auto">
                All our projects are DTCP approved and RERA registered, ensuring complete legal compliance 
                and peace of mind for our customers. We maintain complete transparency in documentation and 
                provide clear titles for all our properties.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark-green mb-4">Our Leadership Team</h2>
            <p className="text-gray-600 text-lg">
              Meet the experienced professionals behind our success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold text-dark-green mb-2">Rajesh Kumar</h3>
              <p className="text-gray-600 mb-2">Managing Director</p>
              <p className="text-gray-500 text-sm">
                20+ years of experience in real estate development and investment advisory
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold text-dark-green mb-2">Priya Sharma</h3>
              <p className="text-gray-600 mb-2">Operations Head</p>
              <p className="text-gray-500 text-sm">
                Expertise in project management and customer relations with 15+ years experience
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-bold text-dark-green mb-2">Mohammed Ali</h3>
              <p className="text-gray-600 mb-2">Legal Advisor</p>
              <p className="text-gray-500 text-sm">
                Specialized in real estate law and documentation ensuring 100% legal compliance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-dark-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Invest in Your Dream Plot?
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Join our family of happy customers and secure your future today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/projects" className="btn-secondary">
              Explore Projects
            </a>
            <a href="/contact" className="bg-white text-dark-green px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
