import { PrintRecord, ChartDataPoint, TrendPoint, DashboardStats } from '../types';

const SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSEy20YDvXLPWhoipMGXQ815Ce6D4jglyXpvuhWm7WJTT5X9ba8sgvJOKAFHvhEhwFUeFTiBQtGozPo/pub?gid=0&single=true&output=csv';

// Constants for estimations
const COST_PER_SHEET = 0.50; // THB (Example average cost)
const SHEETS_PER_TREE = 8333; // Approx sheets from 1 tree
const CO2_PER_SHEET_KG = 0.0045; // kg CO2 per sheet
const WATER_PER_SHEET_L = 0.05; // Liters water per sheet

const parseNumber = (value: string): number => {
  if (!value) return 0;
  const clean = value.replace(/,/g, '').trim();
  const num = parseInt(clean, 10);
  return isNaN(num) ? 0 : num;
};

const parseCSVLine = (line: string): string[] => {
  const result = [];
  let startValueIndex = 0;
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    if (line[i] === '"') {
      inQuotes = !inQuotes;
    } else if (line[i] === ',' && !inQuotes) {
      result.push(line.substring(startValueIndex, i).replace(/^"|"$/g, '').trim());
      startValueIndex = i + 1;
    }
  }
  result.push(line.substring(startValueIndex).replace(/^"|"$/g, '').trim());
  return result;
};

export const parseDateFromRecord = (dateStr: string): Date | null => {
  if (!dateStr) return null;
  const yearMatch = dateStr.match(/\b(20|25)\d{2}\b/);
  if (!yearMatch) return null;
  
  let year = parseInt(yearMatch[0], 10);
  if (year > 2400) year -= 543; 

  const parts = dateStr.split(/[-/.\s]/);
  let month = 0; 
  
  if (parts.length >= 2) {
      if (parts[0].length === 4) {
          month = parseInt(parts[1], 10) - 1; 
      } else {
          month = parseInt(parts[1], 10) - 1;
      }
  }
  if (isNaN(month)) month = 0;

  return new Date(year, month, 1);
};

export const fetchPrintData = async (): Promise<PrintRecord[]> => {
  try {
    const response = await fetch(SHEET_CSV_URL);
    if (!response.ok) throw new Error('Failed to fetch data');
    
    const text = await response.text();
    const lines = text.split('\n').filter(line => line.trim() !== '');
    const dataRows = lines.slice(1);

    return dataRows
      .map(line => {
        const cols = parseCSVLine(line);
        if (cols.length < 7) return null; 

        return {
          date: cols[0],
          user_type: cols[1],
          department: cols[2],
          pages_per_sheet: parseNumber(cols[3]) || 1,
          total_pages: parseNumber(cols[4]),
          copies: parseNumber(cols[5]),
          sheet_used: parseNumber(cols[6]),
        };
      })
      .filter((record): record is PrintRecord => record !== null);
      
  } catch (error) {
    console.error("Error loading print data:", error);
    throw error;
  }
};

export const calculateStats = (data: PrintRecord[]): DashboardStats => {
  return data.reduce((acc, curr) => {
    const theoreticalSheets = curr.total_pages * curr.copies;
    const actualSheets = curr.sheet_used;
    const saved = Math.max(0, theoreticalSheets - actualSheets);

    return {
      totalSheets: acc.totalSheets + curr.sheet_used,
      totalRequests: acc.totalRequests + 1,
      totalPages: acc.totalPages + (curr.total_pages * curr.copies),
      savedSheets: acc.savedSheets + saved,
      // Accumulate for final calculation
      estimatedCost: 0,
      treesSaved: 0,
      co2Saved: 0,
      waterSaved: 0
    };
  }, { 
    totalSheets: 0, totalRequests: 0, totalPages: 0, savedSheets: 0, 
    estimatedCost: 0, treesSaved: 0, co2Saved: 0, waterSaved: 0 
  });
};

