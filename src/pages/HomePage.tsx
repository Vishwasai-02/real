import React, { useState } from 'react';
import { Search, MapPin, Square, Check, Star, Phone } from 'lucide-react';
import { projects, testimonials } from '../data/projects';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const HomePage = () => {
  const [searchData, setSearchData] = useState({
    location: '',
    minPrice: '',
    maxPrice: '',
    plotSize: ''
  });

  const featuredProjects = projects.slice(0, 3);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search data:', searchData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1950&q=80)'
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Find Your Dream Plot Today
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Premium DTCP approved venture plots in prime locations
          </p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="bg-white rounded-lg p-6 shadow-xl max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="location"
                  value={searchData.location}
                  onChange={handleInputChange}
                  placeholder="Location"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-dark-green"
                />
              </div>
              
              <div className="relative">
                <span className="absolute left-3 top-3 text-gray-400 font-semibold">₹</span>
                <input
                  type="text"
                  name="maxPrice"
                  value={searchData.maxPrice}
                  onChange={handleInputChange}
                  placeholder="Max Price"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-dark-green"
                />
              </div>
              
              <div className="relative">
                <Square className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <select
                  name="plotSize"
                  value={searchData.plotSize}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-dark-green appearance-none"
                >
                  <option value="">Plot Size</option>
                  <option value="1200">1200 sq ft</option>
                  <option value="1500">1500 sq ft</option>
                  <option value="2400">2400 sq ft</option>
                  <option value="3000">3000 sq ft</option>
                </select>
              </div>
              
              <button type="submit" className="btn-secondary flex items-center justify-center">
                <Search className="w-4 h-4 mr-2" />
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-green mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-600 text-lg">
              Discover our premium plotted developments in strategic locations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <div key={project.id} className="card">
                <div className="relative h-48">
                  <img 
                    src={project.image} 
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                  {project.isDTCPApproved && (
                    <span className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      DTCP Approved
                    </span>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark-green mb-2">{project.name}</h3>
                  <p className="text-gray-600 mb-2 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {project.location}
                  </p>
                  <p className="text-2xl font-bold text-gold mb-4">
                    Rs. {project.pricePerSqYard}/sq yd
                  </p>
                  
                  <div className="flex justify-between items-center">
                    <a 
                      href={`/projects/${project.id}`}
                      className="text-dark-green hover:text-light-green font-semibold transition-colors"
                    >
                      View Details
                    </a>
                    <button className="btn-primary text-sm px-4 py-2">
                      Enquire Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a href="/projects" className="btn-secondary">
              View All Projects
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-green mb-4">
              Why Choose Us
            </h2>
            <p className="text-gray-600 text-lg">
              We offer the best value and service in the real estate industry
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-dark-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-dark-green mb-2">DTCP Approved</h3>
              <p className="text-gray-600">
                All our projects are legally approved with clear titles and proper documentation
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-dark-green rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">₹</span>
              </div>
              <h3 className="text-xl font-bold text-dark-green mb-2">Best Price</h3>
              <p className="text-gray-600">
                Competitive pricing with no hidden charges and flexible payment options
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-dark-green rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-dark-green mb-2">Prime Location</h3>
              <p className="text-gray-600">
                Strategic locations with excellent connectivity and high appreciation potential
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-green mb-4">
              What Our Clients Say
            </h2>
            <p className="text-gray-600 text-lg">
              Real experiences from our valued customers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-dark-green">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-dark-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Dream Plot?
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Contact us today for a free consultation and site visit
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/projects" className="btn-secondary">
              View Projects
            </a>
            <button className="bg-white text-dark-green px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center">
              <Phone className="w-4 h-4 mr-2" />
              Book Site Visit
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
