import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Film } from 'lucide-react';
import { ROUTES } from '../constants/routes';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-red-900">
      <div className="text-center max-w-md mx-auto px-4">
        {/* 404 Animation */}
        <div className="mb-8">
          <div className="relative">
            <div className="text-9xl font-bold text-white/20">404</div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Film className="w-16 h-16 text-red-400 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Oops! The page you're looking for seems to have vanished into the digital void. 
            Don't worry, even the best movies have plot twists!
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to={ROUTES.HOME}
            className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 font-medium"
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors duration-200 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>

        {/* Fun Facts */}
        <div className="mt-12 p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-3">
            Did you know?
          </h3>
          <p className="text-gray-300 text-sm">
            The first movie ever made was "Roundhay Garden Scene" in 1888, 
            lasting only 2.11 seconds. That's shorter than a TikTok video!
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
