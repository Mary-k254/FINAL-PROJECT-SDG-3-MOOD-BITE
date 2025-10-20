declare global {
    interface Window {
        Recharts: any;
    }
}

import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { ChevronLeftIcon, SparklesIcon } from './icons';
import { GoogleGenAI } from "@google/genai";


interface InsightsPageProps {
  setPage: (page: Page) => void;
}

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

const InsightsPage: React.FC<InsightsPageProps> = ({ setPage }) => {
  // A robust check for the Recharts library
  const [rechartsReady, setRechartsReady] = useState(!!(window.Recharts && window.Recharts.LineChart && window.Recharts.BarChart));
  const [aiInsight, setAiInsight] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  useEffect(() => {
    if (rechartsReady) {
      return;
    }

    const intervalId = setInterval(() => {
      // Check if the library and key components are available
      if (window.Recharts && window.Recharts.LineChart && window.Recharts.BarChart) {
        setRechartsReady(true);
        clearInterval(intervalId);
      }
    }, 100);

    // Cleanup interval on component unmount
    return () => clearInterval(intervalId);
  }, [rechartsReady]);

  const handleGenerateInsight = async () => {
    setIsGenerating(true);
    setAiInsight('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const userDataSummary = `
        Weekly Mood Trend (1-10 scale): ${moodTrendData.map(d => `${d.name}: ${d.mood}`).join(', ')}.
        Food Frequency: ${foodFrequencyData.map(d => `${d.name} (${d.count} times)`).join(', ')}.
      `;

      const prompt = `
        You are a wellness and nutrition assistant called MoodBite AI.
        Analyze the following weekly user data summary to find a potential correlation between food and mood.
        The user's mood is on a scale from 1 (very bad) to 10 (very good).

        Data:
        ${userDataSummary}

        Based on this limited data, provide one concise, friendly, and actionable insight for the user.
        Frame it as a gentle suggestion or observation. Start with a positive and encouraging tone.
        Do not mention that the data is limited. Keep it under 75 words.
      `;

      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
      });
      
      setAiInsight(response.text);

    } catch (error) {
      console.error("Error generating AI insight:", error);
      setAiInsight("Sorry, I couldn't generate an insight right now. Please try again later.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExport = () => {
    const data = {
        moods: [{date: '2023-10-26', score: 8}],
        journals: [{date: '2023-10-26', text: 'Great day!'}],
        food_logs: [{date: '2023-10-26', food_name: 'Yogurt'}],
        insights: [{food: 'Yogurt', phrase: 'Yogurt is good for you.'}]
    };
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = "moodbite_data_export.json";
    link.click();
  };
  
  const renderContent = () => {
    if (rechartsReady) {
        const { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } = window.Recharts;
        return (
          <>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-500/10">
                <h3 className="font-semibold mb-3 text-lg flex items-center">
                    <SparklesIcon className="w-6 h-6 mr-2 text-purple-500" /> AI-Powered Insight
                </h3>
                {isGenerating ? (
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto"></div>
                        <p className="text-gray-600 dark:text-gray-400 mt-4">Analyzing your week...</p>
                    </div>
                ) : aiInsight ? (
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed animate-fade-in">{aiInsight}</p>
                ) : (
                    <>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Get a personalized insight on how your diet might be affecting your mood, powered by AI.
                    </p>
                    <button
                        onClick={handleGenerateInsight}
                        disabled={isGenerating}
                        className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-3 px-4 rounded-xl hover:from-purple-600 hover:to-indigo-700 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Analyze My Week
                    </button>
                    </>
                )}
            </div>
    
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 transition-shadow duration-300 hover:shadow-xl hover:shadow-indigo-500/10">
                <h3 className="font-semibold mb-4 text-lg">Weekly Mood Trend</h3>
                <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={moodTrendData}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                        <XAxis dataKey="name" tick={{ fill: '#9ca3af' }} fontSize={12} />
                        <YAxis domain={[0, 10]} tick={{ fill: '#9ca3af' }} fontSize={12} />
                        <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '0.5rem' }} />
                        <Line type="monotone" dataKey="mood" stroke="#818cf8" strokeWidth={3} dot={{ r: 4, fill: '#4f46e5' }} activeDot={{ r: 6 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
    
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 transition-shadow duration-300 hover:shadow-xl hover:shadow-indigo-500/10">
                <h3 className="font-semibold mb-4 text-lg">Food Frequency</h3>
                 <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={foodFrequencyData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                        <XAxis type="number" tick={{ fill: '#9ca3af' }} fontSize={12} />
                        <YAxis type="category" dataKey="name" tick={{ fill: '#9ca3af' }} fontSize={12} width={60} />
                        <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '0.5rem' }} cursor={{fill: 'rgba(79, 70, 229, 0.1)'}} />
                        <Bar dataKey="count" fill="url(#colorUv)" barSize={20} />
                         <defs>
                            <linearGradient id="colorUv" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="5%" stopColor="#818cf8" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.8}/>
                            </linearGradient>
                        </defs>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-green-500/10">
                <h3 className="font-semibold mb-2 text-lg">Export Your Data</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Download a JSON file containing all your moods, journals, food logs, and insights.</p>
                <button
                    onClick={handleExport}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-3 px-4 rounded-xl hover:from-green-600 hover:to-emerald-700 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                    Export My Data
                </button>
            </div>
          </>
        );
    } else {
        return (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 text-center">
              <p className="text-gray-600 dark:text-gray-400">Loading charts...</p>
            </div>
        );
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
        <button onClick={() => setPage(Page.Dashboard)} className="flex items-center text-sm text-indigo-600 dark:text-indigo-400 font-semibold transition-transform hover:-translate-x-1">
            <ChevronLeftIcon className="w-5 h-5 mr-1" />
            Back to Dashboard
        </button>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Your Insights</h2>
        {renderContent()}
    </div>
  );
};

export default InsightsPage;