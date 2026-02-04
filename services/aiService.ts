import { GoogleGenAI } from "@google/genai";
import { PrintRecord } from '../types';
import { getEnrichedStats, getDepartmentUsage, getPaperModeUsage } from './dataService';

// Initialize Gemini API
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateEcoInsights = async (data: PrintRecord[], selectedYear: string, selectedDept: string): Promise<string> => {
  try {
    // 1. Prepare Data Summary for AI
    const stats = getEnrichedStats(data);
    const topDepts = getDepartmentUsage(data).slice(0, 5); // Top 5 departments
    const paperMode = getPaperModeUsage(data);
    
    // Calculate simple Duplex Ratio
    const duplexData = paperMode.find(p => p.name.includes('2+'));
    const simplexData = paperMode.find(p => !p.name.includes('2+'));
    const duplexSheets = duplexData ? duplexData.value : 0;
    const simplexSheets = simplexData ? simplexData.value : 0;
    const duplexRatio = ((duplexSheets / (duplexSheets + simplexSheets)) * 100).toFixed(1);

    // 2. Construct the Prompt
    const prompt = `
      Act as an Environmental Data Analyst for an organization. 
      Analyze the following print usage data and provide key insights and actionable recommendations to reduce paper waste.
      
      Context:
      - Filter Scope: Year=${selectedYear}, Department=${selectedDept}
      
      Data Summary:
      - Total Sheets Used: ${stats.totalSheets.toLocaleString()}
      - Total Print Jobs: ${stats.totalRequests.toLocaleString()}
      - Estimated Cost: ${stats.estimatedCost.toLocaleString()} THB
      - Trees Saved (current): ${stats.treesSaved.toFixed(2)}
      - Duplex (2-sided) Printing Ratio: ${duplexRatio}%
      
      Top 5 High Consumption Departments:
      ${topDepts.map(d => `- ${d.name}: ${d.value.toLocaleString()} sheets`).join('\n')}

      Please provide the response in the following format (Use Markdown):
      
      ### 📊 Key Analysis
      [Provide 2-3 bullet points analyzing the trends. Mention if the duplex ratio is good (>70%) or needs improvement. Highlight the top consumer.]

      ### 🌱 Eco Recommendations
      [Provide 2-3 specific, actionable steps to improve. e.g., "Set default duplex for Dept X", "Digitize form Y".]

      ### 💡 Potential Impact
      [Briefly estimate what could happen if they improve (e.g., "Increasing duplex to 80% could save...")]

      Keep the tone professional, encouraging, and eco-friendly. Keep it concise (under 200 words).
    `;

    // 3. Call Gemini Model
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "Unable to generate insights at this time.";

  } catch (error) {
    console.error("AI Insight Error:", error);
    return "⚠️ System Notice: Unable to connect to the AI Analysis service. Please ensure the API Key is configured correctly in your environment variables.";
  }
};