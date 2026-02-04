import React from 'react';
import { Leaf, Printer } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-gray-200/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-br from-eco-400 to-eco-600 p-2 rounded-xl shadow-lg shadow-eco-500/30">
            <Leaf className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">
              EcoPrint Analytics
            </h1>
          </div>
        </div>
        <div className="hidden md:flex items-center px-3 py-1 rounded-full bg-eco-50 border border-eco-100 text-xs font-medium text-eco-700 space-x-2">
           <div className="h-2 w-2 rounded-full bg-eco-500 animate-pulse"></div>
           <span>System Online</span>
        </div>
      </div>
    </header>
  );
};

export default Header;