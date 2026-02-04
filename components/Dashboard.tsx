import React, { useMemo } from 'react';
import { PrintRecord } from '../types';
import { getEnrichedStats, getDepartmentUsage, getPaperModeUsage, getYearlyTrend, getMonthlyTrend, getUserTypeUsage } from '../services/dataService';
import StatsCard from './StatsCard';
import { DepartmentBarChart, EcoPieChart, TrendLineChart, UserTypeBarChart } from './Charts';
import { FileText, Layers, TreeDeciduous, TrendingDown, AlertCircle, Coins, Droplets, Cloud, Users } from 'lucide-react';

interface DashboardProps {
  data: PrintRecord[];
  loading: boolean;
  error: string | null;
  isYearSelected: boolean;
  selectedYear: string;
}

const Dashboard: React.FC<DashboardProps> = ({ data, loading, error, isYearSelected, selectedYear }) => {
  
  // Use getEnrichedStats for the new metrics
  const stats = useMemo(() => getEnrichedStats(data), [data]);
  
  const deptData = useMemo(() => getDepartmentUsage(data), [data]);
  const pieData = useMemo(() => getPaperModeUsage(data), [data]);
  const userTypeData = useMemo(() => getUserTypeUsage(data), [data]);
  
  const trendData = useMemo(() => {
      return isYearSelected ? getMonthlyTrend(data) : getYearlyTrend(data);
  }, [data, isYearSelected]);

  const trendTitle = isYearSelected ? `Monthly Trends (${selectedYear})` : "Yearly Usage Overview";

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <div className="relative">
            <div className="h-16 w-16 rounded-full border-4 border-eco-200 border-t-eco-600 animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-8 w-8 rounded-full bg-eco-50"></div>
            </div>
        </div>
        <p className="mt-6 text-eco-800 font-medium animate-pulse">Analyzing environmental data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <div className="bg-red-50 p-6 rounded-full mb-6 shadow-sm">
          <AlertCircle className="h-10 w-10 text-red-500" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800">Unable to load data</h3>
        <p className="text-gray-500 mt-2 max-w-md">{error}</p>
      </div>
    );
  }

  if (data.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
            <div className="bg-gray-50 p-6 rounded-full mb-6 shadow-sm">
                <FileText className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">No records found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your filters to see more results.</p>
        </div>
      );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-700">
      
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Sheets" 
          value={stats.totalSheets.toLocaleString()} 
          subValue="Consolidated"
          icon={FileText} 
          colorClass="text-blue-600 bg-blue-50"
        />
        <StatsCard 
          title="Est. Cost" 
          value={`฿${stats.estimatedCost.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}`} 
          subValue="~0.50 THB/sheet"
          icon={Coins} 
          colorClass="text-yellow-600 bg-yellow-50"
        />
        <StatsCard 
          title="Print Jobs" 
          value={stats.totalRequests.toLocaleString()} 
          icon={Layers} 
          colorClass="text-violet-600 bg-violet-50"
        />
        <StatsCard 
          title="Paper Saved" 
          value={stats.savedSheets.toLocaleString()} 
          subValue="Via Duplex"
          icon={TrendingDown} 
          colorClass="text-emerald-600 bg-emerald-50"
        />
      </div>

      {/* Environmental Impact Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-eco-600 to-teal-700 rounded-3xl p-8 shadow-lg text-white">
        <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <TreeDeciduous className="h-6 w-6 text-eco-200" />
                Environmental Impact
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-lg p-4 rounded-xl border border-white/10">
                    <div className="p-3 bg-white/20 rounded-full">
                        <TreeDeciduous className="h-8 w-8 text-eco-100" />
                    </div>
                    <div>
                        <p className="text-eco-100 text-sm font-medium">Trees Saved</p>
                        <p className="text-3xl font-bold">{stats.treesSaved.toFixed(2)}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-lg p-4 rounded-xl border border-white/10">
                    <div className="p-3 bg-white/20 rounded-full">
                        <Cloud className="h-8 w-8 text-sky-100" />
                    </div>
                    <div>
                        <p className="text-sky-100 text-sm font-medium">CO₂ Reduced</p>
                        <p className="text-3xl font-bold">{stats.co2Saved.toFixed(2)} <span className="text-sm font-normal opacity-80">kg</span></p>
                    </div>
                </div>
                <div className="flex items-center gap-4 bg-white/10 backdrop-blur-lg p-4 rounded-xl border border-white/10">
                    <div className="p-3 bg-white/20 rounded-full">
                        <Droplets className="h-8 w-8 text-blue-100" />
                    </div>
                    <div>
                        <p className="text-blue-100 text-sm font-medium">Water Conserved</p>
                        <p className="text-3xl font-bold">{stats.waterSaved.toFixed(1)} <span className="text-sm font-normal opacity-80">L</span></p>
                    </div>
                </div>
            </div>
            <p className="mt-4 text-sm text-eco-100/80 text-right italic">
                *Estimates based on saved paper via duplex printing.
            </p>
        </div>
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Trend Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100/50">
          <div className="mb-8 flex items-center justify-between">
            <div>
                <h2 className="text-xl font-bold text-gray-900">{trendTitle}</h2>
                <p className="text-sm text-gray-500 mt-1">
                    {isYearSelected ? "Volume breakdown by month" : "Long-term consumption analysis"}
                </p>
            </div>
            {!isYearSelected && <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">All Time</span>}
          </div>
          <TrendLineChart data={trendData} yearLabel={selectedYear} />
        </div>

        {/* User Type & Pie Chart Column */}
        <div className="lg:col-span-1 space-y-8">
            
            {/* Pie Chart */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100/50 flex flex-col">
                <div className="mb-2">
                    <h2 className="text-xl font-bold text-gray-900">Eco Efficiency</h2>
                    <p className="text-sm text-gray-500 mt-1">Duplex vs Simplex</p>
                </div>
                <div className="flex-grow flex items-center justify-center">
                    <EcoPieChart data={pieData} />
                </div>
            </div>

            {/* User Type Chart */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100/50">
                <div className="mb-4 flex items-center gap-2">
                    <div className="p-2 bg-indigo-50 rounded-lg">
                        <Users className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">User Usage</h2>
                        <p className="text-xs text-gray-500">Breakdown by Type</p>
                    </div>
                </div>
                <UserTypeBarChart data={userTypeData} />
            </div>

        </div>

      </div>

      {/* Bar Chart Row */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100/50">
        <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900">Department Consumption</h2>
            <p className="text-sm text-gray-500 mt-1">Ranking usage by internal teams</p>
        </div>
        <DepartmentBarChart data={deptData} />
      </div>

    </main>
  );
};

export default Dashboard;