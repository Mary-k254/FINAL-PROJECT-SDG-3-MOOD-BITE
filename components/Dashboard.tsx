import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { SparklesIcon } from './icons';

interface DashboardProps {
  setPage: (page: Page) => void;
}

const moodLevels = [
    { score: 1, emoji: '😩', color: 'bg-red-500' },
    { score: 2, emoji: '😠', color: 'bg-orange-500' },
    { score: 3, emoji: '😔', color: 'bg-amber-500' },
    { score: 4, emoji: '😟', color: 'bg-yellow-500' },
    { score: 5, emoji: '😐', color: 'bg-lime-500' },
    { score: 6, emoji: '🙂', color: 'bg-green-400' },
    { score: 7, emoji: '😊', color: 'bg-green-500' },
    { score: 8, emoji: '😄', color: 'bg-teal-500' },
    { score: 9, emoji: '😁', color: 'bg-cyan-500' },
    { score: 10, emoji: '🤩', color: 'bg-sky-500' },
];

const Dashboard: React.FC<DashboardProps> = ({ setPage }) => {
  const [mood, setMood] = useState(7);
  const [animateEmoji, setAnimateEmoji] = useState(false);
  const currentMood = moodLevels.find(m => m.score === mood) || moodLevels[6];

  useEffect(() => {
    setAnimateEmoji(true);
    const timer = setTimeout(() => setAnimateEmoji(false), 300);
    return () => clearTimeout(timer);
  }, [mood]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-indigo-500/10">
        <h2 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">Hello there!</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">How are you feeling today?</p>
        <div className="flex items-center justify-center text-6xl my-4">
          <span className={`transition-transform duration-300 ease-in-out ${animateEmoji ? 'scale-125' : 'scale-100'}`}>
            {currentMood.emoji}
          </span>
        </div>
        <div className="relative">
            <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={mood}
                onChange={(e) => setMood(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
            <div className={`absolute top-0 left-0 h-2 ${currentMood.color} rounded-lg transition-all duration-300`} style={{width: `${(mood - 1) * 11.1}%`}}></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
            <span>Very Bad</span>
            <span>Okay</span>
            <span>Very Good</span>
        </div>
        <button
          onClick={() => setPage(Page.MoodJournal)}
          className="mt-6 w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3 px-4 rounded-xl hover:from-indigo-600 hover:to-purple-700 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
          Add Journal Entry
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setPage(Page.FoodLog)}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
          <span className="text-4xl">🥦</span>
          <p className="font-semibold mt-2">Log Food</p>
        </button>
        <button
          onClick={() => setPage(Page.AiAnalysis)}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
          <span className="text-4xl inline-block"><SparklesIcon className="w-10 h-10 text-purple-500"/></span>
          <p className="font-semibold mt-2">AI Analysis</p>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;