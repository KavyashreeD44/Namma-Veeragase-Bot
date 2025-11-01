
import React from 'react';
import { ChatIcon } from './icons/ChatIcon';

interface LandingPageProps {
  onNavigate: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center bg-gradient-to-br from-yellow-200 via-red-200 to-yellow-200">
      <div className="max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold text-red-800 mb-4 tracking-tight">
          Namma Veeragase Bot
        </h1>
        <p className="text-lg md:text-xl text-yellow-900 mb-2">
          ನಮಸ್ಕಾರ! Karnataka Rajyotsava habbada shubhashayagalu!
        </p>
        <p className="text-md md:text-lg text-yellow-900 mb-8">
          I am your friendly guide to Veeragase, the heroic folk dance of Karnataka. Let's explore its rich history and cultural significance together.
        </p>
        <button
          onClick={onNavigate}
          className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-red-600 text-white font-semibold rounded-full shadow-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-300"
        >
          <ChatIcon className="w-6 h-6 transition-transform duration-300 group-hover:rotate-12" />
          <span>Start Chat</span>
        </button>
      </div>
      <footer className="absolute bottom-4 text-sm text-yellow-800">
        Celebrating Karnataka's vibrant heritage.
      </footer>
    </div>
  );
};

export default LandingPage;
