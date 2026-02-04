import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { ChartDataPoint, TrendPoint } from '../types';

const PIE_COLORS = ['#f59e0b', '#10b981']; // Amber (1-page), Emerald (2-page)

// Custom Tooltip Component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-sm p-4 border border-gray-100 shadow-xl rounded-xl">
        <p className="text-sm font-bold text-gray-700 mb-1">{label}</p>
        <p className="text-sm font-medium text-eco-600">
          {payload[0].value.toLocaleString()} <span className="text-xs text-gray-400 font-normal">sheets</span>
        </p>
      </div>
    );
  }
  return null;
};

interface DepartmentBarChartProps {
  data: ChartDataPoint[];
}

export const DepartmentBarChart: React.FC<DepartmentBarChartProps> = ({ data }) => {
  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f3f4f6" />
          <XAxis type="number" stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis 
            dataKey="name" 
            type="category" 
            width={120} 
            stroke="#6b7280" 
            fontSize={12} 
            tick={{fill: '#4b5563', fontWeight: 500}} 
            tickLine={false}
            axisLine={false}
          />
          <Tooltip cursor={{fill: '#f0fdf4'}} content={<CustomTooltip />} />
          <Bar 
            dataKey="value" 
            name="Sheets Used" 
            fill="#10b981" 
            radius={[0, 6, 6, 0]} 
            barSize={24}
            animationDuration={1500}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

interface UserTypeBarChartProps {
  data: ChartDataPoint[];
}

export const UserTypeBarChart: React.FC<UserTypeBarChartProps> = ({ data }) => {
  return (
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="horizontal" margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
          <XAxis 
            dataKey="name" 
            stroke="#9ca3af" 
            fontSize={12} 
            tick={{fill: '#6b7280'}} 
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#9ca3af" 
            fontSize={12} 
            tick={{fill: '#6b7280'}} 
            tickLine={false}
            axisLine={false}
          />
          <Tooltip cursor={{fill: '#eff6ff'}} content={<CustomTooltip />} />
          <Bar 
            dataKey="value" 
            name="Sheets Used" 
            fill="#6366f1" // Indigo
            radius={[6, 6, 0, 0]} 
            barSize={32}
            animationDuration={1500}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

interface EcoPieChartProps {
  data: ChartDataPoint[];
}

export const EcoPieChart: React.FC<EcoPieChartProps> = ({ data }) => {
  return (
    <div className="h-[300px] w-full flex justify-center items-center relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={105}
            paddingAngle={4}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36} 
            iconType="circle"
            formatter={(value) => <span className="text-sm font-medium text-gray-600 ml-1">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-8">
        <div className="text-center">
            <span className="block text-xs text-gray-400 font-medium uppercase tracking-wider">Ratio</span>
        </div>
      </div>
    </div>
  );
};

interface TrendLineChartProps {
  data: TrendPoint[];
  yearLabel: string;
}

export const TrendLineChart: React.FC<TrendLineChartProps> = ({ data, yearLabel }) => {
  return (
    <div className="h-[350px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorSheets" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
          <XAxis 
            dataKey="date" 
            stroke="#9ca3af" 
            fontSize={12} 
            tick={{fill: '#6b7280'}} 
            tickLine={false}
            axisLine={false}
            tickMargin={15}
          />
          <YAxis 
            stroke="#9ca3af" 
            fontSize={12} 
            tick={{fill: '#6b7280'}} 
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="sheets" 
            stroke="#10b981" 
            strokeWidth={3} 
            fillOpacity={1} 
            fill="url(#colorSheets)" 
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};