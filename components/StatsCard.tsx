import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subValue?: string;
  icon: LucideIcon;
  colorClass?: string; // e.g. "text-blue-600 bg-blue-50"
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, subValue, icon: Icon, colorClass }) => {
  // Extract base color name for dynamic ring color on hover (simplified)
  // Assuming format "text-color-600 bg-color-50"
  
  return (
    <div className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-gradient-to-br from-gray-50 to-gray-100 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-500 ease-in-out" />
      
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-2">{title}</p>
          <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight">{value}</h3>
          {subValue && (
            <div className="mt-2 flex items-center text-xs font-medium text-gray-400 bg-gray-50 inline-block px-2 py-1 rounded-md">
              {subValue}
            </div>
          )}
        </div>
        <div className={`p-3.5 rounded-xl ${colorClass} shadow-inner group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;