import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="space-y-4 max-w-md">
        <h1 className="text-8xl font-display text-[#F59E0B]">404</h1>
        <h2 className="text-2xl font-display uppercase tracking-wide">Route Not Found</h2>
        <p className="text-xs font-mono text-[#A0A0A0]">
          The requested engineering asset or page does not exist or has been relocated.
        </p>
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-mono text-xs uppercase tracking-wider font-bold shadow-lg"
          >
            <Home size={15} />
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
