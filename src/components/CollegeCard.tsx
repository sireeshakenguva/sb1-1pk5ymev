import React from 'react';
import { MapPin, BookOpen, DollarSign, GraduationCap } from 'lucide-react';

interface College {
  name: string;
  location: string;
  course: string;
  fee: number;
}

interface CollegeCardProps {
  college: College;
}

const CollegeCard: React.FC<CollegeCardProps> = ({ college }) => {
  const formatFee = (fee: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(fee);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-6 text-white">
        <div className="flex items-center mb-2">
          <GraduationCap className="h-6 w-6 mr-2" />
          <span className="text-sm font-medium opacity-90">College</span>
        </div>
        <h3 className="text-xl font-bold group-hover:text-yellow-200 transition-colors duration-200">
          {college.name}
        </h3>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Location */}
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="h-5 w-5 mr-3 text-gray-400" />
          <span className="font-medium">{college.location}</span>
        </div>

        {/* Course */}
        <div className="flex items-center text-gray-600 mb-4">
          <BookOpen className="h-5 w-5 mr-3 text-gray-400" />
          <span className="font-medium">{college.course}</span>
        </div>

        {/* Fee */}
        <div className="flex items-center text-gray-600 mb-6">
          <DollarSign className="h-5 w-5 mr-3 text-gray-400" />
          <span className="font-bold text-lg text-green-600">{formatFee(college.fee)}</span>
          <span className="text-sm text-gray-500 ml-1">per year</span>
        </div>

        {/* Action Button */}
        <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
          View Details
        </button>
      </div>
    </div>
  );
};

export default CollegeCard;