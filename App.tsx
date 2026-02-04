import React, { useEffect, useState, useMemo } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import Dashboard from './components/Dashboard';
import InsightModal from './components/InsightModal';
import { PrintRecord } from './types';
import { fetchPrintData, getUniqueValues, parseDateFromRecord, exportToCSV } from './services/dataService';
import { generateEcoInsights } from './services/aiService';

const App: React.FC = () => {
  const [data, setData] = useState<PrintRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Filter States
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedDept, setSelectedDept] = useState<string>('All');

  // AI Modal States
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [aiInsightResult, setAiInsightResult] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const records = await fetchPrintData();
        setData(records);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error occurred');
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Compute available options for dropdowns
  const { years, departments } = useMemo(() => getUniqueValues(data), [data]);

  // Perform Filtering
  const filteredData = useMemo(() => {
    return data.filter(item => {
      // Filter by Department
      if (selectedDept !== 'All' && item.department?.trim() !== selectedDept) {
        return false;
      }

      // Filter by Year
      if (selectedYear !== 'All') {
        const dateObj = parseDateFromRecord(item.date);
        if (!dateObj || dateObj.getFullYear().toString() !== selectedYear) {
            return false;
        }
      }

      return true;
    });
  }, [data, selectedYear, selectedDept]);

  const handleClearFilters = () => {
    setSelectedYear('All');
    setSelectedDept('All');
  };

  const handleExport = () => {
    // Generate filename with timestamp
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `eco-print-data-${selectedYear}-${selectedDept}-${timestamp}.csv`;
    exportToCSV(filteredData, filename);
  };

  const handleAiAnalyze = async () => {
    setIsAiModalOpen(true);
    setIsAiLoading(true);
    setAiInsightResult(null);

    // Call the AI Service
    const result = await generateEcoInsights(filteredData, selectedYear, selectedDept);
    
    setAiInsightResult(result);
    setIsAiLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans text-slate-900 selection:bg-eco-200">
      <Header />
      
      {!loading && !error && (
        <FilterBar 
          years={years}
          departments={departments}
          selectedYear={selectedYear}
          selectedDept={selectedDept}
          onYearChange={setSelectedYear}
          onDeptChange={setSelectedDept}
          onClearFilters={handleClearFilters}
          onExport={handleExport}
          onAnalyze={handleAiAnalyze}
        />
      )}

      <Dashboard 
        data={filteredData} 
        loading={loading} 
        error={error} 
        isYearSelected={selectedYear !== 'All'}
        selectedYear={selectedYear}
      />
      
      <InsightModal 
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        isLoading={isAiLoading}
        insightResult={aiInsightResult}
      />

      <footer className="py-8 text-center text-sm text-gray-400 border-t border-gray-200/50 mt-8 bg-white/50 backdrop-blur-sm">
        <p className="font-medium text-gray-500">EcoPrint Analytics</p>
        <p className="mt-1 text-xs">Designed for Sustainability & Resource Efficiency</p>
      </footer>
    </div>
  );
};

export default App;