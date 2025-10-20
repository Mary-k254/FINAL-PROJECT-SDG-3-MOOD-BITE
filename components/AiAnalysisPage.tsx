import React, { useState } from 'react';
import { Page } from '../types';
import { ChevronLeftIcon, SparklesIcon } from './icons';
import { GoogleGenAI } from "@google/genai";

interface AiAnalysisPageProps {
  setPage: (page: Page) => void;
}

// Mock data for the purpose of the demo
const moodTrendData = [
  { name: 'Mon', mood: 7 },
  { name: 'Tue', mood: 6 },
  { name: 'Wed', mood: 8 },
  { name: 'Thu', mood: 7 },
  { name: 'Fri', mood: 9 },
  { name: 'Sat', mood: 8 },
  { name: 'Sun', mood: 7 },
];

const foodFrequencyData = [
  { name: 'Ugali', count: 4 },
  { name: 'Yogurt', count: 5 },
  { name: 'Apple', count: 6 },
  { name: 'Sukuma', count: 3 },
  { name: 'Chicken', count: 2 },
];

const AiAnalysisPage: React.FC<AiAnalysisPageProps> = ({ setPage }) => {
  const [analysis, setAnalysis] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const handleGenerateAnalysis = async () => {
    setIsGenerating(true);
    setAnalysis('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const userDataSummary = `
        My weekly mood trend on a 1-10 scale was: ${moodTrendData.map(d => `${d.name}: ${d.mood}`).join(', ')}.
        My food frequency this week was: ${foodFrequencyData.map(d => `${d.name} (${d.count} times)`).join(', ')}.
      `;

      const prompt = `
        You are MoodBite AI, an expert wellness and nutrition analyst.
        Your tone is supportive, insightful, and encouraging.
        Analyze the following user data to identify connections between their diet and mood.

        User Data:
        ${userDataSummary}

        Provide a structured analysis with the following sections:
        1.  **Overall Summary:** A brief, positive overview of the user's week.
        2.  **Key Observation:** Highlight the most interesting potential correlation you found in the data.
        3.  **Actionable Suggestion:** Offer a practical, easy-to-implement tip based on the observation.

        Format your response clearly. Use markdown for headings and bold text.
      `;

      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
      });
      
      setAnalysis(response.text);

    } catch (error) {
      console.error("Error generating AI analysis:", error);
      setAnalysis("I'm sorry, an error occurred while analyzing your data. Please check your connection and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <button onClick={() => setPage(Page.Dashboard)} className="flex items-center text-sm text-indigo-600 dark:text-indigo-400 font-semibold transition-transform hover:-translate-x-1">
        <ChevronLeftIcon className="w-5 h-5 mr-1" />
        Back to Dashboard
      </button>

      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">AI Analysis</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Unlock deeper insights into your well-being.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 min-h-[300px] flex flex-col justify-center transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-500/10">
        {isGenerating ? (
          <div className="text-center py-8 animate-fade-in">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500 mx-auto"></div>
            <p className="text-gray-600 dark:text-gray-400 mt-4 text-lg">Analyzing your data...</p>
            <p className="text-gray-500 dark:text-gray-500 mt-1 text-sm">Our AI is finding connections.</p>
          </div>
        ) : analysis ? (
          <div className="animate-fade-in">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white text-center flex items-center justify-center">
              <SparklesIcon className="w-6 h-6 mr-2 text-purple-500" />
              Your Weekly Analysis
            </h3>
            <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed prose prose-indigo dark:prose-invert max-w-none">{analysis}</div>
          </div>
        ) : (
          <div className="text-center animate-fade-in">
            <div className="text-5xl mb-4 inline-block bg-gradient-to-tr from-purple-200 to-indigo-200 dark:from-purple-900 dark:to-indigo-900 p-4 rounded-full">
              <SparklesIcon className="w-12 h-12 text-purple-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Ready for your analysis?</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2 mb-6 max-w-sm mx-auto">
              Let our AI analyze your weekly mood and food data to uncover personalized insights.
            </p>
            <button
              onClick={handleGenerateAnalysis}
              className="w-full max-w-xs mx-auto bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-xl hover:from-purple-600 hover:to-indigo-700 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Analyze My Week
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiAnalysisPage;