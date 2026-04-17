import React, { useState, useMemo } from 'react';
import { MapPin, Filter, Grid, List } from 'lucide-react';
import { projects } from '../data/projects';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ProjectsPage = () => {
  const [filters, setFilters] = useState({
    location: '',
    minPrice: '',
    maxPrice: '',
    plotSize: '',
    dtcpApproved: false
  });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      if (filters.location && !project.location.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
      if (filters.minPrice && project.pricePerSqYard < parseInt(filters.minPrice)) {
        return false;
      }
      if (filters.maxPrice && project.pricePerSqYard > parseInt(filters.maxPrice)) {
        return false;
      }
      if (filters.dtcpApproved && !project.isDTCPApproved) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const clearFilters = () => {
    setFilters({
      location: '',
      minPrice: '',
      maxPrice: '',
      plotSize: '',
      dtcpApproved: false
    });
  };

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      
      {/* Header */}
      <div className="bg-dark-green text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Our Projects</h1>
          <p className="text-xl text-gray-300">
            Explore our premium plotted developments across Bangalore
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-dark-green flex items-center">
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                </h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-gray-600 hover:text-dark-green transition-colors"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-6">
                {/* Location Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={filters.location}
                    onChange={handleFilterChange}
                    placeholder="Enter location..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-dark-green"
                  />
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range (per sq yd)
                  </label>
                  <div className="space-y-2">
                    <input
                      type="number"
                      name="minPrice"
                      value={filters.minPrice}
                      onChange={handleFilterChange}
                      placeholder="Min Price"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-dark-green"
                    />
                    <input
                      type="number"
                      name="maxPrice"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                      placeholder="Max Price"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-dark-green"
                    />
                  </div>
                </div>

                {/* Plot Size */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Plot Size
                  </label>
                  <select
                    name="plotSize"
                    value={filters.plotSize}
                    onChange={handleFilterChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-dark-green"
                  >
                    <option value="">All Sizes</option>
                    <option value="1200">1200 sq ft</option>
                    <option value="1500">1500 sq ft</option>
                    <option value="2400">2400 sq ft</option>
                    <option value="3000">3000 sq ft</option>
                  </select>
                </div>

                {/* DTCP Approved */}
                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="dtcpApproved"
                      checked={filters.dtcpApproved}
                      onChange={handleFilterChange}
                      className="mr-2 text-dark-green focus:ring-dark-green"
                    />
                    <span className="text-sm font-medium text-gray-700">DTCP Approved Only</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Projects List */}
          <div className="lg:w-3/4">
            {/* View Toggle and Results Count */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600">
                Showing <span className="font-semibold text-dark-green">{filteredProjects.length}</span> projects
              </p>
              <div className="flex space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-dark-green text-white' : 'bg-white text-gray-600'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-dark-green text-white' : 'bg-white text-gray-600'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Projects Grid/List */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProjects.map((project) => (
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
                      <p className="text-2xl font-bold text-gold mb-2">
                        Rs. {project.pricePerSqYard}/sq yd
                      </p>
                      <p className="text-gray-600 mb-4">
                        Total Area: {project.totalArea}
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
            ) : (
              <div className="space-y-4">
                {filteredProjects.map((project) => (
                  <div key={project.id} className="bg-white rounded-lg shadow-lg p-6 flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/3">
                      <div className="relative h-48 rounded-lg overflow-hidden">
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
                    </div>
                    
                    <div className="md:w-2/3">
                      <h3 className="text-xl font-bold text-dark-green mb-2">{project.name}</h3>
                      <p className="text-gray-600 mb-2 flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {project.location}
                      </p>
                      <p className="text-gray-700 mb-4">{project.description}</p>
                      
                      <div className="flex flex-wrap gap-4 mb-4">
                        <div>
                          <span className="text-2xl font-bold text-gold">
                            Rs. {project.pricePerSqYard}/sq yd
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-600">
                            Total Area: {project.totalArea}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.features.slice(0, 3).map((feature, index) => (
                          <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                            {feature}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex gap-4">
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
            )}

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No projects found matching your criteria.</p>
                <button
                  onClick={clearFilters}
                  className="btn-secondary mt-4"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
