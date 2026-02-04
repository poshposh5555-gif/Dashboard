import React from 'react';
import { Filter, Calendar, Building2, X, Download, Sparkles } from 'lucide-react';

interface FilterBarProps {
  years: string[];
  departments: string[];
  selectedYear: string;
  selectedDept: string;
  onYearChange: (year: string) => void;
  onDeptChange: (dept: string) => void;
  onClearFilters: () => void;
  onExport: () => void;
  onAnalyze: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ 
  years, departments, selectedYear, selectedDept, onYearChange, onDeptChange, onClearFilters, onExport, onAnalyze
}) => {
  const hasActiveFilters = selectedYear !== 'All' || selectedDept !== 'All';

  return (
    <div className="sticky top-16 z-40 bg-slate-50/80 backdrop-blur-md border-b border-gray-200/50 py-4 px-4 sm:px-6 lg:px-8 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        <div className="flex items-center space-x-2 text-eco-800">
          <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-100">
            <Filter className="h-4 w-4" />
          </div>
          <span className="font-semibold text-sm tracking-wide uppercase text-gray-500">Filters</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          
          {/* Year Filter */}
          <div className="relative w-full sm:w-48 group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Calendar className="h-4 w-4 text-gray-400 group-focus-within:text-eco-500 transition-colors" />
            </div>
            <select
              value={selectedYear}
              onChange={(e) => onYearChange(e.target.value)}
              className="block w-full pl-10 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-eco-500/20 focus:border-eco-500 outline-none transition-all shadow-sm cursor-pointer appearance-none hover:border-gray-300"
            >
              <option value="All">All Years</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            {/* Custom chevron */}
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>

          {/* Department Filter */}
          <div className="relative w-full sm:w-64 group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Building2 className="h-4 w-4 text-gray-400 group-focus-within:text-eco-500 transition-colors" />
            </div>
            <select
              value={selectedDept}
              onChange={(e) => onDeptChange(e.target.value)}
              className="block w-full pl-10 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-eco-500/20 focus:border-eco-500 outline-none transition-all shadow-sm cursor-pointer appearance-none hover:border-gray-300"
            >
              <option value="All">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
             <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>

          <div className="flex items-center gap-2 border-l border-gray-300 pl-3 ml-1 h-8">
            {/* Clear Filters Button */}
            {hasActiveFilters && (
              <button
                onClick={onClearFilters}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-500 bg-white border border-gray-200 rounded-xl hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all shadow-sm active:scale-95"
                title="Reset all filters"
              >
                <X className="h-4 w-4" />
                <span className="hidden lg:inline">Clear</span>
              </button>
            )}

            {/* Export CSV Button */}
            <button
              onClick={onExport}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 bg-white border border-gray-200 rounded-xl hover:bg-eco-50 hover:text-eco-700 hover:border-eco-200 transition-all shadow-sm active:scale-95"
              title="Download CSV"
            >
              <Download className="h-4 w-4" />
              <span className="hidden lg:inline">Export</span>
            </button>

            {/* AI Insight Button */}
            <button
              onClick={onAnalyze}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-bold text-white bg-gradient-to-r from-eco-500 to-teal-500 border border-transparent rounded-xl hover:shadow-lg hover:scale-105 transition-all shadow-md active:scale-95"
              title="Get AI Insights"
            >
              <Sparkles className="h-4 w-4" />
              <span className="hidden lg:inline">AI Insight</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default FilterBar;