// Post-calculation wrapper to handle the derived metrics
export const getEnrichedStats = (data: PrintRecord[]): DashboardStats => {
    const baseStats = calculateStats(data);
    
    return {
        ...baseStats,
        estimatedCost: baseStats.totalSheets * COST_PER_SHEET,
        treesSaved: baseStats.savedSheets / SHEETS_PER_TREE,
        co2Saved: baseStats.savedSheets * CO2_PER_SHEET_KG,
        waterSaved: baseStats.savedSheets * WATER_PER_SHEET_L
    };
};

export const getDepartmentUsage = (data: PrintRecord[]): ChartDataPoint[] => {
  const map = new Map<string, number>();
  data.forEach(item => {
    const dept = item.department ? item.department.trim() : 'Unknown';
    if (dept) {
        map.set(dept, (map.get(dept) || 0) + item.sheet_used);
    }
  });
  
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export const getUserTypeUsage = (data: PrintRecord[]): ChartDataPoint[] => {
  const map = new Map<string, number>();
  data.forEach(item => {
    const type = item.user_type ? item.user_type.trim() : 'General';
    if (type) {
        map.set(type, (map.get(type) || 0) + item.sheet_used);
    }
  });
  
  return Array.from(map.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export const getPaperModeUsage = (data: PrintRecord[]): ChartDataPoint[] => {
  const map = new Map<string, number>();
  data.forEach(item => {
    const mode = item.pages_per_sheet > 1 ? '2+ Pages/Sheet (Eco)' : '1 Page/Sheet';
    map.set(mode, (map.get(mode) || 0) + item.sheet_used);
  });
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
};

export const getYearlyTrend = (data: PrintRecord[]): TrendPoint[] => {
  const map = new Map<string, number>();
  data.forEach(item => {
    const dateObj = parseDateFromRecord(item.date);
    if (dateObj) {
      const yearKey = dateObj.getFullYear().toString();
      map.set(yearKey, (map.get(yearKey) || 0) + item.sheet_used);
    }
  });

  return Array.from(map.entries())
    .map(([date, sheets]) => ({ date, sheets }))
    .sort((a, b) => a.date.localeCompare(b.date));
};

export const getMonthlyTrend = (data: PrintRecord[]): TrendPoint[] => {
    const map = new Map<number, number>();
    for(let i=0; i<12; i++) map.set(i, 0);

    data.forEach(item => {
        const dateObj = parseDateFromRecord(item.date);
        if (dateObj) {
            const monthIndex = dateObj.getMonth();
            map.set(monthIndex, (map.get(monthIndex) || 0) + item.sheet_used);
        }
    });

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return Array.from(map.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([index, sheets]) => ({
            date: monthNames[index],
            sheets
        }));
};

export const getUniqueValues = (data: PrintRecord[]) => {
    const years = new Set<string>();
    const departments = new Set<string>();

    data.forEach(item => {
        if (item.department) departments.add(item.department.trim());
        const dateObj = parseDateFromRecord(item.date);
        if (dateObj) years.add(dateObj.getFullYear().toString());
    });

    return {
        years: Array.from(years).sort().reverse(),
        departments: Array.from(departments).sort()
    };
};

export const exportToCSV = (data: PrintRecord[], filename: string = 'eco-print-stats.csv') => {
  const headers = ['Date', 'User Type', 'Department', 'Pages/Sheet', 'Total Pages', 'Copies', 'Sheet Used'];
  
  // Safe string handling for CSV
  const escapeCSV = (str: string | number) => {
    const stringValue = String(str);
    if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
      return `"${stringValue.replace(/"/g, '""')}"`;
    }
    return stringValue;
  };

  const rows = data.map(record => [
    escapeCSV(record.date),
    escapeCSV(record.user_type),
    escapeCSV(record.department),
    escapeCSV(record.pages_per_sheet),
    escapeCSV(record.total_pages),
    escapeCSV(record.copies),
    escapeCSV(record.sheet_used)
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(r => r.join(','))
  ].join('\n');

  // Add BOM for Excel UTF-8 compatibility
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};