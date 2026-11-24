import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#070709] text-white flex flex-col items-center justify-center p-6 text-center">
      <div className="space-y-4 max-w-md">
        <h1 className="text-8xl font-black font-display text-rose-600">404</h1>
        <h2 className="text-2xl font-bold font-display">Route Not Found</h2>
        <p className="text-xs font-mono text-slate-400">
          The requested engineering asset or page does not exist or has been relocated.
        </p>
        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-mono text-xs uppercase tracking-wider font-semibold shadow-lg"
          >
            <Home size={15} />
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
