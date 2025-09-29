import React from 'react';
import { LogOut, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Logout = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center max-w-md mx-4">
        <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          You have been logged out
        </h2>
        
        <p className="text-gray-600 mb-8">
          Thank you for using our College Dashboard. You have been successfully logged out of your account.
        </p>
        
        <div className="flex items-center justify-center space-x-2 text-blue-600 mb-6">
          <LogOut className="h-5 w-5" />
          <span className="text-sm">Session ended</span>
        </div>

        <Link
          to="/"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default Logout;