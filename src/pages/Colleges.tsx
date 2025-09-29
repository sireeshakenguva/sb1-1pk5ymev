import React, { useState, useMemo, useEffect } from 'react';
import CollegeCard from '../components/CollegeCard';
import { Search, MapPin, BookOpen, DollarSign, Filter } from 'lucide-react';
import collegesData from '../data/colleges.json';

interface College {
  name: string;
  location: string;
  course: string;
  fee: number;
}

const Colleges = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [minFee, setMinFee] = useState('');
  const [maxFee, setMaxFee] = useState('');
  const [colleges, setColleges] = useState<College[]>([]);

  // Simulate API call
  useEffect(() => {
    // In a real app, this would be an API call with query params
    const fetchColleges = async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 100));
      setColleges(collegesData);
    };
    
    fetchColleges();
  }, []);

  const locations = [...new Set(colleges.map(college => college.location))];
  const courses = [...new Set(colleges.map(college => college.course))];

  const filteredColleges = useMemo(() => {
    return colleges.filter(college => {
      const matchesSearch = college.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = selectedLocation === '' || college.location === selectedLocation;
      const matchesCourse = selectedCourse === '' || college.course === selectedCourse;
      
      const minFeeValue = minFee === '' ? 0 : parseInt(minFee);
      const maxFeeValue = maxFee === '' ? Infinity : parseInt(maxFee);
      const matchesFee = college.fee >= minFeeValue && college.fee <= maxFeeValue;
      
      return matchesSearch && matchesLocation && matchesCourse && matchesFee;
    });
  }, [searchTerm, selectedLocation, selectedCourse, minFee, maxFee, colleges]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedLocation('');
    setSelectedCourse('');
    setMinFee('');
    setMaxFee('');
  };

  return (
    <div className="min-h-screen py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Colleges</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the best colleges and universities that match your interests and budget
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by college name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Location Filter */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="">All Locations</option>
                {locations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            {/* Course Filter */}
            <div className="relative">
              <BookOpen className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="">All Courses</option>
                {courses.map((course) => (
                  <option key={course} value={course}>{course}</option>
                ))}
              </select>
            </div>

            {/* Clear Filters Button */}
            <button
              onClick={clearFilters}
              className="bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center"
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </button>
          </div>

          {/* Fee Range Filter */}
          <div className="border-t border-gray-200 pt-4">
            <div className="flex items-center mb-3">
              <DollarSign className="h-5 w-5 text-gray-400 mr-2" />
              <span className="text-sm font-medium text-gray-700">Fee Range (₹)</span>
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-md">
              <div>
                <input
                  type="number"
                  placeholder="Min Fee"
                  value={minFee}
                  onChange={(e) => setMinFee(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <input
                  type="number"
                  placeholder="Max Fee"
                  value={maxFee}
                  onChange={(e) => setMaxFee(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredColleges.length}</span> colleges
          </p>
        </div>

        {/* College Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredColleges.map((college, index) => (
            <CollegeCard key={index} college={college} />
          ))}
        </div>

        {/* No Results */}
        {filteredColleges.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Filter className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No colleges found</h3>
            <p className="text-gray-500">Try adjusting your search criteria or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Colleges;