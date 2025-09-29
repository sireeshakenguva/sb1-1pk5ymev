import React from 'react';
import { MessageSquare, Clock } from 'lucide-react';

const Reviews = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md mx-4">
        <div className="bg-blue-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
          <MessageSquare className="h-12 w-12 text-blue-600" />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Reviews Page Coming Soon
        </h1>
        
        <p className="text-gray-600 mb-8 leading-relaxed">
          We're working hard to bring you authentic student reviews and ratings. 
          This feature will be available soon!
        </p>
        
        <div className="flex items-center justify-center space-x-2 text-blue-600">
          <Clock className="h-5 w-5" />
          <span className="text-sm font-medium">Under Development</span>
        </div>
      </div>
    </div>
  );
};

export default Reviews;